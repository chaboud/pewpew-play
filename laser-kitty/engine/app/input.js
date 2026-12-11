// input.js — the laser pad and the look gestures, app-side. Touches become
// a world ray (through the app's camera rig, plain math), never anything an
// engine sees: the engine only gets the laser state the sim answers with.
// The mapping is main.js's compact pad (its default): a centered island
// whose near edge is an arc swept from a belly button below the screen and
// whose far edge is the top of the room, not the top of the screen.
import { norm, cross } from './camera.js?v=k78';

export class LaserInput {
  /** @param {HTMLElement} pad @param {HTMLElement} thumb @param {import('./camera.js?v=k78').RoomCamera} cam */
  constructor(pad, thumb, cam, { padScale = 0.5 } = {}) {
    this.pad = pad;
    this.thumb = thumb;
    this.cam = cam;
    this.active = false;
    this.aim = null; // screen px
    this.override = null; // a world target held by a driver (a test, the title's self-play)
    this.roomHZ = 3;
    this.ray = { ox: 0, oy: 0, oz: 0, dx: 0, dy: 0, dz: 1 };
    pad.style.width = `${padScale * 100}%`;
    pad.style.left = `${(1 - padScale) * 50}%`;
    pad.style.right = 'auto';
    pad.style.height = `${padScale * 33}vh`;
    pad.style.borderRadius = '14px 14px 0 0';
    for (const [ev, on] of [['pointerdown', true], ['pointermove', null], ['pointerup', false], ['pointercancel', false]]) {
      pad.addEventListener(ev, (e) => {
        if (on !== null) this.active = on;
        if (this.active && on !== false) this.padPoint(e);
        e.preventDefault();
      }, { passive: false });
    }
  }

  padPoint(e) {
    const r = this.pad.getBoundingClientRect();
    const fx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const fy = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    const cam = this.cam, { w, h } = cam;
    const u = (fx - 0.5) * 2;
    // the arc's middle is the stage front's screen line: nearer aims pass under the diorama
    const lipY = cam.project([0, 0, -this.roomHZ])[1] + 24;
    const midY = Math.min(r.top, lipY);
    const nearY = midY + (h - midY) * u * u;
    // The far end of the pad is the top of the ROOM, not the top of the
    // screen: on a tall phone the room is a band across the middle, and a
    // far line 8% down the screen spends the top of the pad aiming over
    // the walls at nothing. The wall tops at mid-depth as the camera sees
    // them now, plus a little air; never above the old line, never so low
    // that a pitched-down view loses its reach.
    const top = cam.project([cam.pos[0], cam.top, 0]);
    const farY = top[2] ? Math.max(h * 0.08, Math.min(h * 0.5, top[1] - h * 0.03)) : h * 0.08;
    this.aim = [fx * w, farY + (nearY - farY) * fy];
    this.thumb.style.left = `${fx * r.width}px`;
    this.thumb.style.top = `${fy * r.height}px`;
  }

  /** the ray for this frame; null aim keeps the last one */
  update() {
    let p = null;
    if (this.override) p = this.override;
    else if (this.aim) p = this.cam.focusPoint(this.aim[0], this.aim[1]);
    if (!p) return this.ray;
    // a held world target leaves the belt (as the title's wandering dot does); the thumb's leaves the belly button
    const o = this.override && this.override.belt ? this.cam.belt() : this.cam.bellyOrigin();
    const d = norm([p[0] - o[0], p[1] - o[1], p[2] - o[2]]);
    this.ray = { ox: o[0], oy: o[1], oz: o[2], dx: d[0], dy: d[1], dz: d[2] };
    return this.ray;
  }

  /** let go: a driver's target and the thumb's last aim */
  drop() { this.override = null; this.aim = null; this.active = false; }

  get on() { return (this.active || !!this.override) && !this.dark; }
}

/**
 * The look gestures (main.js's): one finger above the pad grabs the world
 * and turns the view (an arcball: the grabbed direction stays under the
 * finger); two fingers zoom by their spread and slide the vantage by their
 * centroid, one gesture, no modes; the wheel zooms; held arrows glide.
 * Every one of them counts as "the view was moved" for the first-run coach.
 */
