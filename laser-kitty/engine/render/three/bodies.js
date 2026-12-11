// bodies.js — one view per sim record, built the first frame its row is
// seen and kept by index (records are never reused: a shattered body is a
// tombstone row forever, a severed board keeps its record and its view).
// A view is a list of instanced parts; its transform comes from the row.
// The one exception is a piece of a broken thing (a shape-3 row): it is cut
// from its root's own art (shards.js) and is an Object3D of its own.
//
// Destruction, renderer-side only (the sim is never asked or changed):
//   Broke (4) on a body now tombstoned — a shatter. A brittle body is gone
//     at once and its pieces, cut from it, stand where it stood (the
//     shipping viewer's swap); dust puffs at the break and crumbs fly and
//     settle (debris.js). Broke on a live body is a spill.
//   Severed (6) — a compound came apart: its boards leave whole (they are
//     real sim bodies and their views draw on), splinters fly off every
//     member, a cloud rolls off the wreck, its fixtures go dark.
//   Any other tombstone (a spark burning out, a spent drop) crumbles over
//     CRUMBLE_S (crumble.js) instead of popping.
import * as THREE from 'three';
import { ROW, F, CLS, SHAPE, MAT, EV, evType, evProp, bornOf, decodePlan } from '../../seam.js?v=k77';
import { recognize } from './recognizers/index.js?v=k77';
import { genericParts, bodyColor } from './materials.js?v=k77';
import { crumbleAt, CRUMBLE_S } from './crumble.js?v=k77';
import { part } from './kit.js?v=k77';

const _m = new THREE.Matrix4(), _w = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
const _c = new THREE.Color();
const DUST = new THREE.Color(0xb8b0a4);
const SCORED = new THREE.Color(0.09, 0.006, 0.006); // main.js's 0x551111 emissive, as a colour lift
const GLOW_A = 0.85; // a glow's opacity (main.js's sprites), folded into its additive colour

function rowOf(rows, o, i, mat) {
  return {
    i, cls: rows[o + F.CLASS], shape: rows[o + F.SHAPE], a: rows[o + F.A], b: rows[o + F.B], c: rows[o + F.C],
    px: rows[o + F.PX], py: rows[o + F.PY], pz: rows[o + F.PZ], flag: rows[o + F.FLAG], gloss: rows[o + F.GLOSS], tint: rows[o + F.TINT], mat,
  };
}

class View {
  constructor(i, r) {
    this.i = i;
    this.cls0 = r.cls;
    this.kind = 'generic';
    this.ports = null; // the main.js branch a recognizer ported (the audit's key)
    this.solid = null; // a generic view's solid: box | sphere | fuzzy | capsule | turned | disc | hull
    this.parts = [];
    this.art = []; // what it is made of ({ geom, mat, color, local, cast }): kept after the parts are freed, so its pieces can be cut from it
    this.object = null; // a cut piece: an Object3D of its own, not instances
    this.matBits = 0;
    this.gloss = r.gloss;
    this.main = null;
    this.anim = null;
    this.grow = null;
    this.generic = false;
    this.inherited = false;
    this.dims = [r.a, r.b, r.c];
    this.dims0 = [r.a, r.b, r.c];
    this.ext = [r.shape === SHAPE.CAPSULE ? r.b : r.a, r.shape === SHAPE.CAPSULE ? r.a + r.b : r.b, r.shape === SHAPE.CAPSULE ? r.b : r.c];
    this.size = Math.max(...this.ext);
    this.shape = r.shape;
    this.last = { p: [r.px, r.py, r.pz], q: [0, 0, 0, 1] };
    this.vscale = [1, 1, 1];
    this.dying = -1; // seconds into the crumble, -1 alive
    this.dead = false;
    this.broken = false;
    this.flagSeen = -1;
    this.flicker = 1;
    this.dirty = true;
  }

  /** the body's world matrix (with crumble / puddle scale) into m */
  world(m) {
    let s = 1, sag = 0;
    if (this.dying >= 0) { const k = crumbleAt(this.dying, this.size); s = k.scale; sag = k.sag; }
    _p.set(this.last.p[0], this.last.p[1] - sag, this.last.p[2]);
    _q.set(this.last.q[0], this.last.q[1], this.last.q[2], this.last.q[3]);
    _s.set(this.vscale[0] * s, this.vscale[1] * s, this.vscale[2] * s);
    return m.compose(_p, _q, _s);
  }
}

export class Bodies {
  constructor({ scene, kit, batches, lighting, dust, debris, cloths, shards }) {
    Object.assign(this, { scene, kit, batches, lighting, dust, debris, cloths, shards });
    this.emitters = []; // views that light the haze and the light volume (neon)
    this.views = [];
    this.roomInfo = null;
    this.claims = new Map(); // recognizer / rule name -> bodies (the coverage audit)
  }

