// attract.js — the title screen plays the room by itself (main.js
// attractAim). Story's live title is the game, not a picture of it: the
// room is running behind the caption and a dot wanders it with nobody's
// thumb on the pad. The wander is the viewer's own (Math.random, the frame
// clock) and goes into the sim as any thumb would: as a ray from the belt.
// Waypoints are floor points and, now and then, a spot up the back wall, so
// the cats run and climb.
export class Attract {
  constructor(input, cam) {
    this.input = input;
    this.cam = cam;
    this.s = null;
  }

  get on() { return !!this.s; }

  set(on) {
    if (!!on === !!this.s) return;
    this.s = on ? { t: 0, p: [0, 0.03, 0], w: [0, 0.03, 0], dwell: 0.01, dark: 0, stops: 0 } : null;
    this.input.drop();
    this.input.dark = false;
    if (!on) this.cam.yawT = 0;
  }

  /** per frame while on: move the dot, hold it as the pad's target */
  frame(dtMs, hx, hz) {
    const a = this.s, dt = Math.min(dtMs, 100) / 1000;
    a.t += dt;
    if (a.dwell > 0) {
      a.dwell -= dt;
      if (a.dwell <= 0) {
        // every few stops the dot goes dark for a breath: the cats look up
        a.stops += 1;
        a.dark = a.stops % 5 === 0 ? 1.4 : 0;
        a.w = Math.random() < 0.3
          ? [(Math.random() * 2 - 1) * hx * 0.7, 0.5 + Math.random() * 1.0, hz - 0.06]
          : [(Math.random() * 2 - 1) * hx * 0.75, 0.03, (Math.random() * 1.5 - 0.7) * hz];
      }
    } else {
      const dx = a.w[0] - a.p[0], dy = a.w[1] - a.p[1], dz = a.w[2] - a.p[2];
      const d = Math.hypot(dx, dy, dz), step = 1.7 * dt;
      if (d <= step) { a.p = [...a.w]; a.dwell = 0.7 + Math.random() * 1.3; }
      else { a.p[0] += (dx / d) * step; a.p[1] += (dy / d) * step; a.p[2] += (dz / d) * step; }
    }
    if (a.dark > 0) a.dark -= dt;
    this.input.dark = a.dark > 0;
    // a dot at rest is not interesting to a cat: it trembles in place
    const target = [a.p[0] + Math.sin(a.t * 19) * 0.05, a.p[1], a.p[2] + Math.cos(a.t * 23) * 0.05];
    target.belt = true;
    this.input.override = target;
    // and the vantage drifts a little, so the diorama reads as a thing in a room
    this.cam.yawT = Math.sin(a.t * 0.17) * 0.16;
  }
}
