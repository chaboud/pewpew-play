// barware (main.js meshFor: martini glass): a cone bowl on a stem with a
// clear pour inside. Glass casts no shadow.
import { CLS } from '../../../seam.js?v=k78';
import { part, near } from '../kit.js?v=k78';

export const martini = {
  name: 'martini',
  ports: '085609',
  match: (r) => r.cls === CLS.PROP && r.shape === 0 && near(r.a, 0.03, 0.002) && near(r.b, 0.055, 0.003) && near(r.c, 0.03, 0.002),
  build(r, k) {
    const glass = k.phong({ shininess: 200, specular: 0xffffff, transparent: true, opacity: 0.4, side: 2 });
    const nc = { cast: false };
    return {
      parts: [
        part(k.cone(0.03, 0.045, 12, true), glass, 0xdfeaf0, { p: [0, 0.033, 0], r: [Math.PI, 0, 0], ...nc }),
        part(k.cyl(0.004, 0.004, 0.045, 6), glass, 0xdfeaf0, { p: [0, -0.022, 0], ...nc }),
        part(k.cyl(0.018, 0.02, 0.006, 12), glass, 0xdfeaf0, { p: [0, -0.052, 0], ...nc }),
        part(k.circle(0.026, 12), k.phong({ shininess: 220, transparent: true, opacity: 0.7 }), 0xd8ecef, { p: [0, 0.048, 0], r: [-Math.PI / 2, 0, 0], ...nc }),
      ],
    };
  },
};
