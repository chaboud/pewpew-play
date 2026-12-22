// catrig.js — the V2 skinned cat: Omabuarts "Toon Cat FREE" (CC-BY-4.0,
// see assets/cat/LICENSE.txt) driven by the sim's brain-state stream.
// One baked clip (a 0.83s walk cycle) carries locomotion; everything else
// — crouch, sit, loaf, groom, stretch, swat, windup — is a procedural
// pose layer: per-bone rotation deltas applied over the captured rest
// pose and eased, with the walk clip cross-faded by actual ground speed.
// The head (and ears) track the laser dot post-mix, which is most of what
// makes it read as a cat rather than a puppet.
//
// Shared by the game (main.js, cat version v2) and the cat lab
// (catlab.html) so poses tuned in the lab ARE the shipping poses.
//
// The house-built cats ride the same driver: v3-v6 (catgen.js) and v7
// (catgen7.js) hand it a gltf-shaped source built in code. v7 also brings
// body types, its own contact points and pose corrections, and a face —
// each a small optional hook on the source, so the older cats don't change.

import * as THREE from 'three';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { clone as skClone } from './vendor/SkeletonUtils.js';

const MODEL_URL = './assets/cat/toon_cat_free.glb';
// The Sketchfab FBX wrapper leaves the rig ~365 raw units tall (cm-ish
// scale baked into the node tree, lab-measured); game cats stand ~0.35m
// to the ear tips.
const SCALE = 0.00095;
// The floor, under the group's origin. The game puts the group at the
// middle of the sim's capsule, which is 0.48 tall: its bottom, where the
// paws are, is 0.24 down. (This was -0.19, "the v1 blob's ground", from
// the day the rig went in, and every rigged cat stood 5 cm over the floor
// with its shadow under it: seen side-on at floor level, 2026-12-11.)
const GROUND_Y = -0.24;
// the middle of the body over the paws: what a cat in the air turns about
const BODY_MID = 0.19;
// Rig forward matches the game's +z at yaw 0 — no flip. (The first guess
// was PI; the founder's phone caught every cat moonwalking mid-pounce.)
const YAW_OFFSET = 0;
const LOOK_CHAIN = ['neck', 'head']; // the bones the head tracking turns

let gltfPromise = null;

// --- coats (founder: "tabby, Siamese, tuxedo, white, tortie") -----------
// Patterns are baked ONCE per coat as vertex colors from the bind-pose
// geometry (probe-verified axes: +z is the face, ny<0.1 is paws, nz<0.13
// at height is the tail) and multiply a grayscale version of the model's
// texture — the shipped map is orange, and multiplication only darkens,
// so hue moves to the vertex colors while the map keeps eyes and ear
// shading. Zero per-frame cost; geometry+material cached per coat.
export const COAT_NAMES = ['orange tabby', 'grey tabby', 'siamese', 'tuxedo', 'white', 'tortie', 'black', 'grey', 'ragdoll', 'calico', 'cream', 'patched white'];
const coatGeoCache = new Map();
const coatMatCache = new Map();
let grayMap = null;

function hash3(x, y, z) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
}
function smooth01(t) {
  return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
}

