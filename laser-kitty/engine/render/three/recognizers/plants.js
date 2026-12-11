// the potted plant (main.js meshFor: terracotta planter pieces, dirt clod,
// the plant standing in a planter). Gloss 0.32 is reserved as the clay
// signature (a material signature as identity, like cardboard): a planter
// is five clay slabs the sim can knock apart, with clods of dirt in it and
// a trunk with a leafy crown standing in them.
import * as THREE from 'three';
import { CLS, SHAPE } from '../../../seam.js?v=k77';
import { part, near, roughen } from '../kit.js?v=k77';

const q = (x) => Math.round(x * 1e4) / 1e4;

export const planterPiece = {
  name: 'planter',
  ports: 'd10c16',
  match: (r) => r.cls === CLS.FURNITURE && near(r.gloss, 0.32, 0.01) && Math.max(r.a, r.b, r.c) <= 0.1,
  build: (r, k) => ({ parts: [part(k.unitBox(), k.toon(), 0xb26644, { s: [r.a * 2, r.b * 2, r.c * 2] })] }),
};

export const dirtClod = {
  name: 'dirt-clod',
  ports: 'a40fa8',
  match: (r) => r.cls === CLS.PROP && r.shape === SHAPE.SPHERE && r.a > 0.021 && r.a < 0.027 && r.gloss <= 0.1,
  // the lumps are hashed on vertex position, so the geometry is made at the
  // body's own radius (as main.js does), not as a scaled unit sphere
  build: (r, k) => ({ parts: [part(k.custom(`clod:${q(r.a)}`, () => roughen(new THREE.SphereGeometry(r.a, 8, 6), 0.3)), k.toon(), 0x4a3626)] }),
};

export const standingPlant = {
  name: 'plant',
  ports: '4a0e86',
  match: (r) => r.cls === CLS.PROP && r.shape === 0 && near(r.a, 0.014, 0.0025) && near(r.b, 0.11, 0.005) && near(r.c, 0.014, 0.0025),
  build(r, k) {
    const parts = [part(k.cyl(0.011, 0.015, r.b * 2, 7), k.toon(), 0x5a4330)];
    for (const [lx, ly, lz, rad] of [[0, r.b + 0.06, 0, 0.085], [0.06, r.b + 0.01, 0.02, 0.06], [-0.05, r.b + 0.03, -0.04, 0.065]]) {
      parts.push(part(k.sphere(rad, 9, 7), k.toon(), 0x3e7a3a, { p: [lx, ly, lz] }));
    }
    return { parts };
  },
};
