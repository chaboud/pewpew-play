// sim.js — the app's adapter over the sim core's C ABI (core/src/abi.rs).
// The only module in engine/ allowed to hold the wasm instance or call an
// lk_* export (scripts/check-engine-deps.mjs). Everything it hands out is
// rows, codes and numbers: the FrameState a render engine is given.
import { ROW } from '../seam.js?v=k78';

const UTF8 = new TextDecoder();
// lk_ledger_cause's codes, in the sim's order (main.js CAUSES)
const CAUSES = ['moved', 'toppled', 'broken', 'severed', 'scratched', 'spill', 'plumbing', 'pawprint'];

export async function loadCore(url) {
  const w = await WebAssembly.instantiateStreaming(fetch(url), {});
  return w.instance.exports;
}

export class SimHost {
  /** @param {any} lk wasm exports */
  constructor(lk) {
    this.lk = lk;
    this.sim = 0;
    this.events = new Uint32Array(256);
    this.eventCount = 0;
    this.mats = new Uint8Array(1024);
    this.matsKnown = 0;
  }

  /**
   * (re)build the room: cats 1..64, weight, room id, live knobs. `cast` is
   * one kind id per cat (core/src/kinds.rs owns what a kind does); a kind
   * this sim does not have is a House Cat.
   */
  build({ seed = 42, cats = 1, cast = null, weight = 1, room = 0, strength = 1, gravity = 1, destruct = 0.3 }) {
    const lk = this.lk;
    if (this.sim) lk.lk_free(this.sim);
    let lo = 0, hi = 0;
    const kinds = this.kindCount();
    (cast || []).slice(0, 16).forEach((id, k) => {
      if (!(id > 0) || id >= kinds) return;
      if (k < 8) lo += id * 2 ** (k * 4);
      else hi += id * 2 ** ((k - 8) * 4);
    });
    this.sim = lk.lk_new_roster ? lk.lk_new_roster(seed, 0, cats, weight, room | 0, lo, hi) : lk.lk_new_cfg(seed, 0, cats, weight, room | 0);
    lk.lk_tune(this.sim, strength, gravity, destruct);
    this.seed = seed;
    this.matsKnown = 0;
    this.eventCount = 0;
  }

  kindCount() { return this.lk.lk_kind_count ? this.lk.lk_kind_count() : 1; }

  /** what the sim calls a kind of cat, or null if it has no such kind */
  kindName(id) {
    const lk = this.lk;
    if (!lk.lk_kind_name || id >= this.kindCount()) return null;
    return UTF8.decode(new Uint8Array(lk.memory.buffer, lk.lk_kind_name(id), lk.lk_kind_name_len(id)));
  }

  /** the kind of cat k (by ordinal) in the room as built */
  catKind(k) { return this.lk.lk_cat_kind ? this.lk.lk_cat_kind(this.sim, k) : 0; }

  /** what a room is worth, from a throwaway build: the one on screen is not disturbed */
  appraise(room, cats) {
    const lk = this.lk;
    const s = lk.lk_new_cfg(this.seed ?? 42, 0, cats, 1, room);
    const v = lk.lk_inventory(s);
    lk.lk_free(s);
    return v;
  }

  tune(strength, gravity, destruct) { this.lk.lk_tune(this.sim, strength, gravity, destruct); }

  room() {
    const lk = this.lk, s = this.sim;
    const cloths = [];
    for (let i = 0, n = lk.lk_cloth_count(s); i < n; i++) {
      const info = lk.lk_cloth_info(s, i);
      cloths.push({ first: info >>> 8, cols: (info >>> 4) & 0xf, rows: info & 0xf });
    }
    const rings = [];
    for (let i = 0, n = lk.lk_ring_count(s); i < n; i++) rings.push((lk.lk_ring_info(s, i) >>> 0) & 0x7fffffff);
    return { hx: lk.lk_room_hx(s), hz: lk.lk_room_hz(s), cloths, rings };
  }

  /** one fixed tick; events append to this frame's list */
  step(ox, oy, oz, dx, dy, dz, active) {
    const lk = this.lk, s = this.sim;
    lk.lk_step(s, ox, oy, oz, dx, dy, dz, active ? 1 : 0);
    const n = lk.lk_event_count(s);
    if (this.eventCount + n > this.events.length) {
      const grown = new Uint32Array(Math.max(this.events.length * 2, this.eventCount + n));
      grown.set(this.events.subarray(0, this.eventCount));
      this.events = grown;
    }
    for (let i = 0; i < n; i++) this.events[this.eventCount++] = lk.lk_event(s, i) >>> 0;
  }