// per-vertex color for coat c at normalized body coords
function coatColor(c, nx, ny, nz, x, y, z) {
  const paw = smooth01((0.13 - ny) / 0.06);
  const face = smooth01((nz - 0.8) / 0.08);
  const lowFace = face * smooth01((0.72 - ny) / 0.12);
  const bib = smooth01((nz - 0.56) / 0.1) * smooth01((0.58 - ny) / 0.14) * (1 - face);
  const ear = smooth01((ny - 0.8) / 0.08);
  const tail = smooth01((0.15 - nz) / 0.05) * smooth01((ny - 0.32) / 0.1);
  const n = hash3(Math.round(x * 3) / 3, Math.round(y * 3) / 3, Math.round(z * 3) / 3);
  if (c === 0 || c === 1) {
    // tabbies: bands around the barrel, cream bib/paws/muzzle
    // ~5 bands: 1810 verts can't sample more (a 30x frequency vanished)
    const sv = Math.sin(nz * 21 + Math.sin(ny * 5) * 0.9) * 0.5 + 0.5;
    const stripe = sv > 0.55 && ny > 0.16 && face < 0.3 ? smooth01((sv - 0.55) / 0.1) : 0;
    const base = c === 0 ? [0.95, 0.58, 0.26] : [0.66, 0.67, 0.72];
    const dark = c === 0 ? [0.45, 0.24, 0.09] : [0.3, 0.31, 0.37];
    const cream = c === 0 ? [0.97, 0.91, 0.78] : [0.93, 0.93, 0.95];
    const w = Math.max(paw, bib, lowFace);
    return mix3(mix3(base, dark, stripe * 0.9), cream, w);
  }
  if (c === 2) {
    // siamese: cream body, seal points on paws/face/ears/tail
    const pt = Math.max(smooth01((0.16 - ny) / 0.07), face * 0.95, ear, tail);
    return mix3([0.95, 0.89, 0.77], [0.3, 0.21, 0.15], smooth01(pt * 1.15));
  }
  if (c === 3) {
    // tuxedo: black coat, white bib + paws + muzzle
    const w = Math.max(paw, bib, lowFace * 0.9);
    return mix3([0.14, 0.14, 0.18], [0.96, 0.94, 0.9], smooth01(w * 1.2));
  }
  if (c === 4) {
    // white: warm white with the faintest cream mottle
    return mix3([0.97, 0.95, 0.9], [0.92, 0.88, 0.8], n * 0.3);
  }
  const patch = hash3(Math.round(x * 2.2) / 2.2, Math.round(y * 2.2) / 2.2, Math.round(z * 2.2) / 2.2);
  if (c === 5) {
    // tortie: brindled black/orange patches, small cream bib
    const base = mix3([0.17, 0.13, 0.11], [0.86, 0.49, 0.2], patch > 0.52 ? 1 : 0);
    return mix3(base, [0.95, 0.9, 0.8], bib * 0.8);
  }
  if (c === 6) {
    // black: near-black with a faint cool sheen so the shape still reads
    return mix3([0.09, 0.09, 0.11], [0.16, 0.16, 0.2], n * 0.5);
  }
  if (c === 7) {
    // grey: solid blue-grey (the Russian-blue read), a touch lighter underneath
    return mix3([0.5, 0.52, 0.58], [0.6, 0.62, 0.67], Math.max(paw, bib) * 0.6 + n * 0.15);
  }
  if (c === 8) {
    // ragdoll (bicolor): cream-white body, seal-grey points on ears, tail
    // and an upper-face mask split by a white blaze; white bib, paws, belly
    const blaze = face * smooth01((0.16 - Math.abs(nx)) / 0.08);
    const mask = face * (1 - smooth01((0.66 - ny) / 0.1)) * (1 - blaze);
    const pt = Math.max(ear, tail, mask);
    const back = smooth01((ny - 0.5) / 0.2) * (1 - face) * 0.35;
    const body = mix3([0.97, 0.95, 0.9], [0.8, 0.74, 0.66], back);
    const white = Math.max(paw, bib, lowFace, blaze);
    return mix3(mix3(body, [0.42, 0.34, 0.3], smooth01(pt * 1.15)), [0.98, 0.97, 0.94], white * 0.9);
  }
  if (c === 9) {
    // calico: white base with orange and black patches, white bib/paws kept.
    // Coarser cells on warped coords so the patches don't read as a grid
    const wx = x + Math.sin(y * 2.3 + z * 1.1) * 0.4, wy = y + Math.sin(z * 1.9) * 0.35, wz = z + Math.sin(x * 2.7) * 0.4;
    const pc = hash3(Math.round(wx * 1.4) / 1.4, Math.round(wy * 1.4) / 1.4, Math.round(wz * 1.4) / 1.4);
    const col = pc > 0.66 ? [0.88, 0.5, 0.2] : pc < 0.3 ? [0.15, 0.13, 0.13] : [0.97, 0.95, 0.9];
    return mix3(col, [0.97, 0.95, 0.9], Math.max(paw, bib, lowFace) * 0.9);
  }
  if (c === 11) {
    // patched white (the kitten's): white, with three big soft patches —
    // a ginger cap over one ear and eye, a charcoal saddle, a ginger tail.
    // Placed, not hashed: a kitten at phone size is a dozen pixels, and
    // noise at that size reads as dirt
    const cap = smooth01((ny - 0.66) / 0.07) * smooth01((nx + 0.12) / 0.2) * smooth01((nz - 0.62) / 0.08);
    const saddle = smooth01((ny - 0.4) / 0.07) * smooth01((0.15 - Math.abs(nz - 0.4 - nx * 0.05)) / 0.05) * (1 - face);
    const white = mix3([0.98, 0.97, 0.94], [0.93, 0.9, 0.85], n * 0.25);
    return mix3(mix3(white, [0.24, 0.23, 0.26], saddle), [0.92, 0.56, 0.24], Math.max(cap, tail));
  }
  // cream: pale apricot with a faint warm mottle, lighter bib and paws
  return mix3(mix3([0.93, 0.8, 0.62], [0.86, 0.7, 0.5], n * 0.35), [0.97, 0.93, 0.85], Math.max(paw, bib) * 0.6);
}
function mix3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function coatGeometry(baseGeo, c) {
  // keyed per source geometry: v3/v4/v5 share coat indices but not bodies
  const key = `${baseGeo.uuid}:${c}`;
  if (coatGeoCache.has(key)) return coatGeoCache.get(key);
  const geo = baseGeo.clone();
  // v7's builds don't fit the reference box: each vertex says where its
  // landmark sits in it (`coatPos`), and may carry a `tint` the coat is
  // blended toward (rgb, weight) — the pink of an inner ear
  const pos = geo.attributes.coatPos || geo.attributes.position;
  const tint = geo.attributes.tint;
  const col = new Float32Array(pos.count * 3);
  // bind-pose bounds (probe-measured): x +-0.9, y 0..3.7, z -3.4..2.4
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    let v = coatColor(c, x / 0.9, y / 3.7, (z + 3.4) / 5.8, x, y, z);
    if (tint && tint.getW(i) > 0) v = mix3(v, [tint.getX(i), tint.getY(i), tint.getZ(i)], tint.getW(i));
    // colors are authored as sRGB intents; vertex colors feed the shader
    // linearly, so convert or every dark reads washed out (gamma lifted
    // a 0.45 stripe to 0.70 — invisible against the 0.95 base)
    col.set([v[0] ** 2.2, v[1] ** 2.2, v[2] ** 2.2], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  coatGeoCache.set(key, geo);
  return geo;
}

function coatMaterial(srcMat, c) {
  const key = `${srcMat.uuid}:${c}`;
  if (coatMatCache.has(key)) return coatMatCache.get(key);
  if (!grayMap && srcMat.map && srcMat.map.image) {
    const img = srcMat.map.image;
    const cv = document.createElement('canvas');
    cv.width = img.width;
    cv.height = img.height;
    const ctx = cv.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, cv.width, cv.height);
    // normalize: body pixels land near white so vertex colors own the hue,
    // dark features (eyes) stay dark
    let peak = 1;
    for (let i = 0; i < d.data.length; i += 4) {
      const l = 0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2];
      if (l > peak) peak = l;
    }
    for (let i = 0; i < d.data.length; i += 4) {
      const l = Math.min(255, (0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2]) * (255 / peak) * 1.15);
      d.data[i] = d.data[i + 1] = d.data[i + 2] = l;
    }
    ctx.putImageData(d, 0, 0);
    grayMap = new THREE.CanvasTexture(cv);
    grayMap.flipY = srcMat.map.flipY;
    grayMap.colorSpace = srcMat.map.colorSpace;
  }
  const m = srcMat.clone();
  if (grayMap) m.map = grayMap;
  m.vertexColors = true;
  m.color.set(0xffffff);
  coatMatCache.set(key, m);
  return m;
}

// --- kinds (founder: "each cat type has some various characteristics") ---
// What a kind of cat looks like. A kind has to be told from the others at
// phone size, and by shape before colour: hue is lost on a colour-blind
// player and flattened by the drawn looks (sketch, ink). So each kind owns
// a silhouette — v7 has a build for each; the one-body models (v2, v3-v6)
// are scaled and re-proportioned at the bones, as far as that carries —
// and a coat no other kind wears. Within a kind, cats differ by ordinal.
//   coats: COAT_NAMES indices, dealt by ordinal · blob: v1's [fur, dark] hex
//   build: v7's body · size: the kind's size against a house cat's (the
//   sim's collider scale replaces it when the sim has one)
//   wide / wide7: the drawn scale (x, y, z) on a one-body model / on v7
//   bones: one-body models only, bone -> scale in the bone's own frame
const LEG_TOPS = ['legupperfl', 'legupperfr', 'thighbl', 'thighbr'];
const legs = (v) => Object.fromEntries(LEG_TOPS.map((k) => [k, v]));
export const KIND_LOOKS = [
  // the all-rounder: an ordinary cat in the ordinary coats. No solid black
  // (Springs's), solid grey (Le Chonk's) or white (Pipsqueak's)
  { name: 'House Cat', coats: [0, 1, 10, 5, 2, 8], blob: [[0xff9d45, 0xd97f2e], [0x8a8f9e, 0x6b7080], [0xf5f0e6, 0xd8cfc0], [0x8a5a36, 0x3a2a22], [0xeadfc8, 0x4d362a], [0xf4efe6, 0x6b5a50]], build: 0, size: 1, wide: [1, 1, 1], wide7: [1, 1, 1] },
  // heavy, strong, stays low: round and big, in solid blue-grey (a Chartreux)
  { name: 'Le Chonk', coats: [7], blob: [[0x7d8496, 0x5a6072]], build: 1, size: 1, wide: [1.34, 1.14, 1.2], wide7: [1.12, 1.12, 1.12] },
  // goes UP: lanky, long in the leg, slim, sleek solid black (an Oriental)
  { name: 'Springs', coats: [6], blob: [[0x2b2a33, 0x17161c]], build: 2, size: 1, wide: [0.8, 1, 1.08], wide7: [1, 1, 1], bones: { ...legs([1, 1.32, 1]), neck: [1, 1.25, 1], head: 0.9, earl: 1.3, earr: 1.3 } },
  // a kitten: plainly small, big head for its body, white with a few patches
  { name: 'Pipsqueak', coats: [11], blob: [[0xf7f3ea, 0xe08a3c]], build: 3, size: 0.6, wide: [0.6, 0.6, 0.6], wide7: [0.8, 0.8, 0.8], bones: { head: 1.32, ...legs([1, 0.86, 1]) } },
];
export const KIND_NAMES = KIND_LOOKS.map((k) => k.name);
// an id this build has no look for is drawn a house cat (as the sim plays one)
export function kindLook(kind, ordinal = 0) {
  const L = KIND_LOOKS[kind] || KIND_LOOKS[0];
  const i = ((ordinal | 0) % L.coats.length + L.coats.length) % L.coats.length;
  return { ...L, kind: KIND_LOOKS[kind] ? kind : 0, coat: L.coats[i], hex: L.blob[i][0], hexDark: L.blob[i][1] };
}

