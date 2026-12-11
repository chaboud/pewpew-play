// what a spill sheds (main.js meshFor: runoff droplet, dribble stripe): a
// falling bead of whatever is spilling, and the wet run down a surface's
// side face from the overflow edge to wherever it lands. Liquid, not fire:
// no glow, and no shadow from either.
import { CLS, SHAPE } from '../../../seam.js?v=k78';
import { part } from '../kit.js?v=k78';
import { liquidColor } from './liquid.js?v=k78';

const wet = (k, clear, shininess, specular) => (clear
  ? k.phong({ shininess: 220, specular, transparent: true, opacity: 0.55 })
  : k.phong({ shininess, specular }));

export const droplet = {
  name: 'droplet',
  ports: 'd1a70e',
  match: (r) => r.cls === CLS.PROP && r.shape === SHAPE.SPHERE && r.a < 0.011 && r.gloss > 0.85 && r.gloss < 0.95,
  build(r, k) {
    const { color, clear } = liquidColor(r.tint);
    return { parts: [part(k.sphere(0.009, 6, 5), wet(k, clear, 180, 0xdde8ee), color, { cast: false })] };
  },
};

export const dribble = {
  name: 'dribble',
  ports: 'd5cde5',
  match: (r) => r.cls === CLS.STATIC && r.shape === SHAPE.BOX && r.c < 0.004 && r.b > 0.01 && r.gloss > 0.845 && r.gloss < 0.875,
  build(r, k) {
    const { color, clear } = liquidColor(r.tint);
    return { parts: [part(k.unitBox(), wet(k, clear, 160, 0x99bbcc), color, { s: [r.a * 2, r.b * 2, 0.002], cast: false })] };
  },
};