  /** the frame's event list is consumed once per frame */
  clearEvents() { this.eventCount = 0; }

  count() { return this.lk.lk_body_count(this.sim); }

  /** a view into wasm memory: valid until the next step or memory growth */
  rows(count = this.count()) {
    return new Float32Array(this.lk.memory.buffer, this.lk.lk_render_data(this.sim), count * ROW);
  }

  laser() { return new Float32Array(this.lk.memory.buffer, this.lk.lk_laser(this.sim), 10); }

  /** per-body material bits; a record's bits are fixed at its birth, so only new records are asked */
  materials(count) {
    if (count > this.mats.length) {
      const grown = new Uint8Array(Math.max(this.mats.length * 2, count));
      grown.set(this.mats);
      this.mats = grown;
    }
    for (let i = this.matsKnown; i < count; i++) this.mats[i] = this.lk.lk_body_material(this.sim, i) & 0xff;
    this.matsKnown = Math.max(this.matsKnown, count);
    return this.mats;
  }

  /** lk_break_shape for a body (seam.js decodePlan), copied out of wasm memory; null if it has none */
  plan(i) {
    const lk = this.lk;
    if (!lk.lk_break_shape) return null;
    const n = lk.lk_break_shape_len(this.sim, i);
    return n ? new Float32Array(lk.memory.buffer, lk.lk_break_shape(this.sim, i), n).slice() : null;
  }

  /** lk_piece for a shape-3 body, copied; null if it is not a piece */
  piece(i) {
    const lk = this.lk;
    if (!lk.lk_piece) return null;
    const n = lk.lk_piece_len(this.sim, i);
    return n ? new Float32Array(lk.memory.buffer, lk.lk_piece(this.sim, i), n).slice() : null;
  }

  /** the highest static box top (main.js roomTop): the wall tops, since rooms have no ceiling */
  roomTop() {
    const n = this.count(), d = this.rows(n);
    let top = 2.8;
    for (let i = 0; i < n; i++) {
      const o = i * ROW;
      if (d[o] === 0 && d[o + 1] === 0) top = Math.max(top, d[o + 6] + d[o + 3]);
    }
    return top;
  }

  // --- dollars of damage: the sim keeps the ledger (core/src/damages.rs);
  // a frontend reads totals and rows. Story mode's claim form is built on it.
  damages() {
    const lk = this.lk, host = this;
    const names = (this.exhibitNames ??= new Map());
    const exhibitName = (id) => {
      if (!id) return null;
      if (!names.has(id)) {
        const ptr = lk.lk_exhibit_name(id);
        names.set(id, ptr ? UTF8.decode(new Uint8Array(lk.memory.buffer, ptr, lk.lk_exhibit_name_len(id))) : null);
      }
      return names.get(id);
    };
    return {
      total: () => lk.lk_damages(host.sim),
      inventory: () => lk.lk_inventory(host.sim),
      count: () => lk.lk_ledger_len(host.sim),
      // rows [from, count): what a claim form needs to file a thing, named or not
      rows(from = 0) {
        const s = host.sim, n = lk.lk_ledger_len(s), out = [];
        if (from >= n) return out;
        const d = host.rows();
        for (let k = from; k < n; k++) {
          const rec = lk.lk_ledger_rec(s, k), ex = lk.lk_body_exhibit(s, rec), o = rec * ROW;
          out.push({ rec, cause: CAUSES[lk.lk_ledger_cause(s, k)], dollars: lk.lk_ledger_dollars(s, k), exhibit: ex, name: exhibitName(ex), material: lk.lk_body_material(s, rec), cls: d[o], gloss: d[o + 13] });
        }
        return out;
      },
      exhibitName,
      exhibitPrice: (id) => lk.lk_exhibit_price(id),
    };
  }

  score() { return this.lk.lk_score(this.sim); }
  catState() { return this.lk.lk_cat_state(this.sim); }
  interest() { return this.lk.lk_interest(this.sim); }
  tossCat() { this.lk.lk_cat_toss(this.sim); }
  /** a blow, as a jump in velocity (m/s); returns the number of pieces */
  strike(rec, x, y, z) { return this.lk.lk_strike ? this.lk.lk_strike(this.sim, rec, x, y, z) : 0; }
  lightsOff() { return this.lk.lk_lights_off(this.sim); }
  fling(rec, vx, vy, vz) { this.lk.lk_fling(this.sim, rec, vx, vy, vz); }
  spin(rec, wx, wy, wz) { this.lk.lk_spin(this.sim, rec, wx, wy, wz); }
  hash() { return [this.lk.lk_hash_lo(this.sim) >>> 0, this.lk.lk_hash_hi(this.sim) >>> 0]; }
}