// contact points for the measured-ground pass: bone -> how far the skin
// hangs below that bone (lab-measured at stand: ankles ride 0.009 above
// the paw pads; the torso bone sits 0.178 over the floor with the belly
// skin ~0.09 below it; thighs carry the haunches). The lowest of these
// is planted on the floor every grounded frame.
const CONTACTS = [
  ['footfl', 0.01], ['footfr', 0.01], ['footbl', 0.01], ['footbr', 0.01],
  ['torso', 0.09], ['thighbl', 0.075], ['thighbr', 0.075],
];

const LEG = /^(thigh|legupper|leglower)/;

function canonical(name) {
  // "leg.lower.FL_015" -> "leglowerfl", "tail.CTRL_030" -> "tailctrl"
  return name.split('_').slice(0, -1).join('_').replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
    || name.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
}

// Pose tables: canonical bone -> [x, y, z] euler delta (radians) applied
// on top of the rest pose in bone-local space. Signs are FK-probed in the
// lab, not guessed: rear leg fold-under is thigh x- / legupper x+ /
// leglower x-; front paw raise-forward is legupperf x- / leglowerf x-;
// neck/head x+ pitches down; tail rests curled up, x+ flattens it.
// _pitch rotates the whole carriage (x, radians). Carriage HEIGHT is
// never in the tables: the measured-contact pass plants the pose's
// lowest point (paw/belly/haunch) on the floor each frame.
export const POSES = {
  // hunt crouch (founder spec): the spine shifts DOWN with the legs low
  // but VISIBLE — rear legs cant forward, fronts extend to afford the
  // spinal shift. Tucked-invisible legs belong to loaf, not crouch.
  // (angles picked from a numeric span sweep: rear leg vertical span
  // 0.12 -> 0.061, front 0.096 -> 0.052 — body at half height, chest a
  // touch below the hips, every joint still readable from the side)
  crouch: {
    thighbl: [-0.85, 0, 0], thighbr: [-0.85, 0, 0],
    legupperbl: [0.5, 0, 0], legupperbr: [0.5, 0, 0],
    leglowerbl: [-0.55, 0, 0], leglowerbr: [-0.55, 0, 0],
    legupperfl: [-1.0, 0, 0], legupperfr: [-1.0, 0, 0],
    leglowerfl: [0.4, 0, 0], leglowerfr: [0.4, 0, 0],
    spine01: [0.1, 0, 0], spine02: [0.05, 0, 0],
    neck: [-0.35, 0, 0], head: [-0.15, 0, 0],
    tail: [0.5, 0, 0], tail01: [0.25, 0, 0], tail02: [0.2, 0, 0],
    _pitch: -0.1,
  },
  // sit: haunches folded, front legs straight, chest up
  sit: {
    thighbl: [-1.2, 0, 0], thighbr: [-1.2, 0, 0],
    legupperbl: [1.3, 0, 0], legupperbr: [1.3, 0, 0],
    leglowerbl: [-0.6, 0, 0], leglowerbr: [-0.6, 0, 0],
    legupperfl: [-0.08, 0, 0], legupperfr: [-0.08, 0, 0],
    leglowerfl: [0.08, 0, 0], leglowerfr: [0.08, 0, 0],
    spine01: [-0.25, 0, 0], spine02: [-0.15, 0, 0],
    neck: [-0.3, 0, 0], head: [-0.1, 0, 0],
    tail: [0.8, 0, 0.5], tail01: [0.4, 0, 0.4], tail02: [0.3, 0, 0.3],
    _pitch: -0.1,
  },
  // loaf: the bread pose (founder: "butt on the floor, not floating").
  // Paws fold FLAT to the belly line (lab-swept: leglowerf +1.55 presses
  // the paw against the chest underside; the old -1.2 left it dangling
  // 8cm below and the cat sat on paw-stilts), so the contact clamp rests
  // the whole underside — haunches measured at 0.000 above the floor.
  loaf: {
    thighbl: [-1.3, 0, 0], thighbr: [-1.3, 0, 0],
    legupperbl: [1.5, 0, 0], legupperbr: [1.5, 0, 0],
    leglowerbl: [-0.85, 0, 0], leglowerbr: [-0.85, 0, 0],
    legupperfl: [1.35, 0, 0], legupperfr: [1.35, 0, 0],
    leglowerfl: [1.55, 0, 0], leglowerfr: [1.55, 0, 0],
    spine01: [0.08, 0, 0], neck: [-0.08, 0, 0], head: [0.22, 0, 0],
    tail: [0.6, 0, 0.9], tail01: [0.25, 0, 0.7], tail02: [0.15, 0, 0.4],
    _pitch: -0.12,
  },
  // groom: sitting, one front paw raised, head bowed to it (lick cycle
  // animates head pitch + paw height in update())
  groom: {
    thighbl: [-1.2, 0, 0], thighbr: [-1.2, 0, 0],
    legupperbl: [1.3, 0, 0], legupperbr: [1.3, 0, 0],
    leglowerbl: [-0.6, 0, 0], leglowerbr: [-0.6, 0, 0],
    legupperfl: [-0.9, 0, 0.2], leglowerfl: [-0.6, 0, 0],
    legupperfr: [-0.3, 0, 0], leglowerfr: [0.15, 0, 0],
    spine01: [-0.1, 0, 0], spine02: [-0.05, 0, 0],
    neck: [0.3, 0, -0.1], head: [0.25, 0, -0.08],
    tail: [0.8, 0, 0.5], tail01: [0.35, 0, 0.4],
    _pitch: -0.15,
  },
  // reach-up stretch: rear planted, carriage pitched skyward, front legs
  // long and high — the "reaching for the dot on the wall" pose
  stretch: {
    thighbl: [-0.3, 0, 0], thighbr: [-0.3, 0, 0],
    legupperbl: [0.4, 0, 0], legupperbr: [0.4, 0, 0],
    leglowerbl: [-0.2, 0, 0], leglowerbr: [-0.2, 0, 0],
    legupperfl: [-1.5, 0, 0], legupperfr: [-1.5, 0, 0],
    leglowerfl: [-0.3, 0, 0], leglowerfr: [-0.3, 0, 0],
    spine01: [-0.55, 0, 0], spine02: [-0.5, 0, 0],
    neck: [-0.3, 0, 0], head: [-0.15, 0, 0],
    tail: [0.3, 0, 0], tail01: [0.15, 0, 0],
    _pitch: 0.35,
  },
  // swat stance: haunches down like sit, chest low, front paws striking
  // (the strike cycle overrides front-leg pitch in update())
  swat: {
    thighbl: [-1.1, 0, 0], thighbr: [-1.1, 0, 0],
    legupperbl: [1.2, 0, 0], legupperbr: [1.2, 0, 0],
    leglowerbl: [-0.55, 0, 0], leglowerbr: [-0.55, 0, 0],
    spine01: [0.12, 0, 0], spine02: [0.06, 0, 0],
    neck: [0.1, 0, 0], head: [0.05, 0, 0],
  },
  // windup: butt up, chest down, the pounce telegraph (wiggle in update())
  windup: {
    thighbl: [0.45, 0, 0], thighbr: [0.45, 0, 0],
    legupperfl: [0.85, 0, 0], legupperfr: [0.85, 0, 0],
    leglowerfl: [-0.9, 0, 0], leglowerfr: [-0.9, 0, 0],
    spine01: [0.3, 0, 0], spine02: [0.15, 0, 0],
    neck: [-0.5, 0, 0], head: [-0.25, 0, 0],
    tail: [-0.35, 0, 0], tail01: [-0.2, 0, 0],
  },
  // pounce: airborne superman — rear swept back, front reaching
  pounce: {
    thighbl: [0.9, 0, 0], thighbr: [0.9, 0, 0],
    legupperbl: [-0.3, 0, 0], legupperbr: [-0.3, 0, 0],
    legupperfl: [-1.0, 0, 0], legupperfr: [-1.0, 0, 0],
    leglowerfl: [0.3, 0, 0], leglowerfr: [0.3, 0, 0],
    spine01: [-0.2, 0, 0], neck: [-0.25, 0, 0],
    tail: [-0.4, 0, 0],
    _air: true,
  },
  // --- the jump UP (a dot above the paws; the game picks these by the
  // jump's phase and pitches the whole cat along its flight, see main.js).
  // The superman above is a floor lunge: flat, and wrong for a cat going up
  // a kitchen cabinet. `_ease` (1/s) eases INTO a pose from the one held
  // before it: the phases follow each other in tenths of a second and a cut
  // between them reads as a cut. `_air` poses belong to the sim's flight:
  // no head tracking, no planting.
  // gather: the crouch before going up. Hindquarters loaded and low, the
  // forelegs standing nearly straight under the chest, paws together, the
  // back sloping up to the shoulders, the head tipped UP at the ledge
  // (the floor windup points the chest and nose DOWN). The hind feet tread
  // in update().
  gather: {
    thighbl: [-1.15, 0, 0], thighbr: [-1.15, 0, 0],
    legupperbl: [1.3, 0, 0], legupperbr: [1.3, 0, 0],
    leglowerbl: [-0.65, 0, 0], leglowerbr: [-0.65, 0, 0],
    legupperfl: [0.75, 0, 0], legupperfr: [0.75, 0, 0],
    leglowerfl: [-0.3, 0, 0], leglowerfr: [-0.3, 0, 0],
    spine01: [-0.12, 0, 0], spine02: [-0.12, 0, 0],
    neck: [-0.3, 0, 0], head: [-0.25, 0, 0],
    tail: [0.75, 0, 0], tail01: [0.3, 0, 0], tail02: [0.2, 0, 0],
    _pitch: -0.16, _in: 13,
  },
  // rise: one long line. Forelegs thrown up past the head (in the body's
  // frame: forward), hind legs trailing straight behind from the push,
  // the tail laid back along the line. The game stands this near vertical,
  // so the line has to BE the body's axis: angles set from an FK read-out
  // in the lab (forelegs 10 degrees under the axis, toward the ledge; hind
  // legs within 15 of straight back). The first guess sat 25 degrees
  // nose-up of its own pitch and stood bolt upright on a slanting jump.
  rise: {
    thighbl: [1.5, 0, 0], thighbr: [1.5, 0, 0],
    legupperbl: [-0.71, 0, 0], legupperbr: [-0.71, 0, 0],
    leglowerbl: [0.86, 0, 0], leglowerbr: [0.86, 0, 0],
    legupperfl: [-1.0, 0, 0], legupperfr: [-1.0, 0, 0],
    leglowerfl: [0.3, 0, 0], leglowerfr: [0.3, 0, 0],
    spine01: [-0.05, 0, 0], spine02: [-0.05, 0, 0],
    neck: [-0.2, 0, 0], head: [-0.2, 0, 0],
    tail: [1.0, 0, 0], tail01: [0.45, 0, 0], tail02: [0.3, 0, 0],
    _air: true, _ease: 20,
  },
  // over the top: the fold. Forepaws reach forward and down for the ledge,
  // the back rounds, the hind legs come up under the belly to land on the
  // edge, the tail goes up for balance.
  overtop: {
    thighbl: [-1.05, 0, 0], thighbr: [-1.05, 0, 0],
    legupperbl: [1.15, 0, 0], legupperbr: [1.15, 0, 0],
    leglowerbl: [-0.5, 0, 0], leglowerbr: [-0.5, 0, 0],
    legupperfl: [-0.85, 0, 0], legupperfr: [-0.85, 0, 0],
    leglowerfl: [0.25, 0, 0], leglowerfr: [0.25, 0, 0],
    spine01: [0.32, 0, 0], spine02: [0.22, 0, 0],
    neck: [-0.3, 0, 0], head: [-0.1, 0, 0],
    tail: [-0.2, 0, 0], tail01: [-0.1, 0, 0],
    _air: true, _ease: 11,
  },
  // land: the settle. All four under it, elbows and hocks giving, the
  // chest dipping; held for a quarter second by the game, then let go.
  land: {
    thighbl: [-0.8, 0, 0], thighbr: [-0.8, 0, 0],
    legupperbl: [0.9, 0, 0], legupperbr: [0.9, 0, 0],
    leglowerbl: [-0.45, 0, 0], leglowerbr: [-0.45, 0, 0],
    legupperfl: [0.55, 0, 0], legupperfr: [0.55, 0, 0],
    leglowerfl: [-0.9, 0, 0], leglowerfr: [-0.9, 0, 0],
    spine01: [0.14, 0, 0], spine02: [0.06, 0, 0],
    neck: [-0.3, 0, 0], head: [-0.12, 0, 0],
    tail: [-0.25, 0, 0],
    _ease: 18,
  },
  // fell short: comedy, never distress (tone rule). The base is a cat
  // coming down feet first, all four reaching for the floor, tail up; over
  // it update() runs the scrabble — forepaws paddling at the edge it did
  // not reach, hind legs pedalling — scaled by s.flail (1 at the edge, less
  // on the way down).
  fellshort: {
    thighbl: [0.1, 0, 0], thighbr: [0.1, 0, 0],
    legupperbl: [0.25, 0, 0], legupperbr: [0.25, 0, 0],
    leglowerbl: [-0.2, 0, 0], leglowerbr: [-0.2, 0, 0],
    legupperfl: [-0.75, 0, 0], legupperfr: [-0.75, 0, 0],
    leglowerfl: [-0.15, 0, 0], leglowerfr: [-0.15, 0, 0],
    spine01: [0.1, 0, 0],
    neck: [-0.3, 0, 0], head: [-0.2, 0, 0],
    tail: [-0.3, 0, 0], tail01: [-0.15, 0, 0],
    _air: true, _ease: 14,
  },
};

