// Grey-box viewer: a thin adapter over the sim core's C ABI (ADR-0001
// thin-frontend discipline — no game logic lives here).
import * as THREE from './vendor/three.module.min.js';
// AO stack: three's EffectComposer + the vendored N8AO pass (an import
// map in index.html resolves their bare 'three' / 'postprocessing'
// specifiers to local vendor files — everything stays self-hosted)
import { EffectComposer } from './vendor/EffectComposer.js';
import { N8AOPass } from './vendor/N8AO.js';
import { HazePass, GLOW_LAYER } from './haze.js?v=k81';
import { LightVolume, installLightVolumeShading } from './lightvol.js?v=k81';
// presentation: the backdrop the room sits in, the drawing style, the
// tilt-shift (looks.js). Story mode drives it through setPresentation.
import { installPresentation, setPresentation, BACKDROP_KINDS, STYLE_KINDS } from './looks.js?v=k81';
// cat v2: the rigged/skinned cat (CC-BY toon cat + procedural pose layer,
// tuned in catlab.html). The glb only loads when the version is selected.
import { CatRig, kindLook, catVariant, catVariants } from './catrig.js?v=k81';
import { mountNav, mountEngineSetting } from './nav.js?v=k81';
import { SfxEngine, } from './sfx.js?v=k81';
import { SIZES as SND_SIZES, SHATTER_SIZES, VOICE_SIZES } from './sfxbank.js?v=k81';
// the newer rooms keep their look in their own module (rooms/*.js): this
// file only asks "does this room's art want this body?" before its own
// recognizer chain, so a room can be authored without touching meshFor
import { ROOM_ART } from './rooms/index.js?v=k81';
// a piece of a broken thing is cut out of that thing's own art (shards.js)
import { parsePiece, cutPiece, hullGeometry } from './shards.js?v=k81';
// a run as the sim saw it, tick by tick (replay.js): what a leaderboard
// re-simulates instead of believing a number (ADR-0003)
import { Recorder, OPS, encode as encodeRun } from './replay.js?v=k81';

// the game modes (?story=1 the civil trial, ?play=1 Career): the
// locked-down "actual game" over the same engine. null in Free Play —
// every hook below is a cheap no-op then.
let game = null;
// Two bits of state a mode may touch from its constructor, which runs in
// the middle of this file: the title screen's self-playing room (see
// attractAim) and how many times the player has moved the view (a look
// drag, a pinch, the wheel, the handle: the first-run coach waits on it).
let attract = null;
let lookMoves = 0;
// the recording of the sim now running, in the game modes (newSim starts
// one; null in Free Play, where nothing is ever submitted)
let rec = null;
const ckCodes = [];

const STATE_NAMES = ['IDLE', 'ALERT', 'STALK', 'WINDUP', 'POUNCE', 'RECOVER', 'BORED', 'ZOOMIES!', 'SEARCH', 'SWAT!'];
const AMB_NAMES = ['SIT', 'GROOM', 'LOAF', 'WANDER', 'STRETCH'];
const STATE_TINT = [0x9aa0b0, 0xffe86b, 0xffb347, 0xc792ea, 0xff5a5a, 0x8fd18f, 0x6f7480, 0x53c8d8, 0x4dd0e1, 0xff7ab8];
const FLOATS_PER_BODY = 15; // [.., flag, gloss, tint_r] — sim optics drive materials
const SEED = 42;

const wasm = await WebAssembly.instantiateStreaming(fetch('lk_core.wasm?v=k81'), {});
const lk = wasm.instance.exports;

// settings: build knobs (cats, weight) rebuild the sim; live knobs stream in
const DEFAULTS = { cats: 1, weight: 1, strength: 1, gravity: 1, destruct: 0.3, room: 0, quality: 2, shadows: 'auto', shadowStrength: 1, ao: 'on', aoStrength: 4, haze: 'auto', hazeStrength: 1, glowStrength: 1, bounce: 1, laser: 'compact', padScale: 0.5, catver: 'v2', chonks: 0, springs: 0, pips: 0, sound: true, catVolume: 1, fxVolume: 1, catReal: 1, recLevel: 1, catChat: 0.5, pops: false, backdrop: 'stage', style: 'classic', tilt: 0, outline: 0, punch: 0 };
let cfg = { ...DEFAULTS };
try { cfg = { ...DEFAULTS, ...JSON.parse(localStorage.getItem('lk-settings') || '{}') }; } catch {}
// older saves stored shadows as a boolean; fold into the mode string
if (typeof cfg.shadows === 'boolean') cfg.shadows = cfg.shadows ? 'auto' : 'off';
// v2 became the default while v1-era saves already carried catver: only an
// explicit dropdown pick (catverPick) may keep a cat version pinned
if (cfg.catver === 'v1' && !cfg.catverPick) cfg.catver = 'v2';
// what a run fixes (room, cast, tuning) is the run's, not the player's: a
// game mode changing a graphics setting mid-run must not write those back
// over the Free Play settings they came from
const RUN_KEYS = ['room', 'cats', 'chonks', 'springs', 'pips', 'weight', 'strength', 'gravity', 'destruct'];
function saveCfg() {
  try {
    let out = cfg;
    if (PLAY_MODE) {
      let kept = {};
      try { kept = JSON.parse(localStorage.getItem('lk-settings') || '{}'); } catch {}
      out = { ...cfg };
      for (const k of RUN_KEYS) { if (k in kept) out[k] = kept[k]; else delete out[k]; }
    }
    localStorage.setItem('lk-settings', JSON.stringify(out));
  } catch {}
}
// The cast: which kind each cat is (core/src/kinds.rs owns what a kind
// does; the viewer only says who is in the room and draws them). Founder,
// 2026-12-11: "We can start to take on a 'angry birds' style mechanic
// where each [cat] type has some various characteristics. No secondary tap
// ... This is purely driven by the laser." So a kind is never a button:
// it is who is in the room (castKinds below).
const PLAY_MODE = /[?&](story|play)\b/.test(location.search);
// Free Play opened at a room and a cast by address (?room=2&cats=3): what
// the engine setting carries to the other engine (nav.js), so the two show the
// same thing. Like any pick in the panel, it becomes the saved choice.
if (!PLAY_MODE) {
  const q = new URLSearchParams(location.search);
  // only a room the panel offers
  if (q.has('room') && document.querySelector(`#s-room option[value="${+q.get('room') | 0}"]`)) cfg.room = +q.get('room') | 0;
  if (q.has('cats') && +q.get('cats') >= 1) cfg.cats = Math.min(16, +q.get('cats') | 0);
}
const KIND_CHONK = 1;
// A game mode opens on its title screen with a room already playing behind
// it: build that room first, not whichever one Free Play was left in (the
// showroom is a long build to throw away). Story's splash reads this.
const BOOT_ROOM = { room: 0, cats: 2 };
if (PLAY_MODE) Object.assign(cfg, BOOT_ROOM, { weight: 1, strength: 1, gravity: 1, destruct: 1 });
// What the sim calls its kinds (kinds.rs), so the viewer never hard-codes a
// name: a build whose sim has two kinds shows two.
const KIND_COUNT = lk.lk_kind_count ? lk.lk_kind_count() : 1;
function kindName(id) {
  if (!lk.lk_kind_name || id >= KIND_COUNT) return null;
  return new TextDecoder().decode(new Uint8Array(lk.memory.buffer, lk.lk_kind_name(id), lk.lk_kind_name_len(id)));
}
// Free Play's cast: a count per kind (settings key by kind id). The LAST
// cats of the room take the kinds, so one cat and one chonk is a cat and a
// chonk.
const CAST_KEYS = { 1: 'chonks', 2: 'springs', 3: 'pips' };
// A mode's run names its cast outright, one kind per cat (a story case's
// `cast`); null is all House Cats, the game every unmixed star was struck on.
let runCast = null;
function castKinds() {
  const n = Math.min(cfg.cats | 0, 16);
  const out = new Array(n).fill(0);
  if (PLAY_MODE) {
    if (runCast) for (let k = 0; k < n; k++) out[k] = runCast[k] | 0;
    return out;
  }
  let k = n;
  for (const [kind, key] of Object.entries(CAST_KEYS)) {
    for (let c = Math.min(cfg[key] | 0, 8); c > 0 && k > 0; c--) out[--k] = +kind;
  }
  return out;
}
function roster() {
  let lo = 0, hi = 0;
  castKinds().forEach((id, k) => {
    if (id >= KIND_COUNT) return; // a kind this sim does not have is a House Cat
    if (k < 8) lo += id * 2 ** (k * 4);
    else hi += id * 2 ** ((k - 8) * 4);
  });
  return [lo, hi];
}
function newSim() {
  const [lo, hi] = roster();
  const s = lk.lk_new_roster(SEED, 0, cfg.cats, cfg.weight, cfg.room | 0, lo, hi);
  lk.lk_tune(s, cfg.strength, cfg.gravity, cfg.destruct);
  rec = PLAY_MODE ? new Recorder({ seed: [SEED, 0], cats: cfg.cats | 0, weight: cfg.weight, room: cfg.room | 0, roster: [lo, hi], tune: [cfg.strength, cfg.gravity, cfg.destruct] }) : null;
  return s;
}
// which sim a recording is of: the wasm file's SHA-256. A board keeps one
// wasm per version it still takes runs for. null where the page cannot
// hash (no secure context).
let simIdP = null;
function simId() {
  simIdP ??= (async () => {
    try {
      const buf = await (await fetch('lk_core.wasm?v=k81')).arrayBuffer();
      const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf));
      return [...d].map((b) => b.toString(16).padStart(2, '0')).join('');
    } catch { return null; }
  })();
  return simIdP;
}
let sim = newSim();
let roomHX = 3, roomHZ = 3;

// --- three scene -----------------------------------------------------------
const canvas = document.getElementById('scene');
// the room's light volume (lightvol.js): signs, lamps and the laser dot
// flooded through a voxel grid of the room; every lit material and the
// haze march sample it. Installed before the first program compiles.
const lightVol = new LightVolume();
installLightVolumeShading(lightVol.uniforms);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, cfg.quality));
renderer.shadowMap.enabled = cfg.shadows !== 'off';
renderer.shadowMap.type = THREE.VSMShadowMap; // blurred soft pass
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x272138);
// fog kept far outside the room: camera sits ~5.6m out, far wall ~9m — the
// first pass started fog at 9 and drowned the back half on phone OLEDs.
scene.fog = new THREE.Fog(0x272138, 13, 26);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 50);
const hemi = new THREE.HemisphereLight(0xfff1de, 0x51436a, 1.45);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe3b8, 1.35);
sun.position.set(-2.5, 5.5, -2.0);
sun.castShadow = true;
// shadow mode lives in the gear menu (founder): auto = device-scaled
// (the 4096 VSM blur pass is a desktop luxury — it stuttered iPhone
// Chrome, so coarse-pointer devices take 2048 + a lighter blur, and
// ?lite=1 forces that path), soft/light pin it, off kills shadows.
function shadowLite() {
  if (cfg.shadows === 'soft') return false;
  if (cfg.shadows === 'light') return true;
  return matchMedia('(pointer: coarse)').matches || new URLSearchParams(location.search).has('lite');
}
function applyShadowMode() {
  const on = cfg.shadows !== 'off';
  const lite = shadowLite();
  renderer.shadowMap.enabled = on;
  sun.castShadow = on && (cfg.room | 0) !== 7; // the tower stays shadowless
  const sz = lite ? 2048 : 4096;
  if (sun.shadow.mapSize.x !== sz) {
    sun.shadow.mapSize.set(sz, sz);
    if (sun.shadow.map) {
      sun.shadow.map.dispose();
      sun.shadow.map = null;
    }
  }
  sun.shadow.radius = lite ? 5 : 9; // founder: "didn't end up very soft"
  sun.shadow.blurSamples = lite ? 8 : 16;
  sun.shadow.intensity = cfg.shadowStrength; // gear slider, live
  scene.traverse((o) => {
    if (o.isMesh && o.material) o.material.needsUpdate = true;
  });
}
applyShadowMode();
sun.shadow.camera.left = -4;
sun.shadow.camera.right = 4;
sun.shadow.camera.top = 4;
sun.shadow.camera.bottom = -4;
sun.shadow.camera.far = 14;
sun.shadow.bias = -0.0004; // VSM wants a much smaller bias
scene.add(sun);
// the living room's floor lamp is "on". Scoped to the rooms that have
// that lamp — left global once, it followed us into every room as a
// mystery orb roasting the nearest wall (both founder "coplanar
// shimmer" reports were this light at grazing incidence)
// (the old single hard-coded lampGlow is gone: lit fixtures register
// real point lights against a device budget — see registerLight)

// --- ambient occlusion (founder: the VSM pass reads "real" more than
// soft, and does nothing for contact darkening — "a screen-space
// ambient occlusion pass would probably really richen the diorama
// look"). N8AO renders the scene itself, so the composer chain is just
// [N8AOPass]; gammaCorrection on the pass stands in for OutputPass.
// Auto = on for fine-pointer devices, off for phones and ?lite=1; the
// gear menu can force it either way (forced-on phones take the Low/
// half-res path).
let composer = null;
let n8ao = null;
let haze = null;
let aoActive = false;
let postActive = false;
// the look pass (style, tilt-shift, grade) joins the chain last, and only
// when some option is off its default; the backdrop lives in the scene
const presentation = installPresentation({
  scene, camera, hemi, sun, kit: { toonMat, makeCanvas },
  coarse: matchMedia('(pointer: coarse)').matches,
  base: cfg, onChain: () => applyAO(),
});
function aoWanted() {
  if (cfg.ao === 'on') return true;
  if (cfg.ao === 'off') return false;
  return !matchMedia('(pointer: coarse)').matches && !new URLSearchParams(location.search).has('lite');
}
// volumetric haze (founder: "volumetric lighting ... like splinecraft"):
// auto = on everywhere, 12 steps fine-pointer / 8 coarse; ?lite=1 off
function hazeWanted() {
  if (cfg.haze === 'on') return true;
  if (cfg.haze === 'off') return false;
  return !new URLSearchParams(location.search).has('lite');
}
// per-room haze density: the bar is a smoky room, the café steamy, the
// rest carry a faint dust so sun shafts still read between the furniture
function hazeDensity() {
  const r = cfg.room | 0;
  // per metre: a 9 m view ray through the bar keeps ~70% transmittance
  return ROOM_ART[r]?.look?.haze ?? (r === 8 ? 0.028 : r === 9 ? 0.016 : r === 4 ? 0.013 : 0.01);
}
function applyAO() {
  // rebuilds the whole post chain: [N8AO?] -> [haze?] -> [look?]; nothing
  // wanted = plain renderer.render
  const wantAO = aoWanted(), wantHaze = hazeWanted(), wantLook = presentation.wantsPass();
  if (composer) {
    for (const p of composer.passes) p.dispose?.();
    composer.passes.length = 0;
    n8ao = null;
    haze = null;
    presentation.dropPass();
  }
  if ((wantAO || wantHaze || wantLook) && !composer) {
    composer = new EffectComposer(renderer);
    composer.setPixelRatio(renderer.getPixelRatio());
    const { w, h } = viewSize();
    composer.setSize(w, h);
  }
  if (wantAO) {
    const pr = renderer.getPixelRatio();
    const { w, h } = viewSize();
    n8ao = new N8AOPass(scene, camera, w * pr, h * pr);
    n8ao.configuration.gammaCorrection = true;
    // room-scale reach: props are centimeters, the room is meters
    n8ao.configuration.aoRadius = 0.45;
    n8ao.configuration.distanceFalloff = 0.45;
    n8ao.configuration.intensity = cfg.aoStrength; // gear slider, live
    // occlusion tinted toward the fog purple, not dead black — keeps
    // the toon palette warm in the corners
    n8ao.configuration.color = new THREE.Color(0x181226);
    const coarse = matchMedia('(pointer: coarse)').matches;
    n8ao.setQualityMode(coarse ? 'Low' : 'Medium');
    n8ao.configuration.halfRes = coarse;
    composer.addPass(n8ao);
  }
  if (wantHaze) {
    const coarse = matchMedia('(pointer: coarse)').matches;
    haze = new HazePass(scene, camera, sun, lightVol.uniforms, { steps: coarse ? 8 : 12, scale: 0.5 });
    haze.depthSource = () => (n8ao && n8ao.beautyRenderTarget ? n8ao.beautyRenderTarget.depthTexture : null);
    composer.addPass(haze);
    window.__haze = haze; // test hook
    window.__lightVol = lightVol;
    window.__renderer = renderer;
    const pr = renderer.getPixelRatio();
    const { w, h } = viewSize();
    haze.setSize(w * pr, h * pr);
  }
  if (wantLook) {
    // depth comes from whoever already rendered the scene this frame; alone,
    // the pass renders it itself
    const look = presentation.makePass();
    look.hasInput = !!(n8ao || haze);
    look.depthSource = () => (n8ao && n8ao.beautyRenderTarget ? n8ao.beautyRenderTarget.depthTexture : haze && haze.sceneTarget ? haze.sceneTarget.depthTexture : null);
    composer.addPass(look);
    const pr = renderer.getPixelRatio();
    const { w, h } = viewSize();
    look.setSize(w * pr, h * pr);
  }
  aoActive = wantAO && !!n8ao;
  postActive = !!composer && composer.passes.length > 0;
}
// the light volume's frame: (re)build the grid when the room changes,
// hand the furniture rows to the worker every couple of seconds, and
// hand it this frame's emitters — neon signs (tagged at recognition,
// dimmed by their flicker), budgeted point lights, the laser dot — so
// its next refinement step uses them. The worker refines as fast as it
// can; results ease into the texture (see lightvol.js).
const hazeEmitters = [];
const hazeTmp = new THREE.Vector3();
let volRoomKey = '';
let volNextVoxel = 0;
const volCoarse = matchMedia('(pointer: coarse)').matches;
function lightFrame(now, data, count) {
  lightVol.laserArr[0] = dot.position.x; lightVol.laserArr[1] = dot.position.y; lightVol.laserArr[2] = dot.position.z;
  lightVol.laserArr[3] = dot.visible ? 0.6 * cfg.bounce : 0;
  const key = `${cfg.room | 0}:${roomHX}:${roomHZ}`;
  if (key !== volRoomKey) {
    volRoomKey = key;
    const r = cfg.room | 0;
    // denser grid on fine pointers (founder: "we could also have a higher density grid")
    const vl = roomLook();
    lightVol.setup(roomHX, roomHZ, vl.ceil ?? (r === 7 ? 24 : r === 6 ? 4.6 : 3.6), (volCoarse ? 0.1 : 0.07) * (vl.voxelScale ?? 1));
    lightVol.minInterval = volCoarse ? 80 : 40;
    volNextVoxel = 0;
  }
  if (now >= volNextVoxel) { lightVol.voxelize(data, count); volNextVoxel = now + 2000; }
  hazeEmitters.length = 0;
  for (const m of meshes) {
    if (!m || !m.userData.emitter || !m.parent || !m.visible) continue; // a shattered lamp stops lighting the haze
    const e = m.userData.emitter;
    m.getWorldPosition(hazeTmp);
    hazeEmitters.push({ pos: hazeTmp.clone(), color: e.color, strength: e.strength * 1.2 * (m.userData.flicker ?? 1) });
  }
  for (const pl of litLights) {
    if (!pl.parent) continue;
    pl.getWorldPosition(hazeTmp);
    hazeEmitters.push({ pos: hazeTmp.clone(), color: pl.color, strength: pl.intensity * 0.35 });
  }
  // the laser lights the room (founder: "I like the laser contributing
  // to global-ish illumination") — the volume carries its spread, the
  // analytic core on surfaces stays sharp
  if (dot.visible) hazeEmitters.push({ pos: dot.position.clone(), color: new THREE.Color(1, 0.2, 0.12), strength: 1.6 });
  lightVol.gain = 0.6 * cfg.bounce;
  lightVol.setEmitters(hazeEmitters);
  if (haze) haze.uniforms.uLocal.value = 1.6 / Math.max(0.05, lightVol.gain / 0.6);
}
function hazeFrame(now) {
  if (!haze) return;
  haze.uniforms.uTime.value = now * 0.001;
  haze.uniforms.uDensity.value = hazeDensity() * cfg.hazeStrength;
  // the bar's smoke is lit by its signs, not the sun
  haze.uniforms.uSun.value = ROOM_ART[cfg.room | 0]?.look?.sun ?? ((cfg.room | 0) === 8 ? 0.3 : (cfg.room | 0) === 9 ? 0.6 : 1);
  haze.glowOn = cfg.glowStrength > 0;
  haze.glowStrength = cfg.glowStrength;
  for (const m of meshes) if (m && m.userData.neonSprite) m.userData.neonSprite.visible = !haze.glowOn;
  haze.uniforms.laserOn.value = dot.visible ? 1 : 0;
  if (dot.visible) {
    haze.uniforms.laserA.value.copy(beltWorld());
    haze.uniforms.laserB.value.copy(dot.position);
  }
  const hl = roomLook();
  haze.uniforms.uCeil.value = hl.ceil !== undefined ? hl.ceil - 0.4 : (cfg.room | 0) === 7 ? 24 : 3.2;
  haze.uniforms.uRoom.value.set(roomHX || 4, hl.ceil ?? ((cfg.room | 0) === 7 ? 24 : (cfg.room | 0) === 6 ? 4.6 : 3.6), roomHZ || 3);
}

// --- toon look: shared band ramp + material factory ------------------------
const ramp = new THREE.DataTexture(new Uint8Array([96, 160, 222, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
ramp.needsUpdate = true;
function toonMat(color, opts = {}) {
  return new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...opts });
}

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
// wood plank floor
const floorTex = makeCanvas(512, 512, (g) => {
  g.fillStyle = '#8a6a4d';
  g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 8; r++) {
    for (let cix = 0; cix < 4; cix++) {
      const off = (r % 2) * 64;
      const shade = 0.88 + ((r * 7 + cix * 13) % 5) * 0.05;
      g.fillStyle = `rgb(${Math.round(138 * shade)},${Math.round(106 * shade)},${Math.round(77 * shade)})`;
      g.fillRect(cix * 128 + off - 64, r * 64 + 2, 124, 60);
    }
  }
});
floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
floorTex.repeat.set(3, 3);
// bare concrete for the garage: mottle, hairline cracks, expansion joints
const concreteTex = makeCanvas(512, 512, (g) => {
  g.fillStyle = '#9a968f';
  g.fillRect(0, 0, 512, 512);
  let s = 12345;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let k = 0; k < 900; k++) {
    g.fillStyle = `rgba(${110 + Math.floor(rnd() * 40)},${106 + Math.floor(rnd() * 38)},${100 + Math.floor(rnd() * 36)},0.25)`;
    g.fillRect(rnd() * 512, rnd() * 512, 2 + rnd() * 9, 2 + rnd() * 9);
  }
  g.strokeStyle = 'rgba(70,66,62,0.55)';
  g.lineWidth = 3;
  for (const q of [170, 340]) {
    g.beginPath(); g.moveTo(q, 0); g.lineTo(q, 512); g.stroke();
    g.beginPath(); g.moveTo(0, q); g.lineTo(512, q); g.stroke();
  }
  g.strokeStyle = 'rgba(80,76,70,0.35)';
  g.lineWidth = 1;
  for (let k = 0; k < 7; k++) {
    g.beginPath();
    let x = rnd() * 512, y = rnd() * 512;
    g.moveTo(x, y);
    for (let j = 0; j < 5; j++) { x += (rnd() - 0.5) * 90; y += (rnd() - 0.5) * 90; g.lineTo(x, y); }
    g.stroke();
  }
});
concreteTex.wrapS = concreteTex.wrapT = THREE.RepeatWrapping;
// cafe checkerboard — v2 (founder: the b/w version was "too high
// frequency spatially"): bigger tiles, neutral grey and off-white,
// gentle contrast
const checkerTex = makeCanvas(256, 256, (g) => {
  for (let r = 0; r < 4; r++) {
    for (let c2 = 0; c2 < 4; c2++) {
      g.fillStyle = (r + c2) % 2 ? '#9a958c' : '#ddd8cc';
      g.fillRect(c2 * 64, r * 64, 64, 64);
      g.fillStyle = (r + c2) % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
      g.fillRect(c2 * 64 + 8 * ((r * 7 + c2) % 5), r * 64 + 12, 20, 9);
    }
  }
});
checkerTex.wrapS = checkerTex.wrapT = THREE.RepeatWrapping;
// neutral-toned detail maps: material color tints them (map * color)
const woodTex = makeCanvas(256, 256, (g) => {
  g.fillStyle = '#cfcfcf';
  g.fillRect(0, 0, 256, 256);
  for (let k = 0; k < 40; k++) {
    const y = (k * 61) % 256;
    g.strokeStyle = `rgba(90,80,70,${0.06 + (k % 3) * 0.05})`;
    g.lineWidth = 1 + (k % 3);
    g.beginPath();
    g.moveTo(0, y);
    g.bezierCurveTo(80, y + 6, 170, y - 6, 256, y + 3);
    g.stroke();
  }
});
woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;
const fabricTex = makeCanvas(128, 128, (g) => {
  g.fillStyle = '#d6d6d6';
  g.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 3) {
    for (let x = 0; x < 128; x += 3) {
      const v = ((x * 7 + y * 13) % 17) / 17;
      g.fillStyle = `rgba(60,60,60,${0.05 + v * 0.1})`;
      g.fillRect(x + ((y / 3) % 2), y, 2, 2);
    }
  }
});
fabricTex.wrapS = fabricTex.wrapT = THREE.RepeatWrapping;
fabricTex.repeat.set(2, 2);
// crystal optics: a STATIC procedural cubemap with refraction mapping —
// live CubeCamera refraction would cost six extra scene renders a frame,
// which phones don't have; a tiny baked "room impression" (warm floor,
// dim walls, one bright window streak) bent through CubeRefractionMapping
// reads as glass interior for free. Glint stays on the specular highlight.
const envCube = (() => {
  const faces = [];
  for (let f = 0; f < 6; f++) {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    const grad = g.createLinearGradient(0, 0, 0, 32);
    if (f === 2) {
      grad.addColorStop(0, '#8d84a8'); // up: ceiling haze
      grad.addColorStop(1, '#6b6288');
    } else if (f === 3) {
      grad.addColorStop(0, '#7a5a40'); // down: warm floor
      grad.addColorStop(1, '#5a4130');
    } else {
      grad.addColorStop(0, '#6e6590'); // walls
      grad.addColorStop(1, '#4a4260');
    }
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    if (f === 0) {
      g.fillStyle = '#ffe7c2'; // the window streak, one face only
      g.fillRect(18, 6, 9, 14);
    }
    faces.push(c);
  }
  const t = new THREE.CubeTexture(faces);
  t.mapping = THREE.CubeRefractionMapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
})();
function crystalMat() {
  return new THREE.MeshPhongMaterial({
    color: 0xeef4ff, envMap: envCube, refractionRatio: 0.92,
    combine: THREE.MixOperation, reflectivity: 0.75,
    shininess: 160, specular: 0xffffff, transparent: true, opacity: 0.88,
  });
}
// Tiffany stained-glass shade: jewel panes with leaded lines, lit warm
const tiffanyTex = makeCanvas(128, 64, (g) => {
  const jewels = ['#c94f3f', '#3f7ac9', '#3fa060', '#d8a03a', '#8a4fc9', '#c9743f'];
  for (let p = 0; p < 8; p++) {
    g.fillStyle = jewels[p % jewels.length];
    g.fillRect(p * 16, 0, 16, 40);
    g.fillStyle = jewels[(p + 3) % jewels.length];
    g.fillRect(p * 16, 40, 16, 24);
  }
  g.strokeStyle = '#3a3430';
  g.lineWidth = 3;
  for (let p = 0; p <= 8; p++) {
    g.beginPath(); g.moveTo(p * 16, 0); g.lineTo(p * 16, 64); g.stroke();
  }
  g.beginPath(); g.moveTo(0, 40); g.lineTo(128, 40); g.stroke();
  g.strokeRect(0, 1, 128, 62);
});
tiffanyTex.wrapS = THREE.RepeatWrapping;
// soccer ball: white with black pentagon patches
const soccerTex = makeCanvas(128, 64, (g) => {
  g.fillStyle = '#eef0ee';
  g.fillRect(0, 0, 128, 64);
  g.fillStyle = '#22221f';
  for (const [px, py2, r] of [[16, 18, 9], [58, 40, 10], [98, 14, 9], [36, 54, 8], [82, 58, 8], [122, 44, 9], [4, 44, 8]]) {
    g.beginPath();
    for (let k = 0; k < 5; k++) {
      const a2 = (k / 5) * Math.PI * 2 - Math.PI / 2;
      g[k ? 'lineTo' : 'moveTo'](px + Math.cos(a2) * r, py2 + Math.sin(a2) * r);
    }
    g.closePath();
    g.fill();
  }
});
soccerTex.wrapS = THREE.RepeatWrapping;
// small deterministic canvas "paintings" keyed by body index
function artTex(i) {
  let s = (i * 2654435761) >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  return makeCanvas(128, 96, (g) => {
    // geometric polygon cubism (founder): angular shards over a ground
    g.fillStyle = `hsl(${Math.round(rnd() * 360)},38%,70%)`;
    g.fillRect(0, 0, 128, 96);
    for (let k = 0; k < 9; k++) {
      g.fillStyle = `hsl(${Math.round(rnd() * 360)},${50 + Math.round(rnd() * 30)}%,${40 + Math.round(rnd() * 30)}%)`;
      const cx4 = rnd() * 128, cy4 = rnd() * 96, r4 = 10 + rnd() * 26;
      const n4 = 3 + Math.floor(rnd() * 3);
      const a0 = rnd() * Math.PI * 2;
      g.beginPath();
      for (let v = 0; v < n4; v++) {
        const av = a0 + (v / n4) * Math.PI * 2 + rnd() * 0.6;
        g[v ? 'lineTo' : 'moveTo'](cx4 + Math.cos(av) * r4, cy4 + Math.sin(av) * r4 * 0.8);
      }
      g.closePath();
      g.fill();
      if (rnd() < 0.4) {
        g.strokeStyle = 'rgba(30,22,18,0.7)';
        g.lineWidth = 2;
        g.stroke();
      }
    }
    g.strokeStyle = '#3a2c20';
    g.lineWidth = 8;
    g.strokeRect(0, 0, 128, 96);
  });
}

