// materials.js — the generic look: any body the recognizers don't claim is
// drawn as a plain solid in a material picked from the stream by an ordered
// rule table keyed on class, gloss and tint. The rules are main.js
// meshFor's fallback, arm for arm and in its order (the parity audit,
// scripts/engine/audit.mjs, compares them by name). The solid is the
// collider, except for a brittle prop the sim has a break plan for: that is
// drawn as the thing the sim will break it as (a turned profile, a disc),
// because a vase the solver holds as a box is still a vase and its shards
// are cut from this. One source of truth for how surfaces behave: the
// sim's optics.
import * as THREE from 'three';
import { CLS, SHAPE } from '../../seam.js?v=k77';
import { part, hash01, roughen } from './kit.js?v=k77';
import { floorTex, concreteTex, checkerTex, artTex } from './textures.js?v=k77';

/** main.js bodyColor: deterministic variety within each class palette */
export function bodyColor(i, cls) {
  const h = hash01(i);
  if (cls === CLS.CAT) return new THREE.Color(0xff9d45);
  if (cls === CLS.STATIC) return new THREE.Color(0x6b5f85);
  if (cls === CLS.FURNITURE) return new THREE.Color().setHSL(0.06 + h * 0.07, 0.42, 0.42 + h * 0.14);
  return new THREE.Color().setHSL((0.42 + h * 0.55) % 1, 0.62, 0.58);
}

/** sim tint -> upholstery / paint hue (the sim's hue wheel) */
export const tintHue = (tint) => (tint * 2.83) % 1;

const FLOORS = { wood: floorTex, concrete: concreteTex, checker: checkerTex };

/**
 * The rule table. Each rule: when(row) -> bool, look(row, kit) -> {mat, color}.
 * Geometry is the collider's, built from a unit primitive scaled per instance.
 */
export const RULES = [
  { name: 'floor', when: (r) => r.cls === CLS.STATIC && r.a > 2 && r.b < 0.2,
    look: (r, k, room) => ({ mat: k.own(`floor:${room.look.floor}`, () => new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: k.toon().gradientMap, map: FLOORS[room.look.floor] || floorTex })), color: 0xffffff }) },
  { name: 'painting', when: (r) => r.cls === CLS.STATIC && (r.a < 0.025 || r.c < 0.025) && Math.max(r.a, r.b, r.c) < 0.6 && r.py > 0.9,
    look: (r, k) => ({ mat: k.own(`art:${r.i}`, () => new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: k.toon().gradientMap, map: artTex(r.i) })), color: 0xffffff }) },
  // book spines: deep saturated library colours (a bookcase is boards + books: no recognizer of its own)
  { name: 'book', when: (r) => r.cls === CLS.PROP && r.shape === SHAPE.BOX && r.gloss < 0.4 && r.b >= 0.06 && r.b <= 0.12 && Math.min(r.a, r.c) <= 0.035 && Math.max(r.a, r.c) <= 0.07,
    look: (r, k) => ({ mat: k.toon(), color: new THREE.Color().setHSL(hash01(r.i), 0.55, 0.34 + ((r.i * 7) % 5) * 0.035) }) },
  // porcelain fixtures (tub, toilet, sink, fridge)
  { name: 'porcelain', when: (r) => r.cls === CLS.FURNITURE && r.gloss >= 0.6,
    look: (r, k) => ({ mat: k.phong({ shininess: 90, specular: 0xccd6dd }), color: 0xeceae4 }) },
  // marble / stone (pillars, counter tops)
  { name: 'marble', when: (r) => r.cls === CLS.STATIC && r.gloss >= 0.55,
    look: (r, k) => ({ mat: k.phong({ shininess: 60, specular: 0xbbc4cc }), color: 0xd8d4cc }) },
  // built-ins: counters, shelves, steps
  { name: 'built-in', when: (r) => r.cls === CLS.STATIC && r.gloss >= 0.15 && r.b < 1.2,
    look: (r, k) => ({ mat: k.wood(), color: 0xa08056 }) },
  // glossy props and furniture: shininess from gloss, bucketed so they batch
  { name: 'gloss', when: (r) => r.cls !== CLS.STATIC && r.gloss >= 0.5,
    look: (r, k) => ({ mat: k.phong({ shininess: 20 + Math.round(r.gloss * 5) * 20, specular: 0xbbccdd }), color: bodyColor(r.i, r.cls) }) },
  // soft furniture reads its hue from the sim tint. (The soft material bit is
  // not a fabric key: wooden chairs are scratchable too — tried, they went green.)
  { name: 'fabric', when: (r) => r.cls !== CLS.STATIC && r.gloss <= 0.1,
    look: (r, k) => ({ mat: fuzzy(r) ? k.toon() : k.fabric(), color: new THREE.Color().setHSL(tintHue(r.tint), 0.42, 0.46) }) },
  { name: 'wood', when: (r) => r.cls === CLS.FURNITURE,
    look: (r, k) => ({ mat: k.wood(), color: bodyColor(r.i, r.cls) }) },
  { name: 'toon', when: () => true,
    look: (r, k) => ({ mat: k.toon(), color: bodyColor(r.i, r.cls) }) },
];

