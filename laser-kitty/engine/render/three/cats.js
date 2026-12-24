// cats.js — the cat views. Each cat row carries its brain state and
// ambient act (flag), interest (gloss slot) and visibility (tint slot);
// the view turns that into a facing, a lean, a tumble and a pose name and
// hands them to the rig.
//
// The rig is the demo's own catrig.js, imported, never copied: v2 (the
// CC-BY toon cat) by default, the house-built cats (v3..v7) through the
// same driver. This file is the thin adapter main.js's cat block is in the
// shipping viewer, and it is laid out in that block's order on purpose:
// when the block changes (a jump pose, a new kind), the change to make
// here is the same few lines. What a cat DOES is the sim's; what a pose
// looks like is the rig's; only "which pose name, from which state" and
// the comedy beats between them live here.
//
// One deliberate difference: the shipping viewer measures speed as
// distance per frame times sixty, which is right at 60 fps and runs fast
// at any lower frame rate; here it is distance over the frame's seconds.
import * as THREE from 'three';
import { F, catState, catAct } from '../../seam.js?v=k81';
import { CatRig, catVariant, catVariants } from '../../../catrig.js?v=k81';
import { ramp } from './textures.js?v=k81';

const COATS = [0xff9d45, 0x8a8f9e, 0xf5f0e6, 0x3d3a45]; // orange, grey, cream, black
const DARKS = [0xd97f2e, 0x6b7080, 0xd8cfc0, 0x2a2830];
const KIND_CHONK = 1;
// a chonk is drawn a chonk: v7 has the body for it; every other cat model
// is the same sculpt made wide (x, y, z)
const CHONK_SCALE = [1.34, 1.14, 1.2], CHONK_SCALE_V7 = [1.12, 1.12, 1.12];
const ease = (c, t, a) => c + (t - c) * a;

/** sim brain state (+ ambient act) -> catrig pose name; null = locomote (main.js v2Pose) */
function v2Pose(st, act, crouch) {
  if (st === 3) return 'windup';
  if (st === 4) return 'pounce';
  if (st === 9) return 'swat';
  if (st === 6) return 'sit';
  if (crouch) return 'crouch';
  if (st === 0) return [null, 'groom', 'loaf', null, 'stretch'][act] ?? (act === 0 ? 'sit' : null);
  return null;
}

/** the v1 blob: what a cat is until its rig has loaded (a second or two on a phone) */
function blob(k) {
  const toon = (c) => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp });
  const fur = toon(COATS[k % 4]), dark = toon(DARKS[k % 4]), white = toon(0xfff4e6);
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), fur);
  body.scale.set(1.05, 0.92, 1.5);
  body.position.y = 0.02;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 10), fur);
  head.position.set(0, 0.11, 0.2);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), white);
  muzzle.position.set(0, 0.085, 0.265);
  g.add(body, head, muzzle);
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.075, 4), dark);
    ear.position.set(0.053 * sx, 0.2, 0.185);
    ear.rotation.z = -0.25 * sx;
    g.add(ear);
  }
  const legs = [];
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.14, 0.035), dark);
    leg.position.set(0.065 * sx, -0.12, 0.11 * sz);
    leg.userData.phase = sz > 0 ? (sx > 0 ? 0 : Math.PI) : (sx > 0 ? Math.PI : 0);
    g.add(leg);
    legs.push(leg);
  }
  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.2, 4, 8), fur);
  tail.position.set(0, 0.1, -0.24);
  tail.rotation.x = -0.9;
  g.add(tail);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: g, body, legs, tail };
}

let starTex = null;
/** dizzy stars for the compose-yourself beat after a botched landing */
function makeStars() {
  if (!starTex) {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    g.translate(16, 16);
    g.fillStyle = '#ffe86b';
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const r = k % 2 ? 5 : 12, a = (k * Math.PI) / 5 - Math.PI / 2;
      g[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    g.fill();
    starTex = new THREE.CanvasTexture(c);
  }
  const grp = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, depthWrite: false }));
    s.scale.setScalar(0.055);
    grp.add(s);
  }
  grp.visible = false;
  return grp;
}