// keyboard key grid: shared by laptops and the desk keyboard
const keyTex = makeCanvas(96, 40, (g) => {
  g.fillStyle = '#23212b';
  g.fillRect(0, 0, 96, 40);
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 12; k++) {
      g.fillStyle = '#3d3a48';
      g.fillRect(3 + k * 7.7 + (r % 2) * 2, 3 + r * 8, 6, 6);
    }
  }
  g.fillStyle = '#3d3a48';
  g.fillRect(28, 33, 40, 5); // spacebar
});
// a "someone was working" screen: dark editor, colored code lines
const codeTex = makeCanvas(128, 96, (g) => {
  g.fillStyle = '#141824';
  g.fillRect(0, 0, 128, 96);
  let s = 77777;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const cols = ['#7aa2f7', '#9ece6a', '#e0af68', '#bb9af7', '#7dcfff'];
  for (let y = 6; y < 92; y += 7) {
    let x = 6 + Math.floor(rnd() * 3) * 8;
    const segs = 1 + Math.floor(rnd() * 3);
    for (let k = 0; k < segs; k++) {
      const w = 10 + rnd() * 30;
      g.fillStyle = cols[Math.floor(rnd() * cols.length)];
      g.fillRect(x, y, w, 3);
      x += w + 6;
    }
  }
});
// grandfather-clock dial: cream face, brass ring, hands at ten past ten
const dialTex = makeCanvas(96, 96, (g) => {
  g.fillStyle = '#2c2018';
  g.fillRect(0, 0, 96, 96);
  g.fillStyle = '#b08d3e';
  g.beginPath(); g.arc(48, 48, 40, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#f2ead6';
  g.beginPath(); g.arc(48, 48, 35, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3a2c20';
  g.lineWidth = 2;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    g.beginPath();
    g.moveTo(48 + Math.cos(a) * 30, 48 + Math.sin(a) * 30);
    g.lineTo(48 + Math.cos(a) * 34, 48 + Math.sin(a) * 34);
    g.stroke();
  }
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(48, 48); g.lineTo(48 + 16, 48 - 12); g.stroke();
  g.beginPath(); g.moveTo(48, 48); g.lineTo(48 - 20, 48 - 15); g.stroke();
  g.fillStyle = '#3a2c20';
  g.beginPath(); g.arc(48, 48, 3, 0, Math.PI * 2); g.fill();
});

// neon sign faces: glowing strokes on near-black, by design slot k =
// round(tint*20). Twenty slots; the first five founder signs keep their
// slots (3 BAR, 7 COLD BEER, 10 martini, 13 LIVE CATS, 17 OPEN), the
// roadhouse round fills the rest.
const NEON_GLOW = [0xffb84f, 0xff6f3f, 0x5fe8d8, 0xff4fa0, 0xff6f6f, 0xff5fd0, 0x7fff7f, 0x5fd0ff, 0x5fb0ff, 0xffa040,
  0x5ff0ff, 0xff8fc8, 0x9fff5f, 0xff6f5f, 0xe8c080, 0xffe85f, 0x8fff9f, 0xffb84f, 0xffb050, 0xc080ff];
function neonTex(k) {
  return makeCanvas(256, 128, (g) => {
    g.fillStyle = 'rgba(10,8,16,0.92)';
    g.fillRect(0, 0, 256, 128);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const stroke = (col, w, draw) => {
      g.strokeStyle = col;
      g.lineWidth = w;
      g.shadowColor = col;
      g.shadowBlur = 18;
      g.beginPath();
      draw();
      g.stroke();
    };
    // glowing text: a tube-coloured stroke with a pale fill, like the BAR script
    const text = (t, x, y, font, col, pale, lw = 3) => {
      g.font = font;
      g.shadowColor = col;
      g.shadowBlur = 20;
      g.strokeStyle = pale;
      g.lineWidth = lw;
      g.strokeText(t, x, y);
      g.shadowBlur = 0;
      g.fillStyle = '#fff4e8';
      g.fillText(t, x, y);
    };
    const star = (cx, cy, r) => { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
    switch (k) {
      case 3: // BAR in hot pink script
        text('BAR', 52, 88, 'italic 700 72px Georgia, serif', '#ff4fa0', '#ff9fce');
        break;
      case 10: // martini glass, cyan, with an olive
        stroke('#5ff0ff', 5, () => {
          g.moveTo(78, 30); g.lineTo(178, 30); g.lineTo(128, 78);
          g.lineTo(128, 104); g.moveTo(104, 108); g.lineTo(152, 108);
        });
        g.shadowColor = '#9fff5f';
        g.shadowBlur = 14;
        g.fillStyle = '#c8ff9a';
        g.beginPath();
        g.arc(112, 44, 7, 0, Math.PI * 2);
        g.fill();
        break;
      case 7: // COLD BEER: icy block letters over a tilted mug
        g.font = '700 34px system-ui, sans-serif';
        g.shadowColor = '#5fd0ff';
        g.shadowBlur = 18;
        g.strokeStyle = '#a8e6ff';
        g.lineWidth = 2.5;
        g.strokeText('COLD', 24, 50);
        g.strokeText('BEER', 24, 96);
        stroke('#ffd24f', 4, () => {
          g.moveTo(158, 34); g.lineTo(158, 100); g.lineTo(216, 100);
          g.lineTo(216, 34); g.moveTo(216, 48); g.lineTo(238, 54);
          g.lineTo(238, 84); g.lineTo(216, 90);
        });
        break;
      case 13: // LIVE CATS: hot red letters with a little neon cat face
        g.font = '700 34px system-ui, sans-serif';
        g.shadowColor = '#ff5f5f';
        g.shadowBlur = 18;
        g.strokeStyle = '#ffb0a8';
        g.lineWidth = 2.5;
        g.strokeText('LIVE', 20, 50);
        g.strokeText('CATS', 20, 96);
        stroke('#ffd24f', 3.5, () => {
          g.arc(196, 66, 26, 0, Math.PI * 2);
          g.moveTo(176, 48); g.lineTo(170, 26); g.lineTo(190, 40);
          g.moveTo(216, 48); g.lineTo(222, 26); g.lineTo(202, 40);
        });
        break;
      case 0: // longhorn: skull and two sweeping horns, amber
        stroke('#ffb84f', 4.5, () => {
          g.moveTo(104, 70); g.quadraticCurveTo(60, 60, 18, 28);
          g.moveTo(152, 70); g.quadraticCurveTo(196, 60, 238, 28);
          g.moveTo(104, 70); g.lineTo(104, 100); g.quadraticCurveTo(128, 122, 152, 100); g.lineTo(152, 70);
          g.moveTo(104, 70); g.quadraticCurveTo(128, 56, 152, 70);
        });
        g.shadowColor = '#ffb84f'; g.shadowBlur = 10; g.fillStyle = '#ffd890';
        g.beginPath(); g.arc(118, 86, 4, 0, Math.PI * 2); g.arc(138, 86, 4, 0, Math.PI * 2); g.fill();
        break;
      case 1: // BBQ with a flame
        text('BBQ', 16, 96, '900 64px system-ui, sans-serif', '#ff6f3f', '#ffb090');
        stroke('#ffd24f', 4, () => {
          g.moveTo(196, 100); g.quadraticCurveTo(170, 70, 200, 44); g.quadraticCurveTo(196, 64, 212, 70);
          g.quadraticCurveTo(218, 40, 232, 30); g.quadraticCurveTo(230, 60, 244, 76); g.quadraticCurveTo(246, 104, 196, 100);
        });
        break;
      case 2: // cowboy boot, turquoise, with a star on the shaft
        stroke('#5fe8d8', 4.5, () => {
          g.moveTo(96, 18); g.lineTo(160, 18); g.lineTo(156, 70); g.lineTo(206, 92); g.lineTo(206, 108);
          g.lineTo(80, 108); g.lineTo(80, 92); g.lineTo(100, 72); g.closePath();
          g.moveTo(96, 34); g.lineTo(160, 34);
        });
        stroke('#ffe85f', 2.5, () => star(128, 52, 11));
        break;
      case 4: // lone star: red ring, blue field, white star
        stroke('#ff6f6f', 5, () => { g.arc(128, 64, 54, 0, Math.PI * 2); });
        g.shadowColor = '#8fb8ff'; g.shadowBlur = 16; g.fillStyle = 'rgba(60,90,200,0.55)';
        g.beginPath(); g.arc(128, 64, 48, 0, Math.PI * 2); g.fill();
        stroke('#ffffff', 4, () => star(128, 64, 36));
        break;
      case 5: // LIVE MUSIC with a note
        text('LIVE', 14, 54, '700 36px system-ui, sans-serif', '#ff5fd0', '#ffa8e8', 2.5);
        text('MUSIC', 14, 100, '700 36px system-ui, sans-serif', '#ff5fd0', '#ffa8e8', 2.5);
        stroke('#5ff0ff', 4, () => { g.moveTo(206, 30); g.lineTo(206, 92); g.moveTo(206, 30); g.lineTo(236, 40); g.lineTo(236, 100); g.moveTo(206, 94); g.arc(196, 94, 10, 0, Math.PI * 2); g.moveTo(246, 102); g.arc(236, 102, 10, 0, Math.PI * 2); });
        break;
      case 6: // cactus, green, under a little sun
        stroke('#7fff7f', 6, () => {
          g.moveTo(128, 112); g.lineTo(128, 30); g.moveTo(128, 76); g.lineTo(96, 76); g.lineTo(96, 46);
          g.moveTo(128, 62); g.lineTo(160, 62); g.lineTo(160, 36);
        });
        stroke('#ffe85f', 3, () => { g.arc(206, 32, 12, 0, Math.PI * 2); });
        break;
      case 8: // ICE COLD on a long arrow
        stroke('#5fb0ff', 4, () => { g.moveTo(14, 64); g.lineTo(236, 64); g.moveTo(212, 40); g.lineTo(240, 64); g.lineTo(212, 88); });
        text('ICE COLD', 26, 50, '700 30px system-ui, sans-serif', '#a8e6ff', '#d8f4ff', 2);
        break;
      case 9: // guitar, orange body, neck up to the left
        stroke('#ffa040', 4.5, () => {
          g.moveTo(170, 66); g.quadraticCurveTo(206, 36, 224, 66); g.quadraticCurveTo(236, 96, 200, 108);
          g.quadraticCurveTo(164, 112, 160, 84); g.quadraticCurveTo(150, 60, 170, 66);
          g.moveTo(168, 70); g.lineTo(40, 24); g.moveTo(44, 16); g.lineTo(60, 36);
        });
        g.shadowColor = '#ffa040'; g.shadowBlur = 8; g.fillStyle = '#ffd8a0';
        g.beginPath(); g.arc(194, 80, 8, 0, Math.PI * 2); g.fill();
        break;
      case 11: // Y'ALL in pink script
        text("Y'ALL", 30, 90, 'italic 700 66px Georgia, serif', '#ff8fc8', '#ffc0e0');
        break;
      case 12: // POOL with an eight ball
        text('POOL', 12, 92, '900 58px system-ui, sans-serif', '#9fff5f', '#d0ffa8');
        stroke('#ffffff', 3.5, () => { g.arc(210, 64, 26, 0, Math.PI * 2); });
        g.shadowBlur = 0; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(210, 64, 11, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#101018'; g.font = '700 14px system-ui, sans-serif'; g.fillText('8', 206, 69);
        break;
      case 14: // cowboy hat, tan
        stroke('#e8c080', 4.5, () => {
          g.moveTo(24, 84); g.quadraticCurveTo(128, 120, 232, 84); g.quadraticCurveTo(200, 76, 180, 70);
          g.lineTo(172, 34); g.quadraticCurveTo(128, 20, 84, 34); g.lineTo(76, 70); g.quadraticCurveTo(56, 76, 24, 84);
          g.moveTo(80, 68); g.lineTo(176, 68);
        });
        break;
      case 15: // HOWDY in yellow script
        text('HOWDY', 10, 88, 'italic 700 60px Georgia, serif', '#ffe85f', '#fff2a0');
        break;
      case 16: // horseshoe, green, ends up
        stroke('#8fff9f', 6, () => { g.arc(128, 60, 44, Math.PI * 0.85, Math.PI * 2.15); });
        g.shadowColor = '#8fff9f'; g.shadowBlur = 8; g.fillStyle = '#d0ffd8';
        for (const [x, y] of [[90, 64], [100, 36], [128, 18], [156, 36], [166, 64]]) { g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill(); }
        break;
      case 17: // OPEN in warm amber block letters
        text('OPEN', 44, 82, '700 56px system-ui, sans-serif', '#ffb84f', '#ffd08a');
        break;
      case 18: // WHISKEY over a bottle
        text('WHISKEY', 8, 56, '700 34px system-ui, sans-serif', '#ffb050', '#ffd8a0', 2.5);
        stroke('#ffb050', 3.5, () => { g.moveTo(112, 70); g.lineTo(112, 112); g.lineTo(144, 112); g.lineTo(144, 70); g.lineTo(136, 64); g.lineTo(136, 56); g.lineTo(120, 56); g.lineTo(120, 64); g.closePath(); });
        break;
      case 19: // DANCE, purple, with boots kicking
        text('DANCE', 12, 90, '900 52px system-ui, sans-serif', '#c080ff', '#e0c0ff');
        stroke('#ff8fc8', 3, () => { g.moveTo(200, 30); g.lineTo(206, 60); g.lineTo(230, 68); g.moveTo(222, 24); g.lineTo(236, 50); g.lineTo(250, 48); });
        break;
      default: // slots without a design yet: a plain amber tube ring
        stroke('#ffb84f', 5, () => { g.arc(128, 64, 40, 0, Math.PI * 2); });
    }
  });
}

// recognition meshes can register locally-animated children (fan
// blades, oscillating heads); the frame loop drives them while the
// sim keeps owning the body transform
const animParts = [];
// lit-fixture light registry (founder: lamps/sconces/chandeliers ON and
// contributing): recognition branches register candidates; the budget
// pass lights the strongest K for this device, parenting each light to
// its mesh — a toppled lamp carries its glow with it.
const pendingLights = [];
let litLights = [];
let lightsDirty = true;
// screen-space glow (founder): a soft additive billboard at every
// emitter — lights, neon, sparks. Cheap enough for phones; no bloom pass.
let glowTexCache = null;
function glowTex() {
  if (!glowTexCache) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, 'rgba(255,255,255,0.9)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.32)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    glowTexCache = new THREE.CanvasTexture(cv);
  }
  return glowTexCache;
}
function glowSprite(color, scale) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex(),
    color,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.85,
  }));
  sp.scale.set(scale, scale, 1);
  sp.layers.enable(GLOW_LAYER);
  return sp;
}
const glowSprites = []; // fixture glows that die with their fixture
function registerLight(node, color, intensity, distance) {
  if ((cfg.room | 0) === 7) return; // the tower runs its own per-floor lights
  pendingLights.push({ node, color, intensity, distance });
}
function applyLightBudget() {
  for (const l of litLights) l.parent?.remove(l);
  litLights = [];
  for (const pk of pendingLights) {
    if (!pk.node.userData.hasGlow) {
      pk.node.userData.hasGlow = true;
      const gs = glowSprite(pk.color, 0.22 + Math.min(0.25, pk.intensity * 0.06));
      gs.userData.bodyIndex = pk.node.userData.bodyIndex;
      gs.userData.wasClass = pk.node.userData.cls;
      pk.node.add(gs);
      glowSprites.push(gs);
    }
  }
  const lite = new URLSearchParams(location.search).has('lite');
  const budget = lite ? 2 : matchMedia('(pointer: coarse)').matches ? 4 : 8;
  const picks = [...pendingLights].sort((a2, b2) => b2.intensity - a2.intensity).slice(0, budget);
  for (const pk of picks) {
    const pl = new THREE.PointLight(pk.color, pk.intensity, pk.distance, 2);
    pl.userData.bodyIndex = pk.node.userData.bodyIndex;
    pl.userData.wasClass = pk.node.userData.cls;
    pl.userData.base = pk.intensity;
    // pull the light off its mounting surface toward the room center —
    // flush against a wall or ceiling, the inverse-square falloff blows
    // the surface out into a white halo (founder: "hot spotting")
    const wp = pk.node.position;
    const hl = Math.hypot(wp.x, wp.z);
    if (hl > 0.4) pl.position.set(-(wp.x / hl) * 0.28, 0.06, -(wp.z / hl) * 0.28);
    if (wp.y > 2.2) pl.position.y = -0.35; // ceiling fixtures light from below themselves
    pk.node.add(pl);
    litLights.push(pl);
  }
}
// deterministic per-body color variety within each class palette
function bodyColor(i, cls, dims, py) {
  const h = ((i * 2654435761) >>> 0) / 4294967296;
  if (cls === 3) return new THREE.Color(0xff9d45);
  if (cls === 0) return new THREE.Color(0x6b5f85);
  if (cls === 1) return new THREE.Color().setHSL(0.06 + h * 0.07, 0.42, 0.42 + h * 0.14);
  return new THREE.Color().setHSL((0.42 + h * 0.55) % 1, 0.62, 0.58);
}

let meshes = [];
// cloth patches: the sim's particle grids render as ONE fabric each
// (founder: "triangles, with meshed cross linking — one continuous
// fabric"). Particle bodies get a shared off-scene dummy; the sheet's
// vertices track them every frame.
let clothPatches = [];
let clothSet = new Set();
const clothDummy = new THREE.Object3D();
function rebuildCloths() {
  for (const cp of clothPatches) {
    scene.remove(cp.mesh);
    cp.mesh.geometry.dispose();
  }
  clothPatches = [];
  clothSet = new Set();
  const n = lk.lk_cloth_count(sim);
  for (let ci = 0; ci < n; ci++) {
    const info = lk.lk_cloth_info(sim, ci);
    const first = info >>> 8;
    const cols = (info >>> 4) & 0xf;
    const rows = info & 0xf;
    for (let k = 0; k < cols * rows; k++) clothSet.add(first + k);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cols * rows * 3), 3));
    // uv spans the sheet (u along the top row, v down it) for rooms that
    // paint their fabric (rooms/README.md `cloth`)
    const uv = new Float32Array(cols * rows * 2);
    for (let k = 0; k < cols * rows; k++) {
      uv[k * 2] = (k % cols) / (cols - 1);
      uv[k * 2 + 1] = 1 - Math.floor(k / cols) / (rows - 1);
    }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const idx = [];
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i;
        idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
      }
    }
    geo.setIndex(idx);
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 25, specular: 0x555555, side: THREE.DoubleSide })
    );
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    scene.add(mesh);
    clothPatches.push({ first, cols, rows, mesh, tinted: false });
  }
}
rebuildCloths();
// shower-curtain rings: brass tori threaded on the curtain's top edge.
// The sim slides them on the rod (prismatic) and pops them off under
// tension; either way the ring rides its particle, so the viewer just
// parks a torus slightly above each ringed particle every frame.
let ringMeshes = [];
const ringMat = new THREE.MeshPhongMaterial({ color: 0xc9a542, shininess: 110, specular: 0xfff0c0 });
function rebuildRings() {
  for (const r of ringMeshes) scene.remove(r.mesh);
  ringMeshes = [];
  const n = lk.lk_ring_count(sim);
  for (let i = 0; i < n; i++) {
    const info = lk.lk_ring_info(sim, i) >>> 0;
    const rec = info & 0x7fffffff;
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0045, 6, 12), ringMat);
    mesh.rotation.y = Math.PI / 2; // ring plane wraps the x-axis rod
    mesh.castShadow = false;
    scene.add(mesh);
    ringMeshes.push({ mesh, rec });
  }
}
rebuildRings();
function updateRings(data) {
  for (const r of ringMeshes) {
    const o = r.rec * 15;
    r.mesh.position.set(data[o + 5], data[o + 6] + 0.032, data[o + 7]);
  }
}
function updateCloths(data) {
  for (const cp of clothPatches) {
    if (!cp.tinted) {
      const tint = data[cp.first * 15 + 14];
      // a newer room may dress its own fabric; otherwise the tint is its hue
      if (!ROOM_ART[cfg.room | 0]?.cloth?.(roomKit(), cp, tint)) cp.mesh.material.color.setHSL((tint * 2.83) % 1, 0.42, 0.55);
      cp.tinted = true;
    }
    const attr = cp.mesh.geometry.attributes.position;
    const nP = cp.cols * cp.rows;
    for (let k = 0; k < nP; k++) {
      const o = (cp.first + k) * 15;
      attr.setXYZ(k, data[o + 5], data[o + 6], data[o + 7]);
    }
    attr.needsUpdate = true;
    cp.mesh.geometry.computeVertexNormals();
  }
}
let debugLook = false;
// screen shake: feedback punctuation, not camera motion — decays fast
let shake = 0;
// position-hashed radial displacement: cheap fur/fuzz/foliage. Hashing on
// position (not index) keeps UV-seam vertices together — no cracks.
function roughen(geo, amt) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const h = Math.sin(p.getX(i) * 93.9 + p.getY(i) * 47.2 + p.getZ(i) * 71.7) * 43758.55;
    const s = 1 + ((h - Math.floor(h)) * 2 - 1) * amt;
    p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s);
  }
  geo.computeVertexNormals();
  return geo;
}
const ease = (c, t, a) => c + (t - c) * a;
function eachMat(m, fn) {
  m.traverse((o) => {
    if (o.isMesh && o.material) fn(o.material);
  });
}
// Materials derive from the sim's optics: gloss (the value the laser's
// spill/glint math uses) picks the family — shiny phong, matte fabric, or
// toon wood/plastic. One source of truth for how surfaces behave.
// Liquid color bands (sim contract): tint >= 0.975 is milk-white,
// 0.94..0.975 is clear (water, gin — pale and translucent), anything
// else rides the paint hue wheel (coffee ~0.0265, wine 0.346, liquor
// bottles pour their glass tint).
function liquidStyle(mat, tint) {
  mat.userData.liquid = true; // what a thing holds is not part of it when it breaks (shards.js)
  if (tint >= 0.975) {
    mat.color.set(0xf2efe6);
  } else if (tint >= 0.94) {
    mat.color.set(0xc3dde4);
    mat.transparent = true;
    mat.opacity = 0.55;
    mat.shininess = 220;
  } else {
    mat.color.setHSL((tint * 2.83) % 1, 0.8, tint < 0.05 ? 0.3 : 0.42);
  }
}

