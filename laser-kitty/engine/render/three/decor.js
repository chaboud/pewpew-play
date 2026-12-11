// decor.js — render-side room dressing: no collision, pure decor, nothing
// the sim knows about (main.js buildDecor). Every room gets the baseboard
// trim and the lip that makes the cut front edge of the floor slab look
// intentional; the rest is per room.
//
// Ported so far: the living room and great room (the window high on the
// left wall, over the sun's shoulder, and the round rug), the bathroom's
// mat and the mansion's stair runner. Not yet: the garage door, oil stain
// and pegboard (5), the tower's windows, sconces, rugs, exit signs,
// darkness overlays and per-floor lights (7), the bar's back neon, pendants
// and dartboard (8), the café's awning, string lights and window boxes (9),
// and the newer rooms' own decor (rooms/*.js `decor`).
import * as THREE from 'three';
import { ramp } from './textures.js?v=k77';

const toon = (color, opts = {}) => new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...opts });

export class Decor {
  constructor(scene) {
    this.scene = scene;
    this.group = null;
  }

  room(info) {
    if (this.group) {
      this.scene.remove(this.group);
      this.group.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    }
    const { hx, hz, id: kind } = info;
    const g = (this.group = new THREE.Group());
    const add = (geo, mat, x, y, z, recv = false) => {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.receiveShadow = recv;
      g.add(m);
      return m;
    };
    const trim = toon(0x4a3a55);
    for (const [x, z, w, d] of [[0, hz - 0.025, hx * 2 + 0.1, 0.05], [hx - 0.025, 0, 0.05, hz * 2 - 0.05], [-hx + 0.025, 0, 0.05, hz * 2 - 0.05]]) {
      add(new THREE.BoxGeometry(w, 0.14, d), trim, x, 0.07, z);
    }
    add(new THREE.BoxGeometry(hx * 2 + 0.1, 0.06, 0.05), trim, 0, 0.03, -hz + 0.005);
    if (kind <= 1) {
      const win = new THREE.Group();
      const frame = toon(0x3a2c20);
      win.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 1.25), frame));
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.8), new THREE.MeshBasicMaterial({ color: 0xffe7c2 }));
      pane.rotation.y = Math.PI / 2;
      pane.position.x = 0.035;
      win.add(pane);
      for (const mz of [-0.19, 0.19]) {
        const mull = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.85, 0.05), frame);
        mull.position.set(0.01, 0, mz);
        win.add(mull);
      }
      win.position.set(-hx - 0.02, 2.05, 0.6);
      g.add(win);
      add(new THREE.CircleGeometry(1.15, 28), toon(0x7a4258), 0, 0.006, 0.2, true).rotation.x = -Math.PI / 2;
    }
    if (kind === 4) add(new THREE.PlaneGeometry(1.2, hz * 1.1), toon(0x8a3a4a), 0, 0.007, -hz * 0.4 + 1.2, true).rotation.x = -Math.PI / 2;
    if (kind === 2) add(new THREE.PlaneGeometry(0.9, 0.55), toon(0x9ab8c8), -1.35, 0.006, 0.55, true).rotation.x = -Math.PI / 2;
    this.scene.add(g);
  }
}