export class Cats {
  /** catver: 'v1' the blob, 'v2' the rigged toon cat (default), 'v3'..'v7' the house-built cats, 'mix' the cats taking turns (catrig.js) */
  constructor(scene, { catver = 'v2', dust = null } = {}) {
    this.scene = scene;
    this.dust = dust;
    this.views = new Map();
    this.rigs = new Map(); // sculpt number -> its loaded source (one, or the mix's several)
    this.catver = catver;
    this.kinds = [];
    this.count = 0;
    this.roomId = 0;
    this.seen = []; // this frame's cats, for whoever stages them (the tilt-shift keeps them in focus)
    if (catver !== 'v1') {
      for (const variant of catVariants(catver)) {
        CatRig.source(variant).then((g) => {
          // v7 comes in body types, polygonized on first use: do the ones this room needs at load
          g.warm?.(Math.max(1, this.count));
          this.rigs.set(variant, g);
        }).catch((e) => console.error('cat rig load failed; blob cats', e));
      }
    }
  }

  /** a new room: the kind of each cat by ordinal (seam RoomInfo.cats) */
  room(info) {
    this.clear();
    this.kinds = info.cats || [];
    this.roomId = info.id | 0;
    this.count = this.kinds.length;
  }

  drop(v) {
    this.scene.remove(v.blob.group);
    this.scene.remove(v.stars);
    if (v.rig) v.rig.dispose();
  }

  clear() {
    for (const v of this.views.values()) this.drop(v);
    this.views.clear();
  }

  begin() { this.seen.length = 0; }