// the active room's `look` hints (rooms/README.md); {} for rooms 0-9
function roomLook() { return ROOM_ART[cfg.room | 0]?.look ?? {}; }
// what a room-art module may use from this file (rooms/README.md)
let roomKitCache = null;
function roomKit() {
  roomKitCache ??= {
    THREE, toonMat, makeCanvas, glowSprite, liquidStyle, roughen, artTex, neonTex, bodyColor,
    woodTex, fabricTex, floorTex, concreteTex, checkerTex, ringMat, NEON_GLOW, GLOW_LAYER,
    animParts, pendingLights,
    // the named exhibit a body belongs to ({ id, name, price } from the
    // sim's tables), or null — for price tags and plaques
    exhibit: (i) => {
      const id = lk.lk_body_exhibit(sim, i);
      return id ? { id, name: exhibitName(id), price: lk.lk_exhibit_price(id) } : null;
    },
  };
  return roomKitCache;
}
function meshFor(i, shape, a, b, c, cls, py, gloss, tint, px, pz = 0) {
  const h = ((i * 2654435761) >>> 0) / 4294967296;
  const color = bodyColor(i, cls, [a, b, c], py);
  const art = ROOM_ART[cfg.room | 0];
  const body = art ? { i, shape, a, b, c, cls, px, py, pz, gloss, tint, h, color } : null;
  let m = art?.mesh?.(roomKit(), body) ?? null;
  // decorated bodies: recognized by their sim dims, built as Groups (the
  // render loop drives position/quaternion the same way)
  if (m) {
    // the room's own art claimed it
  } else if (cls === 2 && shape === 1 && a < 0.011 && gloss > 0.985) {
    // welder spark: white-hot core in an additive glow (electric gear
    // death throes; the sim bounces them, we just shine)
    m = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 6, 5),
      new THREE.MeshBasicMaterial({ color: 0xfff3c4 })
    );
    m.add(core);
    m.add(glowSprite(0xffb45f, 0.11));
    m.userData.spark = true;
    m.userData.noShadow = true;
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.2) < 0.005 && Math.abs(b - 0.2) < 0.005 && Math.abs(c - 0.2) < 0.005 && gloss < 0.08) {
    // ficus canopy tier: the sim's leafy cube renders as a lumpy green
    // sphere (dims+gloss key from add_ficus)
    m = new THREE.Group();
    const leaf = toonMat(0x3f8f45);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), leaf);
    m.add(core);
    for (const [dx, dy, dz] of [[0.14, 0.08, 0.1], [-0.13, 0.1, -0.09], [0.05, -0.12, -0.14], [-0.08, -0.06, 0.15]]) {
      const lump = new THREE.Mesh(new THREE.SphereGeometry(0.13, 9, 8), leaf);
      lump.position.set(dx, dy, dz);
      m.add(lump);
    }
  } else if (cls === 2 && shape === 1 && a < 0.011 && gloss > 0.85 && gloss < 0.95) {
    // runoff droplet: a falling bead of whatever's spilling. No glow —
    // liquid, not fire.
    m = new THREE.Group();
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 6, 5),
      new THREE.MeshPhongMaterial({ shininess: 180, specular: 0xdde8ee })
    );
    liquidStyle(bead.material, tint);
    m.add(bead);
    m.userData.noShadow = true;
  } else if (cls === 0 && shape === 0 && c < 0.004 && b > 0.01 && gloss > 0.845 && gloss < 0.875) {
    // dribble stripe: the wet run down a surface's side face, from the
    // overflow edge to wherever it lands
    m = new THREE.Group();
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, 0.002),
      new THREE.MeshPhongMaterial({ shininess: 160, specular: 0x99bbcc })
    );
    liquidStyle(stripe.material, tint);
    m.add(stripe);
    m.userData.noShadow = true;
  } else if (cls === 0 && shape === 0 && b < 0.004 && gloss > 0.7) {
    // paint decals: each sits on its own sim-assigned micro-layer so no
    // two are ever coplanar (founder-caught tearing). Puddles (0.82) and
    // paw prints (0.74) are SEPARATE reserved gloss signatures — prints
    // are a derivative system sourced from the puddle sim, and the
    // viewer never infers which is which from dims (a puddle spawns
    // print-sized and floods afterward, so any dims key eventually lies
    // — founder-caught twice).
    m = new THREE.Group();
    const paint = new THREE.MeshPhongMaterial({ shininess: 140, specular: 0x99bbcc });
    liquidStyle(paint, tint);
    if (gloss < 0.78) {
      // paw print: pad + three toes, +z pointing along the stride
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.001, 10), paint);
      pad.scale.set(0.012, 1, 0.009);
      m.add(pad);
      for (const tx of [-0.0085, 0, 0.0085]) {
        const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.001, 8), paint);
        toe.position.set(tx, 0.0002, 0.013 + (tx === 0 ? 0.003 : 0));
        m.add(toe);
      }
    } else {
      for (const [r, ox, oz, oy] of [[1, 0, 0, 0.0004], [0.62, 0.55, 0.35, 0.0002], [0.5, -0.5, -0.45, 0], [0.34, 0.2, -0.75, -0.0002]]) {
        const d = new THREE.Mesh(new THREE.CylinderGeometry(r * a, r * a, 0.001, 14), paint);
        d.position.set(ox * a, oy, oz * a);
        m.add(d);
      }
      m.userData.puddle = { a0: a };
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.03) < 0.002 && Math.abs(b - 0.055) < 0.003 && Math.abs(c - 0.03) < 0.002) {
    // martini glass: cone bowl on a stem, with a clear pour inside
    m = new THREE.Group();
    const glass = new THREE.MeshPhongMaterial({
      color: 0xdfeaf0, shininess: 200, specular: 0xffffff, transparent: true, opacity: 0.4, side: THREE.DoubleSide,
    });
    const bowl = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.045, 12, 1, true), glass);
    bowl.rotation.x = Math.PI;
    bowl.position.y = 0.033;
    m.add(bowl);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.045, 6), glass);
    stem.position.y = -0.022;
    m.add(stem);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.006, 12), glass);
    base.position.y = -0.052;
    m.add(base);
    const pour = new THREE.Mesh(
      new THREE.CircleGeometry(0.026, 12),
      new THREE.MeshPhongMaterial({ color: 0xd8ecef, shininess: 220, transparent: true, opacity: 0.7 })
    );
    pour.rotation.x = -Math.PI / 2;
    pour.position.y = 0.048;
    m.add(pour);
    m.userData.noShadow = true;
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.045) < 0.003 && Math.abs(b - 0.09) < 0.004 && Math.abs(c - 0.045) < 0.003) {
    // milk carton: white body, gabled top, a blue band
    m = new THREE.Group();
    const carton = new THREE.MeshPhongMaterial({ color: 0xf4f2ec, shininess: 30, specular: 0x445566 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.14, 0.088), carton);
    body.position.y = -0.018;
    m.add(body);
    const gableGeo = new THREE.BoxGeometry(0.088, 0.05, 0.088);
    const gp = gableGeo.attributes.position;
    for (let vi = 0; vi < gp.count; vi++) {
      if (gp.getY(vi) > 0) gp.setZ(vi, 0);
    }
    gableGeo.computeVertexNormals();
    const gable = new THREE.Mesh(gableGeo, carton);
    gable.position.y = 0.077;
    m.add(gable);
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(0.0885, 0.036, 0.0885),
      new THREE.MeshPhongMaterial({ color: 0x4a78b8, shininess: 30 })
    );
    band.position.y = -0.052;
    m.add(band);
  } else if (shape === 0 && Math.abs(a - 0.06) < 0.005 && Math.abs(b - 0.16) < 0.005 && Math.abs(c - 0.16) < 0.005) {
    // car wheel: real tire + hub + cap instead of a Duplo brick
    m = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.105, 18), toonMat(0x24222a));
    tire.rotation.z = Math.PI / 2;
    m.add(tire);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.11, 14), toonMat(0x9aa0ab));
    hub.rotation.z = Math.PI / 2;
    m.add(hub);
    for (const sx of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.115, 10), toonMat(0xd6dae2));
      cap.rotation.z = Math.PI / 2;
      cap.position.x = sx * 0.001;
      m.add(cap);
    }
  } else if (shape === 0 && Math.abs(a - 0.72) < 0.005 && Math.abs(b - 0.2) < 0.005 && Math.abs(c - 1.0) < 0.005) {
    // car body: tapered cherry shell, chrome bumpers, lights — the sim
    // collider stays the slab; this is pure viewer bodywork
    m = new THREE.Group();
    const cherry = new THREE.MeshPhongMaterial({ color: 0xc23028, shininess: 120, specular: 0xffd9cc });
    const shellGeo = new THREE.BoxGeometry(1.44, 0.4, 2.0);
    const pos = shellGeo.attributes.position;
    for (let vi = 0; vi < pos.count; vi++) {
      if (pos.getY(vi) > 0) {
        pos.setX(vi, pos.getX(vi) * 0.9);
        pos.setZ(vi, pos.getZ(vi) * 0.94);
      }
    }
    shellGeo.computeVertexNormals();
    m.add(new THREE.Mesh(shellGeo, cherry));
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.1, 1.7), toonMat(0x2c2a33));
    skirt.position.y = -0.17;
    m.add(skirt);
    const chrome = new THREE.MeshPhongMaterial({ color: 0xcfd6de, shininess: 160, specular: 0xffffff });
    for (const sz of [-1, 1]) {
      const bump = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.32, 10), chrome);
      bump.rotation.z = Math.PI / 2;
      bump.position.set(0, -0.1, sz * 1.0);
      m.add(bump);
      for (const sx of [-0.45, 0.45]) {
        const lite = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.03, 10),
          new THREE.MeshBasicMaterial({ color: sz > 0 ? 0xffe9a8 : 0xd8322a })
        );
        lite.rotation.x = Math.PI / 2;
        lite.position.set(sx, 0.02, sz * 1.005);
        m.add(lite);
      }
    }
  } else if (shape === 0 && Math.abs(a - 0.55) < 0.005 && Math.abs(b - 0.16) < 0.005 && Math.abs(c - 0.45) < 0.005) {
    // car cabin: raked glass greenhouse under a body-color roof
    m = new THREE.Group();
    const glassGeo = new THREE.BoxGeometry(1.08, 0.3, 0.9);
    const gp = glassGeo.attributes.position;
    for (let vi = 0; vi < gp.count; vi++) {
      if (gp.getY(vi) > 0) {
        gp.setX(vi, gp.getX(vi) * 0.74);
        gp.setZ(vi, gp.getZ(vi) * 0.72);
      }
    }
    glassGeo.computeVertexNormals();
    m.add(new THREE.Mesh(glassGeo, new THREE.MeshPhongMaterial({ color: 0x1b2733, shininess: 150, specular: 0xbcd6e8 })));
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.035, 0.68), new THREE.MeshPhongMaterial({ color: 0xc23028, shininess: 120, specular: 0xffd9cc }));
    roof.position.y = 0.16;
    m.add(roof);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.09) < 0.005 && Math.abs(b - 0.16) < 0.005) {
    // floor speaker: cabinet + woofer/tweeter cones on the front face
    m = new THREE.Group();
    const cab = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x3a3540));
    m.add(cab);
    for (const [r, y] of [[0.055, -0.06], [0.028, 0.06]]) {
      const cone = new THREE.Mesh(new THREE.CircleGeometry(r, 16), toonMat(0x181520));
      cone.position.set(0, y, -c - 0.002);
      cone.rotation.y = Math.PI;
      m.add(cone);
      const rim = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.008, 16), toonMat(0x6b6572));
      rim.position.set(0, y, -c - 0.003);
      rim.rotation.y = Math.PI;
      m.add(rim);
    }
  } else if (cls === 2 && a < 0.06 && b > 0.2) {
    // TV: bezel + inset glossy screen
    m = new THREE.Group();
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x2a2732));
    m.add(bezel);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(c * 1.8, b * 1.8),
      new THREE.MeshPhongMaterial({ color: 0x101a26, emissive: 0x11323e, shininess: 130, specular: 0xaaccdd })
    );
    screen.position.x = a + 0.002;
    screen.rotation.y = Math.PI / 2;
    m.add(screen);
  } else if (cls === 0 && shape === 0 && py > 2 && Math.abs(a - 0.32) < 0.01) {
    // chandelier: the sim's hub slab becomes a brass ring, arms, candles
    m = new THREE.Group();
    const brass = new THREE.MeshPhongMaterial({ color: 0xb08d3e, shininess: 90, specular: 0xffe8b0 });
    const flame = new THREE.MeshBasicMaterial({ color: 0xffd98a });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(a * 0.85, 0.022, 8, 24), brass);
    ring.rotation.x = Math.PI / 2;
    m.add(ring);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.0, 8), brass);
    stem.position.y = 0.52;
    m.add(stem);
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const ax = Math.cos(ang) * a * 0.85, az = Math.sin(ang) * a * 0.85;
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.09, 6), toonMat(0xf2ead8));
      candle.position.set(ax, 0.07, az);
      m.add(candle);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), flame);
      fl.position.set(ax, 0.13, az);
      m.add(fl);
      const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.022), crystalMat());
      drop.position.set(ax, -0.06, az);
      m.add(drop);
    }
    registerLight(m, 0xffd9a0, 4, 6);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.148) < 0.003 && Math.abs(b - 0.019) < 0.003 && Math.abs(c - 0.118) < 0.004) {
    // turntable plinth: brushed-silver deck, pitch strip, start button
    m = new THREE.Group();
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      new THREE.MeshPhongMaterial({ color: 0x9ea4ad, shininess: 70, specular: 0xdde4ee })
    );
    m.add(deck);
    const pitch = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.004, 0.05), toonMat(0x2a2730));
    pitch.position.set(0.115, b + 0.002, 0.055);
    m.add(pitch);
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.004, 8), toonMat(0xc0c6cf));
    btn.position.set(-0.12, b + 0.002, 0.095);
    m.add(btn);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.072) < 0.003 && Math.abs(b - 0.013) < 0.002) {
    // turntable platter: strobe-dotted rim, record, label, spindle
    m = new THREE.Group();
    const platter = new THREE.Mesh(
      new THREE.CylinderGeometry(a, a, b * 2, 24),
      new THREE.MeshPhongMaterial({ color: 0xb9bfc8, shininess: 80, specular: 0xe8eef8 })
    );
    m.add(platter);
    const record = new THREE.Mesh(
      new THREE.CylinderGeometry(a * 0.94, a * 0.94, 0.004, 24),
      new THREE.MeshPhongMaterial({ color: 0x17151c, shininess: 120, specular: 0x8890a0 })
    );
    record.position.y = b + 0.002;
    m.add(record);
    const label = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.3, a * 0.3, 0.005, 16), toonMat(0xd8a03a));
    label.position.y = b + 0.003;
    m.add(label);
    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.014, 8), toonMat(0xc0c6cf));
    spindle.position.y = b + 0.007;
    m.add(spindle);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.013) < 0.002 && Math.abs(c - 0.053) < 0.003) {
    // tonearm: S-arm tube, headshell, counterweight
    m = new THREE.Group();
    const armMat = new THREE.MeshPhongMaterial({ color: 0xaab0ba, shininess: 90, specular: 0xe8eef8 });
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, c * 1.8, 8), armMat);
    tube.rotation.x = Math.PI / 2;
    m.add(tube);
    const shell = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.008, 0.02), toonMat(0x2a2730));
    shell.position.set(0, -0.002, -c * 0.9);
    m.add(shell);
    const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.014, 10), armMat);
    weight.rotation.x = Math.PI / 2;
    weight.position.z = c * 0.85;
    m.add(weight);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.055) < 0.003 && Math.abs(b - 0.11) < 0.004) {
    // Tiffany lamp: bronze base + stem, stained-glass cone shade, warm glow
    m = new THREE.Group();
    const bronze = new THREE.MeshPhongMaterial({ color: 0x6e5230, shininess: 50, specular: 0xc9a86a });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.02, 12), bronze);
    base.position.y = -b + 0.01;
    m.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.1, 8), bronze);
    stem.position.y = -b + 0.07;
    m.add(stem);
    const shade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.062, 0.075, 16, 1, true),
      new THREE.MeshPhongMaterial({
        map: tiffanyTex, emissive: 0xa87848, emissiveMap: tiffanyTex,
        emissiveIntensity: 0.55, shininess: 60, specular: 0xfff0d0, side: THREE.DoubleSide,
      })
    );
    shade.position.y = b - 0.045;
    m.add(shade);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), bronze);
    finial.position.y = b - 0.004;
    m.add(finial);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.02, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffe2b0 })
    );
    glow.position.y = b - 0.06;
    m.add(glow);
    registerLight(m, 0xffc98a, 1.5, 2.8);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.0025 && Math.abs(b - 0.014) < 0.0025) {
    // game controller: body, angled grips, four face buttons, d-pad
    m = new THREE.Group();
    const shellMat = toonMat(0x2e2b36);
    const body = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 1.6), shellMat);
    m.add(body);
    for (const gx of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.02, 3, 8), shellMat);
      grip.position.set(gx * a * 0.72, 0, c * 0.45);
      grip.rotation.x = 1.1;
      grip.rotation.z = gx * 0.35;
      m.add(grip);
    }
    const btnCols = [0x58c470, 0xd8534f, 0x4f7ed8, 0xd8b04f];
    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 6, 5), new THREE.MeshBasicMaterial({ color: btnCols[k] }));
      dot.position.set(a * 0.55 + Math.cos(ang) * 0.009, b, -c * 0.25 + Math.sin(ang) * 0.009);
      m.add(dot);
    }
    const dpad = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.004, 0.014), toonMat(0x4a4655));
    dpad.position.set(-a * 0.55, b, -c * 0.25);
    m.add(dpad);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.025) < 0.002 && Math.abs(b - 0.03) < 0.002 && Math.abs(c - 0.025) < 0.002) {
    // chandelier crystal bauble: refractive glass teardrop
    m = new THREE.Group();
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.032), crystalMat());
    m.add(gem);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.72) < 0.005 && Math.abs(b - 0.2) < 0.005) {
    // car body: cherry paint, chrome bumpers, lights, grille
    m = new THREE.Group();
    const paint = new THREE.MeshPhongMaterial({ color: 0xb03028, shininess: 120, specular: 0xffd8cc });
    const chrome = new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 140, specular: 0xffffff });
    const body = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), paint);
    m.add(body);
    for (const bz of [c, -c]) {
      const bump = new THREE.Mesh(new THREE.BoxGeometry(a * 1.9, 0.05, 0.03), chrome);
      bump.position.set(0, -b + 0.06, bz + 0.012 * Math.sign(bz));
      m.add(bump);
    }
    for (const sx of [-0.45, 0.45]) {
      const head = new THREE.Mesh(new THREE.CircleGeometry(0.045, 10), new THREE.MeshBasicMaterial({ color: 0xffeebb }));
      head.position.set(sx, 0.02, c + 0.002);
      m.add(head);
      const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.04), new THREE.MeshBasicMaterial({ color: 0xc22b22 }));
      tail.rotation.y = Math.PI;
      tail.position.set(sx, 0.02, -c - 0.002);
      m.add(tail);
    }
    const grille = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.07), toonMat(0x3a3630));
    grille.position.set(0, 0.0, c + 0.001);
    m.add(grille);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.55) < 0.005 && Math.abs(b - 0.16) < 0.005 && Math.abs(c - 0.45) < 0.005) {
    // car cabin: painted roof, wrap-around glass
    m = new THREE.Group();
    const paint = new THREE.MeshPhongMaterial({ color: 0xb03028, shininess: 120, specular: 0xffd8cc });
    const cab = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), paint);
    m.add(cab);
    const glassMat = new THREE.MeshPhongMaterial({ color: 0x2b3644, shininess: 150, specular: 0xaaccee });
    for (const [w, h, x, z, ry] of [
      [a * 1.7, b * 1.5, 0, c + 0.002, 0], [a * 1.7, b * 1.5, 0, -c - 0.002, Math.PI],
      [c * 1.7, b * 1.5, a + 0.002, 0, Math.PI / 2], [c * 1.7, b * 1.5, -a - 0.002, 0, -Math.PI / 2],
    ]) {
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glassMat);
      gl.position.set(x, 0.01, z);
      gl.rotation.y = ry;
      m.add(gl);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.06) < 0.004 && Math.abs(b - 0.16) < 0.004 && Math.abs(c - 0.16) < 0.004) {
    // car wheel: rubber cylinder + hubcap, axis along x
    m = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(b, b, a * 2, 18), toonMat(0x2b2926));
    tire.rotation.z = Math.PI / 2;
    m.add(tire);
    for (const hx of [a + 0.002, -a - 0.002]) {
      const cap = new THREE.Mesh(
        new THREE.CircleGeometry(b * 0.55, 12),
        new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 120, specular: 0xffffff })
      );
      cap.rotation.y = hx > 0 ? Math.PI / 2 : -Math.PI / 2;
      cap.position.x = hx;
      m.add(cap);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.11) < 0.004 && Math.abs(b - 0.045) < 0.004) {
    // toolbox: red steel chest with a latch
    m = new THREE.Group();
    const red = new THREE.MeshPhongMaterial({ color: 0xa8322a, shininess: 60, specular: 0xddc0b8 });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), red));
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.006), toonMat(0xc8ccd4));
    latch.position.set(0, 0, -c - 0.004);
    m.add(latch);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.07) < 0.003 && Math.abs(c - 0.05) < 0.003) {
    // paint can: steel cylinder, colored lid, a drip down the side
    m = new THREE.Group();
    const canCol = new THREE.Color().setHSL(h, 0.6, 0.5);
    const tin = new THREE.Mesh(
      new THREE.CylinderGeometry(a, a, b * 2, 14),
      new THREE.MeshPhongMaterial({ color: 0x9aa0a8, shininess: 70, specular: 0xdde4ee })
    );
    m.add(tin);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.86, a * 0.86, 0.008, 14), toonMat(canCol));
    lid.position.y = b + 0.003;
    m.add(lid);
    const drip = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.05), toonMat(canCol));
    drip.position.set(0.014, b - 0.032, a + 0.002);
    m.add(drip);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.19) < 0.004 && Math.abs(b - 0.055) < 0.004) {
    // spare tire: fat torus with a hub hole
    m = new THREE.Group();
    const t = new THREE.Mesh(new THREE.TorusGeometry(a * 0.62, b * 0.95, 10, 20), toonMat(0x2b2926));
    t.rotation.x = Math.PI / 2;
    m.add(t);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.028) < 0.003 && Math.abs(b - 0.52) < 0.01 && Math.abs(c - 0.26) < 0.01) {
    // apartment door: panels + brass knob (break it down; knobs later)
    m = new THREE.Group();
    const slab = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x8a6a48, { map: woodTex }));
    m.add(slab);
    for (const py2 of [0.16, -0.2]) {
      for (const sx2 of [-1, 1]) {
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(c * 1.6, py2 > 0 ? 0.3 : 0.36), toonMat(0x76583a));
        panel.rotation.y = sx2 > 0 ? Math.PI / 2 : -Math.PI / 2;
        panel.position.set(sx2 * (a + 0.002), py2, 0);
        m.add(panel);
      }
    }
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshPhongMaterial({ color: 0xc9a227, shininess: 120, specular: 0xffe8b0 }));
    knob.position.set(a + 0.014, -0.03, c * 0.7);
    m.add(knob);
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.016) < 0.002 && Math.abs(b - 0.035) < 0.004) {
    // light switch: wall plate + rocker
    m = new THREE.Group();
    const plate = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0xe8e4da));
    m.add(plate);
    const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.02, 0.012), toonMat(0xcfc9bc));
    rocker.position.x = a + 0.004;
    m.add(rocker);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.24) < 0.008 && Math.abs(b - 0.42) < 0.01) {
    // jukebox: arch, glowing lights arc, grille
    m = new THREE.Group();
    const bodyM = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), new THREE.MeshPhongMaterial({ color: 0x5a2e22, shininess: 70, specular: 0xcc9977 }));
    m.add(bodyM);
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.98, a * 0.98, c * 1.6, 20, 1, false, 0, Math.PI), new THREE.MeshPhongMaterial({ color: 0x6a3628, shininess: 70, specular: 0xcc9977 }));
    arch.rotation.x = Math.PI / 2;
    arch.position.y = b;
    m.add(arch);
    for (let k2 = 0; k2 < 5; k2++) {
      const ang = Math.PI * (0.15 + 0.175 * k2);
      const cols = [0xff5a4a, 0xffc84a, 0x62e08a, 0x5ab8ff, 0xc98aff];
      const lt = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), new THREE.MeshBasicMaterial({ color: cols[k2] }));
      lt.position.set(Math.cos(ang) * a * 0.8, b + Math.sin(ang) * a * 0.75, -c - 0.004);
      m.add(lt);
    }
    const grille = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.4, 0.22), toonMat(0x2c2018));
    grille.rotation.y = Math.PI;
    grille.position.set(0, -0.12, -c - 0.002);
    m.add(grille);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.3, 0.12), new THREE.MeshBasicMaterial({ color: 0x3a4c66 }));
    win.rotation.y = Math.PI;
    win.position.set(0, 0.22, -c - 0.003);
    m.add(win);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.025) < 0.003 && Math.abs(b - 0.16) < 0.004 && Math.abs(c - 0.16) < 0.004) {
    // bicycle wheel: rim, tire, spokes
    m = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(b * 0.92, 0.014, 8, 22), toonMat(0x2b2926));
    rim.rotation.y = Math.PI / 2;
    m.add(rim);
    for (let k2 = 0; k2 < 5; k2++) {
      const sp2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, b * 1.7, 4), toonMat(0x9aa0a8));
      sp2.rotation.z = (k2 / 5) * Math.PI;
      m.add(sp2);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, a * 1.6, 8), toonMat(0x9aa0a8));
    hub.rotation.z = Math.PI / 2;
    m.add(hub);
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.02) < 0.003 && Math.abs(b - 0.06) < 0.008 && Math.abs(c - 0.75) < 0.02) {
    // wall-hung ladder: rails + rungs
    m = new THREE.Group();
    const railMat = toonMat(0xb08a56, { map: woodTex });
    for (const ry of [-0.05, 0.05]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, c * 2), railMat);
      rail.position.y = ry;
      m.add(rail);
    }
    for (let k2 = 0; k2 < 6; k2++) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 6), railMat);
      rung.position.z = -c + 0.12 + k2 * 0.25;
      m.add(rung);
    }
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.015) < 0.002 && Math.abs(b - 0.5) < 0.02) {
    // garden tools on the wall: rake / shovel / broom by body index
    m = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, b * 1.9, 6), toonMat(0x9a7548, { map: woodTex }));
    m.add(pole);
    const v2 = i % 3;
    if (v2 === 0) {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.14), toonMat(0x8a8f9e));
      head.position.y = -b * 0.92;
      m.add(head);
      for (let k2 = 0; k2 < 5; k2++) {
        const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.05, 4), toonMat(0x8a8f9e));
        tine.position.set(0, -b * 0.92 - 0.03, -0.06 + k2 * 0.03);
        m.add(tine);
      }
    } else if (v2 === 1) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.12, 0.09), toonMat(0x8a8f9e));
      blade.position.y = -b * 0.95;
      m.add(blade);
    } else {
      const brush = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.11), toonMat(0xc9a86a));
      brush.position.y = -b * 0.95;
      m.add(brush);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.13) < 0.004 && Math.abs(b - 0.035) < 0.004 && Math.abs(c - 0.13) < 0.004) {
    // coiled garden hose
    m = new THREE.Group();
    for (const hy2 of [-0.015, 0.012]) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(a * 0.75, 0.018, 8, 20), toonMat(0x3e7a4e));
      loop.rotation.x = Math.PI / 2;
      loop.position.y = hy2;
      m.add(loop);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.12) < 0.004 && Math.abs(b - 0.09) < 0.004 && Math.abs(c - 0.08) < 0.004) {
    // espresso machine: chrome body, group head, cups on top
    m = new THREE.Group();
    const chrome = new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 130, specular: 0xffffff });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), chrome));
    const head2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 10), toonMat(0x2b2926));
    head2.position.set(0, -b * 0.4, -c - 0.014);
    m.add(head2);
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.07, 6), chrome);
    lever.position.set(0.05, b + 0.03, 0);
    m.add(lever);
    for (const cx3 of [-0.06, -0.015, 0.035]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.009, 0.018, 8), toonMat(0xf2ead8));
      cup.position.set(cx3, b + 0.012, 0.02);
      m.add(cup);
    }
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.028) < 0.003) {
    // croissant: golden crescent
    m = new THREE.Group();
    const gold = toonMat(0xc98d3f);
    const tor = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.013, 8, 14, Math.PI * 1.4), gold);
    tor.rotation.x = Math.PI / 2;
    m.add(tor);
    for (const tx2 of [-1, 1]) {
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 5), gold);
      const ang = Math.PI * 0.7 * tx2;
      tip.position.set(Math.cos(ang) * 0.02, 0, Math.sin(ang) * 0.02);
      m.add(tip);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.09) < 0.004 && Math.abs(b - 0.018) < 0.003 && Math.abs(c - 0.018) < 0.003) {
    // baguette: golden loaf with score marks
    m = new THREE.Group();
    const loaf = new THREE.Mesh(roughen(new THREE.SphereGeometry(0.05, 12, 8), 0.05), toonMat(0xc99a52));
    loaf.scale.set(1.9, 0.42, 0.42);
    m.add(loaf);
    for (let k2 = 0; k2 < 3; k2++) {
      const score2 = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.02, 0.016), toonMat(0xf2e0b8));
      score2.rotation.y = 0.5;
      score2.position.set(-0.04 + k2 * 0.04, 0.014, 0);
      m.add(score2);
    }
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.02) < 0.003 && Math.abs(b - 0.16) < 0.004 && Math.abs(c - 0.16) < 0.004) {
    // dartboard: rings and a bullseye on both faces (either wall)
    m = new THREE.Group();
    for (const fx of [a + 0.002, -a - 0.002]) {
      const face = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), toonMat(0x2c2018));
      face.add(disc);
      const r1 = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.13, 20), toonMat(0xc94f3f));
      r1.position.z = 0.002;
      face.add(r1);
      const r2 = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.075, 20), toonMat(0x3f7ac9));
      r2.position.z = 0.002;
      face.add(r2);
      const bull = new THREE.Mesh(new THREE.CircleGeometry(0.018, 12), toonMat(0x62e08a));
      bull.position.z = 0.004;
      face.add(bull);
      // a game in progress: three darts stuck in the board
      for (const [dpx, dpy, tilt] of [[0.06, 0.03, 0.2], [-0.05, 0.09, -0.25], [0.015, -0.09, 0.1]]) {
        const dart = new THREE.Group();
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.035, 6), ringMat);
        barrel.rotation.x = Math.PI / 2;
        barrel.position.z = 0.022;
        dart.add(barrel);
        for (let k7 = 0; k7 < 3; k7++) {
          const fl3 = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.016), toonMat(k7 === 1 ? 0xe8e2d2 : 0xc94f3f, { side: THREE.DoubleSide }));
          fl3.position.z = 0.042;
          fl3.rotation.z = (k7 * Math.PI) / 3;
          dart.add(fl3);
        }
        dart.position.set(dpx, dpy, 0.004);
        dart.rotation.y = tilt;
        face.add(dart);
      }
      face.rotation.y = fx > 0 ? Math.PI / 2 : -Math.PI / 2;
      face.position.x = fx;
      m.add(face);
    }
  } else if (cls === 2 && Math.abs(a - 0.22) < 0.01 && Math.abs(b - 0.05) < 0.01) {
    // stereo: glossy slab + knobs + display strip on the front
    m = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      new THREE.MeshPhongMaterial({ color: 0x23202b, shininess: 110, specular: 0xbbccdd })
    );
    m.add(body);
    for (const kx of [-0.14, -0.08]) {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 10), toonMat(0x8a8494));
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, 0, -c - 0.004);
      m.add(knob);
    }
    const disp = new THREE.Mesh(
      new THREE.PlaneGeometry(0.12, 0.025),
      new THREE.MeshBasicMaterial({ color: 0x2fe0a8 })
    );
    disp.position.set(0.08, 0.005, -c - 0.002);
    disp.rotation.y = Math.PI;
    m.add(disp);
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.075) < 0.003) {
    // basketball: pebbled orange with black seams
    m = new THREE.Group();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(a, 16, 13), toonMat(0xd06a28));
    m.add(ball);
    for (const rx of [0, Math.PI / 2]) {
      const seam = new THREE.Mesh(new THREE.TorusGeometry(a, 0.0022, 6, 24), toonMat(0x2a231d));
      seam.rotation.x = rx;
      m.add(seam);
    }
    const seam3 = new THREE.Mesh(new THREE.TorusGeometry(a * 0.72, 0.0022, 6, 22), toonMat(0x2a231d));
    seam3.rotation.x = Math.PI / 2;
    seam3.position.y = a * 0.68;
    m.add(seam3);
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.068) < 0.003) {
    // soccer ball: white with pentagon patches
    m = new THREE.Mesh(new THREE.SphereGeometry(a, 16, 13), toonMat(0xffffff, { map: soccerTex }));
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.032) < 0.0025) {
    // tennis ball: fuzzy optic yellow
    m = new THREE.Mesh(roughen(new THREE.SphereGeometry(a, 14, 11), 0.1), toonMat(0xcfe04a));
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.021) < 0.002) {
    // golf ball: bright white, hard specular
    m = new THREE.Mesh(
      new THREE.SphereGeometry(a, 12, 10),
      new THREE.MeshPhongMaterial({ color: 0xf4f4ee, shininess: 130, specular: 0xffffff })
    );
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.016) < 0.002 && Math.abs(b - 0.48) < 0.02 && Math.abs(c - 0.035) < 0.004) {
    // leaning lawn implements: pole + rake/shovel/broom head by index
    // (dynamic cousins of the wall-rack statics — the group follows the
    // body quaternion, so the sim's spawn tilt reads as a lean for free)
    m = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, b * 1.9, 6), toonMat(0x9a7548, { map: woodTex }));
    m.add(pole);
    const v3 = i % 3;
    if (v3 === 0) {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.14), toonMat(0x8a8f9e));
      head.position.y = -b * 0.92;
      m.add(head);
      for (let k2 = 0; k2 < 5; k2++) {
        const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.05, 4), toonMat(0x8a8f9e));
        tine.position.set(0, -b * 0.92 - 0.03, -0.06 + k2 * 0.03);
        m.add(tine);
      }
    } else if (v3 === 1) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.12, 0.09), toonMat(0x8a8f9e));
      blade.position.y = -b * 0.95;
      m.add(blade);
    } else {
      const brush = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.11), toonMat(0xc9a86a));
      brush.position.y = -b * 0.95;
      m.add(brush);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.012) < 0.0015 && Math.abs(b - 0.44) < 0.02 && Math.abs(c - 0.012) < 0.0015) {
    // golf club: steel shaft, grip, angled head at the floor end
    m = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, b * 1.9, 6), toonMat(0xb8bcc4));
    m.add(shaft);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.16, 6), toonMat(0x2a2732));
    grip.position.y = b * 0.8;
    m.add(grip);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.03, 0.055), toonMat(0x8a8f9e));
    head.position.set(0, -b * 0.95, 0.02);
    head.rotation.x = 0.3;
    m.add(head);
  } else if (shape === 0 && Math.abs(a - 0.085) < 0.004 && Math.abs(b - 0.004) < 0.0015 && Math.abs(c - 0.026) < 0.003) {
    // handsaw: tapered steel blade + wooden grip
    m = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(a * 1.6, 0.004, c * 1.7), new THREE.MeshPhongMaterial({ color: 0xc4c8ce, shininess: 110, specular: 0xffffff }));
    blade.position.x = -a * 0.25;
    m.add(blade);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.014, 0.036), toonMat(0x8a5c34, { map: woodTex }));
    grip.position.set(a * 0.72, 0.004, 0);
    m.add(grip);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.24) < 0.005 && Math.abs(b - 0.07) < 0.005 && Math.abs(c - 0.3) < 0.005) {
    // riding mower deck: green enamel with a dark skirt
    m = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), new THREE.MeshPhongMaterial({ color: 0x2f7a34, shininess: 70, specular: 0xaaccaa }));
    m.add(deck);
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(a * 2.1, b * 0.8, c * 2.05), toonMat(0x24251f));
    skirt.position.y = -b * 0.7;
    m.add(skirt);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.13) < 0.004 && Math.abs(b - 0.08) < 0.004 && Math.abs(c - 0.14) < 0.004) {
    // riding mower hood: green with a grille stripe
    m = new THREE.Group();
    const hood = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), new THREE.MeshPhongMaterial({ color: 0x2f7a34, shininess: 70, specular: 0xaaccaa }));
    m.add(hood);
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.5, b * 1.1), toonMat(0xd8c93a));
    stripe.position.set(0, 0, -c - 0.002);
    stripe.rotation.y = Math.PI;
    m.add(stripe);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.055) < 0.003 && Math.abs(b - 0.21) < 0.01 && Math.abs(c - 0.055) < 0.003) {
    // golf bag: red barrel with a shoulder strap and top rim
    m = new THREE.Group();
    const bag = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.05, a * 0.95, b * 2, 12), toonMat(0xb03a34));
    m.add(bag);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(a * 0.95, 0.008, 6, 14), toonMat(0x2a2732));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = b;
    m.add(rim);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.012, b * 1.4, 0.03), toonMat(0x2a2732));
    strap.position.set(a + 0.008, 0, 0);
    strap.rotation.z = 0.12;
    m.add(strap);
  } else if (cls === 1 && shape === 0 && ((Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.11) < 0.004 && Math.abs(c - 0.11) < 0.004) || (Math.abs(a - 0.04) < 0.003 && Math.abs(b - 0.07) < 0.003 && Math.abs(c - 0.07) < 0.003) || (Math.abs(a - 0.018) < 0.002 && Math.abs(b - 0.1) < 0.004 && Math.abs(c - 0.1) < 0.004) || (Math.abs(a - 0.018) < 0.002 && Math.abs(b - 0.062) < 0.003 && Math.abs(c - 0.062) < 0.003))) {
    // riding mower / tricycle wheels: rubber cylinders with a hub
    m = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(b, b, a * 2, 14), toonMat(0x24221f));
    tire.rotation.z = Math.PI / 2;
    m.add(tire);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(b * 0.45, b * 0.45, a * 2.05, 10), toonMat(0xd8c93a));
    hub.rotation.z = Math.PI / 2;
    m.add(hub);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.06) < 0.003 && Math.abs(b - 0.012) < 0.002 && Math.abs(c - 0.06) < 0.003) {
    // riding mower steering wheel: black rim + spoke hub
    m = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(a * 0.85, 0.009, 6, 16), toonMat(0x24221f));
    rim.rotation.x = Math.PI / 2;
    m.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8), toonMat(0x24221f));
    m.add(hub);
  } else if (cls === 2 && shape === 0 && c < 0.035 && a >= 0.2 && b >= 0.14) {
    // flatscreen TV, z-thin: bezel + glossy screen facing the couch
    m = new THREE.Group();
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x2a2732));
    m.add(bezel);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(a * 1.8, b * 1.8),
      new THREE.MeshPhongMaterial({ color: 0x101a26, emissive: 0x11323e, shininess: 130, specular: 0xaaccdd })
    );
    screen.position.z = -c - 0.002;
    screen.rotation.y = Math.PI;
    m.add(screen);
  } else if (cls === 0 && shape === 0 && (cfg.room | 0) === 7 && ((Math.abs(a - 0.04) < 0.005 && Math.abs(b - 1.25) < 0.01) || (Math.abs(b - 0.55) < 0.01 && (Math.abs(c - 0.015) < 0.004 || Math.abs(a - 0.015) < 0.004)))) {
    // tower walls: every wall gets its own paint (hashed per body), so
    // each apartment reads as somebody's color choices
    m = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      toonMat(new THREE.Color().setHSL((0.04 + h * 0.96) % 1, 0.26, 0.64))
    );
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.085) < 0.004 && Math.abs(b - 0.11) < 0.006 && Math.abs(c - 0.006) < 0.0025) {
    // shower curtain strip: translucent cloth
    m = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      new THREE.MeshPhongMaterial({ color: 0xe8eef2, shininess: 40, specular: 0xccddee, transparent: true, opacity: 0.72 })
    );
    m.userData.noShadow = true;
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.035) < 0.003 && Math.abs(b - 0.04) < 0.004 && Math.abs(c - 0.035) < 0.003) {
    // toilet paper roll: white cylinder with a core
    m = new THREE.Group();
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(a, a, b * 2, 12), toonMat(0xf2f0ea));
    m.add(roll);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.4, a * 0.4, b * 2.02, 10), toonMat(0xb8a888));
    m.add(core);
  } else if (cls === 2 && shape === 0 && ((Math.abs(a - 0.14) < 0.005 && Math.abs(b - 0.18) < 0.006) || (Math.abs(a - 0.16) < 0.005 && Math.abs(b - 0.5) < 0.01)) && Math.abs(c - 0.01) < 0.004 && gloss > 0.85) {
    // the hanging mirror (and the cheval glass, 0.16x0.5): silvered glass in a gold frame, breakable
    m = new THREE.Group();
    const glassM = new THREE.Mesh(
      new THREE.BoxGeometry(a * 1.85, b * 1.85, 0.006),
      new THREE.MeshPhongMaterial({ color: 0xcfdde6, shininess: 200, specular: 0xffffff })
    );
    m.add(glassM);
    const frameM = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, 0.014), new THREE.MeshPhongMaterial({ color: 0xb08d3e, shininess: 90, specular: 0xffe8b0 }));
    frameM.position.z = 0.002;
    glassM.position.z = -0.006;
    m.add(frameM);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.21) < 0.008 && Math.abs(b - 0.21) < 0.008 && Math.abs(c - 0.06) < 0.005) {
    // oscillating fan head, full size (founder: 3-5x the old diameter):
    // double cage ring, radial guard bars, five blades, slow yaw
    m = new THREE.Group();
    const face = new THREE.Group();
    const cageMat = toonMat(0x8a8f9e);
    for (const cr of [0.195, 0.1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(cr, 0.005, 6, 24), cageMat);
      face.add(ring);
    }
    for (let k3 = 0; k3 < 6; k3++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.39, 0.004), cageMat);
      bar.rotation.z = (k3 * Math.PI) / 6;
      bar.position.z = 0.004;
      face.add(bar);
    }
    const spinner = new THREE.Group();
    for (let k2 = 0; k2 < 5; k2++) {
      const ang = (k2 * Math.PI * 2) / 5;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.005), toonMat(0xb8bcc4));
      blade.position.set(Math.cos(ang) * 0.105, Math.sin(ang) * 0.105, 0);
      blade.rotation.z = ang;
      spinner.add(blade);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.07, 10), toonMat(0x2a2732));
    hub.rotation.x = Math.PI / 2;
    face.add(hub);
    face.add(spinner);
    face.position.z = -0.035;
    m.add(face);
    animParts.push({ node: spinner, mode: 'spin', host: m });
    animParts.push({ node: face, mode: 'yaw', host: m });
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.11) < 0.005 && Math.abs(b - 0.33) < 0.015 && Math.abs(c - 0.03) < 0.006) {
    // guitar: waisted body, neck, headstock, strings
    m = new THREE.Group();
    const wood = toonMat(0xa5642c, { map: woodTex });
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.05, 18), wood);
    lower.rotation.x = Math.PI / 2;
    lower.position.y = -0.19;
    m.add(lower);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.05, 16), wood);
    upper.rotation.x = Math.PI / 2;
    upper.position.y = -0.045;
    m.add(upper);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.032, 14), toonMat(0x241a10));
    hole.position.set(0, -0.12, -0.026);
    hole.rotation.y = Math.PI;
    m.add(hole);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.34, 0.018), toonMat(0x6a4022));
    neck.position.y = 0.16;
    m.add(neck);
    const head3 = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.07, 0.016), toonMat(0x2a2732));
    head3.position.y = 0.36;
    m.add(head3);
    for (const sx2 of [-0.008, 0, 0.008]) {
      const str = new THREE.Mesh(new THREE.BoxGeometry(0.0015, 0.5, 0.0015), toonMat(0xd8dce4));
      str.position.set(sx2, 0.05, -0.027);
      m.add(str);
    }
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.32) < 0.005 && Math.abs(b - 0.42) < 0.005 && Math.abs(c - 0.28) < 0.005) {
    // stove body: enamel range with an oven door and handle
    m = new THREE.Group();
    const bodyS = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), new THREE.MeshPhongMaterial({ color: 0xd8d4cc, shininess: 70, specular: 0xccd6dd }));
    m.add(bodyS);
    const oven = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.5, b * 1.0), toonMat(0x2a2732));
    oven.position.set(0, -0.04, -c - 0.002);
    oven.rotation.y = Math.PI;
    m.add(oven);
    const handle3 = new THREE.Mesh(new THREE.BoxGeometry(a * 1.6, 0.02, 0.02), toonMat(0x8a8f9e));
    handle3.position.set(0, b * 0.55, -c - 0.02);
    m.add(handle3);
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.34) < 0.005 && Math.abs(b - 0.02) < 0.005 && Math.abs(c - 0.29) < 0.005) {
    // cooktop: dark top, four burners
    m = new THREE.Group();
    const top3 = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x2a2732));
    m.add(top3);
    for (const [bx3, bz3] of [[-0.15, -0.12], [0.15, -0.12], [-0.15, 0.12], [0.15, 0.12]]) {
      const burner = new THREE.Mesh(new THREE.CircleGeometry(0.055, 14), toonMat(0x14121a));
      burner.rotation.x = -Math.PI / 2;
      burner.position.set(bx3, b + 0.002, bz3);
      m.add(burner);
      const ring2 = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.048, 14), toonMat(0x53c8d8));
      ring2.rotation.x = -Math.PI / 2;
      ring2.position.set(bx3, b + 0.003, bz3);
      m.add(ring2);
    }
  } else if (cls === 0 && shape === 0 && Math.abs(a - 0.16) < 0.004 && Math.abs(b - 0.06) < 0.004 && Math.abs(c - 0.14) < 0.004) {
    // kitchen sink: steel basin inset with a faucet arc
    m = new THREE.Group();
    const steel = new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 120, specular: 0xffffff });
    const rim2 = new THREE.Mesh(new THREE.BoxGeometry(a * 2, 0.012, c * 2), steel);
    rim2.position.y = b;
    m.add(rim2);
    const bowl = new THREE.Mesh(new THREE.BoxGeometry(a * 1.7, 0.01, c * 1.7), toonMat(0x8a8f9e));
    bowl.position.y = b - 0.035;
    m.add(bowl);
    const spout = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 6, 12, Math.PI), steel);
    spout.position.set(0, b + 0.045, c * 0.75);
    m.add(spout);
  } else if (cls === 1 && shape === 0 && Math.abs(c - 0.015) < 0.003 && Math.abs(a - 0.35) < 0.01 && (Math.abs(b - 0.78) < 0.01 || Math.abs(b - 0.22) < 0.01) && gloss >= 0.6) {
    // fridge / freezer door: enamel slab with a long handle on the free
    // (-x) edge and a gasket line; hinged on the sim side
    m = new THREE.Group();
    const slab = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), new THREE.MeshPhongMaterial({ color: 0xeceae4, shininess: 90, specular: 0xccd6dd }));
    m.add(slab);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.02, Math.min(b * 1.4, 0.5), 0.025), new THREE.MeshPhongMaterial({ color: 0x9aa0aa, shininess: 120, specular: 0xffffff }));
    handle.position.set(-a + 0.05, 0, -c - 0.016);
    m.add(handle);
    const gasket = new THREE.Mesh(new THREE.BoxGeometry(a * 1.92, b * 1.92, 0.004), toonMat(0x4a4a52));
    gasket.position.z = c + 0.001;
    m.add(gasket);
  } else if (cls === 1 && shape === 0 && Math.abs(c - 0.012) < 0.003 && ((Math.abs(a - 0.19) < 0.01 && Math.abs(b - 0.36) < 0.01) || (Math.abs(a - 0.24) < 0.01 && Math.abs(b - 0.29) < 0.01)) && Math.abs(gloss - 0.3) < 0.05) {
    // cabinet door: wood panel with a raised field and a knob near the
    // free edge (the sim hinges it; the knob side is whichever edge is
    // farther from the hinge — guessed as the inner edge for pairs)
    m = new THREE.Group();
    const panel = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0xa08056, { map: woodTex }));
    m.add(panel);
    const field = new THREE.Mesh(new THREE.BoxGeometry(a * 1.5, b * 1.6, 0.006), toonMat(0x8c6c48, { map: woodTex }));
    field.position.z = -c - 0.002;
    m.add(field);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), new THREE.MeshPhongMaterial({ color: 0xc8b070, shininess: 100, specular: 0xffffff }));
    // left-hinged doors (free edge +x): the sink pair's left, the island
    // pair's left, the upper cabinet's left
    const leftHinged = px < -2.4 || Math.abs(px + 1.0) < 0.05 || (px > 1.2 && px < 1.6);
    knob.position.set(leftHinged ? a - 0.03 : -a + 0.03, 0, -c - 0.012);
    m.add(knob);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.032) < 0.002 && Math.abs(b - 0.055) < 0.003 && Math.abs(c - 0.032) < 0.002 && Math.abs(gloss - 0.72) < 0.02) {
    // tin can: steel cylinder with a paper label band in the sim's tint hue
    m = new THREE.Group();
    const steelC = new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 110, specular: 0xffffff });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(a, a, b * 2, 12), steelC);
    m.add(body);
    const label = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.02, a * 1.02, b * 1.5, 12, 1, true), toonMat(new THREE.Color().setHSL(tint ?? 0.5, 0.75, 0.5), { side: THREE.DoubleSide }));
    m.add(label);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.03, a * 1.03, b * 0.3, 12, 1, true), toonMat(0xf4f0e6, { side: THREE.DoubleSide }));
    m.add(stripe);
  } else if (cls === 2 && shape === 0 && ((Math.abs(a - 0.07) < 0.004 && Math.abs(b - 0.14) < 0.006 && Math.abs(c - 0.025) < 0.004) || (Math.abs(a - 0.05) < 0.004 && Math.abs(b - 0.11) < 0.006 && Math.abs(c - 0.03) < 0.004)) && Math.abs(gloss - 0.2) < 0.02) {
    // cereal / pasta box: a bright carton in the tint hue with a pale
    // label panel on the front
    m = new THREE.Group();
    const carton = new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(new THREE.Color().setHSL(tint ?? 0.5, 0.7, 0.48)));
    m.add(carton);
    const lab = new THREE.Mesh(new THREE.BoxGeometry(a * 1.3, b * 0.9, 0.004), toonMat(0xfff4dc));
    lab.position.set(0, b * 0.15, -c - 0.001);
    m.add(lab);
    const lab2 = lab.clone();
    lab2.position.z = c + 0.001;
    m.add(lab2);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.055) < 0.003 && Math.abs(b - 0.045) < 0.004 && Math.abs(c - 0.055) < 0.003 && gloss > 0.5) {
    // steel pot: cylinder, rim, handle nubs
    m = new THREE.Group();
    const steelP = new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 110, specular: 0xffffff });
    const potB = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.05, a * 0.95, b * 2, 14), steelP);
    m.add(potB);
    for (const hx4 of [-1, 1]) {
      const nub = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.01, 0.03), toonMat(0x2a2732));
      nub.position.set(hx4 * (a + 0.012), b * 0.4, 0);
      m.add(nub);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(gloss - 0.12) < 0.005) {
    // cardboard: every box the sim marks with the 0.12-gloss signature
    // reads as kraft brown with a packing-tape seam, not party pastel
    m = new THREE.Group();
    const hcard = ((i * 2654435761) >>> 0) / 4294967296;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      toonMat(new THREE.Color().setHSL(0.075 + hcard * 0.02, 0.42, 0.52 + hcard * 0.1))
    );
    m.add(box);
    const tape = new THREE.Mesh(new THREE.BoxGeometry(a * 0.36, b * 2.01, c * 2.01), toonMat(0xc2a06a));
    m.add(tape);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.027) < 0.004 && Math.abs(b - 0.078) < 0.012 && Math.abs(c - 0.027) < 0.004) {
    // liquor/wine bottle: colored glass cylinder, shoulder, neck, cap.
    // Palette keyed by body index so a packed shelf reads as a real
    // back-bar, not a row of clones; clear bottles get transparency.
    // Glass casts no shadow — 150 bottles painting hard ellipses on the
    // back wall read as a scalloped garland, measured and rejected
    m = new THREE.Group();
    m.userData.noShadow = true;
    const BOTTLE_GLASS = [0x8a4f1a, 0x2e6a38, 0x7a2530, 0x2f5a7a, 0xcfd8da, 0x4a2c12];
    const ci = ((i * 2654435761) >>> 0) % 6;
    const glassCol = BOTTLE_GLASS[ci];
    const glassMat = new THREE.MeshPhongMaterial({
      color: glassCol, shininess: 130, specular: 0xffffff,
      transparent: ci === 4, opacity: ci === 4 ? 0.55 : 1,
    });
    const body2 = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.12, a * 1.12, b * 1.44, 10), glassMat);
    body2.position.y = -b * 0.28;
    m.add(body2);
    const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, a * 1.05, b * 0.28, 10), glassMat);
    shoulder.position.y = b * 0.58;
    m.add(shoulder);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, b * 0.5, 8), glassMat);
    neck.position.y = b * 0.78;
    m.add(neck);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.012, 8), toonMat([0xd8c93a, 0xb03a34, 0x2a2732, 0xc9c2b0][((i * 7) >>> 0) % 4]));
    cap.position.y = b;
    m.add(cap);
    const label = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.13, a * 1.13, b * 0.5, 10), toonMat(ci % 2 ? 0xe8e2d0 : 0xd8cdb2));
    label.position.y = -b * 0.32;
    m.add(label);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.024) < 0.0025 && Math.abs(b - 0.045) < 0.004 && Math.abs(c - 0.024) < 0.0025) {
    // bar glass: clear tumbler (no shadow — glass)
    m = new THREE.Mesh(
      new THREE.CylinderGeometry(a * 1.1, a * 0.95, b * 2, 10),
      new THREE.MeshPhongMaterial({ color: 0xdfeaf0, shininess: 150, specular: 0xffffff, transparent: true, opacity: 0.5 })
    );
    m.userData.noShadow = true;
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.02) < 0.002 && Math.abs(b - 0.04) < 0.004 && Math.abs(c - 0.02) < 0.002) {
    // condiment squeeze bottle: ketchup red or mustard yellow by tint
    m = new THREE.Group();
    const col = tint !== undefined && tint > 0.85 ? 0xc9302a : 0xd8a622;
    const squeezeMat = new THREE.MeshPhongMaterial({ color: col, shininess: 70, specular: 0xccbbaa });
    const body3 = new THREE.Mesh(new THREE.CylinderGeometry(a * 1.05, a * 1.05, b * 1.6, 10), squeezeMat);
    body3.position.y = -b * 0.2;
    m.add(body3);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.004, a * 0.9, b * 0.5, 8), squeezeMat);
    tip.position.y = b * 0.75;
    m.add(tip);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.14) < 0.005 && Math.abs(b - 0.015) < 0.003 && Math.abs(c - 0.05) < 0.004) {
    // skateboard: kicked deck + trucks + four wheels
    m = new THREE.Group();
    const deckCol = [0xc94f3f, 0x3f7ac9][i % 2];
    const deck = new THREE.Mesh(new THREE.BoxGeometry(a * 1.9, 0.012, c * 1.9), toonMat(deckCol));
    deck.position.y = 0.006;
    m.add(deck);
    for (const kx of [-1, 1]) {
      const kick = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.01, c * 1.85), toonMat(deckCol));
      kick.position.set(kx * (a * 1.9 * 0.5 + 0.012), 0.016, 0);
      kick.rotation.z = kx * 0.45;
      m.add(kick);
    }
    for (const wx of [-a * 1.1, a * 1.1]) {
      for (const wz of [-c * 0.85, c * 0.85]) {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 8), toonMat(0xe8dfc9));
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, -0.008, wz);
        m.add(wheel);
      }
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.11) < 0.005 && Math.abs(b - 0.9) < 0.03 && Math.abs(c - 0.025) < 0.004) {
    // surfboard: squashed-sphere longboard, center stripe, tail fin
    m = new THREE.Group();
    const board = new THREE.Mesh(
      new THREE.SphereGeometry(1, 18, 12),
      new THREE.MeshPhongMaterial({ color: 0x3fb8b0, shininess: 90, specular: 0xdff2ee })
    );
    board.scale.set(a, b, c * 0.9);
    m.add(board);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(a * 0.36, b * 1.2, 0.004), toonMat(0xf2ead8));
    stripe.position.z = -c * 0.86;
    m.add(stripe);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.09, 0.05), toonMat(0x2a2732));
    fin.position.set(0, -b * 0.78, c * 1.4);
    m.add(fin);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.045) < 0.003 && Math.abs(b - 0.09) < 0.005 && Math.abs(c - 0.045) < 0.003) {
    // traffic cone: safety orange with a reflective band
    m = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(a * 0.95, b * 2, 12), toonMat(0xe06428));
    m.add(cone);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.62, a * 0.72, b * 0.4, 12), toonMat(0xf2ede0));
    band.position.y = -b * 0.15;
    m.add(band);
    const base = new THREE.Mesh(new THREE.BoxGeometry(a * 2.2, 0.012, c * 2.2), toonMat(0xd85a20));
    base.position.y = -b + 0.006;
    m.add(base);
  } else if (cls === 1 && shape === 0 && ((Math.abs(a - 0.012) < 0.0015 && Math.abs(b - 0.012) < 0.0015 && Math.abs(c - 0.16) < 0.005) || (Math.abs(a - 0.012) < 0.0015 && Math.abs(b - 0.09) < 0.004 && Math.abs(c - 0.012) < 0.0015) || (Math.abs(a - 0.07) < 0.004 && Math.abs(b - 0.01) < 0.0015 && Math.abs(c - 0.01) < 0.0015) || (Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.012) < 0.0015 && Math.abs(c - 0.045) < 0.003) || (Math.abs(a - 0.12) < 0.004 && Math.abs(b - 0.012) < 0.0015 && Math.abs(c - 0.012) < 0.0015)) && py < 0.6) {
    // tricycle frame parts: little-red-trike enamel
    m = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      new THREE.MeshPhongMaterial({ color: 0xc9302a, shininess: 100, specular: 0xffccbb })
    );
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.008) < 0.0015 && Math.abs(b - 0.6) < 0.03 && Math.abs(c - 0.008) < 0.0015) {
    // fishing rod: tapered blank + reel + grip
    m = new THREE.Group();
    const blank = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.007, b * 2, 6), toonMat(0x6a5238));
    m.add(blank);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.18, 6), toonMat(0x2a2732));
    grip.position.y = -b * 0.82;
    m.add(grip);
    const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 10), toonMat(0x8a8f9e));
    reel.rotation.z = Math.PI / 2;
    reel.position.set(0.015, -b * 0.62, 0);
    m.add(reel);
  } else if (cls === 0 && shape === 0 && gloss > 0.95 && Math.min(a, c) < 0.02 && b >= 0.1 && b <= 0.2 && Math.max(a, c) <= 0.45) {
    // NEON: glowing sign face on a near-black backing; tint picks the
    // design. DoubleSide so it reads from any camera angle.
    m = new THREE.Group();
    const along = Math.max(a, c);
    const k = Math.max(0, Math.min(19, Math.round(tint * 20)));
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(along * 2, b * 2),
      new THREE.MeshBasicMaterial({ map: neonTex(k), transparent: true, side: THREE.DoubleSide })
    );
    // face INTO the room or the text reads mirrored (screenshot-caught):
    // far wall looks -z; the right-wall sign looks -x
    face.rotation.y = c > a ? (px < 0 ? Math.PI / 2 : -Math.PI / 2) : Math.PI;
    m.add(face);
    const col = NEON_GLOW[k] ?? 0xffb84f;
    face.layers.enable(GLOW_LAYER); // the tubes themselves are the glow source
    const ng = glowSprite(col, Math.max(along * 2.6, b * 3.2));
    ng.layers.disable(GLOW_LAYER);
    m.add(ng);
    m.userData.neonSprite = ng; // hidden while the glow pass runs
    // a sign hung in the room (not on a wall) gets a pair of chains
    if (Math.abs(px) < 3.9 && Math.abs(pz) < 2.9) {
      for (const sx of [-along * 0.7, along * 0.7]) {
        const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.36, 5), toonMat(0x6a6672));
        ch.position.set(sx, b + 0.18, 0);
        m.add(ch);
      }
    }
    // the haze pass gathers signs as emitters; every third sign flickers
    m.userData.emitter = { color: new THREE.Color(col), strength: 0.9 + along * 1.5, radius: 0.9 + along };
    if (k % 3 === 1) animParts.push({ node: face, glow: ng, mode: 'flicker', seed: k * 1.7 + px });
    m.userData.noShadow = true;
  } else if (cls === 0 && shape === 0 && gloss > 0.85 && Math.min(a, c) < 0.02 && b >= 0.14 && b <= 0.5 && Math.max(a, c) >= 0.14 && Math.max(a, c) <= 0.6) {
    // window: frame, warm daylight pane, muntins — thin axis picks the
    // wall (far wall = thin z, side wall = thin x); pane is DoubleSide
    // and centered so either side of the wall reads
    m = new THREE.Group();
    const along = Math.max(a, c);
    const side2 = c > a; // thin x = side-wall window
    const wframe = new THREE.Mesh(
      side2 ? new THREE.BoxGeometry(0.02, b * 2 + 0.03, along * 2 + 0.03) : new THREE.BoxGeometry(along * 2 + 0.03, b * 2 + 0.03, 0.02),
      toonMat(0x3a2c20)
    );
    m.add(wframe);
    // panes sit just OUTSIDE the frame slab on both faces — centered
    // inside it they vanish and the window reads as a dark board
    // (screenshot-caught)
    for (const pd of [-0.014, 0.014]) {
      const pane = new THREE.Mesh(
        new THREE.PlaneGeometry(along * 1.9, b * 1.9),
        new THREE.MeshBasicMaterial({ color: 0xffe7c2, side: THREE.DoubleSide })
      );
      if (side2) pane.rotation.y = Math.PI / 2;
      pane.position.set(side2 ? pd : 0, 0, side2 ? 0 : pd);
      m.add(pane);
    }
    for (const mf of [-0.63, 0, 0.63]) {
      for (const md of [-0.016, 0.016]) {
        const mull = new THREE.Mesh(
          side2 ? new THREE.BoxGeometry(0.006, b * 1.9, 0.014) : new THREE.BoxGeometry(0.014, b * 1.9, 0.006),
          toonMat(0x3a2c20)
        );
        mull.position.set(side2 ? md : mf * along, 0, side2 ? mf * along : md);
        m.add(mull);
      }
    }
    m.userData.noShadow = true;
  } else if (cls === 0 && shape === 0 && Math.abs(b - 0.012) < 0.004 && Math.max(a, c) >= 0.2 && Math.max(a, c) <= 0.36 && Math.min(a, c) <= 0.025) {
    // blind headrail: plain valance, not a painting
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0xe8e2d2)));
  } else if (cls === 2 && shape === 0 && Math.abs(b - 0.004) < 0.0015 && Math.abs(Math.min(a, c) - 0.032) < 0.004 && Math.max(a, c) >= 0.2 && Math.max(a, c) <= 0.36) {
    // mini blind slat (either wall orientation): ivory with a soft
    // sheen and lift-cord dots at the ends of the long axis
    m = new THREE.Group();
    const slat = new THREE.Mesh(
      new THREE.BoxGeometry(a * 2, b * 2, c * 2),
      new THREE.MeshPhongMaterial({ color: 0xece6d6, shininess: 40, specular: 0x999080 })
    );
    m.add(slat);
    const along3 = Math.max(a, c);
    for (const ex of [-along3 * 0.85, along3 * 0.85]) {
      const cord = new THREE.Mesh(new THREE.BoxGeometry(0.004, b * 2 + 0.002, 0.004), toonMat(0xc9c2b0));
      cord.position.set(a > c ? ex : 0, 0, a > c ? 0 : ex);
      m.add(cord);
    }
    m.userData.noShadow = true; // ten slats of VSM shadow = noise
  } else if (cls === 0 && shape === 0 && b < 0.02 && Math.min(a, c) < 0.022 && Math.max(a, c) >= 0.36 && Math.max(a, c) <= 0.7) {
    // curtain rod / long towel rail: a brass cylinder along the long axis
    m = new THREE.Group();
    const rlen = Math.max(a, c);
    const rod2 = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, rlen * 2, 8), ringMat);
    rod2.rotation.z = a > c ? Math.PI / 2 : 0;
    if (c > a) rod2.rotation.x = Math.PI / 2;
    m.add(rod2);
    for (const ex of [-rlen, rlen]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), ringMat);
      cap.position.set(a > c ? ex : 0, 0, a > c ? 0 : ex);
      m.add(cap);
    }
    m.userData.noShadow = true;
  } else if (cls === 0 && shape === 0 && Math.abs(gloss - 0.86) < 0.005) {
    // LIT FIXTURES (reserved gloss 0.86): dims pick the style, and each
    // registers a real point light against the device budget
    m = new THREE.Group();
    const warm = 0xffd9a0;
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xfff2d8 });
    if (Math.abs(b - 0.02) < 0.008 && Math.abs(a - 0.09) < 0.01 && Math.abs(c - 0.09) < 0.01) {
      // flush ceiling dome
      const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.095, 0.018, 14), toonMat(0xcfc8ba));
      m.add(canopy);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glowMat);
      dome.position.y = -0.005;
      m.add(dome);
      registerLight(m, warm, 3, 5);
    } else if (Math.abs(b - 0.045) < 0.008 && Math.abs(Math.max(a, c) - 0.055) < 0.01) {
      // pendant: cord, cone shade, glowing bulb
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 6), toonMat(0x3a3644));
      cord.position.y = 0.29;
      m.add(cord);
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.062, 0.075, 14, 1, true), new THREE.MeshPhongMaterial({ color: 0x9a4a3a, side: THREE.DoubleSide, shininess: 60 }));
      shade.position.y = 0.02;
      m.add(shade);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), glowMat);
      bulb.position.y = -0.02;
      m.add(bulb);
      registerLight(m, warm, 2, 4);
    } else if (Math.max(a, c) > 0.3) {
      // fluorescent shop tube
      m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x8a8f98)));
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, Math.max(a, c) * 1.9, 8), new THREE.MeshBasicMaterial({ color: 0xeef4ff }));
      tube.rotation.z = a > c ? Math.PI / 2 : 0;
      if (c > a) tube.rotation.x = Math.PI / 2;
      tube.position.y = -b - 0.012;
      m.add(tube);
      registerLight(m, 0xdfe8ff, 5.5, 5.5);
    } else {
      // wall sconce: back plate + up-shade + glow
      m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x6e5230)));
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.018, 0.05, 10, 1, true), new THREE.MeshPhongMaterial({ color: 0xd9c9a8, side: THREE.DoubleSide, shininess: 40 }));
      cup.position.y = 0.045;
      m.add(cup);
      const gl2 = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), glowMat);
      gl2.position.y = 0.055;
      m.add(gl2);
      registerLight(m, warm, 1.2, 2.8);
    }
    m.userData.noShadow = true;
  } else if (cls === 1 && shape === 0 && Math.abs(b - 0.1) < 0.014 && Math.abs(a - c) < 0.005 && a >= 0.1 && a <= 0.13) {
    // floor-lamp shade (both sizes): cone shade over a glowing core
    m = new THREE.Group();
    const shade2 = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.55, a * 1.05, b * 2.1, 14, 1, true), new THREE.MeshPhongMaterial({ color: 0xe8ddc4, side: THREE.DoubleSide, shininess: 30 }));
    m.add(shade2);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff2d8 }));
    core.position.y = -0.02;
    m.add(core);
    registerLight(m, 0xffd9a0, 2.4, 3.8);
    m.userData.noShadow = true;
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.0025 && Math.abs(b - 0.09) < 0.0035 && Math.abs(c - 0.05) < 0.0025 && gloss < 0.6) {
    // table lamp: base, stem, small shade, and its own pool of light
    m = new THREE.Group();
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.02, 10), toonMat(0x6e5230));
    base2.position.y = -b + 0.01;
    m.add(base2);
    const stem2 = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.08, 8), toonMat(0x6e5230));
    stem2.position.y = -0.02;
    m.add(stem2);
    const shade3 = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.046, 0.065, 12, 1, true), new THREE.MeshPhongMaterial({ color: 0xe8ddc4, side: THREE.DoubleSide, shininess: 30 }));
    shade3.position.y = b - 0.04;
    m.add(shade3);
    const core2 = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff2d8 }));
    core2.position.y = b - 0.05;
    m.add(core2);
    registerLight(m, 0xffd9a0, 1.4, 3);
  } else if (cls === 1 && Math.abs(gloss - 0.32) < 0.01 && Math.max(a, b, c) <= 0.1) {
    // terracotta planter pieces — gloss 0.32 is reserved as the clay
    // signature (material-signature-as-identity, like cardboard)
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0xb26644)));
  } else if (cls === 2 && shape === 1 && a > 0.021 && a < 0.027 && gloss <= 0.1) {
    // dirt clod out of a planter
    m = new THREE.Group();
    const dg = new THREE.SphereGeometry(a, 8, 6);
    roughen(dg, 0.3);
    m.add(new THREE.Mesh(dg, toonMat(0x4a3626)));
  } else if (cls === 2 && shape === 1 && a > 0.024 && a < 0.028 && gloss > 0.1 && gloss < 0.25) {
    // crumpled paper out of the trash
    m = new THREE.Group();
    const pg = new THREE.SphereGeometry(a, 8, 6);
    roughen(pg, 0.45);
    m.add(new THREE.Mesh(pg, toonMat(0xe4ddca)));
  } else if (cls === 2 && shape === 1 && a > 0.026 && a < 0.03 && Math.abs(gloss - 0.35) < 0.03 && tint !== undefined && tint < 0.7) {
    // fruit: apple / orange / lime by index, with a stem
    m = new THREE.Group();
    const fcol = [0xc23b2e, 0xe08a2e, 0x8fba3c, 0xd8b13a][i % 4];
    m.add(new THREE.Mesh(new THREE.SphereGeometry(a, 12, 10), toonMat(fcol)));
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0035, 0.012, 5), toonMat(0x4a3626));
    stem.position.y = a + 0.004;
    m.add(stem);
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.038) < 0.002 && gloss > 0.9) {
    // snow globe: glass dome, white base, tiny tree inside
    m = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(a, 14, 12), crystalMat());
    m.add(dome);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.014, 12), toonMat(0x8a4a3a));
    base.position.y = -a + 0.009;
    m.add(base);
    const snow = new THREE.Mesh(new THREE.CircleGeometry(0.024, 10), toonMat(0xf4f4f8));
    snow.rotation.x = -Math.PI / 2;
    snow.position.y = -a + 0.017;
    m.add(snow);
    const tree = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.03, 7), toonMat(0x2e6b3a));
    tree.position.y = -a + 0.032;
    m.add(tree);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.014) < 0.0025 && Math.abs(b - 0.11) < 0.005 && Math.abs(c - 0.014) < 0.0025) {
    // the plant standing in a planter: trunk + leafy crown
    m = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, b * 2, 7), toonMat(0x5a4330));
    m.add(trunk);
    const leaf = toonMat(0x3e7a3a);
    for (const [lx, ly, lz, r] of [[0, b + 0.06, 0, 0.085], [0.06, b + 0.01, 0.02, 0.06], [-0.05, b + 0.03, -0.04, 0.065]]) {
      const fol = new THREE.Mesh(new THREE.SphereGeometry(r, 9, 7), leaf);
      fol.position.set(lx, ly, lz);
      m.add(fol);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.06) < 0.003 && Math.abs(b - 0.045) < 0.0035 && Math.abs(c - 0.06) < 0.003 && gloss < 0.5) {
    // hanging plant basket: pot, foliage dome, trailing vines
    m = new THREE.Group();
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.045, b * 2, 12), toonMat(0x8a4a3a));
    m.add(pot);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), toonMat(0x3e7a3a));
    dome.scale.y = 0.65;
    dome.position.y = b + 0.02;
    m.add(dome);
    const vine = toonMat(0x35683a, { side: THREE.DoubleSide });
    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2 + 0.4;
      const v = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.11), vine);
      v.position.set(Math.cos(ang) * 0.055, -0.02, Math.sin(ang) * 0.055);
      v.rotation.y = -ang;
      v.rotation.x = 0.35;
      m.add(v);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.155) < 0.004 && Math.abs(b - 0.78) < 0.012) {
    // grandfather clock case: walnut cabinet, glass door, brass columns
    m = new THREE.Group();
    const wood = new THREE.MeshPhongMaterial({ color: 0x5e4028, shininess: 55, specular: 0xc9a86a });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), wood));
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(a * 1.5, b * 1.7),
      new THREE.MeshPhongMaterial({ color: 0x1c1a22, shininess: 150, specular: 0xaabbcc, transparent: true, opacity: 0.5 })
    );
    glass.rotation.y = Math.PI;
    glass.position.z = -c - 0.002;
    m.add(glass);
    const brassCol = new THREE.MeshPhongMaterial({ color: 0xb08d3e, shininess: 90, specular: 0xffe8b0 });
    for (const ex of [-a + 0.012, a - 0.012]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, b * 2, 8), brassCol);
      col.position.set(ex, 0, -c - 0.004);
      m.add(col);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.175) < 0.004 && Math.abs(b - 0.125) < 0.005 && Math.abs(c - 0.115) < 0.005) {
    // clock hood: dial face forward, carved crown
    m = new THREE.Group();
    const wood = new THREE.MeshPhongMaterial({ color: 0x5e4028, shininess: 55, specular: 0xc9a86a });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), wood));
    const dial = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), toonMat(0xffffff, { map: dialTex }));
    dial.rotation.y = Math.PI;
    dial.position.z = -c - 0.002;
    m.add(dial);
    const crown = new THREE.Mesh(new THREE.BoxGeometry(a * 2.15, 0.02, c * 2.15), wood);
    crown.position.y = b + 0.01;
    m.add(crown);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.014) < 0.0018 && Math.abs(b - 0.05) < 0.004 && Math.abs(c - 0.014) < 0.0018 && gloss > 0.8) {
    // grandfather-clock weight: brass cylinder on a long cable
    m = new THREE.Group();
    const brassW = new THREE.MeshPhongMaterial({ color: 0xc9a542, shininess: 110, specular: 0xfff0c0 });
    const body3 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, b * 1.9, 10), brassW);
    m.add(body3);
    const capW = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), brassW);
    capW.position.y = b * 0.95;
    m.add(capW);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.26, 4), toonMat(0x3a3644));
    cable.position.y = b + 0.13;
    m.add(cable);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.012) < 0.002 && Math.abs(b - 0.19) < 0.01 && Math.abs(c - 0.012) < 0.002 && gloss > 0.7) {
    // clock pendulum: brass rod + bob, with a gentle visual sway (the
    // body itself is honest physics on its joint)
    m = new THREE.Group();
    const brassP = new THREE.MeshPhongMaterial({ color: 0xc9a542, shininess: 110, specular: 0xfff0c0 });
    const sway = new THREE.Group();
    sway.position.y = b; // pivot at the hanger point
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, b * 1.7, 6), brassP);
    rod.position.y = -b * 0.85;
    sway.add(rod);
    const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.01, 16), brassP);
    bob.rotation.x = Math.PI / 2;
    bob.position.y = -b * 1.75;
    sway.add(bob);
    m.add(sway);
    animParts.push({ node: sway, mode: 'pend' });
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.08) < 0.003 && Math.abs(c - 0.05) < 0.003 && Math.abs(gloss - 0.6) < 0.12) {
    // marble bust: plinth, shoulders, head
    m = new THREE.Group();
    const marble = new THREE.MeshPhongMaterial({ color: 0xdcd8d0, shininess: 55, specular: 0xbbc4cc });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(a * 1.9, 0.02, c * 1.9), marble);
    plinth.position.y = -b + 0.01;
    m.add(plinth);
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.014, a * 0.95, 0.06, 10), marble);
    chest.position.y = -b + 0.05;
    m.add(chest);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 9), marble);
    head.scale.set(0.85, 1.1, 0.9);
    head.position.y = b - 0.038;
    m.add(head);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.014, 5), marble);
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, b - 0.036, -0.03);
    m.add(nose);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.14) < 0.004 && Math.abs(c - 0.04) < 0.003) {
    // standing statue torso: a robed figure
    m = new THREE.Group();
    const marble = new THREE.MeshPhongMaterial({ color: 0xdcd8d0, shininess: 55, specular: 0xbbc4cc });
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.052, b * 2, 10), marble);
    m.add(robe);
    for (const ex of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.07, 3, 6), marble);
      arm.position.set(ex * 0.042, 0.03, 0);
      arm.rotation.z = ex * 0.35;
      m.add(arm);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.028) < 0.0025 && Math.abs(b - 0.032) < 0.0025 && Math.abs(c - 0.024) < 0.0025) {
    // statue head
    m = new THREE.Group();
    const marble = new THREE.MeshPhongMaterial({ color: 0xdcd8d0, shininess: 55, specular: 0xbbc4cc });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 9), marble);
    head.scale.set(0.9, 1.08, 0.85);
    m.add(head);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.14) < 0.004 && Math.abs(b - 0.008) < 0.0025 && Math.abs(c - 0.1) < 0.004) {
    // TV tray top: faux-wood with a raised lip
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x8a5c38, { map: woodTex })));
    const lipM = toonMat(0x6e4426);
    for (const [w, d, x, z] of [[a * 2, 0.008, 0, c], [a * 2, 0.008, 0, -c], [0.008, c * 2, a, 0], [0.008, c * 2, -a, 0]]) {
      const lip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.01, d), lipM);
      lip.position.set(x, b + 0.005, z);
      m.add(lip);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.012) < 0.002 && Math.abs(b - 0.205) < 0.005 && Math.abs(c - 0.09) < 0.004) {
    // TV tray legs: crossed folding tubes inside the panel volume
    m = new THREE.Group();
    const tube = new THREE.MeshPhongMaterial({ color: 0x8a8f98, shininess: 80, specular: 0xdde4ee });
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, b * 2.15, 8), tube);
      leg.rotation.x = s * 0.42;
      m.add(leg);
    }
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.115) < 0.004 && Math.abs(b - 0.009) < 0.003 && Math.abs(c - 0.078) < 0.004) {
    // open laptop base: aluminum deck, key grid, trackpad
    m = new THREE.Group();
    const alu = new THREE.MeshPhongMaterial({ color: 0x9aa0a8, shininess: 70, specular: 0xdde4ee });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), alu));
    const keys = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.7, c * 1.05), toonMat(0xffffff, { map: keyTex }));
    keys.rotation.x = -Math.PI / 2;
    keys.position.set(0, b + 0.001, 0.012);
    m.add(keys);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.032), toonMat(0x83888f));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(0, b + 0.001, -c + 0.022);
    m.add(pad);
  } else if (cls === 1 && shape === 0 && Math.abs(a - 0.115) < 0.004 && Math.abs(b - 0.072) < 0.004 && Math.abs(c - 0.007) < 0.003) {
    // open laptop screen: dark bezel, glowing code
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x2a2732)));
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(a * 1.85, b * 1.8),
      new THREE.MeshBasicMaterial({ map: codeTex })
    );
    scr.rotation.y = Math.PI;
    scr.position.z = -c - 0.001;
    m.add(scr);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.09) < 0.003 && Math.abs(b - 0.008) < 0.0025 && Math.abs(c - 0.07) < 0.003 && gloss > 0.7) {
    // closed laptop on the home desk: slim slab, glowing logo
    m = new THREE.Group();
    const alu = new THREE.MeshPhongMaterial({ color: 0x9aa0a8, shininess: 70, specular: 0xdde4ee });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), alu));
    const logo = new THREE.Mesh(new THREE.CircleGeometry(0.012, 12), new THREE.MeshBasicMaterial({ color: 0xcfe8ff }));
    logo.rotation.x = -Math.PI / 2;
    logo.position.y = b + 0.001;
    m.add(logo);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.025) < 0.003 && Math.abs(b - 0.115) < 0.005 && Math.abs(c - 0.165) < 0.005) {
    // desktop monitor: thin panel, code glow, facing into the room (+x)
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x2a2732)));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(c * 1.85, b * 1.8), new THREE.MeshBasicMaterial({ map: codeTex }));
    scr.rotation.y = Math.PI / 2;
    scr.position.x = a + 0.001;
    m.add(scr);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.055) < 0.003 && Math.abs(b - 0.16) < 0.005 && Math.abs(c - 0.14) < 0.005 && gloss < 0.6) {
    // PC tower: dark case, vent slots, power LED
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x24222c)));
    for (let k = 0; k < 4; k++) {
      const vent = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.004), toonMat(0x3a3742));
      vent.rotation.y = Math.PI;
      vent.position.set(0, -0.02 - k * 0.014, -c - 0.001);
      m.add(vent);
    }
    const led = new THREE.Mesh(new THREE.CircleGeometry(0.004, 8), new THREE.MeshBasicMaterial({ color: 0x7fd4ff }));
    led.rotation.y = Math.PI;
    led.position.set(0.03, b - 0.03, -c - 0.001);
    m.add(led);
  } else if (cls === 2 && shape === 0 && Math.abs(b - 0.006) < 0.0015 && Math.abs(Math.max(a, c) - 0.085) < 0.004 && Math.abs(Math.min(a, c) - 0.032) < 0.004) {
    // desk keyboard
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x2c2a34)));
    const keys = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(a, c) * 1.85, Math.max(a, c) * 1.9), toonMat(0xffffff, { map: keyTex }));
    keys.rotation.x = -Math.PI / 2;
    keys.rotation.z = a > c ? 0 : Math.PI / 2;
    keys.position.y = b + 0.001;
    m.add(keys);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.016) < 0.002 && Math.abs(b - 0.011) < 0.0025 && Math.abs(c - 0.026) < 0.003) {
    // mouse: rounded shell + scroll wheel
    m = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), toonMat(0x34323e));
    shell.scale.set(0.68, 0.5, 1.1);
    m.add(shell);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.004, 8), toonMat(0x83888f));
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(0, 0.009, -0.012);
    m.add(wheel);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.003 && b < 0.005 && Math.abs(c - 0.038) < 0.003) {
    // loose paper
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, 0.002, c * 2), toonMat(0xf0ecdd)));
    for (let k = 0; k < 4; k++) {
      const line = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.5, 0.003), toonMat(0xb9b2a0));
      line.rotation.x = -Math.PI / 2;
      line.position.set(0, 0.002, -c * 0.55 + k * 0.018);
      m.add(line);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.019) < 0.0018 && Math.abs(b - 0.038) < 0.003 && Math.abs(c - 0.019) < 0.0018 && gloss < 0.6) {
    // pen cup with pens leaning out
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.016, b * 2, 10), toonMat(0x4a5a8a)));
    for (const [pa, col] of [[-0.18, 0xd8534f], [0.12, 0x3a3742], [0.3, 0xd8b04f]]) {
      const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.055, 5), toonMat(col));
      pen.rotation.z = pa;
      pen.position.y = b + 0.012;
      m.add(pen);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.042) < 0.003 && Math.abs(b - 0.018) < 0.0025 && Math.abs(c - 0.058) < 0.003) {
    // corded phone base: wedge body, keypad, cradle rails
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x8a2f2a)));
    for (let r = 0; r < 4; r++) {
      for (let k = 0; k < 3; k++) {
        const btn = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.003, 0.007), toonMat(0xe8e2d2));
        btn.position.set(-0.02 + k * 0.014, b, 0.014 + r * 0.011);
        m.add(btn);
      }
    }
    for (const ex of [-0.026, 0.026]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, 0.03), toonMat(0x6e2521));
      rail.position.set(ex, b + 0.004, -0.03);
      m.add(rail);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.062) < 0.003 && Math.abs(b - 0.013) < 0.0022 && Math.abs(c - 0.02) < 0.003) {
    // phone handset: bar with rounded ear and mouth pieces
    m = new THREE.Group();
    const red = toonMat(0x8a2f2a);
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 1.4, b * 1.6, c * 1.6), red));
    for (const ex of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.SphereGeometry(0.016, 9, 7), red);
      cup.scale.y = 0.8;
      cup.position.set(ex * a * 0.78, -0.002, 0);
      m.add(cup);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.033) < 0.0025 && b < 0.006 && Math.abs(c - 0.068) < 0.003 && gloss > 0.8) {
    // mobile phone, face up and still glowing
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x1c1a22)));
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(a * 1.8, c * 1.8),
      new THREE.MeshBasicMaterial({ color: 0x3a5a8f })
    );
    scr.rotation.x = -Math.PI / 2;
    scr.position.y = b + 0.001;
    m.add(scr);
    const cam = new THREE.Mesh(new THREE.CircleGeometry(0.004, 8), toonMat(0x101018));
    cam.rotation.x = -Math.PI / 2;
    cam.position.set(0.018, b + 0.0015, -c + 0.012);
    m.add(cam);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.007) < 0.0015 && Math.abs(b - 0.007) < 0.0015 && Math.abs(c - 0.007) < 0.0015) {
    // phone cord link
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 5), toonMat(0x5e2521)));
  } else if (cls === 2 && shape === 0 && Math.abs(b - 0.0035) < 0.0012 && Math.abs(a - 0.009) < 0.002 && Math.abs(c - 0.048) < 0.004) {
    // silverware: fork / knife / spoon by index
    m = new THREE.Group();
    const steel = new THREE.MeshPhongMaterial({ color: 0xb9bfc8, shininess: 120, specular: 0xf0f4fa });
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.005, 0.055), steel);
    handle.position.z = 0.015;
    m.add(handle);
    const kind3 = i % 3;
    if (kind3 === 0) {
      for (const tx3 of [-0.006, 0, 0.006]) {
        const tine = new THREE.Mesh(new THREE.BoxGeometry(0.0028, 0.004, 0.03), steel);
        tine.position.set(tx3, 0, -0.032);
        m.add(tine);
      }
    } else if (kind3 === 1) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.003, 0.042), steel);
      blade.position.z = -0.026;
      m.add(blade);
    } else {
      const bowl2 = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), steel);
      bowl2.scale.set(1, 0.32, 1.35);
      bowl2.position.z = -0.033;
      m.add(bowl2);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.019) < 0.0018 && Math.abs(b - 0.052) < 0.003 && Math.abs(c - 0.019) < 0.0018 && gloss > 0.9) {
    // stemware: foot, stem, tulip bowl
    m = new THREE.Group();
    const glassM = new THREE.MeshPhongMaterial({
      color: 0xdfe8ee, shininess: 150, specular: 0xffffff, transparent: true, opacity: 0.45,
    });
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.004, 12), glassM);
    foot.position.y = -b + 0.002;
    m.add(foot);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0035, 0.045, 8), glassM);
    stem.position.y = -b + 0.026;
    m.add(stem);
    const bowl3 = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.009, 0.05, 12), glassM);
    bowl3.position.y = b - 0.026;
    m.add(bowl3);
    const wine2 = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.008, 0.02, 10), toonMat(0x6e1830));
    wine2.position.y = b - 0.04;
    m.add(wine2);
    m.userData.noShadow = true;
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.032) < 0.003 && Math.abs(b - 0.05) < 0.004 && Math.abs(c - 0.024) < 0.003 && gloss < 0.7) {
    // hair dryer: body barrel + nozzle + handle
    m = new THREE.Group();
    const shell = toonMat(0x8a4a8f);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.055, 10), shell);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.y = 0.02;
    m.add(barrel);
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.017, 0.025, 10), toonMat(0x3a3742));
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.set(-0.038, 0.02, 0);
    m.add(nozzle);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.05, 8), shell);
    grip.rotation.x = 0.25;
    grip.position.set(0.012, -0.022, 0.004);
    m.add(grip);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.014) < 0.0018 && Math.abs(b - 0.026) < 0.0025 && Math.abs(c - 0.014) < 0.0018 && gloss > 0.8) {
    // perfume bottle: tinted glass + gold cap + atomizer bulb
    m = new THREE.Group();
    const scent = new THREE.MeshPhongMaterial({
      color: [0xd8a0b8, 0xa8c8e0, 0xd8cc90][i % 3], shininess: 140, specular: 0xffffff, transparent: true, opacity: 0.7,
    });
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 1.6, c * 2), scent));
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.012, 8), ringMat);
    cap.position.y = b - 0.005;
    m.add(cap);
    if (i % 2 === 0) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.007, 7, 6), toonMat(0xc45a6a));
      bulb.position.set(0.014, b - 0.004, 0);
      m.add(bulb);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.045) < 0.003 && Math.abs(b - 0.028) < 0.0025 && Math.abs(c - 0.032) < 0.003 && gloss < 0.6) {
    // tissue box with a tissue puffing out
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0x7aa8b8)));
    const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.014), toonMat(0x4a7484));
    slot.rotation.x = -Math.PI / 2;
    slot.position.y = b + 0.001;
    m.add(slot);
    const puff = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 0.028), toonMat(0xf4f2ea, { side: THREE.DoubleSide }));
    puff.rotation.x = -0.5;
    puff.rotation.y = 0.4;
    puff.position.y = b + 0.016;
    m.add(puff);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.006) < 0.0015 && Math.abs(c - 0.032) < 0.003 && gloss > 0.8) {
    // hand mirror: glass disc in a frame, stub handle
    m = new THREE.Group();
    const frame = toonMat(0x8a6a4a);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 14), frame);
    back.position.x = -0.012;
    m.add(back);
    const glass = new THREE.Mesh(
      new THREE.CircleGeometry(0.025, 14),
      new THREE.MeshPhongMaterial({ color: 0xc8d4dc, shininess: 160, specular: 0xffffff })
    );
    glass.rotation.x = -Math.PI / 2;
    glass.position.set(-0.012, 0.006, 0);
    m.add(glass);
    const hndl = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.04, 8), frame);
    hndl.rotation.z = Math.PI / 2;
    hndl.position.x = 0.032;
    m.add(hndl);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.014) < 0.0018 && Math.abs(b - 0.012) < 0.0025 && Math.abs(c - 0.045) < 0.003 && gloss < 0.6) {
    // hairbrush: paddle + bristle pad + handle
    m = new THREE.Group();
    const body2 = toonMat(0x6a4a8f);
    const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.01, 0.05), body2);
    paddle.position.z = -0.014;
    m.add(paddle);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.008, 0.044), toonMat(0x2c2a34));
    pad.position.set(0, 0.008, -0.014);
    m.add(pad);
    const hndl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.007, 0.036, 8), body2);
    hndl2.rotation.x = Math.PI / 2;
    hndl2.position.z = 0.026;
    m.add(hndl2);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.018) < 0.0015 && Math.abs(b - 0.038) < 0.003 && Math.abs(c - 0.018) < 0.0015 && gloss > 0.8) {
    // mouthwash: blue liquid bottle, white cap
    m = new THREE.Group();
    const liquid = new THREE.MeshPhongMaterial({ color: 0x3a9ac8, shininess: 130, specular: 0xdff4ff, transparent: true, opacity: 0.85 });
    m.add(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, b * 1.7, 10), liquid));
    const cap2 = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.014, 8), toonMat(0xf0ece0));
    cap2.position.y = b - 0.007;
    m.add(cap2);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.026) < 0.0025 && Math.abs(b - 0.008) < 0.002 && Math.abs(c - 0.011) < 0.002) {
    // toothpaste tube: white body, colored cap, crimped end
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 1.8, b * 1.6, c * 1.8), toonMat(0xf0ece0)));
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.6, 0.006), toonMat(0xc0392b));
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.y = b * 0.82;
    m.add(stripe);
    const cap3 = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.01, 8), toonMat(0x3a7ac8));
    cap3.rotation.z = Math.PI / 2;
    cap3.position.x = a - 0.002;
    m.add(cap3);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.05) < 0.003 && Math.abs(b - 0.004) < 0.0012 && Math.abs(c - 0.065) < 0.003) {
    // magazine: glossy cover art
    m = new THREE.Group();
    m.add(new THREE.Mesh(new THREE.BoxGeometry(a * 2, b * 2, c * 2), toonMat(0xe8e2d4)));
    const cover = new THREE.Mesh(new THREE.PlaneGeometry(a * 1.9, c * 1.9), new THREE.MeshPhongMaterial({ map: artTex(i), shininess: 90, specular: 0x888888 }));
    cover.rotation.x = -Math.PI / 2;
    cover.position.y = b + 0.001;
    m.add(cover);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.032) < 0.0025 && Math.abs(b - 0.032) < 0.0025 && Math.abs(c - 0.06) < 0.004 && gloss <= 0.1) {
    // rolled towel: cylinder along z with a visible roll seam
    m = new THREE.Group();
    const tcol = new THREE.Color().setHSL(((tint ?? 0.9) * 2.83) % 1, 0.4, 0.6);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(a, a, c * 2, 12), toonMat(tcol));
    roll.rotation.x = Math.PI / 2;
    m.add(roll);
    const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.008, c * 2), toonMat(tcol.clone().multiplyScalar(0.8)));
    seam.rotation.x = Math.PI / 2;
    seam.position.set(0.006, a + 0.0005, 0);
    seam.rotation.z = 0.2;
    m.add(seam);
  } else if (cls === 2 && shape === 0 && Math.abs(a - 0.035) < 0.0025 && Math.abs(b - 0.045) < 0.002 && Math.abs(c - 0.035) < 0.0025 && gloss >= 0.5) {
    // mug: cylinder + handle — every mug in every room upgrades at once
    m = new THREE.Group();
    const mcol = new THREE.Color().setHSL(((i * 2654435761) >>> 0) / 4294967296, 0.45, 0.55);
    const cup2 = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.03, b * 2, 12), toonMat(mcol));
    m.add(cup2);
    const hnd = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.005, 6, 10, Math.PI), toonMat(mcol));
    hnd.position.set(0.036, 0.004, 0);
    hnd.rotation.z = -Math.PI / 2;
    m.add(hnd);
  } else if (cls === 2 && shape === 0 && Math.abs(a - c) < 0.002 && a >= 0.04 && a <= 0.085 && b >= 0.006 && b <= 0.016 && gloss >= 0.6) {
    // the plate family: any squat square ceramic/steel reads as a disc
    // with a rim (kitchen stacks, TV-tray dinner, the trash-can lid)
    m = new THREE.Group();
    const pcol = tint !== undefined && tint < 0.7 ? 0xb9bfc8 : 0xeceae4;
    const pmat = new THREE.MeshPhongMaterial({ color: pcol, shininess: 85, specular: 0xccd6dd });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(a, a * 0.7, b * 2, 18), pmat);
    m.add(disc);
    const well = new THREE.Mesh(new THREE.CylinderGeometry(a * 0.62, a * 0.62, 0.002, 16), toonMat(0xd8d4c8));
    well.position.y = b;
    m.add(well);
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.035) < 0.002 && gloss > 0.8) {
    // billiard ball: white cue ball or a solid color with a rack dot
    m = new THREE.Group();
    const isCue = tint > 0.93;
    const bcol = isCue ? 0xf2efe6 : new THREE.Color().setHSL((tint * 2.83) % 1, 0.75, 0.42);
    m.add(new THREE.Mesh(new THREE.SphereGeometry(a, 14, 12), new THREE.MeshPhongMaterial({ color: bcol, shininess: 140, specular: 0xffffff })));
    if (!isCue) {
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.009, 8), toonMat(0xf2efe6));
      dot.position.z = a + 0.001;
      m.add(dot);
    }
  } else if (cls === 2 && shape === 0 && Math.abs(Math.max(a, b, c) - 0.22) < 0.01 && Math.abs(Math.min(a, b, c) - 0.015) < 0.003 && [a, b, c].filter((d5) => Math.abs(d5 - 0.015) < 0.003).length === 2) {
    // pool cue: tapered shaft, dark butt wrap, white ferrule and tip
    m = new THREE.Group();
    const clen = Math.max(a, b, c);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.013, clen * 2, 8), toonMat(0xb5854a, { map: woodTex }));
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.0135, 0.014, clen * 0.55, 8), toonMat(0x3a3644));
    wrap.position.y = -clen * 0.7;
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.006, 0.014, 8), toonMat(0xe8e2d2));
    tip.position.y = clen - 0.005;
    const grp = new THREE.Group();
    grp.add(shaft); grp.add(wrap); grp.add(tip);
    if (c >= Math.max(a, b)) grp.rotation.x = Math.PI / 2;
    else if (a >= Math.max(b, c)) grp.rotation.z = Math.PI / 2;
    m.add(grp);
  } else if (cls === 2 && shape === 0 && Math.abs(Math.max(a, b, c) - 0.045) < 0.004 && Math.min(a, b, c) < 0.009) {
    // dart: needle, brass barrel, three flights
    m = new THREE.Group();
    const dgrp = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.04, 8), ringMat);
    dgrp.add(barrel);
    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 0.0022, 0.03, 6), new THREE.MeshPhongMaterial({ color: 0xc8ccd4, shininess: 130, specular: 0xffffff }));
    needle.position.y = 0.034;
    dgrp.add(needle);
    for (let k6 = 0; k6 < 3; k6++) {
      const fl2 = new THREE.Mesh(new THREE.PlaneGeometry(0.014, 0.02), toonMat([0xc94f3f, 0xe8e2d2, 0xc94f3f][k6], { side: THREE.DoubleSide }));
      fl2.position.y = -0.026;
      fl2.rotation.y = (k6 * Math.PI) / 3;
      dgrp.add(fl2);
    }
    dgrp.rotation.x = Math.PI / 2; // long axis = z in the sim body
    m.add(dgrp);
  } else if (cls === 2 && shape === 1 && Math.abs(a - 0.09) < 0.004) {
    // r 0.09 spheres split by gloss: the mansion globe vs the beach ball
    m = new THREE.Group();
    if (gloss < 0.45) {
      const sea = new THREE.Mesh(new THREE.SphereGeometry(a, 16, 13), toonMat(0x3a6a9a));
      m.add(sea);
      for (const [ly, lz, s] of [[0.35, 0.2, 0.045], [-0.25, -0.3, 0.055], [0.1, -0.55, 0.035]]) {
        const land = new THREE.Mesh(new THREE.SphereGeometry(a * 1.005, 8, 6), toonMat(0x5a9a4e));
        land.scale.set(0.6, 0.5, 0.6);
        land.position.set(s, ly * a, lz * a);
        m.add(land);
      }
    } else {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(a, 18, 14), toonMat(0xf2ede0));
      m.add(ball);
      for (let k2 = 0; k2 < 3; k2++) {
        const panel = new THREE.Mesh(new THREE.SphereGeometry(a * 1.004, 18, 14, (k2 * 2 * Math.PI) / 3, Math.PI / 3), toonMat([0xc94f3f, 0x3f7ac9, 0xd8a622][k2]));
        m.add(panel);
      }
    }
  }
  if (m) {
    m.userData.bodyIndex = i;
    m.userData.cls = cls;
    const noShadow = m.userData.noShadow === true;
    m.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = !noShadow;
        o.receiveShadow = true;
      }
    });
    scene.add(m);
    return m;
  }
  let geo;
  const fuzzy = cls === 2 && shape === 1 && gloss <= 0.1;
  // A brittle prop no art recognized is drawn as the solid the sim will
  // break it as (its break plan: a turned profile, a disc), not as its
  // collision box — a vase the solver holds as a box is still a vase, and
  // its shards are cut from this.
  const plan = cls === 2 && shape === 0 ? breakShape(i) : null;
  if (plan && plan.form === 2) geo = turnedGeometry(plan, a, b, c);
  else if (plan && plan.form === 1 && plan.round) {
    const [r, h2] = plan.axis === 0 ? [Math.max(b, c), a] : plan.axis === 1 ? [Math.max(a, c), b] : [Math.max(a, b), c];
    geo = new THREE.CylinderGeometry(r, r, h2 * 2, 20);
    if (plan.axis === 0) geo.rotateZ(Math.PI / 2);
    else if (plan.axis === 2) geo.rotateX(Math.PI / 2);
  } else if (shape === 1) geo = new THREE.SphereGeometry(a, fuzzy ? 18 : 14, fuzzy ? 14 : 12);
  else if (shape === 2) geo = new THREE.CapsuleGeometry(b, a * 2, 4, 10);
  else geo = new THREE.BoxGeometry(a * 2, b * 2, c * 2);
  if (fuzzy) roughen(geo, 0.14); // yarn, plush toys, foliage
  let mat = art?.material?.(roomKit(), body) ?? null;
  const painting = cls === 0 && (a < 0.025 || c < 0.025) && Math.max(a, b, c) < 0.6 && py > 0.9;
  const book =
    cls === 2 && shape === 0 && gloss < 0.4 && b >= 0.06 && b <= 0.12 &&
    Math.min(a, c) <= 0.035 && Math.max(a, c) <= 0.07;
  if (mat) {
    // the room's own art dressed it (floor, walls, plain props)
  } else if (cls === 0 && a > 2 && b < 0.2) {
    // the floor slab: wood by default, concrete in the garage,
    // checkerboard in the cafe
    const fr2 = cfg.room | 0;
    mat = toonMat(0xffffff, { map: fr2 === 5 ? concreteTex : fr2 === 9 ? checkerTex : floorTex });
  } else if (painting) {
    mat = toonMat(0xffffff, { map: artTex(i) });
  } else if (book) {
    // book spines: deep saturated library colors
    mat = toonMat(new THREE.Color().setHSL(h, 0.55, 0.34 + ((i * 7) % 5) * 0.035));
  } else if (cls === 1 && gloss >= 0.6) {
    // porcelain fixtures (tub, toilet, sink, fridge)
    mat = new THREE.MeshPhongMaterial({
      color: 0xeceae4, shininess: 90, specular: 0xccd6dd,
    });
  } else if (cls === 0 && gloss >= 0.55) {
    // marble / stone (pillars, counter tops)
    mat = new THREE.MeshPhongMaterial({
      color: 0xd8d4cc, shininess: 60, specular: 0xbbc4cc,
    });
  } else if (cls === 0 && gloss >= 0.15 && b < 1.2) {
    mat = toonMat(0xa08056, { map: woodTex }); // built-ins: counters, shelves, steps
  } else if (cls !== 0 && gloss >= 0.5) {
    mat = new THREE.MeshPhongMaterial({
      color, shininess: 20 + gloss * 100, specular: 0xbbccdd,
    });
  } else if (cls !== 0 && gloss <= 0.1) {
    // soft furniture reads its hue from the sim tint: one upholstery
    // library, thirty-six differently dressed apartments (and every
    // older couch inherits a color too)
    const fabCol = tint !== undefined
      ? new THREE.Color().setHSL((tint * 2.83) % 1, 0.42, 0.46)
      : color;
    mat = fuzzy ? toonMat(fabCol) : toonMat(fabCol, { map: fabricTex });
  } else if (cls === 1) {
    mat = toonMat(color, { map: woodTex });
  } else {
    mat = toonMat(color);
  }
  if (plan && plan.form === 2 && plan.hollow && mat.side !== THREE.DoubleSide) {
    mat = mat.clone(); // open at the lip: the inside shows
    mat.side = THREE.DoubleSide;
  }
  m = new THREE.Mesh(geo, mat);
  m.castShadow = cls !== 0;
  // tall thin statics (walls, partitions) neither cast nor receive:
  // VSM at grazing incidence paints variance blobs on big flat walls
  // (founder's bathroom shimmer), and nothing casts onto them anyway
  m.receiveShadow = !(cls === 0 && b >= 0.8 && Math.min(a, c) <= 0.35);
  scene.add(m);
  return m;
}