// WHICH SCULPT A CAT IS. The setting ("catver") is 'v1'..'v7', one sculpt
// for every cat, or 'mix': the cats take turns at the looks the founder
// singled out (2026-12-22: "I'd like to mix cat types as an option. Our
// big-eye cat (I think type 7) is pretty great. Fur shell too."). The room
// is in the deal so that a case with one cat is not always the same one.
// Kind (coat, body, size) is laid over whichever sculpt a cat is dealt.
export const MIX_VARIANTS = [7, 6]; // v7 the character cat (big eyes), v6 fur in shells
export function catVariants(catver) {
  return catver === 'mix' ? MIX_VARIANTS : [parseInt(String(catver).slice(1), 10) || 2];
}
export function catVariant(catver, ordinal = 0, room = 0) {
  const v = catVariants(catver);
  return v[(((ordinal | 0) + (room | 0)) % v.length + v.length) % v.length];
}

export class CatRig {
  static load() {
    if (!gltfPromise) {
      gltfPromise = new GLTFLoader().loadAsync(MODEL_URL);
    }
    return gltfPromise;
  }

  // v2 loads the CC-BY glb; v3+ are house-built in code (catgen) and mimic
  // the loaded shape, so the rest of this class doesn't know the difference.
  // v7 (catgen7) is a second sculpt that comes in several builds: its
  // source hands the constructor one build per cat.
  static source(variant) {
    if (variant === 7) {
      return import('./catgen7.js?v=k80').then((m) => m.buildCat7Source());
    }
    if (variant >= 3) {
      return import('./catgen.js?v=k80').then((m) => m.buildCatSource(variant));
    }
    return CatRig.load();
  }

