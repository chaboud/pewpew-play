// shards.js — a piece of a broken thing, drawn as a piece OF THAT THING.
// The cutting is the demo's own module (demo/web/shards.js: it cuts any
// Object3D's triangles by the planes the sim says made the piece), imported
// rather than rewritten. What this file adds is the one thing that module
// cannot know: the engine has no Object3D per body, only instanced parts,
// so the root's art is handed over as a throwaway Group built from the
// root view's part list (geometry, material, colour, local transform).
//
// A cut piece is the one kind of body that is not an instance: every shard
// is its own geometry, as it is in the shipping viewer, so a floor of
// shards costs the same draws in both.
import * as THREE from 'three';
import { parsePiece, cutPiece, hullGeometry } from '../../../shards.js?v=k77';
import { MAT } from '../../seam.js?v=k77';
import { ramp } from './textures.js?v=k77';

const PALE = new THREE.Color(0xe8e0d2);

export class Shards {
  constructor() {
    this.rest = new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: ramp, vertexColors: true, side: THREE.DoubleSide });
    this.caps = new Map();
    this.skins = new Map();
    this.capMat = (hex) => {
      let m = this.caps.get(hex);
      if (!m) { m = new THREE.MeshToonMaterial({ color: hex, gradientMap: ramp, side: THREE.DoubleSide }); this.caps.set(hex, m); }
      return m;
    };
  }

  /** the root view's art as an Object3D the cutter can read: kit materials are white with the hue per instance, so each part gets a tinted copy of its material */
  proxy(view) {
    if (view.proxy) return view.proxy;
    const g = new THREE.Group();
    for (const a of view.art) {
      if (a.mat.userData.glow) continue; // light is not part of the object
      const key = `${a.mat.uuid}:${a.color.getHexString()}`;
      let m = this.skins.get(key);
      if (!m) {
        m = a.mat.clone();
        m.color.copy(a.color);
        if (a.mat.userData.liquid) m.userData.liquid = true;
        this.skins.set(key, m);
      }
      const mesh = new THREE.Mesh(a.geom, m);
      mesh.matrixAutoUpdate = false;
      mesh.matrix.copy(a.local);
      g.add(mesh);
    }
    g.userData.noShadow = view.art.length > 0 && view.art.every((a) => !a.cast);
    return (view.proxy = g);
  }

  /** what shows where a thing is broken (main.js shardInterior): the green of a glass edge, biscuit under a glaze, the dark inside of a screen */
  interior(view, pd) {
    const kind = view.matBits & MAT.KIND_MASK, electric = !!(view.matBits & MAT.ELECTRIC);
    if (electric && pd.pane) return 0x2b2e33;
    const soft = kind === MAT.SOFT || view.gloss <= 0.1;
    if (!soft && kind === MAT.BRITTLE) return view.gloss >= 0.85 ? 0xb9dccf : 0xe9dfd0;
    const c = view.art[0] ? view.art[0].color : null;
    return (c ? c.clone() : new THREE.Color(0x999999)).lerp(PALE, 0.45).getHex();
  }

  /**
   * The Object3D for a piece row: `floats` is lk_piece, `views` the body
   * views by record, `ext` the piece's longest dimension. Never null: a cell
   * with none of the art in it is drawn as nothing, not as a crate.
   */
  cut(floats, views, ext, fallbackColor) {
    const pd = parsePiece(floats);
    const root = views[pd.root];
    let obj = null;
    if (root && root.art.length) {
      obj = cutPiece(this.proxy(root), pd, {
        half: root.dims0, interior: this.interior(root, pd), dead: !!(root.matBits & MAT.ELECTRIC),
        capMat: this.capMat, restMat: this.rest, extent: ext, shadowMin: 0.08,
      }) ?? new THREE.Group();
    } else {
      // no art to cut (the root was never drawn): the collider's hull in the root's colour
      obj = new THREE.Mesh(hullGeometry(pd), this.capMat((root && root.main ? root.main.color : fallbackColor).getHex()));
      obj.castShadow = obj.receiveShadow = true;
    }
    return { obj, root: pd.root };
  }
}
