// small things on tables (main.js meshFor: snow globe, mobile phone). The
// globe is a glass dome over a white base with a tiny tree inside; the
// phone lies face up and is still glowing.
import { CLS, SHAPE } from '../../../seam.js?v=k77';
import { part, near } from '../kit.js?v=k77';

export const snowGlobe = {
  name: 'snow-globe',
  ports: 'fd3ad3',
  match: (r) => r.cls === CLS.PROP && r.shape === SHAPE.SPHERE && near(r.a, 0.038, 0.002) && r.gloss > 0.9,
  build: (r, k) => ({
    parts: [
      part(k.sphere(r.a, 14, 12), k.crystal(), 0xeef4ff),
      part(k.cyl(0.026, 0.03, 0.014, 12), k.toon(), 0x8a4a3a, { p: [0, -r.a + 0.009, 0] }),
      part(k.circle(0.024, 10), k.toon(), 0xf4f4f8, { p: [0, -r.a + 0.017, 0], r: [-Math.PI / 2, 0, 0] }),
      part(k.cone(0.012, 0.03, 7), k.toon(), 0x2e6b3a, { p: [0, -r.a + 0.032, 0] }),
    ],
  }),
};

export const mobilePhone = {
  name: 'mobile-phone',
  ports: '82034a',
  match: (r) => r.cls === CLS.PROP && r.shape === 0 && near(r.a, 0.033, 0.0025) && r.b < 0.006 && near(r.c, 0.068, 0.003) && r.gloss > 0.8,
  build: (r, k) => ({
    parts: [
      part(k.unitBox(), k.toon(), 0x1c1a22, { s: [r.a * 2, r.b * 2, r.c * 2] }),
      part(k.plane(r.a * 1.8, r.c * 1.8), k.basic(), 0x3a5a8f, { p: [0, r.b + 0.001, 0], r: [-Math.PI / 2, 0, 0] }),
      part(k.circle(0.004, 8), k.toon(), 0x101018, { p: [0.018, r.b + 0.0015, -r.c + 0.012], r: [-Math.PI / 2, 0, 0] }),
    ],
  }),
};