// --- what the sim says a brittle thing is --------------------------------------
// lk_break_shape: the body's break plan (core/src/fracture.rs): form 0 a
// block, 1 a pane (thin along `axis`; `round` a disc), 2 turned about
// `axis` to `profile` ([radius, height from the centre] in metres, rising).
function breakShape(i) {
  if (!lk.lk_break_shape) return null;
  const len = lk.lk_break_shape_len(sim, i);
  if (!len) return null;
  const f = new Float32Array(lk.memory.buffer, lk.lk_break_shape(sim, i), len);
  const profile = [];
  for (let k = 0; k < (f[5] | 0); k++) profile.push([f[6 + 2 * k], f[7 + 2 * k]]);
  return { form: f[0] | 0, axis: f[1] | 0, hollow: !!f[2], round: !!f[3], wall: f[4], profile };
}
// the profile turned, inside the body's box: a hollow thing is open at the
// lip and closed at the foot, a solid one closed at both
function turnedGeometry(plan, a, b, c) {
  const pts = plan.profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.0004), y));
  if (plan.profile[0][0] > 0.001) pts.unshift(new THREE.Vector2(0.0004, plan.profile[0][1]));
  const last = plan.profile[plan.profile.length - 1];
  if (!plan.hollow && last[0] > 0.001) pts.push(new THREE.Vector2(0.0004, last[1]));
  const h = [a, b, c];
  const [u, v] = plan.axis === 0 ? [1, 2] : plan.axis === 1 ? [0, 2] : [0, 1];
  const r = Math.max(h[u], h[v]);
  const geo = new THREE.LatheGeometry(pts, r > 0.05 ? 20 : 14);
  geo.scale(h[u] / r, 1, h[v] / r);
  if (plan.axis === 0) geo.rotateZ(-Math.PI / 2);
  else if (plan.axis === 2) geo.rotateX(Math.PI / 2);
  return geo;
}