  room(info) {
    for (const v of this.views) if (v && v.object) this.dropObject(v);
    this.views = [];
    this.emitters = [];
    this.roomInfo = info;
    this.claims = new Map();
  }

  dropObject(v) {
    this.scene.remove(v.object);
    v.object.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
    v.object = null;
  }

  build(i, rows, o, fs) {
    const r = rowOf(rows, o, i, fs.materials[i]);
    const v = new View(i, r);
    v.matBits = r.mat;
    this.views[i] = v;
    if (r.shape === SHAPE.PIECE) {
      // never handed to the art as a new object: cut out of the thing it came from
      const floats = fs.piece ? fs.piece(i) : null;
      if (floats) {
        const { obj } = this.shards.cut(floats, this.views, 2 * Math.max(r.a, r.b, r.c), bodyColor(i, CLS.PROP));
        obj.matrixAutoUpdate = false;
        this.scene.add(obj);
        v.object = obj;
        v.kind = 'piece';
        v.inherited = true;
        this.claims.set(v.kind, (this.claims.get(v.kind) || 0) + 1);
        return v;
      }
    }
    const parent = r.cls === CLS.PROP ? bornOf(r.flag) : -1;
    const pv = parent >= 0 ? this.views[parent] : null;
    let made = null;
    const rec = recognize(r);
    if (rec) {
      made = rec.build(r, this.kit, this.roomInfo);
      v.kind = rec.name;
      v.ports = rec.ports;
    } else {
      // a brittle prop no recognizer claims is drawn as the solid the sim will break it as
      const plan = r.cls === CLS.PROP && r.shape === SHAPE.BOX && fs.plan ? decodePlan(fs.plan(i)) : null;
      made = { parts: genericParts(r, this.kit, this.roomInfo, plan) };
      v.kind = made.parts[0] ? made.parts[0].rule : 'none';
      v.solid = made.parts[0] ? made.parts[0].solid : null;
      v.generic = true;
    }
    // a thing born of another (a clod out of a planter, a drop out of a
    // glass) wears its parent's colour; sparks are their own light
    if (pv && pv.art[0] && v.kind !== 'spark') {
      for (const p of made.parts) p.color.copy(pv.art[0].color);
      v.inherited = true;
    }
    this.claims.set(v.kind, (this.claims.get(v.kind) || 0) + 1);
    for (const p of made.parts) v.art.push({ geom: p.geom, mat: p.mat, color: p.color.clone(), local: p.local, cast: p.cast });
    // glows are parts too: additive billboards in one instanced batch
    const parts = [...made.parts];
    for (const g of made.glows || []) parts.push(part(this.kit.glowQuad(), this.kit.glow(), g.color, { p: g.p, s: [g.scale, g.scale, g.scale], cast: false, recv: false }));
    if (made.light) {
      // every lit fixture glows; the budget decides which also light the room
      const sc = 0.22 + Math.min(0.25, made.light.intensity * 0.06);
      parts.push(part(this.kit.glowQuad(), this.kit.glow(), made.light.color, { s: [sc, sc, sc], cast: false, recv: false }));
      this.lighting.candidate(v, made.light);
    }
    if (made.emitter) this.emitters.push({ view: v, color: new THREE.Color(made.emitter.color), strength: made.emitter.strength });
    let best = -1;
    for (const p of parts) {
      const batch = this.batches.get(p.geom, p.mat, p.cast, p.recv);
      const slot = batch.take();
      const pt = { batch, slot, local: p.local, base: p.color.clone(), cur: new THREE.Color(-1, -1, -1), glow: !!p.mat.userData.glow };
      v.parts.push(pt);
      if (p.inst) for (const [name, val] of Object.entries(p.inst)) batch.attr(slot, name, val);
      if (pt.glow) continue;
      if (!p.geom.boundingBox) p.geom.computeBoundingBox();
      const bb = p.geom.boundingBox;
      const vol = (bb.max.x - bb.min.x) * (bb.max.y - bb.min.y) * (bb.max.z - bb.min.z) * Math.abs(p.local.determinant());
      if (vol > best && !p.mat.transparent) { best = vol; v.main = { mat: p.mat, color: p.color.clone() }; }
    }
    if (!v.main && made.parts[0]) v.main = { mat: made.parts[0].mat, color: made.parts[0].color.clone() };
    v.anim = made.anim || null;
    v.grow = made.grow || null;
    if (v.grow === 'puddle') v.vscale = [r.a, 1, r.a];
    return v;
  }