  static kindLook(kind, ordinal) {
    return kindLook(kind, ordinal);
  }

  // A cat of a kind (kindLook above): its coat, its body, its size. `size`
  // is the sim's collider scale for the kind when it has one (the drawn cat
  // must be the size of the thing that collides); without it the kind's own.
  static forKind(gltf, parent, kind, ordinal = 0, size) {
    const L = kindLook(kind, ordinal);
    const v7 = !!gltf.forBuild;
    const rig = new CatRig(gltf, parent, L.coat, { build: L.build });
    rig.kind = L.kind;
    if (!v7) rig.setShape(L.bones);
    const fit = size > 0 && size !== 1 ? size / L.size : 1;
    const w = (v7 ? L.wide7 : L.wide).map((v) => v * fit);
    rig.setSize(w, size > 0 ? size : 1);
    return rig;
  }

  // coat: index into COAT_NAMES (null = the model's own orange).
  // opts.build: which body a multi-build source (v7) gives this cat; left
  // out, cats take builds in turn by the same ordinal that picks the coat.
  constructor(gltf, parent, coat, opts = {}) {
    if (gltf.forBuild) gltf = gltf.forBuild(opts.build ?? coat ?? 0);
    this.build = gltf.build ?? 0;
    this.contacts = gltf.contacts || CONTACTS;
    // a body whose proportions make a shared table entry land wrong (v7's
    // short thick forelegs in the loaf) supplies its own: pose -> bone -> euler
    this.poseFix = gltf.poseFix || null;
    this.group = new THREE.Group(); // world placement (game sets pos/yaw)
    this.inner = skClone(gltf.scene); // scaled model, feet on GROUND_Y
    this.inner.scale.setScalar(SCALE);
    this.group.add(this.inner);
    parent.add(this.group);

    this.bones = {};
    this.rest = {};
    this.restPos = {};
    this.inner.traverse((o) => {
      if (o.isBone) {
        const key = canonical(o.name);
        if (!this.bones[key]) {
          this.bones[key] = o;
          this.rest[key] = o.quaternion.clone();
          this.restPos[key] = o.position.clone();
        }
      }
      if ((o.isMesh || o.isSkinnedMesh) && o.userData.furShell && gltf.shellMaterial) {
        // v6's fur layers: the coat's colours on the shell surface, this
        // rig's own layer materials (their sway uniforms are this cat's),
        // no shadow (a layer would cast as a solid hull)
        o.frustumCulled = false;
        o.castShadow = false;
        o.receiveShadow = true;
        if (!this.fur) this.fur = { time: { value: 0 }, lag: { value: new THREE.Vector3() }, lagV: new THREE.Vector3(), prev: null };
        if (coat != null) o.geometry = coatGeometry(o.geometry, coat % COAT_NAMES.length);
        o.material = gltf.shellMaterial(o.userData.furShell, this.fur, coat != null);
        return;
      }
      if (o.isMesh || o.isSkinnedMesh) {
        o.frustumCulled = false; // skinned bounds lag the pose
        if (!o.userData.outline) { // v5's ink hull: no coat, no shadow
          o.castShadow = true;
          o.receiveShadow = true;
          if (coat != null && o.isSkinnedMesh) {
            o.geometry = coatGeometry(o.geometry, coat % COAT_NAMES.length);
            // v7's face keeps its own material: the coat only colours its lids
            if (!o.userData.face) o.material = coatMaterial(o.material, coat % COAT_NAMES.length);
          }
        }
        // v5 fur sways in the vertex shader: this rig's own material
        // copies (the coat cache is shared across cats) driven by its own
        // uniforms — the ink hull gets the same displacement, so the
        // outline moves with the fur (cel shading: the line IS the fur)
        if (o.geometry.getAttribute('furT')) {
          if (!this.fur) this.fur = { time: { value: 0 }, lag: { value: new THREE.Vector3() }, lagV: new THREE.Vector3(), prev: null };
          o.material = o.material.clone();
          patchFur(o.material, this.fur);
        }
      }
    });

    // v7: the body's rim, this rig's own face material, and the driver
    // that turns brain state into eyes, ears, whiskers and tail
    this.expr = gltf.attach ? gltf.attach(this, coat) : null;

    // standing root height (reference only; carriage height is measured)
    const root = this.bones.root || this.bones.torso;
    this.rootRestY = root ? root.position.y : 0;

    // level the rest baseline: the bind pose ships with one front paw
    // raised (Sketchfab preview frame), and that asymmetry is in the rest
    // quaternions — every pose built on raw rest hung crooked (one pad
    // 7cm below its twin; the cat hung on it and clipped the floor).
    // Numerically rotate each leg's top joint until all four pads sit at
    // the same height, and bake that into the stored rest pose.
    this.#levelRestPose();

    this.mixer = new THREE.AnimationMixer(this.inner);
    this.walk = this.mixer.clipAction(gltf.animations[0]);
    this.walk.play();
    this.walk.setEffectiveWeight(0);
    // the bind pose holds a paw in the air (Sketchfab preview frame), so
    // "standing" is the walk clip frozen at a feet-planted passing frame
    const standClip = gltf.animations[0].clone();
    standClip.name = 'stand';
    this.stand = this.mixer.clipAction(standClip);
    this.stand.play();
    // near-frozen, NOT paused and NOT timeScale 0: three.js skips bone
    // writes for an action whose clip time doesn't advance (scribble-
    // tested — both variants leave bones stale, which let the look
    // tracking compound into the strange head turns). A 1e-4 creep is
    // imperceptible (wraps the 0.83s clip in ~2 hours) and re-stamps the
    // planted frame every update.
    this.stand.timeScale = 1e-4;
    this.stand.time = 0.21; // lab-picked planted frame of the 0.83s cycle
    this.stand.setEffectiveWeight(1);

    this.pose = null; // the pose table on the cat (a lingering one included), or null (= stand/locomote)
    this.alpha = 0; // current pose blend 0..1
    this.groundY = GROUND_Y; // the floor, in the group's units (setSize)
    this.cur = {}; // bone -> the pose delta on it now (a table's entry, or easing toward one)
    this.phase = 0; // cycle clock for groom/swat/windup wiggles
    this._q = new THREE.Quaternion();
    this._e = new THREE.Euler();
    // the look (head tracking): the turn is made in the cat's frame, up
    // first, so it has its own Euler order and scratch
    this._eLook = new THREE.Euler(0, 0, 0, 'YXZ');
    this._qg = new THREE.Quaternion();
    this._qp = new THREE.Quaternion();
    this._lookPre = {}; // the neck's and head's pose before this frame's look went on
    // which bones the walk clip writes: the generated cats' clips key the
    // legs, spine and tail but not the neck, so nothing puts it back
    this.keyed = new Set(gltf.animations[0].tracks.filter((t) => t.name.endsWith('.quaternion')).map((t) => t.name.slice(0, -11)));
    this._look = new THREE.Vector3();
  }