// --- pieces of broken things ---------------------------------------------------
// The sim says which body a piece came from (its ROOT, however many breaks
// ago) and the planes that cut it; shards.js cuts the root's own art by
// them. The root's mesh is still in `meshes` after it breaks (hidden), so
// it is there to cut from, whichever room drew it and however many ticks
// the sim ran between two frames.
const shardRestMat = toonMat(0xffffff, { vertexColors: true, side: THREE.DoubleSide });
const shardCaps = new Map();
function shardCapMat(hex) {
  let m = shardCaps.get(hex);
  if (!m) {
    m = toonMat(hex, { side: THREE.DoubleSide });
    shardCaps.set(hex, m);
  }
  return m;
}
// what shows where a thing is broken: the green of a glass edge, biscuit
// under a glaze, the dark inside of a screen, stone's own paler stone
function shardInterior(root, pd) {
  const snd = root.userData.snd || {};
  if (snd.electric && pd.pane) return 0x2b2e33;
  if (root.userData.voice === 'stone') return 0xd3cec4;
  if (snd.mat === 'glass') return 0xb9dccf;
  if (snd.mat === 'ceramic') return 0xe9dfd0;
  let c = null;
  root.traverse((n) => {
    if (!c && n.isMesh && n.material && n.material.color) c = n.material.color;
  });
  return (c ? c.clone() : new THREE.Color(0x999999)).lerp(new THREE.Color(0xe8e0d2), 0.45).getHex();
}
function pieceMesh(i, data, o) {
  if (!lk.lk_piece) return null;
  const len = lk.lk_piece_len(sim, i);
  if (!len) return null;
  const pd = parsePiece(new Float32Array(lk.memory.buffer, lk.lk_piece(sim, i), len));
  const root = meshes[pd.root];
  let m = null;
  if (root && root !== clothDummy && root.userData.half) {
    m = cutPiece(root, pd, {
      half: root.userData.half, interior: shardInterior(root, pd), dead: !!root.userData.snd?.electric,
      capMat: shardCapMat, restMat: shardRestMat, extent: 2 * Math.max(data[o + 2], data[o + 3], data[o + 4]), shadowMin: 0.08,
    })
      // a cell with none of the art in it is drawn as nothing, not as a crate
      ?? new THREE.Group();
    m.userData.cut = true;
    m.userData.parentColored = true;
    if (root.userData.voice) m.userData.voice = root.userData.voice;
  } else {
    // no art to cut (the root was never drawn): the collider's hull, in
    // the root's colour — the root's, not the parent's, which may be a
    // piece that was born and broken between two frames and never drawn
    let c = null;
    root?.traverse?.((n) => {
      if (!c && n.isMesh && n.material && n.material.color && !n.userData.tag) c = n.material.color;
    });
    m = new THREE.Mesh(hullGeometry(pd), toonMat(c ?? bodyColor(pd.root, 2, [data[o + 2], data[o + 3], data[o + 4]], data[o + 6])));
    m.castShadow = m.receiveShadow = true;
    m.userData.cut = true;
    m.userData.parentColored = true;
  }
  m.userData.bodyIndex = i;
  m.userData.cls = 2;
  m.userData.piece = { root: pd.root, gen: pd.gen, hollow: pd.hollow, pane: pd.pane, planes: pd.planes.length / 4 };
  scene.add(m);
  return m;
}

// --- render-side room dressing (no collision, pure decor) ------------------
let decor = null;
let lightOverlays = []; // per-zone darkness boxes (apartments)
let floorLights = []; // per-floor switchable point lights (apartments)
function buildDecor(hx, hz, kind) {
  if (decor) scene.remove(decor);
  decor = new THREE.Group();
  const trimMat = toonMat(0x4a3a55);
  for (const [x, z, w, d] of [
    [0, hz - 0.025, hx * 2 + 0.1, 0.05],
    [hx - 0.025, 0, 0.05, hz * 2 - 0.05],
    [-hx + 0.025, 0, 0.05, hz * 2 - 0.05],
  ]) {
    const bb = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), trimMat);
    bb.position.set(x, 0.07, z);
    decor.add(bb);
  }
  // front edge of the diorama floor slab: make the cut look intentional
  const lip = new THREE.Mesh(new THREE.BoxGeometry(hx * 2 + 0.1, 0.06, 0.05), trimMat);
  lip.position.set(0, 0.03, -hz + 0.005);
  decor.add(lip);
  if (kind <= 1) {
    // window high on the left wall, over the sun's shoulder
    const win = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 1.25), toonMat(0x3a2c20));
    win.add(frame);
    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 0.8),
      new THREE.MeshBasicMaterial({ color: 0xffe7c2 })
    );
    pane.rotation.y = Math.PI / 2;
    pane.position.x = 0.035;
    win.add(pane);
    for (const mz of [-0.19, 0.19]) {
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.85, 0.05), toonMat(0x3a2c20));
      mull.position.set(0.01, 0, mz);
      win.add(mull);
    }
    win.position.set(-hx - 0.02, 2.05, 0.6);
    decor.add(win);
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.15, 28), toonMat(0x7a4258));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.006, 0.2);
    rug.receiveShadow = true;
    decor.add(rug);
  }
  if (kind === 4) {
    // grand runner up the mansion stairs
    const run = new THREE.Mesh(new THREE.PlaneGeometry(1.2, hz * 1.1), toonMat(0x8a3a4a));
    run.rotation.x = -Math.PI / 2;
    run.position.set(0, 0.007, -hz * 0.4 + 1.2);
    run.receiveShadow = true;
    decor.add(run);
  }
  if (kind === 2) {
    const mat = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55), toonMat(0x9ab8c8));
    mat.rotation.x = -Math.PI / 2;
    mat.position.set(-1.35, 0.006, 0.55);
    mat.receiveShadow = true;
    decor.add(mat);
  }
  if (kind === 5) {
    // roll-up garage door filling the far wall: panels, seams, handle
    const door = new THREE.Group();
    const slab = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.2), toonMat(0xb8b4ac));
    slab.rotation.y = Math.PI;
    door.add(slab);
    for (let k = 0; k < 4; k++) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.03, 0.01), toonMat(0x8a867e));
      seam.position.set(0, -0.83 + k * 0.55, -0.012);
      door.add(seam);
    }
    for (const wx of [-1.2, -0.4, 0.4, 1.2]) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.22), new THREE.MeshBasicMaterial({ color: 0x394050 }));
      win.rotation.y = Math.PI;
      win.position.set(wx, 0.72, -0.014);
      door.add(win);
    }
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.03), toonMat(0x6b6760));
    handle.position.set(0, -0.9, -0.02);
    door.add(handle);
    door.position.set(0.6, 1.12, hz - 0.005);
    decor.add(door);
    // old oil stain where the car drips
    const oil = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 20),
      new THREE.MeshBasicMaterial({ color: 0x2c2a28, transparent: true, opacity: 0.35 })
    );
    oil.rotation.x = -Math.PI / 2;
    oil.scale.y = 0.7;
    oil.position.set(1.5, 0.005, 0.55);
    decor.add(oil);
    // pegboard over the workbench with painted-on tools
    const peg = new THREE.Group();
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.8), toonMat(0x8a6f4d));
    board.rotation.y = Math.PI;
    peg.add(board);
    const toolMat = new THREE.MeshBasicMaterial({ color: 0x4a4640 });
    for (const [tx, w, h] of [[-0.55, 0.05, 0.4], [-0.32, 0.1, 0.28], [-0.05, 0.05, 0.45], [0.24, 0.14, 0.2], [0.52, 0.06, 0.34]]) {
      const t = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toolMat);
      t.rotation.y = Math.PI;
      t.position.set(tx, -0.05, -0.01);
      peg.add(t);
    }
    peg.position.set(-2.6, 1.35, hz - 0.005);
    decor.add(peg);
  }
  if (kind === 7) {
    // the tower: nine floors of darkness overlays, windows, sconces, and
    // exit signs over each stairwell doorway
    lightOverlays = [];
    const FLOORS = 9;
    const PITCH = 2.6;
    const exitTex = makeCanvas(64, 24, (g) => {
      g.fillStyle = '#0c2a14';
      g.fillRect(0, 0, 64, 24);
      g.fillStyle = '#6cf2a0';
      g.font = 'bold 15px system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('EXIT', 32, 13);
    });
    for (let f = 0; f < FLOORS; f++) {
      const fy = f * PITCH;
      // darkness: a smoked box swallows a floor whose lights are off
      // (toggled by cat-swat on the wall switches; polled each frame)
      const ov = new THREE.Mesh(
        new THREE.BoxGeometry(hx * 2 - 0.12, 2.5, 3.86),
        new THREE.MeshBasicMaterial({ color: 0x05040a, transparent: true, opacity: 0.62, depthWrite: false })
      );
      ov.position.set(0, fy + 1.27, -0.425);
      ov.renderOrder = 5;
      ov.visible = false;
      decor.add(ov);
      lightOverlays.push(ov);
      // windows: two on the far wall, one on each side wall; some lit
      // warm, some night-slate — an occupied building, not a grid
      const winSpots = [
        [-5.0, fy + 1.55, hz - 0.05, 0],
        [5.0, fy + 1.55, hz - 0.05, 0],
        [-hx + 0.05, fy + 1.55, -0.8, 1],
        [hx - 0.05, fy + 1.55, -0.8, 2],
      ];
      for (let w = 0; w < winSpots.length; w++) {
        const [wx, wy, wz, side] = winSpots[w];
        const win = new THREE.Group();
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.94, 0.04), toonMat(0x3a2c20));
        win.add(frame);
        const lit = (f * 3 + w * 2 + f) % 3 !== 0;
        const pane = new THREE.Mesh(
          new THREE.PlaneGeometry(0.6, 0.8),
          new THREE.MeshBasicMaterial({ color: lit ? 0xffe0a8 : 0x2a3a4e })
        );
        pane.position.z = 0.026;
        win.add(pane);
        for (const my of [-0.2, 0.2]) {
          const mull = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.012), toonMat(0x3a2c20));
          mull.position.set(0, my, 0.027);
          win.add(mull);
        }
        if (side === 0) win.rotation.y = Math.PI;
        if (side === 1) win.rotation.y = Math.PI / 2;
        if (side === 2) win.rotation.y = -Math.PI / 2;
        win.position.set(wx, wy, wz);
        decor.add(win);
      }
      // hallway sconces flanking the stair strip on the far wall
      for (const sx of [-1.2, 1.2]) {
        const shade = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.028, 0.09, 10, 1, true),
          new THREE.MeshPhongMaterial({ color: 0x6a5a40, shininess: 50, specular: 0xffe8b0, side: THREE.DoubleSide })
        );
        shade.position.set(sx, fy + 1.95, hz - 0.06);
        decor.add(shade);
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffdf9a }));
        glow.position.set(sx, fy + 1.99, hz - 0.06);
        decor.add(glow);
      }
      // a rug per cell: color says whose home this is
      for (let c2 = 0; c2 < 4; c2++) {
        const rug = new THREE.Mesh(
          new THREE.CircleGeometry(0.62, 22),
          toonMat(new THREE.Color().setHSL(((f * 4 + c2) * 0.083 + 0.02) % 1, 0.38, 0.42))
        );
        rug.rotation.x = -Math.PI / 2;
        rug.position.set(-5.4 + 3.6 * c2, fy + 0.008, 0.35);
        rug.receiveShadow = true;
        decor.add(rug);
      }
      // exit sign on the departure stairwell's back wall, visible down
      // the open bay from the front
      const gx = (f % 2 === 0 ? -1 : 1) * 7.65;
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.09, 0.03),
        new THREE.MeshBasicMaterial({ color: 0xffffff, map: exitTex })
      );
      sign.position.set(gx, fy + 1.5, hz - 0.07);
      decor.add(sign);
    }
    // interior light: one warm shadowless point per floor, wired to that
    // floor's switch zone — a cat swatting the lights out actually takes
    // the light with it. Founder direction for scale: replace N dynamic
    // lights with a Minecraft-style volume light map (one texture sample
    // per fragment) once cell counts climb further.
    floorLights = [];
    for (let f = 0; f < FLOORS; f++) {
      const fl = new THREE.PointLight(0xffd9a8, 0.6, 5.5);
      fl.position.set(0, f * PITCH + 1.7, -0.4);
      decor.add(fl);
      floorLights.push(fl);
    }
  } else {
    lightOverlays = [];
    floorLights = [];
  }
  if (kind === 8) {
    // the bar: neon sign, pendant lamps over the counter, a dartboard
    const neon = new THREE.Group();
    const tube = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.02, 8, 24), new THREE.MeshBasicMaterial({ color: 0xff4fa0 }));
    neon.add(tube);
    const tube2 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.015, 8, 20), new THREE.MeshBasicMaterial({ color: 0x53e0d8 }));
    neon.add(tube2);
    neon.position.set(-1.4, 3.18, hz - 0.03); // above the top back-bar tier
    decor.add(neon);
    for (const px of [-2.4, -1.4, -0.4]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.4, 6), toonMat(0x2a2530));
      cord.position.set(px, 2.8, 2.35);
      decor.add(cord);
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.11, 0.1, 12, 1, true), new THREE.MeshPhongMaterial({ color: 0x2f5a3e, shininess: 60, specular: 0x9adfb0, side: THREE.DoubleSide }));
      shade.position.set(px, 2.06, 2.35);
      decor.add(shade);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe2a8 }));
      bulb.position.set(px, 2.02, 2.35);
      decor.add(bulb);
    }
    const board = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), toonMat(0x2c2018));
    board.add(disc);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.09, 20), toonMat(0xc94f3f));
    ring.position.z = 0.002;
    board.add(ring);
    const bull = new THREE.Mesh(new THREE.CircleGeometry(0.02, 12), toonMat(0x62e08a));
    bull.position.z = 0.004;
    board.add(bull);
    board.rotation.y = -Math.PI / 2;
    board.position.set(hx - 0.02, 1.7, -1.2);
    decor.add(board);
  }
  if (kind === 9) {
    // striped awning over the counter, string lights, window boxes
    const awn = new THREE.Group();
    const canvas9 = makeCanvas(128, 32, (g) => {
      for (let k2 = 0; k2 < 8; k2++) {
        g.fillStyle = k2 % 2 ? '#f2ead8' : '#b03040';
        g.fillRect(k2 * 16, 0, 16, 32);
      }
    });
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.55), toonMat(0xffffff, { map: canvas9, side: THREE.DoubleSide }));
    cloth.rotation.x = Math.PI - 0.5;
    cloth.position.set(-1.1, 1.62, hz - 0.35);
    decor.add(cloth);
    const hem = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 0.02), toonMat(0xb03040));
    hem.position.set(-1.1, 1.48, hz - 0.6);
    decor.add(hem);
    for (let k2 = 0; k2 < 9; k2++) {
      const bx = -hx + 0.5 + (k2 * (hx * 2 - 1)) / 8;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 6, 5),
        new THREE.MeshBasicMaterial({ color: k2 % 2 ? 0xffe2a8 : 0xffc9de })
      );
      bulb.position.set(bx, 2.35 - Math.sin((k2 / 8) * Math.PI) * 0.12, hz - 0.15);
      decor.add(bulb);
    }
    for (const wx2 of [-hx + 0.02, hx - 0.02]) {
      const box9 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.7), toonMat(0x6a4a30, { map: woodTex }));
      box9.position.set(wx2, 1.0, 0.6);
      decor.add(box9);
      for (let k2 = 0; k2 < 4; k2++) {
        const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), toonMat([0xd85a6a, 0xe8b04a, 0xd85a6a, 0x9a6ac9][k2]));
        bloom.position.set(wx2, 1.06, 0.32 + k2 * 0.18);
        decor.add(bloom);
      }
    }
  }
  // a newer room's own dressing (windows, signage, track lights...)
  ROOM_ART[kind]?.decor?.(roomKit(), decor, hx, hz);
  scene.add(decor);
}

// --- the cats: render-side bodies (physics stays capsules) -----------------
const catViews = new Map(); // body index -> {group, legs, tailSegs, mats, prev, facing}
// cat v2: the shared glb loads once, on demand; each cat gets a skinned
// clone that replaces its blob while the setting says v2
let catRigs = new Map(); // sculpt number -> its loaded source (one, or the mix's several)
let catRigRequested = '';
function requestCatRig() {
  if (catRigRequested === cfg.catver) return;
  const want = (catRigRequested = cfg.catver);
  catRigs = new Map(); // rigs already built keep their model; new cats get the new one
  for (const variant of catVariants(want)) {
    CatRig.source(variant).then((g) => {
      if (catRigRequested !== want) return; // the setting moved on while this loaded
      // v7 comes in body types, polygonized on first use: do the ones this
      // room will need now, at load, not as each cat first appears
      // (a body per KIND on the cast: a lone Le Chonk's is the chonk's)
      if (g.forBuild) for (const kind of new Set(castKinds())) g.forBuild(kindLook(kind).build);
      catRigs.set(variant, g);
    }).catch((e) => console.error('cat rig load failed', e));
  }
}
// sim brain state (+ ambient act) -> v2 pose table name; null = locomote
function v2Pose(st, act, crouch) {
  if (st === 3) return 'windup';
  if (st === 4) return 'pounce';
  if (st === 9) return 'swat';
  if (st === 6) return 'sit';
  if (crouch) return 'crouch';
  if (st === 0) return [null, 'groom', 'loaf', null, 'stretch'][act] ?? (act === 0 ? 'sit' : null);
  return null;
}
// What a cat looks like is its KIND first (coat, body, size: the table is
// catrig.js's KIND_LOOKS, shared with the cat lab) and its ordinal second
// (which of the kind's coats).
// TEST HARNESS ONLY: ?kinds=0,2,3,1 draws cat k as that kind. The look
// alone: the sim still plays whatever its roster says, so this is for
// seeing a kind's look before the sim has the kind, and for nothing else.
const KINDS_AS = new URLSearchParams(location.search).get('kinds')?.split(',').map((v) => parseInt(v, 10)) ?? null;
// the sim's collider scale for a kind, when the wasm has one (0: it does not say)
const kindSize = (kind) => (lk.lk_kind_stat ? lk.lk_kind_stat(kind, 5) : 0);
function buildCat(k) {
  const kind = KINDS_AS && KINDS_AS[k] >= 0 ? KINDS_AS[k] : lk.lk_cat_kind(sim, k);
  const look = CatRig.kindLook(kind, k);
  const view = { k, kind: look.kind, legs: [], tailSegs: [], prev: null, facing: 0, coat: look.hex };
  const g = new THREE.Group();
  const fur = toonMat(view.coat);
  const dark = toonMat(look.hexDark);
  const white = toonMat(0xfff4e6);
  const body = new THREE.Mesh(roughen(new THREE.SphereGeometry(0.115, 20, 16), 0.05), fur);
  body.scale.set(1.05, 0.92, 1.5);
  body.position.y = 0.02;
  g.add(body);
  view.body = body;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), white);
  chest.position.set(0, -0.03, 0.13);
  g.add(chest);
  const head = new THREE.Mesh(roughen(new THREE.SphereGeometry(0.088, 16, 12), 0.045), fur);
  head.position.set(0, 0.11, 0.2);
  g.add(head);
  view.head = head;
  // whiskers: six thin white slivers off the muzzle
  for (const sx of [-1, 1]) {
    for (const [ang, dy] of [[0.25, 0.005], [0, 0], [-0.22, -0.006]]) {
      const wh = new THREE.Mesh(
        new THREE.BoxGeometry(0.085, 0.0018, 0.0018),
        new THREE.MeshBasicMaterial({ color: 0xf5efe4 })
      );
      wh.position.set(0.055 * sx, 0.08 + dy, 0.27);
      wh.rotation.z = ang * sx;
      wh.rotation.y = -0.5 * sx;
      g.add(wh);
    }
  }
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), white);
  muzzle.position.set(0, 0.085, 0.265);
  g.add(muzzle);
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), toonMat(0x27221c));
    eye.position.set(0.04 * sx, 0.14, 0.272);
    g.add(eye);
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.075, 4), dark);
    ear.position.set(0.053 * sx, 0.2, 0.185);
    ear.rotation.z = -0.25 * sx;
    g.add(ear);
  }
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 0.035), dark);
    leg.position.set(0.065 * sx, -0.12, 0.11 * sz);
    leg.userData.phase = sz > 0 ? (sx > 0 ? 0 : Math.PI) : (sx > 0 ? Math.PI : 0);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), white);
    paw.position.y = -0.07;
    leg.add(paw);
    g.add(leg);
    view.legs.push(leg);
  }
  const tail = new THREE.Group();
  for (let s = 0; s < 4; s++) {
    const seg = new THREE.Mesh(
      roughen(new THREE.SphereGeometry(0.026 - s * 0.003, 10, 8), 0.09),
      s === 3 ? dark : fur
    );
    tail.add(seg);
    view.tailSegs.push(seg);
  }
  tail.position.set(0, 0.08, -0.17);
  g.add(tail);
  view.mats = [fur, dark];
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  scene.add(g);
  view.group = g;
  // per-cat debug gear: eye->dot LOS line + a floating state tag
  view.losGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  view.los = new THREE.Line(view.losGeo, new THREE.LineBasicMaterial({ color: 0x44ff66 }));
  view.los.visible = false;
  scene.add(view.los);
  view.tag = document.createElement('div');
  view.tag.className = 'cattag';
  view.tag.style.marginTop = `${-k * 15}px`; // clustered cats stack, not overprint
  document.getElementById('tags').appendChild(view.tag);
  // the blob is one sculpt: a kind is that sculpt made wide, slim or small,
  // and stood on the floor (the blob's paws reach 0.214 under its middle;
  // the floor is the bottom of the sim's capsule, 0.24 under)
  const size = kindSize(view.kind);
  g.scale.fromArray(look.wide).multiplyScalar(size > 0 && size !== 1 ? size / look.size : 1);
  view.lift = 0.214 * g.scale.y - 0.24 * (size > 0 ? size : 1);
  return view;
}

// --- the jump up: which part of it a cat is in ------------------------------
// 0 not jumping · 1 gathering · 2 rising · 3 over the top (paws past the
// ledge, coming forward to land) · 4 fell short, dropping back · 5 landed
// (the settle: the viewer's own, the sim has no such phase).
// Two sources, kept apart. The sim says, when the wasm has lk_cat_jump
// (jumpSignal). An older wasm does not, and the same phases are read off
// what the viewer already has for each cat (jumpGuess). Touch-down is read
// off the motion either way.
const JUMP_POSE = [null, 'gather', 'rise', 'overtop', 'fellshort', 'land'];
function jumpSignal(k) {
  if (!lk.lk_cat_jump) return null;
  return { ph: lk.lk_cat_jump(sim, k), rise: lk.lk_cat_jump_rise ? lk.lk_cat_jump_rise(sim, k) : 0 };
}
// j: the cat's jump record (ph: the phase it was in; vy, fwd, dfwd: metres
// a second up, along the launch, and the change in that; age: ticks since
// the launch). Brain state 3 is the windup, 4 the pounce.
function jumpGuess(j, st) {
  if (st === 3) {
    // decided when the windup starts, as the sim decides it: a dot more
    // than 0.35 m over the paws is jumped at, not lunged at
    if (j.lastSt !== 3) j.up = j.dotRise > 0.35;
    return j.up ? 1 : 0;
  }
  const ph = j.ph === 5 ? 0 : j.ph;
  if (ph <= 1) {
    if (st !== 4) j.up = false;
    if (st !== 4 || j.landed) return 0;
    // A gathered jump rises. So does a hop onto what is in the way, which
    // has no dot over it to say so: that one is known by how steeply it
    // leaves (a floor lunge leaves at 52 degrees, 1.3 up for 1 across).
    return j.up || (j.t4 <= 6 && j.vy > 2.8 && j.vy > 2.2 * j.vh) ? 2 : 0;
  }
  if (ph === 2) {
    // the top: the sim turns the cat forward onto the ledge (1.7 m/s or
    // more) or, short of it, back the way it came (0.8). Going backward
    // while still going up is not that: it is a cat scraping past an edge
    if (j.age < 4) return 2;
    if (j.fwd < -0.3 && j.vy <= 0.6) return 4;
    return j.vy <= 0.3 || j.dfwd > 0.5 ? 3 : 2;
  }
  // coming forward, and then a long way down: it met the thing instead of
  // landing on it. (0.6 m: a jump capped under its dot tops out 0.5 over
  // the counter it then lands on. Going backward is not the test here: a
  // cat that lands on a shelf a plate deep comes back off the wall behind it.)
  if (ph === 3) return j.peak - j.p[1] > 0.6 ? 4 : 3;
  return ph;
}
// per cat, per frame. ticks: sim ticks this frame showed; ms: the frame.
// Returns the record: ph, pitch (the flight attitude, eased; nose up is
// negative), flail (how hard a cat that fell short is pedalling), rise
// (metres this jump means to go up).
function catJump(view, k, st, x, y, z, ticks, ms) {
  const j = view.jump || (view.jump = { ph: 0, pitch: 0, flail: 1, lastSt: 0, vx: 0, vy: 0, vz: 0, vh: 0, fwd: 0, dfwd: 0, age: 0, t4: 0, still: 0, peak: y, p: [x, y, z], dir: [0, 1] });
  // motion over the ticks this frame showed (a frame that showed none keeps
  // the last; a harness stepping the sim itself shows as a move with no tick)
  const n = ticks || (x !== j.p[0] || y !== j.p[1] || z !== j.p[2] ? 1 : 0);
  if (n) {
    j.vx = ((x - j.p[0]) * 60) / n;
    j.vz = ((z - j.p[2]) * 60) / n;
    const fwd = j.vx * j.dir[0] + j.vz * j.dir[1];
    j.dfwd = fwd - j.fwd;
    j.fwd = fwd;
    j.vh = Math.hypot(j.vx, j.vz);
    j.vy = ((y - j.p[1]) * 60) / n;
    j.p = [x, y, z];
    j.t4 = st === 4 ? j.t4 + n : 0;
  }
  j.dotRise = dot.visible ? dot.position.y - (y - 0.24) : 0;
  const was = j.ph;
  const sig = jumpSignal(k);
  // how far up it means to go: the sim's figure, or the dot's height over the paws
  if (sig ? sig.ph === 1 : st === 3 && j.lastSt !== 3) j.rise = sig ? sig.rise : j.dotRise;
  let ph;
  if (sig) {
    // the sim's word. It stops saying "jump" somewhere between the top and
    // the floor: the phase it last named stands until touch-down
    if (sig.ph < 2) j.landed = false;
    ph = j.landed ? 0 : sig.ph || (was >= 2 && was <= 4 ? was : 0);
  } else {
    if (st !== 4) j.landed = false;
    ph = jumpGuess(j, st);
  }
  if (was === 5 && ph === 0) ph = 5; // the settle runs its course, unless the cat is already gathering again
  // ...or is falling again: what it touched was an edge too narrow to stand on
  if (ph === 5 && j.vy < -1.2) { ph = 4; j.landed = false; }
  if (ph >= 2 && ph <= 4) {
    if (was < 2 || was === 5) {
      // launched: which way is forward, for the rest of this jump
      j.dir = j.vh > 0.3 ? [j.vx / j.vh, j.vz / j.vh] : [Math.sin(view.facing), Math.cos(view.facing)];
      j.age = 0; j.still = 0; j.fell = false; j.peak = y; j.fwd = j.vh; j.dfwd = 0;
    }
    j.age += n;
    j.peak = Math.max(j.peak, y);
    // touch-down: it was falling and now it is not, or it has not moved
    // up or down for a tenth of a second (or this has gone on too long)
    if (j.vy < -0.6) j.fell = true;
    j.still = Math.abs(j.vy) < 0.25 ? j.still + n : 0;
    if ((j.fell && j.vy > -0.3) || (j.still >= 6 && j.age > 8) || j.age > 180) {
      j.landed = true;
      j.landMs = ph === 4 ? 380 : 260;
      j.up = false;
      ph = 5;
    }
  }
  if (ph === 5) {
    if (was === 5) j.landMs -= ms;
    if (j.landMs <= 0) ph = 0;
  }
  if (ph !== was) j.since = 0;
  j.since = (j.since ?? 0) + ms;
  j.ph = ph;
  j.lastSt = st;
  // the attitude: along the flight going up, levelling as it comes
  // forward; a cat that fell short hangs at the edge a moment, then comes
  // down feet first
  let want = 0, tau = 90;
  if (ph === 2) { want = -Math.min(1.3, Math.atan2(Math.max(j.vy, 1.5), j.vh + 0.25)); tau = 60; }
  else if (ph === 3) { want = -Math.max(-0.4, Math.min(1.3, Math.atan2(j.vy, Math.max(j.fwd, 0.6)))); tau = 70; }
  else if (ph === 4) { want = j.since < 200 ? -0.95 : -0.2; tau = 140; }
  j.pitch += (want - j.pitch) * (1 - Math.exp(-ms / tau));
  if (!ph && Math.abs(j.pitch) < 0.002) j.pitch = 0;
  j.flail = ph === 4 ? Math.max(0.35, 1 - Math.max(0, j.since - 250) / 400) : 1;
  return j;
}