  /** this frame's events, before the rows move the views on */
  events(fs, effects) {
    const { rows, count } = fs;
    for (let e = 0; e < fs.eventCount; e++) {
      const code = fs.events[e];
      const t = evType(code);
      if (t !== EV.BROKE && t !== EV.SEVERED && t !== EV.TOPPLED && t !== EV.SCRATCHED) continue;
      const p = evProp(code);
      const v = this.views[p];
      if (!v || p >= count) continue;
      const o = p * ROW;
      if (t === EV.BROKE && rows[o] === CLS.TOMBSTONE) {
        // a shatter: the body is gone from the sim this tick; draw its going
        if (!v.main) continue; // a piece breaking again: its own pieces are the picture
        const vol = v.ext[0] * v.ext[1] * v.ext[2] * 8;
        const n = Math.max(8, Math.min(26, Math.round(8 + Math.cbrt(vol) * 90)));
        this.debris.throwFrom(rows, count, v.last.p, _q.fromArray(v.last.q), v.ext, v.main.color, n, 0, p, 1);
        this.dust.burst(v.last.p[0], v.last.p[1], v.last.p[2], Math.min(0.25, Math.max(0.06, v.size * 0.8)), v.main.color, 10);
        effects.breaks++;
      } else if (t === EV.BROKE) {
        this.dust.burst(rows[o + F.PX], rows[o + F.PY], rows[o + F.PZ], 0.06, 0xc8d6dc, 3); // a spill
      } else if (t === EV.SEVERED) {
        // members: furniture views whose rows turned prop this tick
        let cx = 0, cy = 0, cz = 0, n = 0, big = 0;
        for (let j = 0; j < count; j++) {
          const w = this.views[j];
          if (!w || !w.main || w.broken || w.cls0 !== CLS.FURNITURE || rows[j * ROW] !== CLS.PROP) continue;
          const q = j * ROW;
          w.broken = true;
          this.recolor(w, CLS.PROP, rows[q + F.FLAG]); // its glows go dark
          const pos = [rows[q + F.PX], rows[q + F.PY], rows[q + F.PZ]];
          _q.set(rows[q + F.QX], rows[q + F.QY], rows[q + F.QZ], rows[q + F.QW]);
          const k = Math.max(2, Math.min(7, Math.round(w.size * 14)));
          this.debris.throwFrom(rows, count, pos, _q, w.ext, w.main.color, k, 1, j, 0.7);
          cx += pos[0]; cy += pos[1]; cz += pos[2]; n++;
          big = Math.max(big, w.size);
        }
        // sized to the boards, not the bookcase: a cloud the size of the wreck reads as fog
        if (n) this.dust.burst(cx / n, cy / n, cz / n, Math.min(0.3, Math.max(0.12, big * 0.3)), 0x9a8a74, 10, -10, 'cloud');
        effects.severs++;
      } else if (t === EV.TOPPLED) {
        if (rows[o] === CLS.TOMBSTONE) continue;
        this.dust.burst(rows[o + F.PX], rows[o + F.PY], rows[o + F.PZ], Math.max(0.05, v.size * 0.6), 0xd8cfc0, 4);
      } else if (t === EV.SCRATCHED) {
        this.dust.burst(rows[o + F.PX], rows[o + F.PY] + v.ext[1] * 0.5, rows[o + F.PZ], 0.05, v.main ? v.main.color : 0xeeeeee, 4, -10, 'fluff');
      }
    }
  }

  update(fs, dt, time) {
    const { rows, count, materials } = fs;
    for (let i = 0; i < count; i++) {
      const o = i * ROW;
      const cls = rows[o];
      let v = this.views[i];
      if (cls === CLS.TOMBSTONE) {
        if (v && !v.dead) {
          v.dead = true;
          // a brittle thing that shattered is replaced by pieces cut from
          // it, in place: it goes at once. Everything else crumbles.
          if (v.object || (v.matBits & MAT.KIND_MASK) === MAT.BRITTLE) this.remove(v);
          else v.dying = 0;
        }
        if (v && v.dying >= 0) this.crumbleStep(v, dt);
        continue;
      }
      if (cls === CLS.CAT || this.cloths.has(i)) continue;
      if (!v) v = this.build(i, rows, o, fs);
      if (v.cls0 === CLS.FURNITURE && cls === CLS.PROP && !v.broken) { v.broken = true; this.recolor(v, cls, rows[o + F.FLAG]); }
      const L = v.last;
      const px = rows[o + F.PX], py = rows[o + F.PY], pz = rows[o + F.PZ];
      const qx = rows[o + F.QX], qy = rows[o + F.QY], qz = rows[o + F.QZ], qw = rows[o + F.QW];
      if (px !== L.p[0] || py !== L.p[1] || pz !== L.p[2] || qx !== L.q[0] || qy !== L.q[1] || qz !== L.q[2] || qw !== L.q[3]) {
        L.p[0] = px; L.p[1] = py; L.p[2] = pz; L.q[0] = qx; L.q[1] = qy; L.q[2] = qz; L.q[3] = qw;
        v.dirty = true;
      }
      const a = rows[o + F.A], b = rows[o + F.B], c = rows[o + F.C];
      if (a !== v.dims[0] || b !== v.dims[1] || c !== v.dims[2]) this.redim(v, a, b, c);
      const flag = rows[o + F.FLAG];
      if (flag !== v.flagSeen) { v.flagSeen = flag; this.recolor(v, cls, flag); }
      if (v.anim) this.animate(v, time);
      if (v.dirty) this.write(v);
    }
    // views beyond count (room rebuilt smaller) are dropped with the room; crumbles finish there too
  }

