// the TV tray (main.js meshFor: TV tray top, TV tray legs): a faux-wood
// top with a raised lip, on crossed folding tubes drawn inside each leg
// panel's volume.
import { CLS } from '../../../seam.js?v=k78';
import { part, near } from '../kit.js?v=k78';

export const trayTop = {
  name: 'tv-tray-top',
  ports: 'd5a996',
  match: (r) => r.cls === CLS.FURNITURE && r.shape === 0 && near(r.a, 0.14, 0.004) && near(r.b, 0.008, 0.0025) && near(r.c, 0.1, 0.004),
  build(r, k) {
    const parts = [part(k.box(r.a * 2, r.b * 2, r.c * 2), k.wood(), 0x8a5c38)];
    for (const [w, d, x, z] of [[r.a * 2, 0.008, 0, r.c], [r.a * 2, 0.008, 0, -r.c], [0.008, r.c * 2, r.a, 0], [0.008, r.c * 2, -r.a, 0]]) {
      parts.push(part(k.unitBox(), k.toon(), 0x6e4426, { p: [x, r.b + 0.005, z], s: [w, 0.01, d] }));
    }
    return { parts };
  },
};

export const trayLegs = {
  name: 'tv-tray-legs',
  ports: 'b29ff6',
  match: (r) => r.cls === CLS.FURNITURE && r.shape === 0 && near(r.a, 0.012, 0.002) && near(r.b, 0.205, 0.005) && near(r.c, 0.09, 0.004),
  build(r, k) {
    const tube = k.phong({ shininess: 80, specular: 0xdde4ee });
    return { parts: [-1, 1].map((s) => part(k.cyl(0.007, 0.007, r.b * 2.15, 8), tube, 0x8a8f98, { r: [s * 0.42, 0, 0] })) };
  },
};
