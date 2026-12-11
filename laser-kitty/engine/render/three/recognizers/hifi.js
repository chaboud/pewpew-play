// the hi-fi (main.js meshFor: floor speaker, stereo): a cabinet with
// woofer and tweeter cones on its front face; a glossy slab with knobs and
// a lit display strip. "Front" is -z: the furniture faces the open side of
// the diorama.
import { CLS } from '../../../seam.js?v=k77';
import { part, near } from '../kit.js?v=k77';

export const speaker = {
  name: 'speaker',
  ports: '5a94ce',
  match: (r) => r.cls === CLS.PROP && r.shape === 0 && near(r.a, 0.09, 0.005) && near(r.b, 0.16, 0.005),
  build(r, k) {
    const parts = [part(k.unitBox(), k.toon(), 0x3a3540, { s: [r.a * 2, r.b * 2, r.c * 2] })];
    for (const [rad, y] of [[0.055, -0.06], [0.028, 0.06]]) {
      parts.push(part(k.circle(rad, 16), k.toon(), 0x181520, { p: [0, y, -r.c - 0.002], r: [0, Math.PI, 0] }));
      parts.push(part(k.ring(rad, rad + 0.008, 16), k.toon(), 0x6b6572, { p: [0, y, -r.c - 0.003], r: [0, Math.PI, 0] }));
    }
    return { parts };
  },
};

export const stereo = {
  name: 'stereo',
  ports: 'af3032',
  match: (r) => r.cls === CLS.PROP && near(r.a, 0.22, 0.01) && near(r.b, 0.05, 0.01),
  build(r, k) {
    const parts = [part(k.unitBox(), k.phong({ shininess: 110, specular: 0xbbccdd }), 0x23202b, { s: [r.a * 2, r.b * 2, r.c * 2] })];
    for (const kx of [-0.14, -0.08]) parts.push(part(k.cyl(0.012, 0.012, 0.01, 10), k.toon(), 0x8a8494, { p: [kx, 0, -r.c - 0.004], r: [Math.PI / 2, 0, 0] }));
    parts.push(part(k.plane(0.12, 0.025), k.basic(), 0x2fe0a8, { p: [0.08, 0.005, -r.c - 0.002], r: [0, Math.PI, 0] }));
    return { parts };
  },
};