// --- laser visuals: core dot, oriented spill, glow sprite, beam ------------
const dot = new THREE.Mesh(
  new THREE.SphereGeometry(0.028, 10, 8),
  new THREE.MeshBasicMaterial({ color: 0xff3b30 })
);
dot.layers.enable(GLOW_LAYER);
scene.add(dot);
const spill = new THREE.Mesh(
  new THREE.CircleGeometry(1, 20),
  new THREE.MeshBasicMaterial({ color: 0xff5545, transparent: true, opacity: 0.35, depthWrite: false })
);
scene.add(spill);
const glowCanvas = document.createElement('canvas');
glowCanvas.width = glowCanvas.height = 64;
{
  const g2 = glowCanvas.getContext('2d');
  const grad = g2.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,80,64,0.9)');
  grad.addColorStop(1, 'rgba(255,80,64,0)');
  g2.fillStyle = grad;
  g2.fillRect(0, 0, 64, 64);
}
const glow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(glowCanvas),
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
);
glow.scale.setScalar(0.4);
scene.add(glow);
// the beam: a thin additive cylinder from the belt emitter to the dot
const beam = new THREE.Mesh(
  new THREE.CylinderGeometry(0.006, 0.006, 1, 6, 1, true),
  new THREE.MeshBasicMaterial({
    color: 0xff4444,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
);
scene.add(beam);
function placeBeam(from, to) {
  const d = to.clone().sub(from);
  const len = d.length();
  beam.position.copy(from).addScaledVector(d, 0.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  beam.scale.set(1, len, 1);
}
// coherent-light life: speckle sparkles inside the spill + a star glint on
// glossy surfaces (surface gloss recovered from the sim's spill radius).
const sparkles = [];
for (let i = 0; i < 6; i++) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glow.material.map, blending: THREE.AdditiveBlending, depthWrite: false,
    })
  );
  s.visible = false;
  scene.add(s);
  sparkles.push(s);
}
const glintTex = new THREE.CanvasTexture(
  (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    g.translate(32, 32);
    const ray = g.createLinearGradient(0, -30, 0, 30);
    ray.addColorStop(0, 'rgba(255,120,100,0)');
    ray.addColorStop(0.5, 'rgba(255,200,180,0.95)');
    ray.addColorStop(1, 'rgba(255,120,100,0)');
    g.fillStyle = ray;
    for (let k = 0; k < 2; k++) {
      g.fillRect(-1.6, -30, 3.2, 60);
      g.rotate(Math.PI / 2);
    }
    return c;
  })()
);
const glint = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: glintTex, blending: THREE.AdditiveBlending, depthWrite: false,
  })
);
glint.visible = false;
scene.add(glint);

// --- dust puffs on topples -------------------------------------------------
const puffTex = new THREE.CanvasTexture(
  (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(16, 16, 2, 16, 16, 15);
    grad.addColorStop(0, 'rgba(255,240,220,0.85)');
    grad.addColorStop(1, 'rgba(255,240,220,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    return c;
  })()
);
const puffs = [];
for (let i = 0; i < 28; i++) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false })
  );
  s.visible = false;
  scene.add(s);
  puffs.push({ s, vel: new THREE.Vector3(), life: 0 });
}
let puffCursor = 0;
function burstPuffs(pos) {
  for (let k = 0; k < 6; k++) {
    const p = puffs[puffCursor];
    puffCursor = (puffCursor + 1) % puffs.length;
    p.s.position.copy(pos);
    p.s.visible = true;
    p.s.scale.setScalar(0.12 + Math.random() * 0.1);
    const a = Math.random() * Math.PI * 2;
    p.vel.set(Math.cos(a) * 0.7, 0.8 + Math.random() * 0.6, Math.sin(a) * 0.7);
    p.life = 0.5;
  }
}
function tickPuffs(dt) {
  for (const p of puffs) {
    if (!p.s.visible) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.s.visible = false;
      continue;
    }
    p.s.position.addScaledVector(p.vel, dt);
    p.vel.y -= 2.2 * dt;
    p.s.material.opacity = p.life * 1.6;
    p.s.scale.multiplyScalar(1 + dt * 1.5);
  }
}

// --- camera: fixed diorama vantage, grab-the-world arcball look ------------
const H_FOV = 62 * (Math.PI / 180);
const EYE = new THREE.Vector3(0, 2.0, -5.6); // z re-derived per room
const HOME_YAW = 0, HOME_PITCH = -0.26;
let lookYaw = HOME_YAW;
let lookPitch = HOME_PITCH;
// camera smoothing (founder): inputs write targets, the frame loop
// eases actuals toward them (~110ms critical damp). Every path — look
// drag, two-finger pan/zoom, wheel, handle, arrows — inherits it.
let yawT = HOME_YAW;
let pitchT = HOME_PITCH;
const YAW_LIM = 0.9;
const PITCH_MIN = -0.8, PITCH_MAX = 0.15;
// bounded pinch zoom: scales the FOV. <1 = step back a little.
const ZOOM_MIN = 0.7, ZOOM_MAX = 2.4;
let zoom = 1;
let zoomT = 1;
let zoomHome = 1; // the zoom the room was framed at (look.zoomTall): the drawn styles' sheet is this close
// bounded two-finger pan: translates the vantage on its own x/y plane —
// the user stays set back from the diorama (z never changes), so this is
// sliding a window across the front of the dollhouse, not orbiting into
// it. Look clamps still forbid oblique views. This is the navigation for
// the coming multi-room / multi-floor structures; on single rooms the
// range is just "translation friendliness".
let panX = 0, panY = 0;
let panXT = 0, panYT = 0;
let panYMin = -1.3, panYMax = 1.7; // widened per room in layoutRoom
function panLimX() { return roomHX * (roomLook().panX ?? ((cfg.room | 0) === 7 ? 0.8 : 0.55)); }
function clampPan() {
  panXT = Math.max(-panLimX(), Math.min(panLimX(), panXT));
  panYT = Math.max(panYMin, Math.min(panYMax, panYT));
}
// a harness's own camera (window.__lk.eye): close-ups the pinch cannot reach;
// and its own clock (window.__lk.hold): the frame loop stops stepping the sim
let testEye = null, testHold = false, testAim = null;
function applyLook(bob = 0) {
  if (testEye) {
    camera.position.set(...testEye.from);
    camera.lookAt(...testEye.to);
    if (camera.fov !== testEye.fov) { camera.fov = testEye.fov; camera.updateProjectionMatrix(); }
    return;
  }
  camera.position.set(
    EYE.x + panX + (Math.random() - 0.5) * shake * 0.06,
    EYE.y + panY + bob + (Math.random() - 0.5) * shake * 0.05,
    EYE.z
  );
  const f = new THREE.Vector3(
    Math.sin(lookYaw) * Math.cos(lookPitch),
    Math.sin(lookPitch),
    Math.cos(lookYaw) * Math.cos(lookPitch)
  );
  camera.lookAt(camera.position.clone().add(f));
}
function viewSize() {
  // One source of truth: the LAYOUT viewport (what iOS sizes fixed elements
  // against; innerWidth/Height can disagree around the Safari URL bar).
  // Never the canvas's own clientWidth — that follows the buffer attributes
  // renderer.setSize writes, which feeds back exponentially.
  const de = document.documentElement;
  return { w: de.clientWidth || innerWidth, h: de.clientHeight || innerHeight };
}
function resize() {
  const { w, h } = viewSize();
  renderer.setSize(w, h, false);
  if (composer) composer.setSize(w, h);
  const aspect = w / h;
  camera.aspect = aspect;
  // zoom applies AFTER the aspect adaptation and its cap — otherwise tall
  // phones (already pinned at the cap) couldn't zoom out at all
  const vfov = 2 * Math.atan(Math.tan(H_FOV / 2) / Math.min(aspect, 1.2));
  const base = Math.min((105 * Math.PI) / 180, vfov);
  const vz = 2 * Math.atan(Math.tan(base / 2) / zoom);
  camera.fov = Math.min(120, (vz * 180) / Math.PI);
  camera.updateProjectionMatrix();
}
function setZoom(z) {
  zoomT = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
}
addEventListener('resize', resize);
addEventListener(
  'wheel',
  (e) => {
    if (e.clientY >= pad.getBoundingClientRect().top) return;
    if (e.target.closest && e.target.closest('#panel')) return; // menu scrolls, not zoom
    setZoom(zoomT * (e.deltaY < 0 ? 1.08 : 1 / 1.08));
    lookMoves++;
    e.preventDefault();
  },
  { passive: false }
);
resize();
applyLook();

// desktop pan handle: mice have no second finger. Dragging the handle
// feeds the exact same pan math as the two-finger gesture; wheel zoom
// already covers the pinch half.
const panhand = document.getElementById('panhand');
let phPrev = null;
panhand.addEventListener('pointerdown', (e) => {
  panhand.setPointerCapture(e.pointerId);
  phPrev = [e.clientX, e.clientY];
  e.stopPropagation();
  e.preventDefault();
});
panhand.addEventListener('pointermove', (e) => {
  if (!phPrev) return;
  lookMoves++;
  const { h } = viewSize();
  const wpp = (2 * Math.tan((camera.fov * Math.PI) / 360) * FOCUS_D) / h;
  panXT += (e.clientX - phPrev[0]) * wpp;
  panYT += (e.clientY - phPrev[1]) * wpp;
  clampPan();
  applyLook();
  phPrev = [e.clientX, e.clientY];
  e.stopPropagation();
});
for (const ev of ['pointerup', 'pointercancel']) {
  panhand.addEventListener(ev, (e) => {
    phPrev = null;
    e.stopPropagation();
  });
}

const lookRay = new THREE.Raycaster();
const lookPts = new Map(); // pointerId -> [x, y] for look-area pointers
let grabDir = null;
let pinchDist = 0;
let pinchMid = null; // [x, y] centroid of the two-finger grip
function pixelDir(x, y) {
  const { w, h } = viewSize();
  lookRay.setFromCamera(new THREE.Vector2((x / w) * 2 - 1, -(y / h) * 2 + 1), camera);
  return lookRay.ray.direction.clone();
}
function pinchSpan() {
  const [a, b] = [...lookPts.values()];
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}
// A wide building names its neighbouring rooms at the screen edges
// (look.stops, left to right as seen: +x first). Panning is otherwise an
// undiscovered gesture, and a room whose money is spread over six
// galleries needs the player to know the other five exist. A tap slides
// the window to that room; dragging still works.
const wingL = document.getElementById('wingL'), wingR = document.getElementById('wingR');
let wingAt = -2, wingStops = null;
function updateWings() {
  const stops = roomLook().stops;
  if (!stops || !stops.length) {
    if (wingAt !== -1) { wingAt = -1; wingL.classList.remove('on'); wingR.classList.remove('on'); }
    return;
  }
  let at = 0;
  for (let i = 1; i < stops.length; i++) if (Math.abs(stops[i].x - panXT) < Math.abs(stops[at].x - panXT)) at = i;
  if (at === wingAt && stops === wingStops) return;
  const fresh = stops !== wingStops;
  wingAt = at; wingStops = stops;
  const set = (el, stop, html) => {
    el.classList.toggle('on', !!stop);
    if (!stop) return;
    el.innerHTML = html(stop.name);
    el.dataset.x = stop.x;
    // the first sight of a building nudges its chips; later ones sit still
    el.classList.toggle('hint', fresh);
  };
  set(wingL, stops[at - 1], (n) => `<b>&lsaquo;</b>${n}`);
  set(wingR, stops[at + 1], (n) => `${n}<b>&rsaquo;</b>`);
}
for (const el of [wingL, wingR]) {
  el.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); panXT = +el.dataset.x; clampPan(); });
}
function pinchCentroid() {
  const [a, b] = [...lookPts.values()];
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}
addEventListener('pointerdown', (e) => {
  if (e.target.closest && e.target.closest('button, #panel, #panhand, .wing')) return;
  if (e.clientY >= pad.getBoundingClientRect().top) return;
  if (lookPts.size >= 2) return;
  lookPts.set(e.pointerId, [e.clientX, e.clientY]);
  if (lookPts.size === 1) {
    grabDir = pixelDir(e.clientX, e.clientY);
  } else {
    grabDir = null; // second finger: pinch-zoom + plane-pan, one gesture
    pinchDist = pinchSpan();
    pinchMid = pinchCentroid();
  }
});
addEventListener('pointermove', (e) => {
  if (!lookPts.has(e.pointerId)) return;
  lookPts.set(e.pointerId, [e.clientX, e.clientY]);
  if (lookPts.size === 2) {
    // no modes, no bifurcation: every move decomposes into a zoom term
    // (span ratio) and a pan term (centroid delta). The scene follows the
    // fingers — drag right, the room slides right, so the eye goes left.
    lookMoves++;
    const span = pinchSpan();
    if (pinchDist > 20) setZoom(zoomT * (span / pinchDist));
    pinchDist = span;
    const mid = pinchCentroid();
    if (pinchMid) {
      const { h } = viewSize();
      const wpp = (2 * Math.tan((camera.fov * Math.PI) / 360) * FOCUS_D) / h;
      // camera-right is world -x from this vantage, and clientY grows
      // downward — both flips cancel into straight += here
      panXT += (mid[0] - pinchMid[0]) * wpp;
      panYT += (mid[1] - pinchMid[1]) * wpp;
      clampPan();
      applyLook();
    }
    pinchMid = mid;
    return;
  }
  if (!grabDir) return;
  lookMoves++;
  const d1 = pixelDir(e.clientX, e.clientY);
  const q = new THREE.Quaternion().setFromUnitVectors(d1, grabDir);
  const f = new THREE.Vector3();
  camera.getWorldDirection(f);
  f.applyQuaternion(q);
  pitchT = Math.max(PITCH_MIN, Math.min(PITCH_MAX, Math.asin(Math.max(-0.99, Math.min(0.99, f.y)))));
  yawT = Math.max(-YAW_LIM, Math.min(YAW_LIM, Math.atan2(f.x, f.z)));
  applyLook();
});
for (const ev of ['pointerup', 'pointercancel']) {
  addEventListener(ev, (e) => {
    if (!lookPts.delete(e.pointerId)) return;
    grabDir = null;
    if (lookPts.size === 1) {
      // pinch ended with one finger down: hand it back to the arcball
      const [p] = [...lookPts.values()];
      grabDir = pixelDir(p[0], p[1]);
    }
  });
}

// --- aiming: belt-buckle emitter, focus-plane parallax ---------------------
const pad = document.getElementById('pad');
const thumbEl = document.getElementById('thumb');
let dotActive = false;
let aimScreen = null;
const raycaster = new THREE.Raycaster();
const BELT_LOCAL = new THREE.Vector3(0, -0.75, 0.15);
let FOCUS_D = 5.5; // re-derived per room
const laserRay = { ox: 0, oy: 0, oz: 0, dx: 0, dy: 0, dz: 1 };
function beltWorld() {
  return camera.position.clone().add(BELT_LOCAL.clone().applyQuaternion(camera.quaternion));
}
function layoutRoom() {
  roomHX = lk.lk_room_hx(sim);
  roomHZ = lk.lk_room_hz(sim);
  // multi-level structures (home, apartments) are tall: step back and up
  // so the dollhouse face reads whole instead of edge-on plate slices
  const r = cfg.room | 0;
  // multi-story rooms frame farther back and pan much higher — the
  // apartment tower is 7.8 tall, the home 4.4
  const tall = r === 6 || r === 7;
  // a newer room may frame and light itself through its `look` hints
  // (rooms/README.md); anything it leaves out takes the house default
  const L = roomLook();
  const back = L.eyeBack ?? (r === 7 ? 10.5 : tall ? 5.4 : 2.6);
  EYE.z = -(roomHZ + back);
  EYE.y = L.eyeY ?? (r === 7 ? 3.6 : tall ? 2.8 : 2.0);
  FOCUS_D = roomHZ + back - 0.1;
  panYMin = L.panY?.[0] ?? (tall ? -2.4 : -1.3);
  panYMax = L.panY?.[1] ?? (r === 7 ? 21.6 : tall ? 3.6 : r === 8 ? 2.6 : 1.7); // tower: pan to floor 9
  // per-room light, first slice (founder: area/point lights, not a
  // per-room sun): in the tower the global sun drops its shadow (one
  // 2048 map over a 23m facade = smears) and dims, and per-floor point
  // lights wired to the switch zones carry the interior instead
  applyShadowMode();
  sun.intensity = L.sunLight ?? (r === 7 ? 0.9 : 1.35);
  // the sun stays inside the room's x-span and out past the open front:
  // a thin side wall backlit from outside bleeds through the VSM blur
  sun.position.set(-Math.min(roomHX * 0.55, 2.5), 5.5, -(roomHZ + 2.0));
  // interior rooms dim the ambient so the fixture pools read; the
  // tower keeps its brighter hemi (its per-floor lights are sparser)
  hemi.intensity = L.ambient ?? (r === 7 ? 1.45 : 1.2);
  panX = panXT = 0;
  panY = panYT = 0;
  // a low, wide room is a strip across a tall phone at the standard
  // framing, so it may start closer there (the pinch still zooms out)
  {
    const { w, h } = viewSize();
    zoom = zoomT = zoomHome = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, (h > w ? L.zoomTall : undefined) ?? 1));
    resize();
  }
  const b = Math.max(roomHX, roomHZ) + 1.2;
  sun.shadow.camera.left = -b;
  sun.shadow.camera.right = b;
  sun.shadow.camera.top = b;
  sun.shadow.camera.bottom = -b;
  sun.shadow.camera.updateProjectionMatrix();
  floorTex.repeat.set(Math.max(2, Math.round(roomHX)), Math.max(2, Math.round(roomHZ)));
  concreteTex.repeat.set(Math.max(1, Math.round(roomHX * 0.6)), Math.max(1, Math.round(roomHZ * 0.6)));
  checkerTex.repeat.set(Math.max(2, Math.round(roomHX * 1.2)), Math.max(2, Math.round(roomHZ * 1.2)));
  buildDecor(roomHX, roomHZ, cfg.room | 0);
  // the backdrop is built around the model and takes over the sky, the fog
  // and the tint of the two lights set above
  presentation.layout({ room: r, hx: roomHX, hz: roomHZ, top: roomTop(), back: -EYE.z - roomHZ, key: L.key });
  applyLook();
}
// the highest static surface: the wall tops (the rooms have no ceiling)
let roomTopY = 2.8; // as of the last layoutRoom: the pad aims no higher (padPoint)
const _padTop = new THREE.Vector3();
function roomTop() {
  const n = lk.lk_body_count(sim);
  const d = new Float32Array(lk.memory.buffer, lk.lk_render_data(sim), n * FLOATS_PER_BODY);
  let top = 2.8;
  for (let i = 0; i < n; i++) {
    const o = i * FLOATS_PER_BODY;
    if (d[o] === 0 && d[o + 1] === 0) top = Math.max(top, d[o + 6] + d[o + 3]);
  }
  roomTopY = top;
  return top;
}

function updateLaserRay() {
  if (!aimScreen) return;
  const { w, h } = viewSize();
  const ndc = new THREE.Vector2((aimScreen[0] / w) * 2 - 1, -(aimScreen[1] / h) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const fwd = new THREE.Vector3();
  camera.getWorldDirection(fwd);
  const t = FOCUS_D / Math.max(0.2, raycaster.ray.direction.dot(fwd));
  const p = camera.position.clone().add(raycaster.ray.direction.clone().multiplyScalar(t));
  let origin;
  if (cfg.laser === 'compact') {
    // compact mode: the ray leaves a point ~1.5in BELOW the screen's
    // bottom edge (screen-space belly button), so the beam fans at an
    // angle instead of rising near-vertically — unproject that anchor
    // a half-meter in front of the camera to get a world origin
    const andc = new THREE.Vector2(0, -(((h + 144) / h) * 2 - 1));
    raycaster.setFromCamera(andc, camera);
    origin = camera.position.clone().add(raycaster.ray.direction.clone().multiplyScalar(0.5));
  } else {
    origin = beltWorld();
  }
  const d = p.sub(origin).normalize();
  laserRay.ox = origin.x; laserRay.oy = origin.y; laserRay.oz = origin.z;
  laserRay.dx = d.x; laserRay.dy = d.y; laserRay.dz = d.z;
}
function padPoint(e) {
  const r = pad.getBoundingClientRect();
  const t = e.touches ? e.touches[0] : e;
  const fx = Math.max(0, Math.min(1, (t.clientX - r.left) / r.width));
  const fy = Math.max(0, Math.min(1, (t.clientY - r.top) / r.height));
  const { w, h } = viewSize();
  if (cfg.laser === 'compact') {
    // classic aim math from a smaller pad, but the NEAR boundary is an
    // arc (founder): thumb at pad-bottom-middle puts the dot at the top
    // of the pad; thumb at a bottom corner reaches the screen's bottom
    // corner — the near range bows down toward the sides like a fan
    // swept from the belly button
    const u = (fx - 0.5) * 2;
    // the arc's middle is "the top of the pad" — clamped to the stage
    // front's screen line, else near-middle aims pass under the diorama
    // and hit nothing (probe-caught): the nearest USEFUL aim straight
    // ahead is the floor's front lip
    const lip = new THREE.Vector3(0, 0, -roomHZ).project(camera);
    const lipY = ((-lip.y + 1) / 2) * h + 24;
    const midY = Math.min(r.top, lipY);
    const nearY = midY + (h - midY) * u * u;
    // The far end of the pad is the top of the ROOM, not the top of the
    // screen. On a tall phone the room is a band across the middle and
    // the old far line (8% down the screen) spent the top two fifths of
    // the pad aiming over the walls at nothing, which left a kitchen
    // counter two or three pixels of thumb travel (measured 2026-11-25
    // after the founder's "can't get in the counter"). The wall tops at
    // mid-depth, as the camera sees them now, plus a little air; never
    // above the old line, and never so low that a pitched-down view
    // loses its reach.
    const top = _padTop.set(camera.position.x, roomTopY, 0).project(camera);
    const farY = top.z < 1 ? Math.max(h * 0.08, Math.min(h * 0.5, (1 - top.y) * 0.5 * h - h * 0.03)) : h * 0.08;
    aimScreen = [fx * w, farY + (nearY - farY) * fy];
  } else if (cfg.laser === 'wand') {
    // wand mode (founder): the tail of the laser is tied to the belly
    // button and the hand steers the head — the belt's screen
    // projection is the pivot, pad x swings the wand (~±54°), pad y
    // runs the tip out along it (pad top = full reach). Same ray
    // machinery downstream; the CONTROL is polar instead of positional.
    // the belt rides the camera at camera-space z +0.15 — BEHIND the
    // near plane, so projecting it yields garbage NDC (probe-caught).
    // Its apparent anchor is simply bottom-center of the frame.
    const nx = 0.5 * w;
    const ny = 1.02 * h;
    // angular gain (founder: "the entire room should be hittable from
    // the middle 3rd of the laser space"): a tanh compressor makes the
    // center hot — ~96% of full swing by a third off center — with the
    // outer thirds easing into saturation instead of going dead
    const u = (fx - 0.5) * 2;
    const sw = Math.tanh(6 * u) / Math.tanh(6);
    const th = sw * 0.95;
    const reach = 1 - fy * 0.8;
    // elliptical fan: the width budget caps the sideways swing so the
    // tip stays on a portrait screen; straight ahead at full reach hits
    // the same top line the classic mapping uses
    // vertical pays only half the tilt (cos(th/2)): a full sideways
    // swing must still clear the stage front, or edge shots aim at the
    // apron and hit nothing (probe-caught)
    aimScreen = [
      nx + (Math.sin(th) / Math.sin(0.95)) * w * 0.47,
      ny - Math.cos(th * 0.5) * (ny - h * 0.08) * reach,
    ];
  } else {
    aimScreen = [r.left + fx * r.width, h * (0.08 + fy * 0.52)];
  }
  thumbEl.style.left = `${fx * r.width}px`;
  thumbEl.style.top = `${fy * r.height}px`;
}
function applyLaserMode() {
  // pad geometry per mode: classic = full-width 33vh strip; wand =
  // full-width 22vh; compact = a centered island scaled by the Pad
  // size slider (0.5 = half size each way, double influence)
  pad.classList.toggle('short', cfg.laser === 'wand');
  if (cfg.laser === 'compact') {
    const sc = cfg.padScale;
    pad.style.width = `${sc * 100}%`;
    pad.style.left = `${(1 - sc) * 50}%`;
    pad.style.right = 'auto';
    pad.style.height = `${sc * 33}vh`;
    pad.style.borderRadius = '14px 14px 0 0';
  } else {
    pad.style.width = '';
    pad.style.left = '';
    pad.style.right = '';
    pad.style.height = '';
    pad.style.borderRadius = '';
  }
}
for (const [ev, on] of [['pointerdown', true], ['pointermove', null], ['pointerup', false], ['pointercancel', false]]) {
  pad.addEventListener(ev, (e) => {
    if (on !== null) dotActive = on;
    if (dotActive && on !== false) padPoint(e);
    e.preventDefault();
  }, { passive: false });
}

// --- SFX: synthesized in Web Audio — authored, so license-free by
// construction; zero asset bytes; mickey-moused per the audio research.
// (CC0 sample packs are the later richness pass.)
let ac = null;
let sfxGain = null;      // the destruction bus (synth fallback + rack samples)
let sfxCatGain = null;   // the cats bus
let noiseBuf = null;
const sfxLast = {};
// sample rack: drop CC0 files in sfx/ and list them in sfx/manifest.json
// ({"impact": ["file.ogg", ...], "crash": [...], "meow": [...], ...});
// every voice prefers a random pooled sample and falls back to synthesis.
const samplePools = {};
let sampleMan = null;
fetch('sfx/manifest.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((m) => {
    sampleMan = m;
    if (ac && m) loadSamples();
  })
  .catch(() => {});
async function loadSamples() {
  for (const [name, urls] of Object.entries(sampleMan)) {
    samplePools[name] = samplePools[name] ?? [];
    for (const u of urls) {
      try {
        const ab = await (await fetch('sfx/' + u)).arrayBuffer();
        samplePools[name].push(await ac.decodeAudioData(ab));
      } catch {}
    }
  }
}
function playSample(name, pan, rateJitter = 0.15, gain = 0.55, when = 0) {
  const pool = samplePools[name];
  if (!pool || !pool.length) return false;
  const src = ac.createBufferSource();
  src.buffer = pool[(Math.random() * pool.length) | 0];
  src.playbackRate.value = 1 + (Math.random() * 2 - 1) * rateJitter;
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(g).connect(CAT_POOLS.has(name) ? catOut(pan) : outNode(pan));
  src.start(ac.currentTime + when);
  return true;
}
const CAT_POOLS = new Set(['meow', 'mrrow', 'purr', 'chirp', 'chatter']);
// the engine (sfx.js): procedural bank built in a worker, dry bus + room
// reverb + compressor. Until the bank lands, the old synth voices below
// still play — through the same bus, so they get the room too.
let engine = null;
function sfxInit() {
  if (ac) return;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  engine = new SfxEngine(ac);
  engine.master.gain.value = cfg.sound ? 0.7 : 0;
  engine.setRoom(cfg.room | 0);
  engine.loadWorker(new URL('./sfxbank.worker.js?v=k81', import.meta.url));
  // the recordings (sounds/manifest.json): fetched and decoded in the
  // background; until they are in, and if they never arrive, the bank plays
  if (!/[?&]samples=0/.test(location.search)) engine.loadSamples(new URL('./sounds/', import.meta.url).href);
  window.__sfx = engine; // test hook
  sfxGain = engine.bus.fx.d;
  sfxCatGain = engine.bus.cats.d;
  engine.setLevel('cats', cfg.catVolume);
  engine.setLevel('fx', cfg.fxVolume);
  engine.catReal = cfg.catReal;
  engine.recLevel = cfg.recLevel;
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (sampleMan) loadSamples();
}
addEventListener('pointerdown', () => {
  sfxInit();
  if (ac.state === 'suspended') ac.resume();
});
function throttled(name, ms) {
  const t = performance.now();
  if (sfxLast[name] && t - sfxLast[name] < ms) return true;
  sfxLast[name] = t;
  return false;
}
function outNode(pan) {
  if (pan === undefined || !ac.createStereoPanner) return sfxGain;
  const p = ac.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan));
  p.connect(sfxGain);
  return p;
}
// the old synth's cat voices build their nodes on sfxGain: point it at the
// cats bus for the length of the call
function catOut(pan) { const g = sfxGain; sfxGain = sfxCatGain; try { return outNode(pan); } finally { sfxGain = g; } }
function onCatBus(fn) { const g = sfxGain; sfxGain = sfxCatGain; try { return fn(); } finally { sfxGain = g; } }
function tone(freq0, freq1, dur, type, gain, when = 0, pan) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  const t0 = ac.currentTime + when;
  o.type = type;
  o.frequency.setValueAtTime(freq0, t0);
  o.frequency.exponentialRampToValueAtTime(Math.max(1, freq1), t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(outNode(pan));
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}
function noise(dur, freq, q, gain, when = 0, type = 'bandpass', pan) {
  const src = ac.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ac.createGain();
  const t0 = ac.currentTime + when;
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  src.connect(f).connect(g).connect(outNode(pan));
  src.start(t0, Math.random());
  src.stop(t0 + dur + 0.02);
}
// world x -> stereo: the camera looks +z, so +x is screen-left
const panOf = (mesh) => (mesh ? -mesh.position.x / 3 : 0);
// cluster sense: many falls inside a beat get a rumble bed under the clatter
const recentHits = [];
function hitCluster() {
  const t = performance.now();
  recentHits.push(t);
  while (recentHits.length && t - recentHits[0] > 300) recentHits.shift();
  return recentHits.length;
}
// cat vocal: sawtooth through parallel formant filters with vibrato —
// deliberately cartoon (realistic cat recordings are the uncanny risk
// per research/audio.md)
function vocal({ f0, peak, end, dur, gain, when = 0 }) {
  const t0 = ac.currentTime + when;
  const o = ac.createOscillator();
  o.type = 'sawtooth';
  const de = 0.95 + Math.random() * 0.1;
  o.frequency.setValueAtTime(f0 * de, t0);
  o.frequency.exponentialRampToValueAtTime(peak * de, t0 + dur * 0.35);
  o.frequency.exponentialRampToValueAtTime(end * de, t0 + dur);
  const vib = ac.createOscillator();
  vib.frequency.value = 6.5;
  const vibG = ac.createGain();
  vibG.gain.value = 14;
  vib.connect(vibG).connect(o.frequency);
  const g = ac.createGain();
  g.gain.setValueAtTime(0.001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.07);
  g.gain.setValueAtTime(gain, t0 + dur * 0.55);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  for (const [ff, fq, fg] of [[1050, 5, 0.9], [2500, 8, 0.5]]) {
    const f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(ff, t0);
    f.frequency.exponentialRampToValueAtTime(ff * 0.75, t0 + dur);
    f.Q.value = fq;
    const fgain = ac.createGain();
    fgain.gain.value = fg;
    o.connect(f).connect(fgain).connect(g);
  }
  g.connect(sfxGain);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
  vib.start(t0);
  vib.stop(t0 + dur);
}
// purr: AM'd low triangle while a cat loafs
let purr = null;
const purrPick = (Math.random() * 5) | 0;
function setPurr(on) {
  if (!ac) return;
  if (engine && engine.has('cat:purr')) {
    if (purr) { purr.pg.gain.linearRampToValueAtTime(0.001, ac.currentTime + 0.3); purr.o.stop(ac.currentTime + 0.35); purr.am.stop(ac.currentTime + 0.35); purr = null; }
    // the real purr's energy is mostly under 60 Hz: kept below the
    // compressor's knee so an inaudible-on-phones rumble can't duck the mix
    if (engine.has('rec:purr')) {
      // a recorded purr has its breath where a phone can play it; one cat's
      // purr per room visit, not a new cat every loaf
      engine.loop('cat:purr', false);
      engine.loop('rec:purr', on, { gain: 0.5, variant: purrPick });
      return;
    }
    engine.loop('cat:purr', on, { gain: 0.32 });
    return;
  }
  if (on && !purr) {
    const o = ac.createOscillator();
    o.type = 'triangle';
    o.frequency.value = 46;
    const pg = ac.createGain();
    pg.gain.setValueAtTime(0.001, ac.currentTime);
    pg.gain.linearRampToValueAtTime(0.06, ac.currentTime + 0.4);
    const am = ac.createOscillator();
    am.frequency.value = 21;
    const amG = ac.createGain();
    amG.gain.value = 0.04;
    am.connect(amG).connect(pg.gain);
    o.connect(pg).connect(sfxCatGain);
    o.start();
    am.start();
    purr = { o, am, pg };
  } else if (!on && purr) {
    const p = purr;
    purr = null;
    p.pg.gain.linearRampToValueAtTime(0.001, ac.currentTime + 0.3);
    p.o.stop(ac.currentTime + 0.35);
    p.am.stop(ac.currentTime + 0.35);
  }
}
const synthSfx = {
  // one voice PER falling object: pitch from its size, timbre from its
  // shape, stereo position from where it fell, micro-delay so a bookcase
  // avalanche mixes into clatter instead of one Atari click
  impact(mesh) {
    if (!ac) return;
    const n = hitCluster();
    if (n > 12) return; // voice budget: the bed carries the excess
    const pan = panOf(mesh);
    const prm = mesh?.geometry?.parameters ?? {};
    const sphere = prm.radius !== undefined;
    const size = prm.radius ?? Math.max(prm.width ?? 0.1, prm.height ?? 0.1, prm.depth ?? 0.1) / 2;
    const f0 = Math.min(260, Math.max(58, 26 / (size + 0.05)));
    const j = 0.92 + Math.random() * 0.16;
    const w = Math.random() * 0.06;
    if (!playSample('impact', pan, 0.22, 0.5, w)) {
      tone(f0 * j, f0 * 0.55 * j, 0.16, 'triangle', 0.38, w, pan);
      tone(f0 * 1.48 * j, f0 * 0.8, 0.11, 'triangle', 0.18, w + 0.006, pan); // detuned body
      noise(0.04, 1100 + Math.random() * 700, 1.4, 0.22, w, 'bandpass', pan);
      if (sphere) tone(f0 * 5.2, f0 * 4.5, 0.26, 'sine', 0.11, w + 0.01, pan); // hollow ring
    }
    if (n >= 3 && !throttled('rumble', 1200)) {
      // the "whole bookcase came down" bed
      noise(0.55, 240, 0.6, 0.45, 0, 'lowpass');
      tone(58, 36, 0.55, 'triangle', 0.3, 0.02);
    }
  },
  crash(pan) {
    if (!ac || throttled('crash', 90)) return;
    if (playSample('crash', pan, 0.1, 0.6)) return;
    // real shatter shape: bright splash, a body clunk, then a shower of
    // sparse shard tinkles scattering over ~half a second
    noise(0.18, 3500, 0.6, 0.5, 0, 'highpass', pan);
    tone(180, 85, 0.12, 'sine', 0.28, 0.01, pan);
    for (let k = 0; k < 12; k++) {
      const f = 2600 * (1 + Math.random() * 1.9);
      const when = 0.03 + Math.random() * 0.45;
      tone(f, f * 0.92, 0.06 + Math.random() * 0.1, 'sine', 0.16 * (1 - when), when, pan);
    }
    noise(0.4, 5200, 0.5, 0.12, 0.05, 'highpass', pan); // glittery tail
  },
  chirp() {
    if (!ac || throttled('chirp', 900)) return;
    // lock-on trill: fast FM warble, rising
    const t0 = ac.currentTime;
    const o = ac.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(720, t0);
    o.frequency.exponentialRampToValueAtTime(980, t0 + 0.16);
    const tr = ac.createOscillator();
    tr.frequency.value = 27;
    const trG = ac.createGain();
    trG.gain.value = 110;
    tr.connect(trG).connect(o.frequency);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.22, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
    o.connect(g).connect(sfxGain);
    o.start(t0); o.stop(t0 + 0.2);
    tr.start(t0); tr.stop(t0 + 0.2);
  },
  chatter() {
    if (!ac || throttled('chatter', 1600)) return;
    for (let k = 0; k < 6; k++) tone(430 * (0.95 + Math.random() * 0.1), 380, 0.045, 'square', 0.09, k * 0.065);
  },
  meow() {
    if (!ac || throttled('meow', 4000)) return;
    if (playSample('meow', 0, 0.12, 0.6)) return;
    vocal({ f0: 340, peak: 520, end: 230, dur: 0.55, gain: 0.5 });
  },
  mrrow() {
    if (!ac || throttled('mrrow', 700)) return;
    if (playSample('mrrow', 0, 0.12, 0.65)) return;
    vocal({ f0: 560, peak: 640, end: 170, dur: 0.4, gain: 0.6 });
  },
  scratch(pan) {
    if (!ac || throttled('scratch', 120)) return;
    if (playSample('scratch', pan, 0.15, 0.5)) return;
    for (let k = 0; k < 3; k++) noise(0.07, 1400 + k * 300, 3.5, 0.3, k * 0.07, 'bandpass', pan);
  },
  boing() {
    if (!ac || throttled('boing', 150)) return;
    tone(240 * (0.9 + Math.random() * 0.2), 90, 0.22, 'sine', 0.3);
  },
};

