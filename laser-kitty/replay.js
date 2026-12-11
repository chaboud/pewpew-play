// A run, as the sim saw it: how the room was built and what went into
// every tick. The sim is deterministic, so this is the whole evening;
// playing it back through the same wasm gives the same damages to the
// dollar (wiki/decisions/0003-leaderboard-verified-replays.md). Nothing in
// here touches the DOM: the viewer records with it, and the board's
// verifier (board/, plain Node) reads the same file with the same code.
//
// The numbers are kept as the exact 32-bit floats the sim was given. A
// rounder encoding would be smaller, but decoding it would need sin and
// cos to agree bit for bit across JavaScript engines, which nothing
// promises; a run that re-simulates a dollar off is a run thrown away.

export const MAGIC = 'LKR1';
export const VERSION = 1;
export const TICK_HZ = 60;
// a recording that grows past this stops recording and is not a run (a
// title screen left playing itself all night must not eat the phone)
export const MAX_TICKS = 18000;
export const MAX_HEADER = 16384;
export const MAX_EVENTS = 256;
// things besides the laser that reach the sim during a run, by tick
export const OPS = { toss: 1 };

const RAY = 6; // origin xyz, direction xyz

export class Recorder {
  // setup: { seed:[lo,hi], cats, weight, room, roster:[lo,hi], tune:[strength,gravity,destruct] }
  constructor(setup) {
    this.setup = setup;
    this.n = 0;
    this.cap = 4096;
    this.rays = new Float32Array(this.cap * RAY);
    this.dots = new Uint8Array(this.cap);
    this.events = [];
    this.go = -1; // the tick the clock started on
    this.over = false; // ran past MAX_TICKS
    this.tainted = false; // something reached the sim that a recording cannot carry
  }

  // one sim tick, as it is about to be stepped
  push(ox, oy, oz, dx, dy, dz, dot) {
    if (this.over) return;
    if (this.n >= MAX_TICKS) { this.over = true; return; }
    if (this.n === this.cap) {
      this.cap = Math.min(this.cap * 2, MAX_TICKS);
      const rays = new Float32Array(this.cap * RAY);
      rays.set(this.rays);
      this.rays = rays;
      const dots = new Uint8Array(this.cap);
      dots.set(this.dots);
      this.dots = dots;
    }
    const o = this.n * RAY, r = this.rays;
    r[o] = ox; r[o + 1] = oy; r[o + 2] = oz;
    r[o + 3] = dx; r[o + 4] = dy; r[o + 5] = dz;
    this.dots[this.n] = dot ? 1 : 0;
    this.n += 1;
  }

  // something else done to the sim, before the next tick is stepped
  event(op) {
    if (this.events.length >= MAX_EVENTS) { this.tainted = true; return; }
    this.events.push([this.n, op]);
  }

  mark() { this.go = this.n; }
  taint() { this.tainted = true; }

  // the run so far, or null when it is not one. `claim` is what this
  // device says it came to: { dollars, hash:[lo,hi] }, plus whatever names
  // the run (a story case id). A board never believes it; a mismatch on
  // re-simulation says two machines disagree, which is worth knowing.
  run(claim = {}) {
    if (this.over || this.tainted || this.go < 0) return null;
    return {
      v: VERSION,
      ...this.setup,
      n: this.n,
      go: this.go,
      events: this.events.map((e) => [...e]),
      claim,
      rays: this.rays.slice(0, this.n * RAY),
      dots: this.dots.slice(0, this.n),
    };
  }
}

// --- the file -----------------------------------------------------------------
// "LKR1" · u32 header length · header (JSON) · body.
// body, deflated: for each of the six ray numbers, its four bytes as four
// planes of n bytes, each tick XORed with the tick before (a held aim is
// zeros; the sign-and-exponent plane is nearly always zeros); then the
// dot, a bit a tick.

function pack(run) {
  const n = run.n;
  const bits = new Uint32Array(run.rays.buffer, run.rays.byteOffset, n * RAY);
  const out = new Uint8Array(n * RAY * 4 + Math.ceil(n / 8));
  for (let c = 0; c < RAY; c++) {
    let prev = 0;
    for (let t = 0; t < n; t++) {
      const v = bits[t * RAY + c], x = v ^ prev;
      prev = v;
      for (let b = 0; b < 4; b++) out[(c * 4 + b) * n + t] = (x >>> (b * 8)) & 0xff;
    }
  }
  const at = n * RAY * 4;
  for (let t = 0; t < n; t++) if (run.dots[t]) out[at + (t >> 3)] |= 1 << (t & 7);
  return out;
}

function unpack(body, n) {
  const rays = new Float32Array(n * RAY);
  const bits = new Uint32Array(rays.buffer);
  for (let c = 0; c < RAY; c++) {
    let prev = 0;
    for (let t = 0; t < n; t++) {
      let x = 0;
      for (let b = 0; b < 4; b++) x |= body[(c * 4 + b) * n + t] << (b * 8);
      prev = (prev ^ x) >>> 0;
      bits[t * RAY + c] = prev;
    }
  }
  const dots = new Uint8Array(n);
  const at = n * RAY * 4;
  for (let t = 0; t < n; t++) dots[t] = (body[at + (t >> 3)] >> (t & 7)) & 1;
  return { rays, dots };
}