  #levelRestPose() {
    const pairs = [
      ['footfl', 'legupperfl'], ['footfr', 'legupperfr'],
      ['footbl', 'thighbl'], ['footbr', 'thighbr'],
    ];
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const applyRest = () => {
      for (const k in this.bones) {
        if (this.rest[k]) {
          this.bones[k].quaternion.copy(this.rest[k]);
          this.bones[k].position.copy(this.restPos[k]);
        }
      }
      this.inner.updateMatrixWorld(true);
    };
    const padY = (foot) => {
      this.bones[foot].getWorldPosition(v);
      return v.y;
    };
    applyRest();
    const target = Math.min(...pairs.map(([f]) => padY(f)));
    for (const [foot, joint] of pairs) {
      for (let it = 0; it < 4; it++) {
        applyRest();
        const err = padY(foot) - target;
        if (Math.abs(err) < 0.002) break;
        // numeric sensitivity of this pad to the joint's local x
        const probe = 0.08;
        this.rest[joint] = this.rest[joint].clone().multiply(q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), probe));
        applyRest();
        const sens = (padY(foot) - (err + target)) / probe;
        // revert the probe, then take the corrective step
        this.rest[joint] = this.rest[joint].clone().multiply(q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -probe));
        if (Math.abs(sens) < 0.005) break;
        const step = Math.max(-0.35, Math.min(0.35, -err / sens));
        this.rest[joint] = this.rest[joint].clone().multiply(q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), step));
      }
    }
    applyRest();

    // mirrored-rig signs: the pose tables are authored in left-side
    // semantics, but this rig's right legs have mirrored local frames
    // (the same +x delta drove the two shoulders apart — one paw rose 7cm
    // while its twin planted). Measure each joint's pad response and
    // store the sign that makes right behave like left.
    this.sign = {};
    const chains = [
      ['footfl', ['legupperfl', 'leglowerfl', 'footfl']],
      ['footfr', ['legupperfr', 'leglowerfr', 'footfr']],
      ['footbl', ['thighbl', 'legupperbl', 'leglowerbl', 'footbl']],
      ['footbr', ['thighbr', 'legupperbr', 'leglowerbr', 'footbr']],
    ];
    // probe the pad's VERTICAL response to a +x rotation on each joint;
    // twins that answer in opposite directions get a compensating sign.
    // (A forward-response probe was tried and reported "no mirror" while
    // the poses split 7cm left/right — the rig's right frames are not a
    // pure axis flip; the vertical map is the one that makes the same
    // table read symmetrically, lab-measured.)
    const sens = {};
    for (const [foot, joints] of chains) {
      for (const joint of joints) {
        applyRest();
        const h0 = padY(foot);
        this.bones[joint].quaternion.copy(this.rest[joint]).multiply(q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.3));
        this.inner.updateMatrixWorld(true);
        sens[joint] = padY(foot) - h0;
      }
    }
    for (const [l, r] of [
      ['legupperfl', 'legupperfr'], ['leglowerfl', 'leglowerfr'], ['footfl', 'footfr'],
      ['thighbl', 'thighbr'], ['legupperbl', 'legupperbr'], ['leglowerbl', 'leglowerbr'], ['footbl', 'footbr'],
    ]) {
      this.sign[r] = sens[l] * sens[r] < 0 ? -1 : 1;
    }
    applyRest();
  }

  // s: {speed, pose, dot (THREE.Vector3 world | null), pitch, tumble01,
  //     st, act (the sim's brain state and ambient act: v7's expression),
  //     mood (the lab forcing one), airborne, and for the jump up: pitch
  //     (flight attitude, about the body's middle), load (gather depth,
  //     0..1), flail (the scrabble of a jump that fell short, 0..1)}
  // pose one of: null|crouch|sit|loaf|groom|stretch|swat|windup|pounce
  update(dt, s) {
    this.phase += dt;
    if (this.expr) this.expr.restore(this); // take back last frame's ear and tail deltas before any layer reads them
    // and last frame's look. The look is laid over whatever the clip and
    // the pose layer wrote; a bone neither of them writes (the generated
    // cats' neck, while walking or standing) kept the look and took the
    // next one on top of it, a little more every frame: the neck wound
    // round until a pose reset it (founder, on v7: "their heads can turn
    // strange"; measured in the lab, a standing cat's neck made a full
    // turn every few frames with the dot 26° to one side).
    for (const key of LOOK_CHAIN) {
      const bone = this.bones[key], pre = this._lookPre[key];
      if (bone && pre) bone.quaternion.copy(pre);
    }
    if (this.fur) this.#swayFur(dt, s);
    const held = POSES[s.pose] || null;
    // (`_in`: a pose that has less time than most to arrive — the gather is 0.3 s long)
    this.alpha += ((held ? 1 : 0) - this.alpha) * Math.min(1, dt * ((held && held._in) || 7));
    // A pose that eases in (`_ease`: the jump's) also eases out: let go, it
    // lingers while the blend falls away. Every other pose cuts to the gait
    // the moment it is dropped, as it always has.
    if (held) this.linger = held._ease ? s.pose : null;
    else if (this.alpha < 0.02) this.linger = null;
    const poseName = held ? s.pose : this.linger;
    const table = POSES[poseName] || null;
    if (poseName !== this.pose) {
      // eased only from a pose already on the cat; from the gait the blend itself is the ease
      this.easeRate = table && table._ease && this.alpha > 0.5 ? table._ease : 0;
      this.pose = poseName;
    }

    // locomotion: walk clip weight and rate ride real ground speed. Full
    // gait by stroll speed (0.25 m/s) — the old 0.5 threshold left ambient
    // wandering at half-weight, a mushy glide (founder: wander looked
    // broken). Rate is stride-matched: the clip covers ~0.48 m/s of
    // ground at 1x, so rate = speed/0.48 keeps feet planting instead of
    // sliding, clamped so chases don't become a blender.
    const locoW = Math.min(1, (s.speed || 0) / 0.25) * (1 - this.alpha);
    this.walk.setEffectiveWeight(locoW);
    this.walk.timeScale = Math.min(2.3, Math.max(0.45, (s.speed || 0) / 0.48));
    // stand layer fills whatever locomotion doesn't claim; pose deltas
    // then ride on top of a fully planted cat instead of the bind pose
    this.stand.setEffectiveWeight(1 - locoW);
    this.mixer.update(dt);
    // a kind's proportions (setShape): after the clip, which may key scale
    if (this.shape) for (const key in this.shape) this.bones[key].scale.copy(this.shape[key]);

    // procedural layer over the mixer result. Poses override EVERY bone —
    // rotations and translations — back to the rest baseline plus their
    // deltas: the walk/stand clip writes bone TRANSLATIONS too, and its
    // frozen frame is asymmetric (one planted paw sat 5.6cm below the
    // other and the whole cat hung on it — the founder's floor-clipping
    // report). Nothing from the clip may leak through a held pose.
    const a = this.alpha;
    const fix = this.poseFix && this.poseFix[poseName];
    const k = this.easeRate ? Math.min(1, dt * this.easeRate) : 1;
    if (table) this.posePitch = (this.posePitch ?? 0) + ((table._pitch || 0) - (this.posePitch ?? 0)) * k;
    if (table && a > 0.005) {
      for (const key in this.bones) {
        const bone = this.bones[key];
        const rest = this.rest[key];
        if (!rest) continue;
        const d = (fix && fix[key]) || table[key];
        // what is on the bone is `c`: the table's entry, or on its way there
        const c = this.cur[key] || (this.cur[key] = [0, 0, 0]);
        c[0] += ((d ? d[0] : 0) - c[0]) * k; c[1] += ((d ? d[1] : 0) - c[1]) * k; c[2] += ((d ? d[2] : 0) - c[2]) * k;
        let dx = c[0], dy = c[1], dz = c[2];
        // living cycles inside held poses
        if (poseName === 'groom') {
          if (key === 'head') dx += Math.sin(this.phase * 5.5) * 0.16;
          if (key === 'legupperfl') dx += Math.sin(this.phase * 5.5 + 1.2) * 0.12;
        } else if (poseName === 'windup') {
          if (key === 'spine01') dz = Math.sin(this.phase * 9) * 0.1;
        } else if (poseName === 'crouch') {
          if (key === 'tail') dz = Math.sin(this.phase * 2.2) * 0.3;
        } else if (poseName === 'gather') {
          // a higher jump is gathered deeper (s.load 0..1: how much of a
          // big jump this one is), so the cat about to go a long way up
          // says so before it leaves
          if (LEG.test(key)) dx *= 0.78 + 0.34 * (s.load ?? 0.6);
          // the hind feet tread in turn and the rump shimmies with them
          const w = Math.sin(this.phase * 11);
          if (key === 'spine01') dz = w * 0.06;
          else if (key === 'thighbl') dx += w * 0.08;
          else if (key === 'thighbr') dx -= w * 0.08;
        } else if (poseName === 'fellshort') {
          // the scrabble: forepaws paddle in turn at the edge, hind legs pedal
          const fl = s.flail ?? 1, p = this.phase * 21;
          if (key === 'legupperfl') dx += Math.sin(p) * 0.6 * fl;
          else if (key === 'legupperfr') dx -= Math.sin(p) * 0.6 * fl;
          else if (key === 'leglowerfl') dx += Math.cos(p) * 0.35 * fl;
          else if (key === 'leglowerfr') dx -= Math.cos(p) * 0.35 * fl;
          else if (key === 'thighbl') dx -= Math.sin(p * 0.8) * 0.5 * fl;
          else if (key === 'thighbr') dx += Math.sin(p * 0.8) * 0.5 * fl;
          else if (key === 'legupperbl') dx += Math.cos(p * 0.8) * 0.4 * fl;
          else if (key === 'legupperbr') dx -= Math.cos(p * 0.8) * 0.4 * fl;
        }
        if (dx || dy || dz) {
          const sg = this.sign[key] ?? 1; // mirrored right-side frames
          this._q.setFromEuler(this._e.set(dx * sg, dy, dz));
          this._q.premultiply(rest);
        } else {
          this._q.copy(rest);
        }
        bone.quaternion.slerp(this._q, a);
        bone.position.lerp(this.restPos[key], a);
      }
      // swat flurry: alternating front-paw strikes over the stance
      if (poseName === 'swat') {
        for (const [key, ph] of [['legupperfl', 0], ['legupperfr', Math.PI]]) {
          const bone = this.bones[key];
          if (!bone) continue;
          const sg = this.sign[key] ?? 1;
          this._q.setFromEuler(this._e.set((-1.0 + Math.sin(this.phase * 16 + ph) * 0.8) * sg, 0, 0));
          this._q.premultiply(this.rest[key]);
          bone.quaternion.slerp(this._q, a);
        }
      }
    }
    // out of a pose, a look bone the clip does not write eases home to
    // rest instead of keeping the pose's last angle through the walk
    if (!held) {
      for (const key of LOOK_CHAIN) {
        const bone = this.bones[key];
        if (bone && this.rest[key] && !this.keyed.has(bone.name)) bone.quaternion.slerp(this.rest[key], Math.min(1, dt * 7));
      }
    }
    // idle micro-life when standing still with no pose: breathing, tail sway
    if (!held && locoW < 0.2) {
      const idleA = (1 - locoW / 0.2) * 0.6;
      for (const [key, amt, rate, off] of [
        ['spine02', 0.035, 1.6, 0], ['tail', 0.25, 0.9, 0], ['tail01', 0.2, 0.9, 0.8],
        ['tail02', 0.16, 0.9, 1.6], ['earl', 0.08, 0.35, 2], ['earr', 0.08, 0.41, 5],
      ]) {
        const bone = this.bones[key];
        if (!bone) continue;
        const isTail = key.startsWith('tail');
        if (this.expr && !isTail && key !== 'spine02') continue; // v7's ears belong to its expression
        this._q.setFromEuler(this._e.set(
          isTail ? 0 : Math.sin(this.phase * rate + off) * amt,
          0,
          isTail ? Math.sin(this.phase * rate + off) * amt : 0
        ));
        this._q.premultiply(this.rest[key]);
        bone.quaternion.slerp(this._q, idleA);
      }
    }

    // head tracking: neck+head chain yaws/pitches toward the dot, always
    // post-mix so the cat watches the laser through every pose but pounce
    // The neck has a top speed. Two whips lived here (founder x2 —
    // "Exorcist", then "strange head turn during Alert or wind-up"):
    // the ±180° atan2 wrap flipped the clamped target sign as the dot
    // crossed the tail, and a dot sweeping close under the nose turns the
    // look direction 90°+ in one frame — the old per-frame slerp chased
    // both with no speed cap (measured 19°/frame). Now the head pursues a
    // smoothed look state, slew-limited to 5 rad/s, and the track FADES
    // OUT for rearward dots instead of clamping — a real cat turns its
    // body for those.
    let ty = 0;
    let tp = 0;
    let gaze = null; // where the dot sits off the nose once the head has turned (v7's eyes lead the head)
    if (s.dot && !(held && held._air)) {
      this.group.worldToLocal(this._look.copy(s.dot));
      const yaw = Math.atan2(this._look.x, this._look.z);
      const flat = Math.hypot(this._look.x, this._look.z);
      const pitch = Math.atan2(this._look.y - 0.12, flat);
      let w = Math.max(0, Math.min(1, (2.6 - Math.abs(yaw)) / 0.8));
      if (s.pose === 'windup') w *= 0.4; // the butt-wiggle fights the tracker
      ty = Math.max(-0.45, Math.min(0.45, yaw)) * w;
      tp = Math.max(-0.3, Math.min(0.4, pitch)) * w;
      if (Math.abs(yaw) < 1.7) gaze = [yaw - (this.lookY ?? 0), pitch - (this.lookP ?? 0)];
    }
    const cap = 5 * dt;
    const ease = Math.min(1, dt * 9);
    this.lookY = (this.lookY ?? 0) + Math.max(-cap, Math.min(cap, (ty - (this.lookY ?? 0)) * ease));
    this.lookP = (this.lookP ?? 0) + Math.max(-cap, Math.min(cap, (tp - (this.lookP ?? 0)) * ease));
    for (const key of LOOK_CHAIN) {
      const bone = this.bones[key];
      if (bone) (this._lookPre[key] ||= new THREE.Quaternion()).copy(bone.quaternion);
    }
    if (Math.abs(this.lookY) + Math.abs(this.lookP) > 0.004) {
      // The turn is made in the CAT's frame: about its own up, then about
      // its (turned) side. It used to be made in each bone's local frame,
      // and a neck or head that a pose or the rest pose has pitched does
      // not have its y axis up: the same yaw then leaned the head over,
      // ear toward shoulder (measured: the turn's axis 14-52° off the
      // cat's up on v2 and up to 47° on v7, the ear line tipping up to
      // 16°). Carried into the bone through its parent's orientation, the
      // turn is the same on every rig and in every pose.
      this.group.getWorldQuaternion(this._qg).invert();
      for (const [key, share] of [['neck', 0.45], ['head', 0.55]]) {
        const bone = this.bones[key];
        if (!bone) continue;
        bone.parent.getWorldQuaternion(this._qp).premultiply(this._qg); // the parent, in the cat's frame
        this._q.setFromEuler(this._eLook.set(-this.lookP * share, this.lookY * share, 0));
        this._q.multiply(this._qp).premultiply(this._qp.invert()); // parent^-1 . turn . parent
        bone.quaternion.premultiply(this._q);
      }
    }

    if (this.expr) this.expr.update(dt, s, this, gaze);

    // carriage attitude: each pose's _pitch is baked from a lab sweep
    // that balances the front and rear contact heights (a runtime
    // leveling loop was tried and retired — with the height clamp active
    // it has many resting attitudes and wandered into meerkats); tumble
    // overrides everything
    const pitch = (table ? (this.posePitch ?? 0) * a : 0) + (s.pitch || 0);
    const grounded = !(held && held._air) && !s.airborne && s.tumble01 == null;
    this.inner.rotation.x = pitch;
    this.inner.rotation.y = YAW_OFFSET;
    if (s.tumble01 != null) this.inner.rotation.x = -Math.PI * 2 * s.tumble01;
    // The model's origin is at its paws, so a pitch swings the body about
    // them. A cat stood on end in the air (s.pitch: the jump's flight) has
    // to turn about its own middle instead, or it is drawn a hand's width
    // behind and below the body that is doing the jumping. `pivot` fades between the two so a landing has no step in it.
    const fly = !grounded && s.tumble01 == null && s.pitch ? 1 : 0;
    this.pivot = (this.pivot ?? 0) + (fly - (this.pivot ?? 0)) * Math.min(1, dt * 14);
    const baseY = this.groundY + BODY_MID * this.pivot * (1 - Math.cos(pitch));
    this.inner.position.z = -BODY_MID * Math.sin(pitch) * this.pivot;

    // measured contact (founder: "a big part of this game is physicality
    // and contact"): posed FK moves the feet, so the carriage height is
    // computed, never tuned — find the lowest contact point (paw pads,
    // belly under the torso bone, haunches under the thigh bones) in
    // group space and plant it exactly on the floor. Bidirectional: a
    // pose can neither float nor punch through. Skipped while airborne —
    // the sim owns the flight.
    this.inner.position.y = baseY;
    let adjTarget = 0;
    if (grounded) {
      this.inner.updateMatrixWorld(true); // bake this frame's pose first
      let lowest = Infinity;
      for (const [key, dropOff] of this.contacts) {
        const bone = this.bones[key];
        if (!bone) continue;
        bone.getWorldPosition(this._look);
        this.group.worldToLocal(this._look);
        lowest = Math.min(lowest, this._look.y - dropOff);
      }
      if (lowest < Infinity) adjTarget = this.groundY - lowest;
    }
    this.groundAdj = (this.groundAdj ?? 0) + (adjTarget - (this.groundAdj ?? 0)) * Math.min(1, dt * 12);
    this.inner.position.y = baseY + this.groundAdj;
  }

  // The drawn scale (x, y, z), and where the floor is: 0.24 under the
  // group (times `capsule`, the collider's own scale, when a kind has one).
  // A scaled group would carry its paws up or down with it — the chonk,
  // made 1.14 tall, stood 14% lower than the cats beside it — so the ground
  // line is restated in the group's own units.
  setSize(scale, capsule = 1) {
    this.group.scale.fromArray(scale);
    this.groundY = (GROUND_Y * capsule) / scale[1];
  }

  // a kind's proportions on a rig that has one body (v2, v3-v6): bone ->
  // scale, a number or [x, y, z] in the bone's own frame. Held every frame.
  setShape(bones) {
    this.shape = null;
    for (const key in this.bones) this.bones[key].scale.set(1, 1, 1);
    for (const key in bones || {}) {
      if (!this.bones[key]) continue;
      const v = bones[key];
      (this.shape ||= {})[key] = Array.isArray(v) ? new THREE.Vector3(...v) : new THREE.Vector3(v, v, v);
    }
  }

  setVisible(v) {
    this.group.visible = v;
  }

  // fur inertia: the clumps trail the cat's motion (world velocity from
  // the group's frame-to-frame move, expressed in the cat's own frame,
  // +z nose) through a damped spring, plus a lag against the walk bob.
  // Canonical units: ~1 m/s of ground speed trails the tips 0.45 units.
  #swayFur(dt, s) {
    const f = this.fur;
    const h = Math.min(0.1, Math.max(1e-3, dt));
    f.time.value += h;
    const p = this.group.position;
    const target = new THREE.Vector3();
    if (f.prev) {
      const vx = (p.x - f.prev.x) / h, vy = (p.y - f.prev.y) / h, vz = (p.z - f.prev.z) / h;
      if (vx * vx + vy * vy + vz * vz < 36) { // a teleport (room reset) isn't motion
        const yaw = this.group.rotation.y;
        const c = Math.cos(yaw), sn = Math.sin(yaw);
        target.set(-(vx * c - vz * sn), -vy, -(vx * sn + vz * c)).multiplyScalar(0.45);
      }
    } else {
      f.prev = new THREE.Vector3();
    }
    f.prev.copy(p);
    const locoW = Math.min(1, (s.speed || 0) / 0.25) * (1 - this.alpha);
    target.y -= Math.sin((this.walk.time / 0.83) * Math.PI * 4) * 0.12 * locoW;
    if (target.length() > 0.9) target.setLength(0.9);
    // damped spring: stiffness 60 (~1.2 Hz bounce), damping 8 — some overshoot
    f.lagV.addScaledVector(target.clone().sub(f.lag.value).multiplyScalar(60).addScaledVector(f.lagV, -8), h);
    f.lag.value.addScaledVector(f.lagV, h);
  }

  dispose() {
    this.group.parent?.remove(this.group);
  }
}

// vertex-shader sway for the v5 fur, injected into any material: tips
// (furT 1) ride a slow breeze plus the rig's lag vector; roots and the
// body (furT 0) stay put. Displacement happens in model space BEFORE
// skinning so it follows the bones.
const FUR_DECL = 'attribute float furT; attribute float furSeed; uniform float uFurTime; uniform vec3 uFurLag;';
const FUR_SWAY = `
  {
    float fw = furT * furT;
    float ph = furSeed * 6.2831853;
    vec3 breeze = vec3(sin(uFurTime * 2.9 + ph), sin(uFurTime * 2.1 + ph * 1.7 + position.z * 0.8), cos(uFurTime * 2.5 + ph * 0.6)) * 0.09;
    transformed += fw * (breeze + uFurLag);
  }`;
function patchFur(mat, fur) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uFurTime = fur.time;
    shader.uniforms.uFurLag = fur.lag;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + FUR_DECL)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + FUR_SWAY);
  };
  mat.customProgramCacheKey = () => 'fur';
  mat.needsUpdate = true;
}

export const CAT_POSE_NAMES = Object.keys(POSES);