// --- the voices the game calls. Each prefers a user-dropped CC0 sample
// (sfx/manifest.json), then the procedural bank, then the old synth.
// Materials come from the sim (lk_body_material) plus the render row:
// brittle + high gloss = glass, brittle = ceramic, soft, cardboard by its
// reserved gloss, steel by high gloss, billiard-sized spheres, else wood.
function soundClass(i, shape, a, b, c, cls, gloss) {
  const mb = lk.lk_body_material ? lk.lk_body_material(sim, i) : 0;
  const kind = mb & 3, electric = !!(mb & 4), liquid = !!(mb & 8);
  const size = shape === 1 ? a : Math.max(a, b, c);
  let mat;
  if (kind === 2 || (cls !== 0 && gloss <= 0.1)) mat = 'soft';
  else if (kind === 1) mat = gloss >= 0.85 ? 'glass' : 'ceramic';
  else if (Math.abs(gloss - 0.12) < 0.01) mat = 'cardboard';
  else if (shape === 1 && a < 0.05 && gloss >= 0.8) mat = 'ball';
  else if (gloss >= 0.65) mat = 'metal';
  else mat = 'wood';
  // dims: full extents, for the bank to work the thing's own modes out of
  return { mat, size, dims: shape === 1 ? [2 * a, 2 * a, 2 * a] : [2 * a, 2 * b, 2 * c], electric, liquid, brittle: kind === 1 };
}
const nearestIdx = (arr, v) => { let bi = 0; for (let k = 1; k < arr.length; k++) if (Math.abs(Math.log(arr[k] / v)) < Math.abs(Math.log(arr[bi] / v))) bi = k; return bi; };
const jit = (p) => 1 + (Math.random() * 2 - 1) * p;
const bankOn = () => engine && engine.ready;
// Some things are instruments, not materials: a mesh may name its own voice
// with userData.voice — gong, chime, bowl, bead, bone, stone, rubber
// (VOICE_SIZES in sfxbank.js) — and its impacts then play hit:<voice>:<size>
// instead of the material class, its breaks break:<voice> where the bank
// has one. The voices arrive after the core bank, so until its key is in a
// voiced mesh sounds like its material.
// per voice: [min ms between plays, gain, rate jitter, extra staggered plays]
const VOICE_PLAY = { gong: [450, 1.0, 0.02, 0], bowl: [300, 0.8, 0.02, 0], chime: [140, 0.7, 0.03, 0], bead: [45, 0.5, 0.1, 2], bone: [0, 0.8, 0.07, 0], stone: [0, 0.9, 0.08, 0], rubber: [90, 0.9, 0.06, 0] };
function voiceOf(mesh) {
  const v = mesh?.userData?.voice;
  return v && VOICE_SIZES[v] ? v : null;
}
// plays the mesh's own voice; false if it has none (or its key is not in yet)
function voicedImpact(mesh, s, pan, delay, scale = 1) {
  const v = voiceOf(mesh);
  if (!v) return false;
  const sizes = VOICE_SIZES[v], si = nearestIdx(sizes, s.size), key = `hit:${v}:${si}`;
  if (!engine.has(key)) return false;
  const [gap, g, jr, more] = VOICE_PLAY[v];
  // a struck gong is one event however many contacts the solver reports
  if (gap && throttled('voice:' + v, gap)) return true;
  if (engine.voices > engine.maxVoices - 6) return true;
  const rate = Math.max(0.75, Math.min(1.3, Math.sqrt(sizes[si] / Math.max(0.005, s.size))));
  engine.play(key, { pan, gain: g * scale, rate: rate * jit(jr), when: delay });
  // a curtain of beads is never one click
  for (let k = 0; k < more; k++) engine.play(key, { pan: pan + (Math.random() - 0.5) * 0.3, gain: g * scale * (0.5 + 0.4 * Math.random()), rate: rate * jit(jr), when: delay + 0.05 + k * 0.07 + Math.random() * 0.05 });
  if (v === 'bone' || v === 'stone') feedDestruction(0.15 + s.size);
  return true;
}
function catPanOf(k) {
  for (const v of catViews.values()) if (v.k === k) return panOf(v.group);
  return 0;
}
const catLast = {};
const crashBacklog = [0, 0, 0];
// the compound crash (founder: "probably compound crashes and crumbles"):
// every fall, break and snap adds energy; it decays over ~0.9 s and drives
// the debris bed under the one-shots, so an avalanche is a roar of
// settling bits, not twenty separate clacks
let destructionEnergy = 0, lastBedT = 0;
function feedDestruction(e) { destructionEnergy += e; }
function bedFrame() {
  if (!bankOn()) return;
  const t = performance.now(), dt = Math.min(0.2, (t - lastBedT) / 1000);
  lastBedT = t;
  destructionEnergy *= Math.exp(-dt / 0.9);
  engine.bed(destructionEnergy > 0.4 ? Math.min(0.6, (destructionEnergy - 0.4) * 0.22) : 0);
}
function catThrottled(kind, k, ms) {
  const key = kind + k, t = performance.now();
  if (catLast[key] && t - catLast[key] < ms) return true;
  catLast[key] = t;
  return false;
}
// knocks (the sim's Knocked events): how many were voiced lately, so a
// pile-up is a few blows over the debris bed and not sixty
const recentKnocks = [];
let hasKnocks = false; // this core raises Knocked: a topple no longer needs a sound of its own
let objectsAskedAt = -1;
const sfx = {
  // which character cat k speaks with (a CAT_VOICES name in sfx.js), or
  // undefined for the engine's own choice by ordinal. A cat's kind decides
  // first: Le Chonk is lower, rounder and slower to speak. New kinds go here
  catChar(k) {
    for (const v of catViews.values()) if (v.k === k) return v.kind === KIND_CHONK ? 'chonk' : undefined;
    return undefined;
  },
  // A body took a blow of v m/s. Everything that can be struck answers every
  // time it is struck (Q-17): the thing's own modes, softer and duller for a
  // softer blow; an instrument its own voice. The blow that follows a
  // topple, or any hard one, also gets a recording of that material.
  knock(mesh, v) {
    hasKnocks = true;
    const s = mesh?.userData?.snd;
    if (!ac || !bankOn() || !s) return;
    const t = performance.now();
    // the first blow in a room asks the bank for every object in it by its
    // own dimensions (eighty distinct ones at most; the engine keeps the 96
    // most recently struck), so by the second blow most things answer in
    // their own voice
    if (objectsAskedAt !== roomBuiltAt) {
      objectsAskedAt = roomBuiltAt;
      for (const m of meshes) { const q = m?.userData?.snd; if (q && q.dims && engine.asked.size < 80) engine.object(q.mat, q.dims); }
    }
    while (recentKnocks.length && t - recentKnocks[0] > 250) recentKnocks.shift();
    feedDestruction(Math.min(0.25, 0.04 * v));
    const hot = (mesh.userData.hot || 0) > t;
    // the budget: six voiced blows a quarter second, quiet ones dropped first
    if (recentKnocks.length >= 6 || engine.voices > engine.maxVoices - 10 || (v < 0.9 && recentKnocks.length >= 3 && !hot)) return;
    recentKnocks.push(t);
    const pan = panOf(mesh), g = Math.max(0.08, Math.min(1.2, Math.pow(v / 3, 0.8)));
    if (voicedImpact(mesh, s, pan, 0, g)) return;
    // a hand-dropped 'impact' pool (sfx/manifest.json) still wins the layer, as it won the topple
    const layer = hot || v > 2.4, own = layer && playSample('impact', pan, 0.22, 0.5 * g);
    engine.knock(s, v, { pan, layer: layer && !own });
    // a small piece of glass landing is a shard: now and then the real thing bouncing
    if (s.mat === 'glass' && s.size < 0.06 && v > 1 && Math.random() < 0.3) engine.sample('debris', { pan, gain: 0.5 * g, rate: jit(0.12) });
    if (hot) mesh.userData.hot = 0;
  },
  // a prop falling over: its material's modal hit, pitched by size
  impact(mesh, delay = 0) {
    if (!ac) return;
    const s = mesh?.userData?.snd;
    if (!bankOn() || !s) return synthSfx.impact(mesh);
    // with knocks the landing is heard when it lands, not when the sim
    // scores the tilt: a direct topple only marks the thing, so its next
    // blow carries a recording. (Delayed calls are a break's own pieces.)
    if (hasKnocks && !delay) { if (mesh) mesh.userData.hot = performance.now() + 1500; return; }
    const pan = panOf(mesh);
    if (voicedImpact(mesh, s, pan, delay)) return;
    if (playSample('impact', pan, 0.22, 0.5, delay)) return;
    const n = hitCluster();
    // impacts are the bed, not the punchline: they leave the last voices
    // for breaks and cats (an avalanche of long metal rings once starved
    // every shatter in the bar)
    if (n > 16 || engine.voices > engine.maxVoices - 10) return;
    const key = s.mat === 'ball' ? 'hit:ball:0' : `hit:${s.mat}:${nearestIdx(SND_SIZES, s.size)}`;
    const ref = s.mat === 'ball' ? 0.035 : SND_SIZES[nearestIdx(SND_SIZES, s.size)];
    const rate = Math.max(0.8, Math.min(1.25, Math.sqrt(ref / Math.max(0.01, s.size)))) * jit(0.05);
    const gain = Math.max(0.3, Math.min(1.1, 0.3 + s.size * 1.6));
    engine.play(key, { pan, gain, rate, when: delay + Math.random() * 0.03 });
    feedDestruction(0.15 + s.size);
    if (n >= 4 && !throttled('rumble', 1100)) engine.play('hit:wood:3', { pan: 0, gain: 0.55, rate: 0.7 }); // the avalanche bed
  },
  // a break: glass, ceramic, or electric gear; a liquid container that
  // "broke" by spilling splashes instead
  crash(mesh) {
    if (!ac) return;
    if (engine) engine.stats['call:crash'] = (engine.stats['call:crash'] || 0) + 1;
    const s = mesh?.userData?.snd;
    const pan = panOf(mesh);
    if (!bankOn() || !s) return synthSfx.crash(pan);
    // a burst of breaks spreads over three stereo zones; breaks that land
    // inside a zone's window fold into the next one as a BIGGER shatter
    // instead of vanishing (58 bar breaks in a second once played 3)
    const zone = pan < -0.33 ? 0 : pan > 0.33 ? 2 : 1;
    if (throttled('crash' + zone, 60)) { crashBacklog[zone]++; return; }
    const extra = crashBacklog[zone];
    crashBacklog[zone] = 0;
    // a voiced thing that has its own way of coming apart (a skeleton, a
    // rock stack) uses it; a brittle one with only a ring (a ceramic bowl)
    // rings once more under its shatter
    const voice = voiceOf(mesh);
    if (voice && engine.has(`break:${voice}`)) {
      engine.play(`break:${voice}`, { pan, gain: Math.min(1.3, 0.8 + s.size + extra * 0.05), rate: jit(0.06) });
      feedDestruction(0.6 + extra * 0.2);
      return;
    }
    if (playSample('crash', pan, 0.1, 0.6)) return;
    if (!s.brittle) {
      if (s.liquid) sfx.splash(pan, 1);
      sfx.impact(mesh);
      return;
    }
    if (voice) voicedImpact(mesh, s, pan, 0, 0.6);
    engine.stats['call:shatter'] = (engine.stats['call:shatter'] || 0) + 1;
    const kind = s.electric ? 'electric' : s.mat === 'glass' ? 'glass' : 'ceramic';
    const si = Math.min(SHATTER_SIZES[kind].length - 1, nearestIdx(SHATTER_SIZES[kind], s.size) + (extra >= 6 ? 2 : extra >= 2 ? 1 : 0));
    const loud = Math.min(1.4, 0.8 + s.size * 2 + extra * 0.05);
    // a recorded break on top: a small glass, a big pane or mirror, china;
    // a bigger thing is the same break slower. The bank's shatter stays
    // under it (it carries the size, and the buzz of dying electrics) and
    // is all there is when the recordings are not
    const pool = kind === 'ceramic' ? 'ceramic' : s.size > 0.16 || extra >= 2 ? 'glassbig' : 'glass';
    const rec = engine.sample(pool, { pan, gain: loud * 0.9, rate: Math.max(0.75, Math.min(1.2, Math.pow(0.1 / Math.max(0.03, s.size), 0.25))) * jit(0.07) });
    engine.play(`shatter:${kind}:${si}`, { pan, gain: loud * (rec ? 0.45 : 1), rate: jit(0.06) });
    if (rec && extra >= 4) engine.sample('pile', { pan, gain: 0.6, rate: jit(0.08), when: 0.12 });
    // a pile of breaks leaves a pile of pieces settling
    if (extra >= 2 || s.size > 0.2) engine.play(`crumble:${kind === 'ceramic' ? 'ceramic' : 'glass'}`, { pan, gain: 0.5 + Math.min(0.4, extra * 0.05), rate: jit(0.08), when: 0.25 });
    feedDestruction(0.6 + extra * 0.2);
    if (s.liquid) sfx.splash(pan, s.size > 0.06 ? 1 : 0, 0.04);
  },
  // furniture coming apart
  snap(mesh) {
    if (!ac) return;
    if (!bankOn()) { for (let k = 0; k < 4; k++) synthSfx.impact(mesh); return; }
    const pan = panOf(mesh);
    // a compound made of bones or stones falls apart as bones or stones,
    // not as splintering furniture
    const voice = voiceOf(mesh);
    if (voice && engine.has(`break:${voice}`)) {
      engine.play(`break:${voice}`, { pan, gain: 1.2, rate: jit(0.06) });
      for (let k = 0; k < 2; k++) sfx.impact(mesh, 0.3 + Math.random() * 0.5);
      feedDestruction(1.2);
      return;
    }
    // the compound crash: splinters and the crack, the pieces' own falls,
    // then the bits settling
    engine.play('snap', { pan, gain: 1.3, rate: jit(0.06) });
    engine.sample('woodcrack', { pan, gain: 1.0, rate: jit(0.12) }); // real wood letting go, over the modelled crack
    for (let k = 0; k < 3; k++) sfx.impact(mesh, 0.2 + Math.random() * 0.4);
    engine.play('crumble:wood', { pan, gain: 0.7, rate: jit(0.08), when: 0.35 });
    feedDestruction(1.4);
  },
  scratch(pan, stage = 0) {
    if (!ac || throttled('scratch', 110)) return;
    if (!bankOn()) return synthSfx.scratch(pan);
    if (playSample('scratch', pan, 0.15, 0.5)) return;
    engine.play(stage >= 2 ? 'scratch:1' : 'scratch:0', { pan, gain: 0.7, rate: jit(0.08) });
    if (stage >= 2) engine.sample('tear', { pan, gain: 0.55, rate: jit(0.1) }); // deep wear rips: real cloth over the strokes
  },
  splash(pan, sizeIdx = 1, delay = 0) {
    if (!bankOn() || throttled('splash', 120)) return;
    const wet = engine.sample('splash', { pan, gain: 0.6, rate: [1.2, 1, 0.85][sizeIdx] * jit(0.08), when: delay });
    engine.play(`splash:${sizeIdx}`, { pan, gain: wet ? 0.4 : 0.75, rate: jit(0.08), when: delay });
  },
  spark(pan) {
    if (!bankOn() || throttled('spark', 160)) return;
    engine.play('spark', { pan, gain: 0.8, rate: jit(0.1) });
  },
  paw(pan) {
    if (!bankOn() || throttled('paw', 90)) return;
    engine.play('paw', { pan, gain: 0.35, rate: jit(0.1), wet: 0.5 });
  },
  land(pan) {
    if (!ac) return;
    if (!bankOn()) return synthSfx.impact(null);
    const pad = engine.sample('paws', { pan, gain: 0.7, rate: jit(0.1), bus: 'cats' }); // a real cat's feet on a real floor
    engine.play('land', { pan, gain: pad ? 0.45 : 0.8, rate: jit(0.08) });
  },
  pounce(k) {
    if (!ac) return;
    if (!bankOn()) return synthSfx.boing();
    if (throttled('pounce', 150)) return;
    const pan = catPanOf(k);
    engine.play('whoosh', { pan, gain: 0.5, rate: jit(0.1) });
    if (Math.random() < 0.35 * cfg.catChat && !catThrottled('any', k, 3200 / Math.max(0.5, Math.min(2, cfg.catChat)))) engine.catCall(k, 'mrp', { pan, gain: 0.55 });
  },
  // vocals: per cat, panned to where that cat is
  // p: how likely this moment is to draw a sound at all, before the
  // settings' chattiness scales it (founder, 2026-11-16: "the density of
  // cat sounds overall may be a bit high... a 'likelihood of speaking'
  // slider in settings while we tune"). A chattier setting also shortens
  // the gap a cat leaves between two calls of a kind.
  cat(kind, k = 0, ms = 900, p = 1) {
    if (!ac) return;
    const chat = cfg.catChat;
    if (!(chat > 0) || Math.random() > p * chat) return;
    const hurry = Math.max(0.5, Math.min(2, chat));
    ms /= hurry;
    // and no cat says two things of any kind inside a few seconds: a dot
    // jinking through a cat's view is a lock-on every second
    if (catThrottled('any', k, 3200 / hurry)) return;
    // a cat's character (sfx.js CAT_VOICES): its voice, what it says when
    // asked for a kind of call, and how often it bothers
    if (engine) { const ch = sfx.catChar(k); if (ch) engine.setCat(k, ch); ms /= engine.catTalk(k); }
    if (catThrottled(kind, k, ms)) return;
    const pool = kind === 'meow' || kind === 'mrrow' ? kind : null;
    if (pool && playSample(pool, catPanOf(k), 0.12, 0.6)) return;
    if (!bankOn()) {
      if (kind === 'trill') return onCatBus(() => synthSfx.chirp());
      if (kind === 'chatter') return onCatBus(() => synthSfx.chatter());
      if (kind === 'meow' || kind === 'mew') return onCatBus(() => synthSfx.meow());
      if (kind === 'mrrow') return onCatBus(() => synthSfx.mrrow());
      return;
    }
    // cats sit under the destruction: a meow is a line, a mirror is the punchline
    // (k63 voices re-levelled: the measured chatter is sparse and quiet)
    const gain = kind === 'chatter' ? 0.6 : kind === 'mew' ? 0.42 : kind === 'trill' ? 0.45 : 0.5;
    engine.catCall(k, kind, { pan: catPanOf(k), gain });
  },
  // the old names the rest of the file still calls
  chirp(k = 0) { sfx.cat('trill', k, 900); },
  chatter(k = 0) { sfx.cat('chatter', k, 1600); },
  meow(k = 0) { sfx.cat('meow', k, 4000); },
  mrrow(k = 0) { sfx.cat('mrrow', k, 700); },
  boing(k = 0) { sfx.pounce(k); },
};

// --- comedy layer: mickey-mousing (research/audio.md — sound is half the
// physics joke) ------------------------------------------------------------
// dizzy stars for the post-tumble compose-yourself beat
const starTex = new THREE.CanvasTexture(
  (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    g.translate(16, 16);
    g.fillStyle = '#ffe86b';
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const r = k % 2 ? 5 : 12;
      const a = (k * Math.PI) / 5 - Math.PI / 2;
      g[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    g.fill();
    return c;
  })()
);
function makeStars() {
  const grp = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, depthWrite: false }));
    s.scale.setScalar(0.055);
    grp.add(s);
  }
  grp.visible = false;
  scene.add(grp);
  return grp;
}
// --- HUD + buttons ---------------------------------------------------------
const scoreEl = document.getElementById('score');
const stateEl = document.getElementById('state');
const meterEl = document.getElementById('meterfill');
const popsEl = document.getElementById('pops');
function popScore(text, big = false) {
  // score call-outs cover the carnage mid-chaos — off unless asked for
  if (!cfg.pops) return;
  const div = document.createElement('div');
  div.className = big ? 'pop big' : 'pop';
  div.textContent = text;
  div.style.left = `${30 + Math.random() * 40}%`;
  div.style.top = '28%';
  popsEl.appendChild(div);
  setTimeout(() => div.remove(), big ? 1200 : 900);
}

function applyLookMode() {
  for (const m of meshes) {
    if (!m) continue;
    eachMat(m, (mat) => (mat.wireframe = debugLook));
  }
  document.getElementById('dbg').classList.toggle('on', debugLook);
}
let roomBuiltAt = 0;
function rebuildSim() {
  lk.lk_free(sim);
  sim = newSim();
  roomBuiltAt = performance.now();
  if (engine) engine.setRoom(cfg.room | 0);
  layoutRoom();
  for (const m of meshes) if (m) scene.remove(m);
  meshes = [];
  animParts.length = 0; // registered by recognition branches per build
  pendingLights.length = 0;
  litLights = []; // their parents just left the scene with the meshes
  glowSprites.length = 0; // ditto the fixture glows
  lightsDirty = true;
  rebuildCloths();
  rebuildRings();
  for (const v of catViews.values()) {
    if (v.stars) scene.remove(v.stars);
    if (v.rig) v.rig.dispose();
    scene.remove(v.los);
    v.tag.remove();
    scene.remove(v.group);
  }
  catViews.clear();
}
document.getElementById('reset').addEventListener('click', () => {
  rebuildSim();
  // reset the view too — a stranded look with no way home was a playtest trap
  lookYaw = yawT = HOME_YAW;
  lookPitch = pitchT = HOME_PITCH;
  panX = panXT = 0;
  panY = panYT = 0;
  setZoom(1);
  applyLook();
});
document.getElementById('dbg').addEventListener('click', () => {
  debugLook = !debugLook;
  applyLookMode();
});
document.getElementById('toss').addEventListener('click', () => {
  if (rec) rec.event(OPS.toss);
  lk.lk_cat_toss(sim); // edge-fall rescue: lob the cat back in over the front
  sfx.mrrow(); // startled protest
});

// --- settings panel --------------------------------------------------------
const panel = document.getElementById('panel');
document.getElementById('gear').addEventListener('click', () => panel.classList.toggle('open'));
function bindSlider(id, key, fmt, onChange) {
  const el = document.getElementById('s-' + id);
  const val = document.getElementById('v-' + id);
  el.value = cfg[key];
  val.textContent = fmt(cfg[key]);
  el.addEventListener('input', () => {
    cfg[key] = parseFloat(el.value);
    val.textContent = fmt(cfg[key]);
    saveCfg();
    if (onChange) onChange(cfg[key]);
  });
}
const roomEl = document.getElementById('s-room');
roomEl.value = String(cfg.room | 0);
roomEl.addEventListener('change', () => {
  cfg.room = parseInt(roomEl.value, 10);
  saveCfg();
  rebuildSim();
});
const retune = () => lk.lk_tune(sim, cfg.strength, cfg.gravity, cfg.destruct);
bindSlider('cats', 'cats', (v) => `${v}`, () => { rebuildSim(); showChonks(); });
// one count per kind the sim has; a kind it does not have has no row
const chonkLabel = (v) => (v ? `${Math.min(v, cfg.cats, 16)} of ${cfg.cats}` : 'none');
const showChonks = () => { for (const key of Object.values(CAST_KEYS)) document.getElementById(`v-${key}`).textContent = chonkLabel(cfg[key] | 0); };
for (const [kind, key] of Object.entries(CAST_KEYS)) {
  bindSlider(key, key, chonkLabel, () => rebuildSim());
  const name = kindName(+kind), label = document.getElementById(`l-${key}`);
  if (name) label.firstChild.textContent = `${name} `;
  else for (const el of [label, document.getElementById(`s-${key}`).closest('.row')]) el.style.display = 'none';
}
bindSlider('weight', 'weight', (v) => `${v.toFixed(2)}x`, () => rebuildSim());
bindSlider('strength', 'strength', (v) => `${v.toFixed(2)}x`, retune);
bindSlider('gravity', 'gravity', (v) => `${v.toFixed(2)}x`, retune);
bindSlider('destruct', 'destruct', (v) => (v === 0 ? 'OFF' : `${v.toFixed(1)}x`), retune);
// Reset to defaults: wipe the stored settings and reboot clean — every
// subsystem reads cfg at boot, so a reload is the honest reset
document.getElementById('s-defaults').onclick = () => {
  try { localStorage.removeItem('lk-settings'); } catch {}
  location.reload();
};
bindSlider('quality', 'quality', (v) => v.toFixed(2), (v) => {
  renderer.setPixelRatio(Math.min(devicePixelRatio, v));
  if (composer) {
    composer.setPixelRatio(renderer.getPixelRatio());
    const { w, h } = viewSize();
    composer.setSize(w, h);
  }
});
const soundEl = document.getElementById('s-sound');
soundEl.checked = cfg.sound;
soundEl.addEventListener('change', () => {
  cfg.sound = soundEl.checked;
  saveCfg();
  if (engine) engine.master.gain.value = cfg.sound ? 0.7 : 0;
});
const popsCk = document.getElementById('s-pops');
popsCk.checked = cfg.pops;
popsCk.addEventListener('change', () => {
  cfg.pops = popsCk.checked;
  saveCfg();
});
const shadowsEl = document.getElementById('s-shadows');
shadowsEl.value = cfg.shadows;
shadowsEl.addEventListener('change', () => {
  cfg.shadows = shadowsEl.value;
  saveCfg();
  applyShadowMode();
});
const aoEl = document.getElementById('s-ao');
aoEl.value = cfg.ao;
aoEl.addEventListener('change', () => {
  cfg.ao = aoEl.value;
  saveCfg();
  applyAO();
});
const hazeEl = document.getElementById('s-haze');
hazeEl.value = cfg.haze;
hazeEl.addEventListener('change', () => {
  cfg.haze = hazeEl.value;
  saveCfg();
  applyAO();
});
applyAO();
bindSlider('shstr', 'shadowStrength', (v) => v.toFixed(2), (v) => {
  sun.shadow.intensity = v;
});
bindSlider('hazestr', 'hazeStrength', (v) => v.toFixed(1));
bindSlider('bounce', 'bounce', (v) => v.toFixed(1));
// input levels for the two sound buses (cats vs destruction), 0-200%
bindSlider('volcat', 'catVolume', (v) => `${Math.round(v * 100)}%`, (v) => { if (engine) engine.setLevel('cats', v); });
bindSlider('volfx', 'fxVolume', (v) => `${Math.round(v * 100)}%`, (v) => { if (engine) engine.setLevel('fx', v); });
// recordings against the synthesised bank, for an A/B by ear: how often a
// cat's call is a real cat, and how loud real breaks sit over modelled ones
bindSlider('catchat', 'catChat', (v) => (v === 0 ? 'silent' : `${Math.round(v * 100)}%`));
bindSlider('catreal', 'catReal', (v) => (v === 0 ? 'synth only' : `${Math.round(v * 100)}%`), (v) => { if (engine) engine.catReal = v; });
bindSlider('reclevel', 'recLevel', (v) => (v === 0 ? 'synth only' : `${Math.round(v * 100)}%`), (v) => { if (engine) engine.recLevel = v; });
bindSlider('glowstr', 'glowStrength', (v) => v.toFixed(1));
// presentation rows: all default to today's look
const fillSelect = (id, kinds, key, onPick) => {
  const el = document.getElementById(id);
  for (const [value, label] of kinds) el.add(new Option(label, value));
  el.value = cfg[key];
  el.addEventListener('change', () => {
    cfg[key] = el.value;
    if (onPick) onPick();
    saveCfg();
    presentation.setBase(cfg);
  });
};
const offOr = (v) => (v === 0 ? 'OFF' : v.toFixed(2));
bindSlider('tilt', 'tilt', offOr, () => presentation.setBase(cfg));
bindSlider('outline', 'outline', offOr, () => presentation.setBase(cfg));
bindSlider('punch', 'punch', offOr, () => presentation.setBase(cfg));
fillSelect('s-backdrop', BACKDROP_KINDS, 'backdrop', () => {
  // the exhibit is meant to be seen as a miniature: picking it brings the
  // tilt-shift up with it if it was off (the slider still turns it down)
  if (cfg.backdrop === 'court' && cfg.tilt === 0) {
    cfg.tilt = 1;
    document.getElementById('s-tilt').value = 1;
    document.getElementById('v-tilt').textContent = offOr(1);
  }
});
fillSelect('s-style', STYLE_KINDS, 'style');
bindSlider('aostr', 'aoStrength', (v) => v.toFixed(1), (v) => {
  if (n8ao) n8ao.configuration.intensity = v;
});
const laserEl = document.getElementById('s-laser');
laserEl.value = cfg.laser;
laserEl.addEventListener('change', () => {
  cfg.laser = laserEl.value;
  saveCfg();
  applyLaserMode();
});
bindSlider('padscale', 'padScale', (v) => `${(v * 100).toFixed(0)}%`, () => applyLaserMode());
applyLaserMode();
const catverEl = document.getElementById('s-catver');
catverEl.value = cfg.catver;
catverEl.addEventListener('change', () => {
  cfg.catver = catverEl.value;
  cfg.catverPick = 1; // an explicit choice survives future default flips
  saveCfg();
  if (cfg.catver !== 'v1') requestCatRig();
  rebuildSim(); // new cat bodies pick up the newly selected rig
});
if (cfg.catver !== 'v1') requestCatRig();

// --- dollars of damage: the sim keeps the ledger (core/src/damages.rs);
// frontends read totals and rows. Story mode's claim form is built on this.
const utf8 = new TextDecoder();
const exhibitNames = new Map();
function exhibitName(id) {
  if (!id) return null;
  if (!exhibitNames.has(id)) {
    const ptr = lk.lk_exhibit_name(id);
    exhibitNames.set(id, ptr ? utf8.decode(new Uint8Array(lk.memory.buffer, ptr, lk.lk_exhibit_name_len(id))) : null);
  }
  return exhibitNames.get(id);
}
const CAUSES = ['moved', 'toppled', 'broken', 'severed', 'scratched', 'spill', 'plumbing', 'pawprint'];
const damages = {
  total: () => lk.lk_damages(sim),
  inventory: () => lk.lk_inventory(sim),
  count: () => lk.lk_ledger_len(sim),
  // rows [from, count): { rec, cause, dollars, exhibit (id or 0), name,
  // material bits, and the body's class and gloss as the sim reports them
  // now } — enough for a claim form to file an unnamed thing under a heading
  rows(from = 0) {
    const n = lk.lk_ledger_len(sim), out = [];
    if (from >= n) return out;
    const d = new Float32Array(lk.memory.buffer, lk.lk_render_data(sim), lk.lk_body_count(sim) * FLOATS_PER_BODY);
    for (let k = from; k < n; k++) {
      const rec = lk.lk_ledger_rec(sim, k), ex = lk.lk_body_exhibit(sim, rec), o = rec * FLOATS_PER_BODY;
      out.push({ rec, cause: CAUSES[lk.lk_ledger_cause(sim, k)], dollars: lk.lk_ledger_dollars(sim, k), exhibit: ex, name: exhibitName(ex), material: lk.lk_body_material(sim, rec), cls: d[o], gloss: d[o + 13] });
    }
    return out;
  },
  exhibitName,
  exhibitPrice: (id) => lk.lk_exhibit_price(id),
};
{
  const qs = new URLSearchParams(location.search);
  if (qs.has('story') || qs.has('play')) {
    const api = {
      // `cats`: how many, or a cast, one kind id per cat (a story case's)
      setRoom: (room, cats) => {
        runCast = Array.isArray(cats) ? cats : null;
        cfg.room = room;
        cfg.cats = runCast ? runCast.length : cats;
        cfg.destruct = 1.0; // a run's tuning is fixed; never saved to lk-settings
        cfg.strength = 1;
        cfg.gravity = 1;
        cfg.weight = 1;
        rebuildSim();
        retune();
      },
      score: () => lk.lk_score(sim),
      damages,
      // what the sim calls a kind of cat (null: this sim has no such kind)
      kindName,
      // the title screen: the room plays itself (attractAim below); the
      // room and cast that were built at boot for it
      attract: setAttract,
      bootRoom: BOOT_ROOM,
      // what the player's hands are doing, for the first-run coach (run.js)
      input: () => ({ laser: dotActive, looks: lookMoves }),
      // the run's recording: go() when the clock starts, end(claim) when
      // it stops. end resolves to the run as a file (replay.js), or null
      // if this was not a run a board could replay. The snapshot is taken
      // before end returns; only the packing waits.
      record: {
        go: () => rec?.mark(),
        end: (claim = {}) => {
          const run = rec?.run({ ...claim, hash: [lk.lk_hash_lo(sim) >>> 0, lk.lk_hash_hi(sim) >>> 0] });
          return run ? simId().then((id) => encodeRun({ ...run, sim: id })) : Promise.resolve(null);
        },
      },
      // story stages a flashback as a lettered exhibit on the evidence
      // table, in miniature; drawing style and the Classic dials keep
      // following the player's settings. null hands the look back.
      presentation: (o) => setPresentation(o && { tiltShift: 1, ...o }),
      // what a room is worth, without disturbing the one on screen (a
      // throwaway build): story strikes some star thresholds from it
      appraise: (room, cats) => {
        const s = lk.lk_new_cfg(SEED, 0, cats, 1, room);
        const v = lk.lk_inventory(s);
        lk.lk_free(s);
        return v;
      },
    };
    // loaded on demand: Free Play fetches neither mode, Career never
    // fetches the courtroom
    if (qs.has('story')) {
      const { Story } = await import('./story.js?v=k81');
      game = new Story(api);
    } else {
      const { Career } = await import('./career.js?v=k81');
      game = new Career(api);
    }
  } else {
    mountNav({ left: '114px' }); // after reset + toss
  }
  // the engine, as the first row of the settings (nav.js): the other one
  // reopens at this case (a game mode's own `place`) or this room and cast
  mountEngineSetting(panel, () => (PLAY_MODE ? game?.shell?.host?.place?.() || {} : { room: cfg.room | 0, cats: cfg.cats | 0 }));
}

// arrow keys pan too (founder): held arrows glide the vantage. Signs
// follow view intent (right arrow reveals what's to the right), which
// is the opposite of the drag gestures' content-follows-finger signs
// because camera-right is world -x from this vantage.
const heldArrows = new Set();
addEventListener('keydown', (e) => {
  if (e.key.startsWith('Arrow') && !e.target.closest?.('input, select')) {
    heldArrows.add(e.key);
    e.preventDefault();
  }
});
addEventListener('keyup', (e) => heldArrows.delete(e.key));
addEventListener('blur', () => heldArrows.clear());
function arrowPan(dtMs) {
  if (!heldArrows.size) return;
  const s = (dtMs / 1000) * Math.max(2.2, FOCUS_D * 0.28);
  if (heldArrows.has('ArrowRight')) panXT -= s;
  if (heldArrows.has('ArrowLeft')) panXT += s;
  if (heldArrows.has('ArrowUp')) panYT += s;
  if (heldArrows.has('ArrowDown')) panYT -= s;
  clampPan();
  applyLook();
}

// --- fixed-tick loop -------------------------------------------------------
let last = performance.now();
let acc = 0;
const DT = 1000 / 60;
// catch-up cap: 100ms guards the death spiral in production; ?test=1
// raises it so headless playtests on software GL (~3fps) still run
// real-time sim seconds per wall second
const ACC_CAP = new URLSearchParams(location.search).has('test') ? 400 : 100;
let parked = false;

