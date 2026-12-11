// engine.js — the three.js render engine behind the seam (../../seam.js).
// It is handed a canvas, a RoomInfo per room and a FrameState per frame,
// and renders any room from the stream: recognized props as their modules
// build them, everything else as its solid in the material table's look,
// all of it instanced; cats, the laser, cloth; destruction.
//
// What is the engine's own and what is shared with the shipping viewer
// (demo/web/main.js) — the engine imports what is shareable rather than
// rewrite it, so the two cannot drift:
//   own      batches, body views, recognizers, the material table, lights,
//            decor, the laser, dust, crumbs
//   shared   the cat rig (catrig.js), pieces cut from a thing's own art
//            (shards.js), the haze and glow pass (haze.js), the light
//            volume (lightvol.js), the backdrops, drawn styles and
//            tilt-shift (looks.js)
// The post chain is main.js's: [N8AO?] -> [haze?] -> [look?].
import * as THREE from 'three';
import { EffectComposer } from '../../../vendor/EffectComposer.js';
import { N8AOPass } from '../../../vendor/N8AO.js';
import { HazePass, GLOW_LAYER } from '../../../haze.js?v=k77';
import { LightVolume, installLightVolumeShading } from '../../../lightvol.js?v=k77';
import { Presentation } from '../../../looks.js?v=k77';
import { ROW, CLS } from '../../seam.js?v=k77';
import { makeKit } from './kit.js?v=k77';
import { Batches } from './batches.js?v=k77';
import { Bodies } from './bodies.js?v=k77';
import { Shards } from './shards.js?v=k77';
import { Lighting } from './lights.js?v=k77';
import { Decor } from './decor.js?v=k77';
import { Dust } from './dust.js?v=k77';
import { Debris } from './debris.js?v=k77';
import { Laser } from './laser.js?v=k77';
import { Cats } from './cats.js?v=k77';
import { Cloths } from './cloth.js?v=k77';
import { floorTex, concreteTex, checkerTex, ramp, makeCanvas } from './textures.js?v=k77';
import { recognizers } from './recognizers/index.js?v=k77';

export function createEngine() { return new ThreeEngine(); }

const LASER_RED = new THREE.Color(1, 0.2, 0.12);

class ThreeEngine {
  constructor() {
    this.name = 'three';
    this.info = null;
    this.last = { calls: 0, triangles: 0 };
    this.effects = { breaks: 0, severs: 0 };
    this.tmp = new THREE.Matrix4();
    this.alive = new Set();
    this.lightsBudgeted = false;
    this.emitters = [];
    this.volNext = 0;
  }

