// mini blinds (main.js meshFor: blind headrail, mini blind slat): a plain
// valance, and under it ivory slats with a soft sheen and lift-cord dots at
// the ends of the long axis. Ten slats of VSM shadow are noise: slats cast
// none.
import { CLS } from '../../../seam.js?v=k77';
import { part, near } from '../kit.js?v=k77';

export const blindRail = {
  name: 'blind-rail',
  ports: '37ae40',
  match: (r) => r.cls === CLS.STATIC && r.shape === 0 && near(r.b, 0.012, 0.004) && Math.max(r.a, r.c) >= 0.2 && Math.max(r.a, r.c) <= 0.36 && Math.min(r.a, r.c) <= 0.025,
  build: (r, k) => ({ parts: [part(k.unitBox(), k.toon(), 0xe8e2d2, { s: [r.a * 2, r.b * 2, r.c * 2] })] }),
};

export const blindSlat = {
  name: 'blind-slat',
  ports: '366271',
  match: (r) => r.cls === CLS.PROP && r.shape === 0 && near(r.b, 0.004, 0.0015) && near(Math.min(r.a, r.c), 0.032, 0.004) && Math.max(r.a, r.c) >= 0.2 && Math.max(r.a, r.c) <= 0.36,
  build(r, k) {
    const nc = { cast: false };
    const parts = [part(k.unitBox(), k.phong({ shininess: 40, specular: 0x999080 }), 0xece6d6, { s: [r.a * 2, r.b * 2, r.c * 2], ...nc })];
    const along = Math.max(r.a, r.c);
    for (const ex of [-along * 0.85, along * 0.85]) {
      parts.push(part(k.unitBox(), k.toon(), 0xc9c2b0, { p: [r.a > r.c ? ex : 0, 0, r.a > r.c ? 0 : ex], s: [0.004, r.b * 2 + 0.002, 0.004], ...nc }));
    }
    return { parts };
  },
};