// --- the title screen plays the room by itself --------------------------------
// Story's splash (story.js) is the game, not a picture of it: the room is
// live behind the title and a dot wanders it with nobody's thumb on the
// pad. The wander is the viewer's own (Math.random, wall clock) and goes
// into the sim as any thumb would, as a ray. Waypoints are floor points,
// and now and then a spot up the back wall, so the cats run and climb.
function attractAim(dtMs) {
  const a = attract, dt = Math.min(dtMs, 100) / 1000;
  a.t += dt;
  if (a.dwell > 0) {
    a.dwell -= dt;
    if (a.dwell <= 0) {
      // every few stops the dot goes dark for a breath: the cats look up
      a.stops += 1;
      a.dark = a.stops % 5 === 0 ? 1.4 : 0;
      const up = Math.random() < 0.3;
      a.w = up
        ? [(Math.random() * 2 - 1) * roomHX * 0.7, 0.5 + Math.random() * 1.0, roomHZ - 0.06]
        : [(Math.random() * 2 - 1) * roomHX * 0.75, 0.03, (Math.random() * 1.5 - 0.7) * roomHZ];
    }
  } else {
    const dx = a.w[0] - a.p[0], dy = a.w[1] - a.p[1], dz = a.w[2] - a.p[2];
    const d = Math.hypot(dx, dy, dz), step = 1.7 * dt;
    if (d <= step) { a.p = [...a.w]; a.dwell = 0.7 + Math.random() * 1.3; }
    else { a.p[0] += (dx / d) * step; a.p[1] += (dy / d) * step; a.p[2] += (dz / d) * step; }
  }
  if (a.dark > 0) a.dark -= dt;
  dotActive = !(a.dark > 0);
  // a dot at rest is not interesting to a cat: it trembles in place
  const jx = Math.sin(a.t * 19) * 0.05, jz = Math.cos(a.t * 23) * 0.05;
  const o = beltWorld();
  const d = new THREE.Vector3(a.p[0] + jx, a.p[1], a.p[2] + jz).sub(o).normalize();
  laserRay.ox = o.x; laserRay.oy = o.y; laserRay.oz = o.z;
  laserRay.dx = d.x; laserRay.dy = d.y; laserRay.dz = d.z;
  // and the vantage drifts a little, so the diorama reads as a thing in a room
  yawT = Math.sin(a.t * 0.17) * 0.16;
}
function setAttract(on) {
  if (!!on === !!attract) return;
  attract = on ? { t: 0, p: [0, 0.03, 0], w: [0, 0.03, 0], dwell: 0.01, dark: 0, stops: 0 } : null;
  dotActive = false;
  aimScreen = null;
  if (!on) { yawT = HOME_YAW; }
}
function frame(now) {
  // a mode holding an opaque screen (story's courtroom) parks the sim and
  // the renderer behind it: nothing to see, and a phone's battery to spare
  if (game && game.frozen) {
    if (!parked) {
      // the looping sounds are driven per frame: silence them on the way in
      parked = true;
      setPurr(false);
      destructionEnergy = 0;
      if (bankOn()) engine.bed(0);
    }
    last = now;
    requestAnimationFrame(frame);
    return;
  }
  parked = false;
  const frameDt = Math.min(now - last, ACC_CAP);
  acc = Math.min(acc + frameDt, ACC_CAP);
  last = now;
  arrowPan(frameDt);
  const prevRay = { ...laserRay };
  if (attract) attractAim(frameDt);
  else if (testAim) {
    // a harness holding the dot on a world point (window.__lk.aimWorld):
    // the ray leaves where a thumb's would and goes straight at it
    if (!aimScreen) aimScreen = [0, 0];
    updateLaserRay();
    const d = new THREE.Vector3(...testAim).sub(new THREE.Vector3(laserRay.ox, laserRay.oy, laserRay.oz)).normalize();
    laserRay.dx = d.x; laserRay.dy = d.y; laserRay.dz = d.z;
  } else updateLaserRay();
  // when a slow frame catches up several ticks at once, sweep the ray
  // from last frame's aim to this frame's across them — the cat's
  // perception sees continuous dot motion, not a park-then-teleport
  // (matters at ~20fps on a struggling phone, and for the headless
  // playtest driver at software-GL frame rates)
  // a paused run holds the sim as well as the clock: a run is so many
  // ticks, and a board counts them (ADR-0003)
  if (testHold || (game && game.held)) acc = 0; // or a harness is stepping the sim itself
  const nTicks = Math.floor(acc / DT);
  let tickK = 0;
  while (acc >= DT) {
    tickK++;
    const f = nTicks > 1 ? tickK / nTicks : 1;
    const rx = prevRay.ox + (laserRay.ox - prevRay.ox) * f;
    const ry = prevRay.oy + (laserRay.oy - prevRay.oy) * f;
    const rz = prevRay.oz + (laserRay.oz - prevRay.oz) * f;
    let dx = prevRay.dx + (laserRay.dx - prevRay.dx) * f;
    let dy = prevRay.dy + (laserRay.dy - prevRay.dy) * f;
    let dz = prevRay.dz + (laserRay.dz - prevRay.dz) * f;
    const dl = Math.hypot(dx, dy, dz) || 1;
    dx /= dl; dy /= dl; dz /= dl;
    if (rec) rec.push(rx, ry, rz, dx, dy, dz, dotActive);
    lk.lk_step(sim, rx, ry, rz, dx, dy, dz, dotActive ? 1 : 0);
    const n = lk.lk_event_count(sim);
    for (let i = 0; i < n; i++) {
      const code = lk.lk_event(sim, i);
      if (game) ckCodes.push(code);
      const ev = code >>> 28; // type moved up when prop grew to 13 bits
      if (ev === 1) {
        // cat vocals ride the brain's state changes
        const to = code & 0xff;
        const ck = (code >> 8) & 0xff;
        // what a cat says, and how often. A chase is lock-on, windup, pounce
        // over and over: voiced every time it was a wall of trills and
        // chatter with a meow only for boredom. Now most moments pass in
        // silence, half of lock-ons are a plain meow, and the chatter
        // is the rare one.
        if (to === 1) sfx.cat(Math.random() < 0.5 ? 'meow' : 'trill', ck, 1500, 0.4); // lock-on: "mew?" or "brrrp?"
        if (to === 3) sfx.cat('chatter', ck, 3000, 0.15); // windup: now and then the chirp at prey
        if (to === 6) sfx.cat(Math.random() < 0.85 ? 'meow' : 'mew', ck, 4000, 1); // bored: "hey, keep playing"
        if (to === 7) sfx.cat('trill', ck, 2500, 0.7); // zoomies kick off with a trill
      }
      if (ev === 2) sfx.pounce(code & 0xfff);
      if (ev === 3) sfx.impact(meshes[(code >>> 12) & 0x1fff]);
      if (ev === 9) sfx.knock(meshes[(code >>> 12) & 0x1fff], (code & 0xfff) / 100); // Knocked: a blow, |dv| in cm/s
      if (ev === 4) sfx.crash(meshes[(code >>> 12) & 0x1fff]);
      if (ev === 5) sfx.scratch(panOf(meshes[(code >>> 12) & 0x1fff]), code & 0xfff);
      if (ev === 8) {
        const bm = meshes[(code >>> 12) & 0x1fff];
        if (((code >> 25) & 0x7) === 1) sfx.spark(panOf(bm));
        else sfx.paw(panOf(bm));
      }
      if (ev === 3 || ev === 4) {
        const chain = (code >> 25) & 0x7;
        const label = ev === 4 ? 'CRASH ' : '';
        popScore(`${label}+${code & 0xfff}${chain > 1 ? ` x${chain}` : ''}`, chain >= 4 || ev === 4);
        if (chain >= 4) shake = Math.max(shake, 0.5 + chain * 0.06);
        if (ev === 4) shake = Math.max(shake, 0.5);
        const prop = (code >>> 12) & 0x1fff;
        if (meshes[prop]) {
          burstPuffs(meshes[prop].position);
          if (ev === 4) burstPuffs(meshes[prop].position); // double burst for a break
        }
      } else if (ev === 5) {
        const piece = (code >>> 12) & 0x1fff;
        popScore('scratch!');
        if (meshes[piece]) burstPuffs(meshes[piece].position);
      } else if (ev === 6) {
        // structural collapse: the compound fell apart into its members
        const prop = (code >>> 12) & 0x1fff;
        const chain = (code >> 25) & 0x7;
        popScore(`CRUNCH +${code & 0xfff}${chain > 1 ? ` x${chain}` : ''}`, true);
        shake = Math.max(shake, 1.0);
        const m = meshes[prop];
        if (m) {
          burstPuffs(m.position);
          burstPuffs(m.position);
          sfx.snap(m); // splinters, the crack, the pieces hitting the floor
        }
      } else if (ev === 8) {
        // comedy garnish: paw prints (kind 0) and spark showers (kind 1).
        // Small pops, no shake, no puffs — the prop IS the visual.
        const kind = (code >> 25) & 0x7;
        popScore(kind === 1 ? `sparks +${code & 0xfff}` : `+${code & 0xfff}`);
      }
    }
    acc -= DT;
  }

  const count = lk.lk_body_count(sim);
  const ptr = lk.lk_render_data(sim);
  const data = new Float32Array(lk.memory.buffer, ptr, count * FLOATS_PER_BODY);
  // the single HUD meter follows the MOST ENGAGED cat (founder), not
  // cat 0: rank states by how engaged they read, break ties on interest
  const CAT_PRIORITY = [0, 6, 7, 8, 9, 4, 1, 3, 5, 9]; // idx = state
  let ckCats = 0, ckLoaf = 0, ckPuddles = 0;
  let hudEng = -1;
  let hudSt = 0;
  let hudAct = -1;
  let hudInterest = 0;
  let catPos = null;
  let catOrdinal = 0;
  let anyLoaf = false;
  const debugCats = [];
  for (let i = 0; i < count; i++) {
    const o = i * FLOATS_PER_BODY;
    if (data[o] === 3) {
      const k = catOrdinal++;
      let view = catViews.get(i);
      if (!view) {
        view = buildCat(k);
        catViews.set(i, view);
      }
      const x = data[o + 5], y = data[o + 6], z = data[o + 7];
      const f = data[o + 12] | 0; // per-cat: state in the low nibble, ambient act above
      const st = f & 15;
      const act = f >> 4;
      if (!catPos) catPos = [x, y, z]; // cat 0: debug LOS line
      const eng = (CAT_PRIORITY[st] ?? 0) * 10 + data[o + 13];
      if (eng > hudEng) {
        hudEng = eng;
        hudSt = st;
        hudAct = st === 0 ? act : -1;
        hudInterest = data[o + 13];
      }
      // ambient poses: idle cats live their act; bored cats sulk in a sit;
      // stalking cats with the creep hint drop into the hunt-walk crouch
      const pose = st === 6 ? 0 : st === 0 && act !== 3 ? act : -1;
      if (pose === 2) anyLoaf = true;
      const crouch = st === 2 && act === 1;
      const jump = catJump(view, k, st, x, y, z, tickK, frameDt);
      if (view.prev) {
        const vx = x - view.prev[0], vz = z - view.prev[2];
        const sp = Math.hypot(vx, vz) * 60;
        let leanTarget = 0;
        // (a cat going up, dropping back from a jump it missed, or settling
        // keeps facing what it jumped at: an edge it scrapes past pushes it
        // backward or aside, and a cat that turned to follow its velocity
        // turned its back on the ledge)
        if (sp > 0.25 && (jump.ph < 2 || jump.ph === 3)) {
          const target = Math.atan2(vx, vz);
          let d = target - view.facing;
          while (d > Math.PI) d -= 2 * Math.PI;
          while (d < -Math.PI) d += 2 * Math.PI;
          view.facing += d * 0.2;
          leanTarget = Math.max(-0.32, Math.min(0.32, d * 2.2)); // bank into turns
        }
        view.lean = (view.lean ?? 0) + (leanTarget - (view.lean ?? 0)) * 0.15;
        const swing = Math.min(0.7, sp * 0.22);
        for (let li = 0; li < view.legs.length; li++) {
          const leg = view.legs[li];
          // targets, then eased: cats are continuous, poses tween
          let lt;
          if (st === 9 && li < 2) {
            lt = -0.9 + Math.sin(now * 0.09 + (li ? Math.PI : 0)) * 0.7; // swat flurry
          } else if (st === 9) {
            lt = 0.25; // haunches planted
          } else if (crouch) {
            lt = 0.35 + Math.sin(now * 0.008 + leg.userData.phase) * 0.25; // hunt-walk
          } else if (pose === 0) {
            lt = li < 2 ? 0 : 1.3; // sit: haunches folded
          } else if (pose === 1) {
            lt = li === 0 ? -0.9 : li < 2 ? 0 : 1.3; // groom: one paw up
          } else if (pose === 2) {
            lt = 1.5; // loaf: everything tucked
          } else if (pose === 4) {
            lt = li < 2 ? -1.1 : 0; // stretch: front legs long
          } else {
            lt = Math.sin(now * 0.02 + leg.userData.phase) * swing;
          }
          leg.rotation.x = ease(leg.rotation.x, lt, 0.28);
        }
        // tail: idle sway, hard lash during windup and swat
        const lash =
          st === 3 || st === 9 ? Math.sin(now * 0.05) * 0.9 : Math.sin(now * 0.004) * 0.3;
        for (let s = 0; s < view.tailSegs.length; s++) {
          const t = (s + 1) / view.tailSegs.length;
          view.tailSegs[s].position.set(
            Math.sin(lash * t) * 0.14 * t,
            0.1 * t * t + 0.02,
            -0.16 * t
          );
        }
        // groom head-bob; loaf hunkers down; hunt-walk slinks low (tweened)
        view.head.position.y = ease(
          view.head.position.y,
          pose === 1 ? 0.1 + Math.sin(now * 0.025) * 0.02 : crouch ? 0.06 : 0.11,
          0.2
        );
        view.head.position.z = ease(view.head.position.z, pose === 1 ? 0.17 : crouch ? 0.24 : 0.2, 0.2);
        view.body.position.y = ease(view.body.position.y, pose === 2 || crouch ? -0.02 : 0.02, 0.2);
      }
      // slinky stretch: the torso lengthens with speed (fast cats pour)
      const spd = view.prev
        ? Math.hypot(x - view.prev[0], z - view.prev[2]) * 60
        : 0;
      const stretch = Math.min(1.38, 1 + spd * 0.13);
      view.body.scale.z = ease(view.body.scale.z, 1.5 * stretch, 0.15);
      view.body.scale.y = ease(view.body.scale.y, 0.92 / Math.sqrt(stretch), 0.15);
      // --- comedy beats -------------------------------------------------
      const vy = view.prev ? (y - view.prev[1]) * 60 : 0;
      if (st !== 4 && view.lastSt === 4 && (view.lastVy ?? 0) < -2.0 && !jump.ph) {
        // hard landing: tumble roll, dizzy stars, a bonk (a floor pounce's:
        // a jump up, made or missed, comes down on its feet)
        view.tumbleT = 0;
        view.starT = 2.0;
        sfx.land(panOf(view.group));
        sfx.cat('mrrow', view.k, 2500, 0.5);
      }
      // an idle cat says something now and then, and what it says is a
      // meow: the one call everyone knows was the one the game used least.
      // Rarer per cat the more cats there are, so a full house is not a choir
      if (st === 0) {
        view.nextMeow ??= now + 6000 + Math.random() * 14000;
        if (now > view.nextMeow) {
          view.nextMeow = now + 10000 + Math.random() * 16000;
          sfx.cat(Math.random() < 0.8 ? 'meow' : 'trill', view.k, 6000, 0.7 / Math.sqrt(Math.max(1, catViews.size)));
        }
      }
      if (st === 7 && now - (view.lastPuff ?? 0) > 110) {
        // zoomies kick up dust
        view.lastPuff = now;
        burstPuffs(new THREE.Vector3(x, y - 0.15, z));
      }
      if (view.tumbleT != null) {
        view.tumbleT += frameDt / 450;
        if (view.tumbleT >= 1) view.tumbleT = null;
      }
      if (!view.stars) view.stars = makeStars();
      if (view.starT > 0) {
        view.starT -= frameDt / 1000;
        view.stars.visible = true;
        view.stars.position.set(x, y + 0.3, z);
        view.stars.children.forEach((s, k) => {
          const a = now * 0.006 + (k * Math.PI * 2) / 3;
          s.position.set(Math.cos(a) * 0.16, Math.sin(now * 0.01 + k) * 0.02, Math.sin(a) * 0.16);
        });
      } else {
        view.stars.visible = false;
      }
      debugCats.push({ view, x, y, z, st, act, interest: data[o + 13], vis: data[o + 14] });
      view.lastSt = st;
      view.lastVy = vy;
      view.prev = [x, y, z];
      // temporal smoothing (founder: "a tiny amount, within 80ms"): the
      // sim ticks at 60Hz but frames don't, so raw tick positions judder,
      // and impulse pops (separation shoves, motor kicks) read as
      // discontinuities. dt-aware exponential filter, tau 28ms — settles
      // ~95% inside 80ms. Real teleports (toss rescue, reset) snap.
      if (
        !view.smooth ||
        Math.hypot(x - view.smooth[0], y - view.smooth[1], z - view.smooth[2]) > 0.5
      ) {
        view.smooth = [x, y, z];
      } else {
        const sa = 1 - Math.exp(-frameDt / 28);
        view.smooth[0] += (x - view.smooth[0]) * sa;
        view.smooth[1] += (y - view.smooth[1]) * sa;
        view.smooth[2] += (z - view.smooth[2]) * sa;
      }
      view.group.position.set(view.smooth[0], view.smooth[1] + view.lift, view.smooth[2]);
      view.group.rotation.x =
        view.tumbleT != null
          ? -Math.PI * 2 * view.tumbleT // full forward roll on a botched landing
          : jump.ph >= 2 && jump.ph <= 4
          ? jump.pitch // the blob stands on end with the jump too
          : ease(
              view.group.rotation.x,
              pose === 0 || pose === 1 ? -0.2 : pose === 4 ? 0.26 : crouch ? 0.07 : st === 3 ? 0.14 : 0,
              0.18
            );
      // windup: butt up, wiggling — the pounce telegraph
      view.group.rotation.y = view.facing + (st === 3 ? Math.sin(now * 0.045) * 0.24 : 0);
      view.group.rotation.z = view.lean ?? 0;
      // debug: tint each cat by its own state so attention reads at a glance
      const tint = debugLook ? STATE_TINT[st] ?? 0xffffff : view.coat;
      view.mats[0].color.setHex(tint);
      ckCats++;
      if (st === 0 && act === 2) ckLoaf++;
      // cat v2: the skinned rig replaces the blob but consumes the same
      // computed story — position, facing, lean, tumble, state pose, speed
      if (cfg.catver !== 'v1') {
        // coat, body and size by kind, then ordinal (catrig.js, KIND_LOOKS)
        // which sculpt: the setting's, or under 'mix' this cat's turn (catrig.js)
        const src = view.rig ? null : catRigs.get(catVariant(cfg.catver, view.k, cfg.room));
        if (src) view.rig = CatRig.forKind(src, scene, view.kind, view.k, kindSize(view.kind));
        if (view.rig) {
          view.group.visible = false;
          const rg = view.rig.group;
          rg.position.set(view.smooth[0], view.smooth[1], view.smooth[2]);
          rg.rotation.y = view.group.rotation.y;
          rg.rotation.z = view.lean ?? 0;
          view.rig.setVisible(true);
          view.rig.update(frameDt / 1000, {
            speed: spd,
            // a jump up is posed by its phase; everything else by the brain state
            // a cat that knows it cannot make the jump sits and looks up at
            // the dot (kinds.rs: every kind but the House Cat); the head
            // tracker does the looking
            pose: JUMP_POSE[jump.ph] ?? (lk.lk_cat_looks_up && lk.lk_cat_looks_up(sim, view.k) > 0 ? 'sit' : v2Pose(st, act, crouch)),
            st, act, // v7 reads the brain state itself: pupils, lids, ears, whiskers, tail
            mood: jump.ph === 4 ? 'swat' : null, // busy paws, not alarm (the tone rule)
            dot: dot.visible ? dot.position : null,
            tumble01: view.tumbleT,
            pitch: jump.pitch,
            flail: jump.flail,
            load: Math.max(0, Math.min(1, ((jump.rise ?? 0.9) - 0.35) / 1.1)), // a deeper gather for a higher jump
            // real vertical motion = the sim owns the height; the rig's
            // measured-contact pass must not fight a jump or a fall, and
            // must plant the paws again the moment a jump has landed
            airborne: jump.ph ? jump.ph >= 2 && jump.ph <= 4 : st === 4 || Math.abs(vy) > 0.8,
          });
        }
      } else if (view.rig) {
        view.rig.setVisible(false);
        view.group.visible = true;
      }
      continue;
    }
    if (data[o] === 4) {
      // tombstone: the body shattered — hide its mesh, shards have their own
      if (meshes[i]) meshes[i].visible = false;
      continue;
    }
    if (!meshes[i]) {
      if (clothSet.has(i)) {
        meshes[i] = clothDummy; // skinned by its patch, not per-particle
      } else {
        // a piece of a broken thing (shape 3) is never handed to the art
        // as a new object: it is cut out of the thing it came from
        meshes[i] = (data[o + 1] === 3 && pieceMesh(i, data, o)) || meshFor(i, data[o + 1], data[o + 2], data[o + 3], data[o + 4], data[o], data[o + 6], data[o + 13], data[o + 14], data[o + 5], data[o + 7]);
        meshes[i].userData.half = [data[o + 2], data[o + 3], data[o + 4]];
        meshes[i].userData.snd = soundClass(i, data[o + 1], data[o + 2], data[o + 3], data[o + 4], data[o], data[o + 13]);
        // a puddle born mid-play is a spill landing: splash
        if (meshes[i].userData.puddle && now - roomBuiltAt > 2000) sfx.splash(-data[o + 5] / 3, data[o + 2] > 0.12 ? 2 : data[o + 2] > 0.06 ? 1 : 0);
        // spawned pieces (flag carries parent rec + 1) inherit the parent
        // mesh's color — TV shards look like the TV, not a fresh rainbow
        if (data[o] === 2 && !meshes[i].userData.spark && !meshes[i].userData.cut) {
          const parent = (data[o + 12] | 0) >> 1;
          if (parent > 0 && meshes[parent - 1]) {
            let pc = null;
            meshes[parent - 1].traverse((n) => {
              if (!pc && n.material && n.material.color && !n.isSprite) pc = n.material.color;
            });
            if (pc) {
              eachMat(meshes[i], (mat) => {
                if (mat.color) mat.color.copy(pc);
              });
              meshes[i].userData.parentColored = true;
            }
          }
        }
        eachMat(meshes[i], (mat) => (mat.wireframe = debugLook));
      }
    }
    const m = meshes[i];
    m.position.set(data[o + 5], data[o + 6], data[o + 7]);
    m.quaternion.set(data[o + 8], data[o + 9], data[o + 10], data[o + 11]);
    if (data[o] === 0 && data[o + 13] > 0.8 && data[o + 3] < 0.004 && data[o + 6] < 0.1) ckPuddles++;
    if (m.userData.puddle) {
      // the sim floods the puddle by growing its stream dims
      const s = data[o + 2] / m.userData.puddle.a0;
      m.scale.set(s, 1, s);
    }
    if (data[o] === 2 && (data[o + 12] & 1) && m.material && !m.userData.parentColored) m.material.emissive?.setHex(0x551111);
    if (data[o] === 1 && m.material) {
      // scratch wear: each stage mats and darkens the fabric a little
      const wear = data[o + 12] | 0;
      if ((m.userData.wear | 0) !== wear) {
        for (let w = m.userData.wear | 0; w < wear; w++) m.material.color.multiplyScalar(0.8);
        m.userData.wear = wear;
      }
    }
  }

  setPurr(anyLoaf); // a loafing cat purrs
  shake *= 0.85;
  if (shake < 0.02) shake = 0;
  tickPuffs(frameDt / 1000);
  {
    const ea = 1 - Math.exp(-frameDt / 110);
    updateWings();
    panX += (panXT - panX) * ea;
    panY += (panYT - panY) * ea;
    lookYaw += (yawT - lookYaw) * ea;
    lookPitch += (pitchT - lookPitch) * ea;
    if (Math.abs(zoomT - zoom) > 0.0004) {
      zoom += (zoomT - zoom) * ea;
      resize();
    }
  }
  applyLook(Math.sin(now * 0.0006) * 0.012);

  const L = new Float32Array(lk.memory.buffer, lk.lk_laser(sim), 10);
  const lit = dotActive && L[0] > 0.5;
  dot.visible = spill.visible = beam.visible = glow.visible = lit;
  if (lit) {
    const n = new THREE.Vector3(L[4], L[5], L[6]);
    dot.position.set(L[1], L[2], L[3]).addScaledVector(n, 0.012);
    // coherent shimmer: speckle-style flicker on the glow + jittering
    // sparkles inside the spill; a star glint blooms on glossy surfaces
    const flicker = 0.82 + Math.random() * 0.36;
    dot.scale.setScalar(0.94 + Math.random() * 0.12);
    glow.position.copy(dot.position).addScaledVector(n, 0.05);
    glow.material.opacity = (0.35 + 0.5 * L[8]) * flicker;
    spill.position.set(L[1], L[2], L[3]).addScaledVector(n, 0.006);
    spill.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    spill.scale.setScalar(L[7]);
    spill.material.opacity = (0.15 + 0.35 * L[8]) * (0.9 + 0.2 * flicker);
    const helper = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const t1 = new THREE.Vector3().crossVectors(n, helper).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1);
    for (const s of sparkles) {
      if (Math.random() < 0.55) {
        const r = Math.random() * L[7] * 0.9;
        const a = Math.random() * Math.PI * 2;
        s.position
          .copy(dot.position)
          .addScaledVector(t1, Math.cos(a) * r)
          .addScaledVector(t2, Math.sin(a) * r)
          .addScaledVector(n, 0.02);
        s.scale.setScalar(0.02 + Math.random() * 0.045);
        s.material.opacity = 0.4 + Math.random() * 0.6;
        s.visible = true;
      } else {
        s.visible = false;
      }
    }
    // surface gloss back out of the sim's spill law: spill = 0.05 + (1-g)*0.15
    const surfGloss = Math.min(1, Math.max(0, 1 - (L[7] - 0.05) / 0.15));
    glint.visible = surfGloss > 0.55;
    if (glint.visible) {
      glint.position.copy(dot.position).addScaledVector(n, 0.03);
      glint.scale.setScalar((0.09 + 0.22 * surfGloss) * (0.8 + 0.4 * Math.random()));
      glint.material.rotation = now * 0.0012;
      glint.material.opacity = 0.6 + 0.4 * L[8];
    }
    placeBeam(beltWorld(), dot.position);
  } else {
    glint.visible = false;
    for (const s of sparkles) s.visible = false;
  }
  // debug: per-cat LOS lines (eye -> dot, green = that cat sees it).
  // (tags update after render, below, so they use this frame's matrices)
  for (const d of debugCats) {
    d.view.los.visible = debugLook && lit;
    if (d.view.los.visible) {
      d.view.losGeo.setFromPoints([
        new THREE.Vector3(d.x, d.y + 0.16, d.z),
        dot.position,
      ]);
      d.view.los.material.color.setHex(d.vis > 0.05 ? 0x44ff66 : 0xff4455);
    }
  }

  // story counts dollars where the other modes count score
  scoreEl.textContent = game && game.hudScore ? game.hudScore(frameDt) : lk.lk_score(sim);
  if (lightOverlays.length) {
    const off = lk.lk_lights_off(sim);
    lightOverlays.forEach((ov, zi) => (ov.visible = (off & (1 << zi)) !== 0));
    floorLights.forEach((fl, zi) => (fl.intensity = (off & (1 << zi)) !== 0 ? 0.06 : 0.6));
  }
  const stName =
    hudSt === 0 && hudAct >= 0
      ? `IDLE·${AMB_NAMES[hudAct] ?? '?'}`
      : STATE_NAMES[hudSt] ?? '?';
  stateEl.textContent = debugLook ? `${stName} · vis ${(L[9] ?? 0).toFixed(2)}` : stName;
  meterEl.style.width = `${(hudInterest * 100).toFixed(0)}%`;

  if (lightsDirty && count > 0) {
    applyLightBudget(); // every mesh for this room now exists
    lightsDirty = false;
  }
  for (const l of litLights) {
    const bi = l.userData.bodyIndex;
    if (bi === undefined) continue;
    const bcls = data[bi * 15];
    const broken = bcls === 4 || (l.userData.wasClass === 1 && bcls === 2);
    l.intensity = broken ? 0 : l.userData.base;
  }
  for (const gs of glowSprites) {
    const bi = gs.userData.bodyIndex;
    if (bi === undefined) continue;
    const bcls = data[bi * 15];
    gs.visible = !(bcls === 4 || (gs.userData.wasClass === 1 && bcls === 2));
  }
  for (const p of animParts) {
    // a severed or shattered host stops its make-believe motion — the
    // sim's real inertia owns it now (the fan head spins off for real)
    if (p.host) {
      const hb = p.host.userData.bodyIndex;
      const hc = data[hb * 15];
      if (p.host.userData.cls === 1 && hc !== 1) continue;
    }
    // 10 rad/s (founder: 1/3 the old rate). 30 rad/s put the 5-blade
    // passing frequency at ~24Hz — right in the wagon-wheel strobe zone
    // for 30/60fps displays with no motion blur, so the fan phase-locked
    // and looked parked. Oscillation rates unchanged.
    if (p.mode === 'spin') p.node.rotation.z = now * 0.01;
    else if (p.mode === 'pend') p.node.rotation.z = Math.sin(now * 0.0015) * 0.16;
    else if (p.mode === 'flicker') {
      // a tired tube: mostly on, with a stutter every few seconds
      const t = now * 0.001 + p.seed;
      const stutter = Math.sin(t * 7.3) * Math.sin(t * 13.1) * Math.sin(t * 0.37);
      const on = stutter > 0.55 ? 0.35 : 1;
      p.node.material.opacity = on;
      p.glow.material.opacity = 0.85 * on;
      p.node.parent.userData.flicker = on;
    } else p.node.rotation.y = Math.sin(now * 0.0011) * 0.7;
  }
  updateCloths(data);
  updateRings(data);
  if (game) {
    for (const c of ckCodes) {
      let dims = null;
      const p = (c >>> 12) & 0x1fff;
      if ((c >>> 28) === 4 && p < count) dims = [data[p * 15 + 2], data[p * 15 + 3], data[p * 15 + 4]];
      game.event(c, dims);
    }
    ckCodes.length = 0;
    game.frame(frameDt, { puddles: ckPuddles, cats: ckCats, loafing: ckLoaf });
  }
  bedFrame();
  lightFrame(now, data, lk.lk_body_count(sim));
  hazeFrame(now);
  presentation.frame(now, { cats: debugCats, dot: dot.visible ? dot.position : null, haze, page: zoom / zoomHome });
  if (postActive) composer.render();
  else renderer.render(scene, camera);

  // floating per-cat state tags — projected AFTER render so the camera
  // matrices match the drawn frame exactly, with a view-space front test
  // (points outside the frustum otherwise produce plausible-looking NDC
  // and the tags float over empty space)
  const v3 = new THREE.Vector3();
  for (const d of debugCats) {
    if (!debugLook) {
      d.view.tag.style.display = 'none';
      continue;
    }
    v3.set(d.x, d.y + 0.42, d.z).applyMatrix4(camera.matrixWorldInverse);
    const front = v3.z < 0;
    v3.applyMatrix4(camera.projectionMatrix);
    const on = front && Math.abs(v3.x) < 1.02 && Math.abs(v3.y) < 1.02;
    d.view.tag.style.display = on ? 'block' : 'none';
    if (on) {
      const { w, h } = viewSize();
      d.view.tag.style.left = `${((v3.x + 1) / 2) * w}px`;
      d.view.tag.style.top = `${((-v3.y + 1) / 2) * h}px`;
      const name = d.st === 0 ? `IDLE·${AMB_NAMES[d.act] ?? '?'}` : STATE_NAMES[d.st] ?? '?';
      d.view.tag.textContent = `${name} i${d.interest.toFixed(2)} v${d.vis.toFixed(2)}`;
    }
  }
  requestAnimationFrame(frame);
}
layoutRoom();
stateEl.textContent = 'PAD = LASER · DRAG ROOM = LOOK';
requestAnimationFrame(frame);

// test hook (PewPew pattern): lets an automated driver aim at world points;
// `damages` (above, by the game modes) rides along for the claim-form checks
window.__lk = {
  damages,
  // story mode's seam (looks.js): { backdrop, style, tiltShift, exhibit,
  // outline, punch }, any subset; null hands the look back to the settings
  setPresentation,
  presentation,
  renderer,
  aimPad(wx, wy, wz) {
    // the laser leaves the BELT, not the camera: aiming exactly at a
    // world point means finding where the belt->target line crosses the
    // focus plane, and pressing the pad spot whose ray goes through
    // THAT — projecting the raw target only works for points already on
    // the plane (playtest-caught: floor lures landed short)
    const { w, h } = viewSize();
    const T = new THREE.Vector3(wx, wy, wz);
    const belt = beltWorld();
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    const s = (FOCUS_D - belt.clone().sub(camera.position).dot(fwd)) /
      Math.max(0.05, T.clone().sub(belt).dot(fwd));
    const p = belt.clone().add(T.sub(belt).multiplyScalar(s));
    const v = p.project(camera);
    const sx = ((v.x + 1) / 2) * w;
    const sy = ((-v.y + 1) / 2) * h;
    const r = pad.getBoundingClientRect();
    const fx = Math.max(0, Math.min(1, (sx - r.left) / r.width));
    const fy = Math.max(0, Math.min(1, (sy / h - 0.08) / 0.52));
    return [r.left + fx * r.width, r.top + fy * r.height];
  },
  score: () => lk.lk_score(sim),
  sfx,
  setPurr,
  // sound audit: a body's sound class and voice; pass a name to give the
  // mesh that voice (what a room module does with userData.voice), and
  // hit(i) to play its impact as a topple would
  voice: (i, name) => {
    const m = meshes[i];
    if (!m) return null;
    if (name !== undefined) m.userData.voice = name;
    return { voice: m.userData.voice ?? null, snd: m.userData.snd ?? null };
  },
  hit: (i) => sfx.impact(meshes[i]),
  // facing audit (the moonwalk bug): for each v2 cat, the heading of its
  // head-minus-tail bone vector vs its velocity heading — aligned means
  // the cat runs nose-first
  catFacing: () => {
    const out = [];
    for (const view of catViews.values()) {
      if (!view.rig || !view.prev) continue;
      const hv = new THREE.Vector3(), tv = new THREE.Vector3();
      view.rig.bones.head.getWorldPosition(hv);
      view.rig.bones.tail.getWorldPosition(tv);
      out.push({
        bodyYaw: Math.atan2(hv.x - tv.x, hv.z - tv.z),
        facing: view.facing,
        pos: [...view.prev],
      });
    }
    return out;
  },
  // every cat: brain state, ambient act, where it is on screen, and (v7) its
  // body type and current mood — for catching a stalk or a pounce on camera
  cats: () => {
    const { w, h } = viewSize();
    return [...catViews.values()].map((view) => {
      const v = view.group.position.clone().project(camera);
      return {
        k: view.k, st: view.lastSt, pos: view.prev && [...view.prev],
        screen: [Math.round(((v.x + 1) / 2) * w), Math.round(((-v.y + 1) / 2) * h)],
        build: view.rig?.build, mood: view.rig?.expr?.mood, kind: view.kind, jump: view.jump?.ph, pose: view.rig?.pose,
      };
    });
  },
  pan: () => [panX, panY],
  // frame a zone at once (pan in world metres, zoom as the pinch would, look
  // in radians): headless GL is far too slow to wait for the eased camera
  view: (px = 0, py = 0, z = 1, yaw = HOME_YAW, pitch = HOME_PITCH) => {
    panXT = px; panYT = py; clampPan();
    panX = panXT; panY = panYT;
    zoom = zoomT = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
    lookYaw = yawT = Math.max(-YAW_LIM, Math.min(YAW_LIM, yaw));
    lookPitch = pitchT = Math.max(PITCH_MIN, Math.min(PITCH_MAX, pitch));
    resize();
    applyLook();
    return [panX, panY, zoom];
  },
  zoom: () => zoom,
  laser: () => [...new Float32Array(lk.memory.buffer, lk.lk_laser(sim), 10)],
  rings: () => {
    const n = lk.lk_ring_count(sim);
    return Array.from({ length: n }, (_, i) => lk.lk_ring_info(sim, i) >>> 0).map((v) => ({
      rec: v & 0x7fffffff,
      attached: !!(v >>> 31),
    }));
  },
  // (a thrown or struck thing is not something a recording carries: the
  // run stops being one a board would take)
  fling: (i, x, y, z) => { rec?.taint(); lk.lk_fling(sim, i, x, y, z); },
  // break one thing with a chosen blow: a jump in velocity, m/s (a thing
  // breaks by itself past 1.6 over the Destruction setting). Returns the
  // number of pieces. piece(i) says what a piece is a piece of; brittle(i)
  // whether a body can still break.
  strike: (i, x, y, z) => { rec?.taint(); return lk.lk_strike(sim, i, x, y, z); },
  // hold the dot on a world point, frame after frame, with the laser on
  // (no arguments: let go). Goes in as a ray, as the pad's does.
  aimWorld: (x, y, z) => { testAim = x === undefined ? null : [x, y, z]; dotActive = !!testAim; if (!testAim) aimScreen = null; },
  // look from a point at a point with a field of view, bypassing the pan
  // and zoom limits (null hands the camera back); steps(n) runs the sim n
  // ticks at once with the laser off, dropping their events
  eye: (from, to, fov = 30) => { testEye = from ? { from, to, fov } : null; if (!testEye) resize(); applyLook(); },
  steps: (n) => { for (let k = 0; k < n; k++) { rec?.push(0, 1.25, -5.35, 0, 0, 1, 0); lk.lk_step(sim, 0, 1.25, -5.35, 0, 0, 1, 0); } },
  // how the recording of the sim now running stands
  recorded: () => rec && { n: rec.n, go: rec.go, events: rec.events.length, tainted: rec.tainted, over: rec.over },
  // the last finished run as a file (story and Career keep it), base64
  replay: async () => { const b = game?.lastRun && (await game.lastRun); if (!b) return null; let t = ''; for (let i = 0; i < b.length; i += 8192) t += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(t); },
  hold: (on = true) => { testHold = !!on; },
  piece: (rec) => meshes[rec]?.userData.piece ?? null,
  mesh: (rec) => meshes[rec] ?? null,
  brittle: (rec) => !!lk.lk_body_brittle(sim, rec),
  material: (rec) => lk.lk_body_material(sim, rec),
  plan: (rec) => breakShape(rec),
  spin: (i, x, y, z) => { rec?.taint(); lk.lk_spin(sim, i, x, y, z); },
  row: (rec) => {
    const d = new Float32Array(lk.memory.buffer, lk.lk_render_data(sim), lk.lk_body_count(sim) * FLOATS_PER_BODY);
    return Array.from(d.slice(rec * FLOATS_PER_BODY, rec * FLOATS_PER_BODY + FLOATS_PER_BODY));
  },
  count: () => lk.lk_body_count(sim),
  // hold the backdrop's animation at t seconds (null lets it run)
  freezeBackdrop: (t) => { presentation.freeze = t ?? undefined; },
  // slide the window without touching zoom or look (view() sets all five)
  panTo: (px = 0, py = 0) => { panXT = px; panYT = py; clampPan(); panX = panXT; panY = panYT; applyLook(); return [panX, panY, zoom]; },
  // what the scene costs to draw: one extra direct render, counted (draw
  // calls include the shadow pass), for comparing rooms
  perf: () => {
    renderer.info.autoReset = false;
    renderer.info.reset();
    renderer.render(scene, camera);
    const r = { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures };
    renderer.info.autoReset = true;
    return r;
  },
  meshAt: (i) => {
    const m = meshes[i];
    return m ? { puddle: !!m.userData.puddle, scale: +m.scale.x.toFixed(3), kids: m.children.length, vis: m.visible, y: +m.position.y.toFixed(4) } : null;
  },
  screenAt: (i) => {
    const m = meshes[i];
    if (!m) return null;
    const { w, h } = viewSize();
    const v = m.position.clone().project(camera);
    return [Math.round(((v.x + 1) / 2) * w), Math.round(((-v.y + 1) / 2) * h)];
  },
  body: (rec) => {
    const d = new Float32Array(lk.memory.buffer, lk.lk_render_data(sim), lk.lk_body_count(sim) * FLOATS_PER_BODY);
    const o = rec * FLOATS_PER_BODY;
    return [d[o + 5], d[o + 6], d[o + 7]];
  },
  cat: () => {
    const count = lk.lk_body_count(sim);
    const ptr = lk.lk_render_data(sim);
    const d = new Float32Array(lk.memory.buffer, ptr, count * FLOATS_PER_BODY);
    for (let i = 0; i < count; i++) {
      const o = i * FLOATS_PER_BODY;
      if (d[o] === 3) return [d[o + 5], d[o + 6], d[o + 7], d[o + 12]];
    }
    return null;
  },
};