export function bindLook(cam, padEl, handle = null) {
  // the pan handle: a mouse has no second finger. Dragging it feeds the same pan as the two-finger gesture
  if (handle) {
    let prev = null;
    handle.addEventListener('pointerdown', (e) => { handle.setPointerCapture(e.pointerId); prev = [e.clientX, e.clientY]; e.stopPropagation(); e.preventDefault(); });
    handle.addEventListener('pointermove', (e) => {
      if (!prev) return;
      cam.moves++;
      const wpp = cam.metresPerPixel();
      cam.pan((e.clientX - prev[0]) * wpp, (e.clientY - prev[1]) * wpp);
      prev = [e.clientX, e.clientY];
      e.stopPropagation();
    });
    for (const ev of ['pointerup', 'pointercancel']) handle.addEventListener(ev, (e) => { prev = null; e.stopPropagation(); });
  }
  const pts = new Map(); // pointerId -> [x, y]
  let grab = null, span0 = 0, mid0 = null;
  const dirAt = (x, y) => cam.ray(x, y).d;
  const span = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const mid = () => { const [a, b] = [...pts.values()]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  addEventListener('pointerdown', (e) => {
    if (e.target.closest && e.target.closest('button, a, select, #panel, #panhand, #st-ov, #ck-overlay, #st-flash')) return;
    if (e.clientY >= padEl.getBoundingClientRect().top) return;
    if (pts.size >= 2) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) grab = dirAt(e.clientX, e.clientY);
    else { grab = null; span0 = span(); mid0 = mid(); }
  });
  addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 2) {
      cam.moves++;
      const s = span();
      if (span0 > 20) cam.zoomBy(s / span0);
      span0 = s;
      const m = mid();
      // camera-right is world -x from this vantage and clientY grows downward: both flips cancel
      if (mid0) { const wpp = cam.metresPerPixel(); cam.pan((m[0] - mid0[0]) * wpp, (m[1] - mid0[1]) * wpp); }
      mid0 = m;
      return;
    }
    if (!grab) return;
    cam.moves++;
    // rotate the view by the turn that carries the direction under the finger back onto the grabbed one
    const d1 = dirAt(e.clientX, e.clientY);
    const ax = cross(d1, grab), sn = Math.hypot(ax[0], ax[1], ax[2]), cs = d1[0] * grab[0] + d1[1] * grab[1] + d1[2] * grab[2];
    if (sn < 1e-6) return;
    const k = [ax[0] / sn, ax[1] / sn, ax[2] / sn], f = cam.fwd;
    const kxf = cross(k, f), kf = k[0] * f[0] + k[1] * f[1] + k[2] * f[2];
    cam.lookAlong([0, 1, 2].map((n) => f[n] * cs + kxf[n] * sn + k[n] * kf * (1 - cs)));
  });
  for (const ev of ['pointerup', 'pointercancel']) {
    addEventListener(ev, (e) => {
      if (!pts.delete(e.pointerId)) return;
      grab = null;
      // a pinch that ends with one finger down hands back to the arcball
      if (pts.size === 1) { const [p] = [...pts.values()]; grab = dirAt(p[0], p[1]); }
    });
  }
  addEventListener('wheel', (e) => {
    if (e.clientY >= padEl.getBoundingClientRect().top) return;
    if (e.target.closest && e.target.closest('#panel, #st-ov')) return;
    cam.zoomBy(e.deltaY < 0 ? 1.08 : 1 / 1.08);
    cam.moves++;
    e.preventDefault();
  }, { passive: false });
  // held arrows glide the vantage; signs follow view intent (right arrow reveals what is to the right)
  const held = new Set();
  addEventListener('keydown', (e) => { if (e.key.startsWith('Arrow') && !e.target.closest?.('input, select')) { held.add(e.key); e.preventDefault(); } });
  addEventListener('keyup', (e) => held.delete(e.key));
  addEventListener('blur', () => held.clear());
  return {
    /** per frame: the arrow glide */
    frame(dtMs) {
      if (!held.size) return;
      const s = (dtMs / 1000) * Math.max(2.2, cam.focusD * 0.28);
      cam.pan((held.has('ArrowLeft') ? s : 0) - (held.has('ArrowRight') ? s : 0), (held.has('ArrowUp') ? s : 0) - (held.has('ArrowDown') ? s : 0));
    },
  };
}