  /** one cat row; k = the cat's ordinal; dt seconds, now seconds (a render clock); dot = laser dot position or null */
  update(i, k, rows, o, dt, now, dot) {
    let v = this.views.get(i);
    if (!v) {
      v = { k, kind: this.kinds[k] | 0, blob: blob(k), stars: makeStars(), rig: null, prev: null, smooth: null, facing: 0, lean: 0, tumbleT: null, starT: 0, lastSt: 0, lastVy: 0, lastPuff: -1 };
      if (v.kind === KIND_CHONK) v.blob.group.scale.fromArray(CHONK_SCALE);
      this.scene.add(v.blob.group, v.stars);
      this.views.set(i, v);
    }
    const x = rows[o + F.PX], y = rows[o + F.PY], z = rows[o + F.PZ];
    const flag = rows[o + F.FLAG];
    const st = catState(flag), act = catAct(flag);
    // stalking cats with the creep hint drop into the hunt-walk crouch
    const crouch = st === 2 && act === 1;
    let sp = 0, vy = 0;
    if (v.prev && dt > 0) {
      const vx = (x - v.prev[0]) / dt, vz = (z - v.prev[2]) / dt;
      vy = (y - v.prev[1]) / dt;
      sp = Math.hypot(vx, vz);
      let leanT = 0;
      if (sp > 0.25) {
        let d = Math.atan2(vx, vz) - v.facing;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        v.facing += d * 0.2;
        leanT = Math.max(-0.32, Math.min(0.32, d * 2.2)); // bank into turns
      }
      v.lean += (leanT - v.lean) * 0.15;
    }
    // --- comedy beats ---------------------------------------------------
    if (st !== 4 && v.lastSt === 4 && v.lastVy < -2.0) {
      // hard landing: tumble roll, dizzy stars
      v.tumbleT = 0;
      v.starT = 2.0;
    }
    if (st === 7 && this.dust && now - v.lastPuff > 0.11) {
      // zoomies kick up dust
      v.lastPuff = now;
      this.dust.burst(x, y - 0.15, z, 0.07, 0xfff0dc, 3);
    }
    if (v.tumbleT != null) {
      v.tumbleT += dt / 0.45;
      if (v.tumbleT >= 1) v.tumbleT = null;
    }
    if (v.starT > 0) {
      v.starT -= dt;
      v.stars.visible = true;
      v.stars.position.set(x, y + 0.3, z);
      v.stars.children.forEach((s, n) => {
        const a = now * 6 + (n * Math.PI * 2) / 3;
        s.position.set(Math.cos(a) * 0.16, Math.sin(now * 10 + n) * 0.02, Math.sin(a) * 0.16);
      });
    } else v.stars.visible = false;
    v.lastSt = st;
    v.lastVy = vy;
    v.prev = [x, y, z];
    // temporal smoothing, tau 28 ms: the sim ticks at 60 Hz, frames don't; real teleports (a toss, a reset) snap
    if (!v.smooth || Math.hypot(x - v.smooth[0], y - v.smooth[1], z - v.smooth[2]) > 0.5) v.smooth = [x, y, z];
    else {
      const sa = 1 - Math.exp(-(dt * 1000) / 28);
      v.smooth[0] += (x - v.smooth[0]) * sa;
      v.smooth[1] += (y - v.smooth[1]) * sa;
      v.smooth[2] += (z - v.smooth[2]) * sa;
    }
    this.seen.push({ x, y, z, st, act });
    // windup: butt up, wiggling — the pounce telegraph
    const yaw = v.facing + (st === 3 ? Math.sin(now * 45) * 0.24 : 0);
    // the skinned rig replaces the blob but consumes the same computed
    // story: position, facing, lean, tumble, state pose, speed
    // which sculpt: the setting's, or under 'mix' this cat's turn (catrig.js)
    const src = v.rig || this.catver === 'v1' ? null : this.rigs.get(catVariant(this.catver, v.k, this.roomId));
    if (src) {
      // coat by ordinal; v7's body by kind (the chonk's is the chonk build, the rest share the other three)
      const chonk = v.kind === KIND_CHONK;
      v.rig = new CatRig(src, this.scene, v.k, { build: chonk ? 1 : [0, 2, 3][v.k % 3] });
      if (chonk) v.rig.group.scale.fromArray(src.forBuild ? CHONK_SCALE_V7 : CHONK_SCALE);
    }
    if (v.rig) {
      v.blob.group.visible = false;
      const rg = v.rig.group;
      rg.position.set(v.smooth[0], v.smooth[1], v.smooth[2]);
      rg.rotation.y = yaw;
      rg.rotation.z = v.lean;
      v.rig.setVisible(true);
      v.rig.update(dt, {
        speed: sp,
        pose: v2Pose(st, act, crouch),
        st, act, // v7 reads the brain state itself: pupils, lids, ears, whiskers, tail
        dot,
        tumble01: v.tumbleT,
        // real vertical motion = the sim owns the height; the rig's
        // measured-contact pass must not fight a jump or a fall
        airborne: st === 4 || Math.abs(vy) > 0.8,
      });
      return;
    }
    const b = v.blob;
    b.group.position.set(v.smooth[0], v.smooth[1], v.smooth[2]);
    b.group.rotation.set(v.tumbleT != null ? -Math.PI * 2 * v.tumbleT : 0, yaw, v.lean);
    const swing = Math.min(0.7, sp * 0.22);
    for (const leg of b.legs) leg.rotation.x = ease(leg.rotation.x, Math.sin(now * 20 + leg.userData.phase) * swing, 0.28);
    b.tail.rotation.z = Math.sin(now * (st === 3 || st === 9 ? 50 : 4)) * (st === 3 || st === 9 ? 0.9 : 0.3);
    const stretch = Math.min(1.38, 1 + sp * 0.13);
    b.body.scale.z = ease(b.body.scale.z, 1.5 * stretch, 0.15);
  }

  /** cats whose rows are gone (room rebuilt with fewer) */
  prune(alive) {
    for (const [i, v] of this.views) {
      if (alive.has(i)) continue;
      this.drop(v);
      this.views.delete(i);
    }
  }
}