async function pump(bytes, stream, limit) {
  const w = stream.writable.getWriter();
  // a write can reject when the reader bails out early; the reader's own
  // error is the one that matters
  w.write(bytes).catch(() => {});
  w.close().catch(() => {});
  const r = stream.readable.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await r.read();
    if (done) break;
    size += value.length;
    if (size > limit) { r.cancel().catch(() => {}); throw new Error('replay: body is larger than its header says'); }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

export async function encode(run) {
  const { rays, dots, ...head } = run;
  let body = pack(run), comp = 'none';
  if (typeof CompressionStream === 'function') {
    try {
      body = await pump(body, new CompressionStream('deflate-raw'), Infinity);
      comp = 'deflate-raw';
    } catch { body = pack(run); }
  }
  const header = new TextEncoder().encode(JSON.stringify({ ...head, comp }));
  const out = new Uint8Array(8 + header.length + body.length);
  out.set([...MAGIC].map((c) => c.charCodeAt(0)), 0);
  new DataView(out.buffer).setUint32(4, header.length, true);
  out.set(header, 8);
  out.set(body, 8 + header.length);
  return out;
}

const u32 = (v) => Number.isInteger(v) && v >= 0 && v <= 0xffffffff;
const pair = (v) => Array.isArray(v) && v.length === 2 && u32(v[0]) && u32(v[1]);
const num = (v) => typeof v === 'number' && Number.isFinite(v);

// just the header: cheap, and enough to decide whether a run is worth the
// seconds it takes to re-simulate. Throws on anything malformed; a board
// reads strangers' bytes with this.
export function peek(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 8) throw new Error('replay: too short');
  for (let i = 0; i < 4; i++) if (bytes[i] !== MAGIC.charCodeAt(i)) throw new Error('replay: not a run file');
  const hl = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(4, true);
  if (hl > MAX_HEADER || 8 + hl > bytes.length) throw new Error('replay: bad header length');
  let h;
  try { h = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(8, 8 + hl))); }
  catch { throw new Error('replay: header is not JSON'); }
  if (!h || typeof h !== 'object' || Array.isArray(h)) throw new Error('replay: header is not an object');
  if (h.v !== VERSION) throw new Error('replay: unknown version');
  if (!pair(h.seed) || !pair(h.roster)) throw new Error('replay: bad seed or roster');
  if (!u32(h.cats) || h.cats > 16 || !u32(h.room) || !num(h.weight)) throw new Error('replay: bad room setup');
  if (!Array.isArray(h.tune) || h.tune.length !== 3 || !h.tune.every(num)) throw new Error('replay: bad tuning');
  if (!u32(h.n) || h.n > MAX_TICKS) throw new Error('replay: bad length');
  if (!u32(h.go) || h.go > h.n) throw new Error('replay: bad start tick');
  if (!Array.isArray(h.events) || h.events.length > MAX_EVENTS) throw new Error('replay: bad events');
  let last = 0;
  for (const e of h.events) {
    if (!Array.isArray(e) || e.length !== 2 || !u32(e[0]) || e[0] > h.n || e[0] < last || !u32(e[1])) throw new Error('replay: bad event');
    last = e[0];
  }
  if (h.sim != null && (typeof h.sim !== 'string' || !/^[0-9a-f]{64}$/.test(h.sim))) throw new Error('replay: bad sim id');
  if (h.comp !== 'none' && h.comp !== 'deflate-raw') throw new Error('replay: unknown compression');
  if (h.claim === undefined || h.claim === null) h.claim = {};
  if (typeof h.claim !== 'object' || Array.isArray(h.claim)) throw new Error('replay: bad claim');
  return { header: h, bodyAt: 8 + hl };
}

export async function decode(bytes) {
  const { header, bodyAt } = peek(bytes);
  const want = header.n * RAY * 4 + Math.ceil(header.n / 8);
  let body = bytes.subarray(bodyAt);
  if (header.comp === 'deflate-raw') {
    try { body = await pump(body, new DecompressionStream('deflate-raw'), want); }
    catch (e) { throw new Error(/larger/.test(e.message) ? e.message : 'replay: body does not inflate'); }
  }
  if (body.length !== want) throw new Error('replay: body is not the length its header says');
  const { comp, ...run } = header;
  return { ...run, ...unpack(body, header.n) };
}

// --- playing one back -----------------------------------------------------------
// `lk` is the wasm's exports. Returns what the run banked: damages on the
// ledger at the end, less whatever was already there when the clock
// started. `onTick(sim, t)` is for a viewer that wants to draw it.
export function simFor(lk, run) {
  const sim = lk.lk_new_roster(run.seed[0], run.seed[1], run.cats, run.weight, run.room, run.roster[0], run.roster[1]);
  lk.lk_tune(sim, run.tune[0], run.tune[1], run.tune[2]);
  return sim;
}

export function applyEvent(lk, sim, op) {
  if (op === OPS.toss) lk.lk_cat_toss(sim);
  else throw new Error('replay: unknown event');
}

export function replay(lk, run, onTick) {
  const sim = simFor(lk, run);
  try {
    let base = 0, e = 0;
    const r = run.rays;
    for (let t = 0; t <= run.n; t++) {
      if (t === run.go) base = lk.lk_damages(sim);
      while (e < run.events.length && run.events[e][0] === t) applyEvent(lk, sim, run.events[e++][1]);
      if (t === run.n) break;
      const o = t * RAY;
      lk.lk_step(sim, r[o], r[o + 1], r[o + 2], r[o + 3], r[o + 4], r[o + 5], run.dots[t]);
      if (onTick) onTick(sim, t);
    }
    const total = lk.lk_damages(sim);
    return { base, total, dollars: total - base, hash: [lk.lk_hash_lo(sim) >>> 0, lk.lk_hash_hi(sim) >>> 0] };
  } finally {
    lk.lk_free(sim);
  }
}