  redim(v, a, b, c) {
    v.dims = [a, b, c];
    if (v.grow === 'puddle') v.vscale = [a, 1, a];
    else if (v.generic && v.parts[0]) {
      const s = v.shape === SHAPE.SPHERE ? [a, a, a] : v.shape === SHAPE.CAPSULE ? [1, 1, 1] : [a * 2, b * 2, c * 2];
      v.parts[0].local.makeScale(s[0], s[1], s[2]);
    }
    v.dirty = true;
  }

  /** wear (plain furniture), scored lift (plain props), crumble fade, flicker */
  recolor(v, cls, flag) {
    // main.js darkens and lifts only what it drew as one plain mesh
    const wear = cls === CLS.FURNITURE && v.generic ? Math.min(3, flag | 0) : 0;
    const scored = cls === CLS.PROP && v.generic && !v.inherited && ((flag | 0) & 1) === 1;
    const fade = v.dying >= 0 ? crumbleAt(v.dying, v.size).fade : 0;
    for (const p of v.parts) {
      if (p.glow) {
        // a glow is light: it dims to nothing as its fixture breaks or crumbles
        _c.copy(p.base).multiplyScalar(v.broken ? 0 : GLOW_A * v.flicker * (1 - fade));
        if (!_c.equals(p.cur)) { p.cur.copy(_c); p.batch.color(p.slot, _c); }
        continue;
      }
      _c.copy(p.base).multiplyScalar(Math.pow(0.8, wear) * v.flicker);
      if (scored) _c.add(SCORED);
      if (fade > 0) _c.lerp(DUST, fade * 0.7);
      if (!_c.equals(p.cur)) { p.cur.copy(_c); p.batch.color(p.slot, _c); }
    }
  }

  animate(v, time) {
    if (v.anim.mode !== 'flicker') return;
    // a tired tube: mostly on, with a stutter every few seconds
    const t = time + v.anim.seed;
    const on = Math.sin(t * 7.3) * Math.sin(t * 13.1) * Math.sin(t * 0.37) > 0.55 ? 0.35 : 1;
    if (on !== v.flicker) {
      v.flicker = on;
      this.recolor(v, v.cls0, v.flagSeen);
    }
  }

  write(v) {
    v.world(_w);
    if (v.object) { v.object.matrix.copy(_w); v.object.matrixWorldNeedsUpdate = true; }
    for (const p of v.parts) {
      _m.multiplyMatrices(_w, p.local);
      p.batch.set(p.slot, _m);
    }
    v.dirty = false;
  }

  /** the view leaves the picture; what it was made of (art) is kept for its pieces */
  remove(v) {
    for (const p of v.parts) p.batch.give(p.slot);
    v.parts = [];
    if (v.object) this.dropObject(v);
    v.dying = -1;
  }

  crumbleStep(v, dt) {
    v.dying += dt;
    if (v.dying >= CRUMBLE_S) { this.remove(v); return; }
    this.recolor(v, v.cls0, v.flagSeen);
    this.write(v);
  }

  /**
   * Who drew each body, for the parity audit (scripts/engine/audit.mjs):
   * b = the main.js branch id a recognizer ports, 'piece' for a body born
   * of another, null for the material table; r = the table's rule; g = the
   * solid it drew.
   */
  audit() {
    return this.views.map((v) => (v ? { b: v.object ? 'piece' : v.ports, r: v.generic ? v.kind : null, g: v.solid, name: v.kind } : null));
  }

  census() {
    let live = 0, dying = 0;
    for (const v of this.views) { if (!v) continue; if (v.dying >= 0) dying++; else if (!v.dead) live++; }
    return { live, dying, claims: Object.fromEntries([...this.claims].sort((a, b) => b[1] - a[1])) };
  }
}