const fuzzy = (r) => r.cls === CLS.PROP && r.shape === SHAPE.SPHERE && r.gloss <= 0.1;

const q4 = (x) => Math.round(x * 1e4) / 1e4;

/** the plan's profile turned inside the body's box (main.js turnedGeometry): a hollow thing is open at the lip and closed at the foot, a solid one closed at both */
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

/** the body's solid: its break plan's shape if it has one, else the collider as a unit primitive + per-instance scale */
function solidPart(r, k, mat, color, plan) {
  // tall thin statics (walls, partitions) neither cast nor receive: VSM at
  // grazing incidence paints variance blobs on big flat walls
  const cast = r.cls !== CLS.STATIC;
  const recv = !(r.cls === CLS.STATIC && r.b >= 0.8 && Math.min(r.a, r.c) <= 0.35);
  const as = (p, solid) => Object.assign(p, { solid });
  if (plan && plan.form === 2) {
    // two vases of one make share the geometry and so the batch
    const key = `turned:${q4(r.a)}:${q4(r.b)}:${q4(r.c)}:${plan.axis}:${plan.hollow ? 1 : 0}:${plan.profile.map(([x, y]) => `${q4(x)},${q4(y)}`).join(';')}`;
    // open at the lip: the inside shows
    const m = plan.hollow && mat.side !== THREE.DoubleSide ? k.own(`2s:${mat.uuid}`, () => { const d = mat.clone(); d.side = THREE.DoubleSide; return d; }) : mat;
    return as(part(k.custom(key, () => turnedGeometry(plan, r.a, r.b, r.c)), m, color, { cast, recv }), 'turned');
  }
  if (plan && plan.form === 1 && plan.round) {
    const [rad, h2] = plan.axis === 0 ? [Math.max(r.b, r.c), r.a] : plan.axis === 1 ? [Math.max(r.a, r.c), r.b] : [Math.max(r.a, r.b), r.c];
    return as(part(k.cyl(rad, rad, h2 * 2, 20), mat, color, { r: plan.axis === 0 ? [0, 0, Math.PI / 2] : plan.axis === 2 ? [Math.PI / 2, 0, 0] : null, cast, recv }), 'disc');
  }
  if (r.shape === SHAPE.SPHERE) {
    // the fuzz is hashed on vertex position, so it is made at the body's own radius (as main.js does)
    if (fuzzy(r)) return as(part(k.custom(`fuzzy:${q4(r.a)}`, () => roughen(new THREE.SphereGeometry(r.a, 18, 14), 0.14)), mat, color, { cast, recv }), 'fuzzy');
    return as(part(k.unitSphere(14, 12), mat, color, { s: [r.a, r.a, r.a], cast, recv }), 'sphere');
  }
  if (r.shape === SHAPE.CAPSULE) return as(part(k.capsule(r.b, r.a * 2), mat, color, { cast, recv }), 'capsule');
  return as(part(k.unitBox(), mat, color, { s: [r.a * 2, r.b * 2, r.c * 2], cast, recv }), 'box');
}

/** generic view: one part, the body's solid, in the first matching rule's material. `plan` is the sim's break plan (seam.js decodePlan) or null. */
export function genericParts(r, k, room, plan = null) {
  for (const rule of RULES) {
    if (!rule.when(r)) continue;
    const { mat, color } = rule.look(r, k, room);
    const p = solidPart(r, k, mat, color, plan);
    p.rule = rule.name;
    return [p];
  }
  return [];
}