  /**
   * opts (the shipping viewer's graphics settings, as a device gets them):
   *   quality (max dpr) · coarse (phone tier) · lite
   *   shadows 'soft'|'light'|'off' · shadowStrength
   *   ao (bool) · aoStrength
   *   haze (bool) · hazeStrength · glowStrength · bounce (the light volume's gain)
   *   catver 'v1'..'v7'
   *   look { backdrop, style, tilt, outline, punch }  the player's presentation settings
   */
  async init(canvas, opts = {}) {
    this.opts = {
      quality: 2, coarse: false, lite: false, shadows: 'soft', shadowStrength: 1, ao: true, aoStrength: 4,
      haze: true, hazeStrength: 1, glowStrength: 1, bounce: 1, catver: 'v2',
      look: { backdrop: 'stage', style: 'classic', tilt: 0, outline: 0, punch: 0 }, ...opts,
    };
    // the room's light volume: signs, lamps and the laser dot flooded
    // through a voxel grid of the room; every lit material and the haze
    // march sample it. Grafted into the shader chunks before the first
    // program compiles.
    this.lightVol = new LightVolume();
    installLightVolumeShading(this.lightVol.uniforms);
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true }));
    r.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, this.opts.quality));
    r.shadowMap.enabled = this.opts.shadows !== 'off';
    r.shadowMap.type = THREE.VSMShadowMap;
    r.info.autoReset = false; // one frame's cost summed over every pass
    const scene = (this.scene = new THREE.Scene());
    scene.background = new THREE.Color(0x272138);
    scene.fog = new THREE.Fog(0x272138, 13, 26);
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.1, 50);
    this.kit = makeKit();
    this.kit.glow().userData.layer = GLOW_LAYER; // fixture glows feed the glow pass
    this.batches = new Batches(scene);
    this.lighting = new Lighting(scene, { budget: this.opts.lite ? 2 : this.opts.coarse ? 4 : 8, shadows: this.opts.shadows, shadowStrength: this.opts.shadowStrength });
    this.decor = new Decor(scene);
    this.dust = new Dust(scene);
    this.debris = new Debris(scene);
    this.cloths = new Cloths(scene);
    this.shards = new Shards();
    this.bodies = new Bodies({ scene, kit: this.kit, batches: this.batches, lighting: this.lighting, dust: this.dust, debris: this.debris, cloths: this.cloths, shards: this.shards });
    this.laser = new Laser(scene);
    this.laser.dot.layers.enable(GLOW_LAYER);
    this.cats = new Cats(scene, { catver: this.opts.catver, dust: this.dust });
    // how the room is staged: the backdrop it sits in, the drawing style,
    // the tilt-shift (looks.js). The pass joins the chain only when some
    // option is off its default.
    this.presentation = new Presentation({
      scene, camera: this.camera, hemi: this.lighting.hemi, sun: this.lighting.sun,
      kit: { toonMat: (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...o }), makeCanvas },
      coarse: this.opts.coarse, base: this.opts.look, onChain: () => this.chain(),
    });
    this.composer = null;
    this.n8ao = null;
    this.haze = null;
    this.size = { w: 1, h: 1 };
    if (this.opts.debug) globalThis.__threeEngine = this; // test drivers only
  }

  /** (re)build the post chain: [N8AO?] -> [haze?] -> [look?]; nothing wanted = a plain render */
  chain() {
    const { w, h } = this.size;
    const wantLook = this.presentation.wantsPass();
    if (this.composer) {
      for (const p of this.composer.passes) p.dispose?.();
      this.composer.passes.length = 0;
      this.n8ao = this.haze = null;
      this.presentation.dropPass();
    }
    if (!this.opts.ao && !this.opts.haze && !wantLook) { this.post = false; return; }
    if (!this.composer) this.composer = new EffectComposer(this.renderer);
    const pr = this.renderer.getPixelRatio();
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
    if (this.opts.ao) {
      // N8AO renders the scene itself; gammaCorrection stands in for OutputPass
      const n = (this.n8ao = new N8AOPass(this.scene, this.camera, w * pr, h * pr));
      const c = n.configuration;
      c.gammaCorrection = true;
      c.aoRadius = 0.45; // room-scale reach: props are centimetres, the room is metres
      c.distanceFalloff = 0.45;
      c.intensity = this.opts.aoStrength;
      c.color = new THREE.Color(0x181226); // occlusion tinted toward the fog purple, not dead black
      n.setQualityMode(this.opts.coarse ? 'Low' : 'Medium');
      c.halfRes = this.opts.coarse;
      this.composer.addPass(n);
    }
    if (this.opts.haze) {
      const hz = (this.haze = new HazePass(this.scene, this.camera, this.lighting.sun, this.lightVol.uniforms, { steps: this.opts.coarse ? 8 : 12, scale: 0.5 }));
      hz.depthSource = () => (this.n8ao && this.n8ao.beautyRenderTarget ? this.n8ao.beautyRenderTarget.depthTexture : null);
      this.composer.addPass(hz);
      hz.setSize(w * pr, h * pr);
    }
    if (wantLook) {
      // depth comes from whoever already rendered the scene this frame; alone, the pass renders it itself
      const look = this.presentation.makePass();
      look.hasInput = !!(this.n8ao || this.haze);
      look.depthSource = () => (this.n8ao && this.n8ao.beautyRenderTarget ? this.n8ao.beautyRenderTarget.depthTexture : this.haze && this.haze.sceneTarget ? this.haze.sceneTarget.depthTexture : null);
      this.composer.addPass(look);
      look.setSize(w * pr, h * pr);
    }
    this.post = this.composer.passes.length > 0;
  }

  loadRoom(info) {
    this.room = info;
    this.batches.clear();
    this.bodies.room(info);
    this.lighting.room(info);
    this.decor.room(info);
    this.debris.room(info.hx, info.hz);
    this.cloths.room(info);
    this.cats.room(info);
    this.lightsBudgeted = false;
    const { hx, hz } = info;
    floorTex.repeat.set(Math.max(2, Math.round(hx)), Math.max(2, Math.round(hz)));
    concreteTex.repeat.set(Math.max(1, Math.round(hx * 0.6)), Math.max(1, Math.round(hz * 0.6)));
    checkerTex.repeat.set(Math.max(2, Math.round(hx * 1.2)), Math.max(2, Math.round(hz * 1.2)));
    // the light volume's grid, denser on fine pointers
    this.lightVol.setup(hx, hz, info.look.ceiling, this.opts.coarse ? 0.1 : 0.07);
    this.lightVol.minInterval = this.opts.coarse ? 80 : 40;
    this.volNext = 0;
    // the backdrop is built around the model and takes over the sky, the
    // fog and the tint of the two lights set above
    this.presentation.layout({ room: info.id, hx, hz, top: info.top ?? 2.8, back: info.back ?? 2.6, key: info.look.key });
  }

  /** stage the room (story mode's flashbacks): any subset of the seam's Presentation; null hands the look back */
  present(p) { this.presentation.set(p); }

  resize(w, h, dpr) {
    if (dpr) this.renderer.setPixelRatio(Math.min(dpr, this.opts.quality));
    this.renderer.setSize(w, h, false);
    const first = this.size.w !== w || this.size.h !== h || !this.sized;
    this.size = { w, h };
    this.sized = true;
    if (first || !this.composer) this.chain();
  }

  /** the light volume's frame (main.js lightFrame): the furniture rows to the worker every couple of seconds, this frame's emitters for its next step */
  lightFrame(fs, nowMs) {
    const lv = this.lightVol, dot = this.laser.dot;
    lv.laserArr[0] = dot.position.x; lv.laserArr[1] = dot.position.y; lv.laserArr[2] = dot.position.z;
    lv.laserArr[3] = dot.visible ? 0.6 * this.opts.bounce : 0;
    if (nowMs >= this.volNext && fs.count > 0) { lv.voxelize(fs.rows, fs.count); this.volNext = nowMs + 2000; }
    const em = this.emitters;
    em.length = 0;
    for (const e of this.bodies.emitters) {
      const v = e.view;
      if (v.dead || v.broken) continue; // a shattered sign stops lighting the haze
      em.push({ pos: { x: v.last.p[0], y: v.last.p[1], z: v.last.p[2] }, color: e.color, strength: e.strength * 1.2 * v.flicker });
    }
    this.lighting.emitters(em);
    // the laser lights the room: the volume carries its spread, the analytic core on surfaces stays sharp
    if (dot.visible) em.push({ pos: dot.position, color: LASER_RED, strength: 1.6 });
    lv.gain = 0.6 * this.opts.bounce;
    lv.setEmitters(em);
    if (this.haze) this.haze.uniforms.uLocal.value = 1.6 / Math.max(0.05, lv.gain / 0.6);
  }

  hazeFrame(fs, time) {
    const hz = this.haze;
    if (!hz) return;
    const u = hz.uniforms, look = this.room.look, dot = this.laser.dot;
    u.uTime.value = time;
    u.uDensity.value = (look.haze ?? 0.01) * this.opts.hazeStrength;
    u.uSun.value = look.hazeSun ?? 1;
    hz.glowOn = this.opts.glowStrength > 0;
    hz.glowStrength = this.opts.glowStrength;
    u.laserOn.value = dot.visible ? 1 : 0;
    if (dot.visible) {
      u.laserA.value.set(fs.beamFrom[0], fs.beamFrom[1], fs.beamFrom[2]);
      u.laserB.value.copy(dot.position);
    }
    u.uCeil.value = look.hazeCeiling ?? 3.2;
    u.uRoom.value.set(this.room.hx || 4, look.ceiling, this.room.hz || 3);
  }

  frame(fs) {
    const r = this.renderer;
    r.info.reset();
    const cam = this.camera, C = fs.camera;
    cam.position.set(C.pos[0], C.pos[1], C.pos[2]);
    cam.lookAt(C.pos[0] + C.fwd[0], C.pos[1] + C.fwd[1], C.pos[2] + C.fwd[2]);
    if (cam.fov !== C.fovY || cam.aspect !== C.aspect) {
      // near and far are the stage's: a backdrop reaches far past the room
      cam.fov = C.fovY; cam.aspect = C.aspect;
      cam.updateProjectionMatrix();
    }
    const dt = Math.min(fs.dt, 0.5);
    this.bodies.events(fs, this.effects);
    this.bodies.update(fs, dt, fs.time);
    // cats
    const dot = this.laser.on ? this.laser.dot.position : null;
    this.alive.clear();
    this.cats.begin();
    let k = 0;
    for (let i = 0; i < fs.count; i++) {
      if (fs.rows[i * ROW] !== CLS.CAT) continue;
      this.cats.update(i, k++, fs.rows, i * ROW, dt, fs.time, dot);
      this.alive.add(i);
    }
    this.cats.prune(this.alive);
    if (!this.lightsBudgeted && fs.count > 0) {
      this.lighting.budget();
      this.lightsBudgeted = true;
      // compile what draws late (debris, dust, the laser) now, not at the first break
      this.renderer.compile(this.scene, cam);
    }
    this.lighting.update(this.tmp);
    this.cloths.update(fs.rows);
    this.debris.update(dt, fs.rows, fs.count);
    this.dust.update(fs.time);
    this.laser.update(fs, fs.time);
    const nowMs = fs.time * 1000;
    this.lightFrame(fs, nowMs);
    this.hazeFrame(fs, fs.time);
    this.presentation.frame(nowMs, { cats: this.cats.seen, dot: this.laser.on ? this.laser.dot.position : null, haze: this.haze, page: fs.page ?? 1 });
    this.batches.flush();
    if (this.post) this.composer.render();
    else r.render(this.scene, cam);
    this.last = { calls: r.info.render.calls, triangles: r.info.render.triangles };
  }

  /** what the frame is made of: visible drawables by kind, and how many cast (each is drawn again in the shadow pass) */
  census() {
    const c = { instanced: 0, sprite: 0, skinned: 0, mesh: 0, other: 0, casters: 0, transparent: 0 };
    this.scene.traverseVisible((o) => {
      if (!o.isMesh && !o.isSprite && !o.isLine && !o.isPoints) return;
      const k = o.isInstancedMesh ? 'instanced' : o.isSprite ? 'sprite' : o.isSkinnedMesh ? 'skinned' : o.isMesh ? 'mesh' : 'other';
      c[k]++;
      if (o.castShadow) c.casters++;
      if (o.material && o.material.transparent) c.transparent++;
    });
    return c;
  }

  stats() {
    const i = this.renderer.info;
    return {
      calls: this.last.calls,
      triangles: this.last.triangles,
      programs: i.programs ? i.programs.length : -1,
      geometries: i.memory.geometries,
      textures: i.memory.textures,
      extra: {
        batches: this.batches.census(),
        bodies: this.bodies.census(),
        debris: this.debris.census(),
        kit: this.kit.count(),
        recognizers: recognizers(),
        effects: { ...this.effects },
        post: { ao: !!this.n8ao, haze: !!this.haze, look: !!this.presentation.pass },
        census: this.census(),
      },
    };
  }

  dispose() {
    this.batches.clear();
    this.cats.clear();
    this.renderer.dispose();
  }
}
