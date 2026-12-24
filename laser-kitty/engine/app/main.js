// app/main.js — the engine's app layer. It owns the sim (through sim.js,
// the only door to the wasm), the input, the camera rig, the fixed-tick
// loop and the game modes, and hands the render engine one FrameState a
// frame. It never imports three and never reaches into render/: it picks
// an engine from the registry by name (scripts/check-engine-deps.mjs).
//
// The game modes (?story=1 the civil trial, ?play=1 Career) are the
// shipping viewer's own modules (story.js, career.js, run.js), unchanged:
// they talk to a viewer through an `api` object and four per-frame calls,
// and this file gives them the same contract main.js does (see GAME below).
import { loadCore, SimHost } from './sim.js?v=k81';
import { RoomCamera } from './camera.js?v=k81';
import { LaserInput, bindLook } from './input.js?v=k81';
import { Attract } from './attract.js?v=k81';
import { Sound } from './sound.js?v=k81';
import { createEngine, ENGINES } from '../engines.js?v=k81';
import { ROW, F, CLS, EV, evType, evChain, evProp } from '../seam.js?v=k81';
import { mountNav, mountEngineSetting } from '../../nav.js?v=k81';

// the app's room table: engine-neutral art hints a frontend may use.
// (Rooms 10-12 keep theirs in rooms/*.js, which the app cannot import: see
// wiki/research/render-engine.md, "what the newer rooms need".)
const ROOMS = ['Living room', 'Great room', 'Bathroom', 'Kitchen', 'Mansion entry', 'Garage', 'Family home', 'Apartments', 'Bar & grill', 'Café', 'Red Dot Rampage', 'Museum', 'Yoga studio'];
function roomLook(r) {
  return {
    floor: r === 5 ? 'concrete' : r === 9 ? 'checker' : 'wood',
    sun: r === 7 ? 0.9 : 1.35,
    hemi: r === 7 ? 1.45 : 1.2,
    sunShadow: r !== 7, // the tower: one map over a 23 m facade smears
    ceiling: r === 7 ? 24 : r === 6 ? 4.6 : 3.6,
    // haze, per metre: the bar is a smoky room, the café steamy, the rest
    // carry a faint dust so sun shafts still read between the furniture
    haze: r === 8 ? 0.028 : r === 9 ? 0.016 : r === 4 ? 0.013 : 0.01,
    hazeSun: r === 8 ? 0.3 : r === 9 ? 0.6 : 1, // the bar's smoke is lit by its signs, not the sun
    hazeCeiling: r === 7 ? 24 : 3.2,
  };
}
const STATE_NAMES = ['IDLE', 'ALERT', 'STALK', 'WINDUP', 'POUNCE', 'RECOVER', 'BORED', 'ZOOMIES!', 'SEARCH', 'SWAT!'];
const AMB_NAMES = ['SIT', 'GROOM', 'LOAF', 'WANDER', 'STRETCH'];
// the single HUD meter follows the MOST ENGAGED cat: states ranked by how engaged they read (idx = state)
const CAT_PRIORITY = [0, 6, 7, 8, 9, 4, 1, 3, 5, 9];

const qs = new URLSearchParams(location.search);
const TEST = qs.has('test');
const PLAY_MODE = qs.has('story') || qs.has('play');
// A game mode opens on its title screen with a room already built behind
// it: that room, not whichever one Free Play was left in.
const BOOT_ROOM = { room: 0, cats: 2 };

// The player's settings are the shipping viewer's (localStorage
// 'lk-settings', main.js DEFAULTS): on one device the two viewers are set
// alike, which is what makes them comparable. Read, never written.
const SHIPPED = { quality: 2, shadows: 'auto', shadowStrength: 1, ao: 'on', aoStrength: 4, haze: 'auto', hazeStrength: 1, glowStrength: 1, bounce: 1, padScale: 0.5, catver: 'v2', sound: true, catVolume: 1, fxVolume: 1, catReal: 1, recLevel: 1, backdrop: 'stage', style: 'classic', tilt: 0, outline: 0, punch: 0 };
let shipped = { ...SHIPPED };
try { shipped = { ...SHIPPED, ...JSON.parse(localStorage.getItem('lk-settings') || '{}') }; } catch {}
if (typeof shipped.shadows === 'boolean') shipped.shadows = shipped.shadows ? 'auto' : 'off';
if (shipped.catver === 'v1' && !shipped.catverPick) shipped.catver = 'v2';
let saved = {};
try { saved = JSON.parse(localStorage.getItem('lk-engine') || '{}'); } catch {}
const cfg = {
  room: qs.has('room') ? +qs.get('room') : saved.room ?? 0,
  engine: qs.get('engine') || saved.engine || 'three',
  cats: +(qs.get('cats') || 1),
  cast: null, // a run names its cast outright, one kind per cat; null is all House Cats
  weight: 1, strength: 1, gravity: 1,
  destruct: +(qs.get('destruct') || 0.3),
};
if (PLAY_MODE) Object.assign(cfg, BOOT_ROOM, { destruct: 1 });
const save = () => { if (PLAY_MODE) return; try { localStorage.setItem('lk-engine', JSON.stringify({ room: cfg.room, engine: cfg.engine })); } catch {} };

const coarse = matchMedia('(pointer: coarse)').matches;
const lite = qs.has('lite');
const tri = (v, auto) => (v === 'on' || v === true ? true : v === 'off' || v === false ? false : auto);
const flag = (name, dflt) => (qs.has(name) ? qs.get(name) !== '0' && qs.get(name) !== 'off' : dflt);
const engineOpts = {
  quality: +(qs.get('quality') || shipped.quality),
  coarse,
  lite,
  // auto = device-scaled: the 4096 VSM blur is a desktop luxury, so coarse-pointer devices take 2048 and a lighter blur
  shadows: qs.get('shadows') || (shipped.shadows === 'auto' ? (coarse || lite ? 'light' : 'soft') : shipped.shadows),
  shadowStrength: shipped.shadowStrength,
  ao: flag('ao', tri(shipped.ao, !coarse && !lite)),
  aoStrength: shipped.aoStrength,
  haze: flag('haze', tri(shipped.haze, !lite)),
  hazeStrength: shipped.hazeStrength,
  glowStrength: shipped.glowStrength,
  bounce: shipped.bounce,
  catver: qs.get('catver') || shipped.catver,
  look: { backdrop: qs.get('backdrop') || shipped.backdrop, style: qs.get('style') || shipped.style, tilt: shipped.tilt, outline: shipped.outline, punch: shipped.punch },
  debug: TEST,
};

const $ = (id) => document.getElementById(id);
const canvas = $('scene');
const lk = await loadCore(new URL('../../lk_core.wasm?v=k81', import.meta.url));
const sim = new SimHost(lk);
const cam = new RoomCamera();
const input = new LaserInput($('pad'), $('thumb'), cam, { padScale: shipped.padScale });
const look = bindLook(cam, $('pad'), $('panhand'));
const attract = new Attract(input, cam);
const sound = new Sound(shipped, { samples: qs.get('samples') !== '0' });
const engine = await createEngine(cfg.engine);
await engine.init(canvas, engineOpts);

function viewSize() {
  // the layout viewport, never the canvas's own size (it follows the buffer and feeds back)
  const de = document.documentElement;
  return { w: de.clientWidth || innerWidth, h: de.clientHeight || innerHeight };
}
function resize() {
  const { w, h } = viewSize();
  cam.setViewport(w, h);
  engine.resize(w, h, devicePixelRatio || 1);
}
addEventListener('resize', resize);

let room = { hx: 3, hz: 3 };
function buildRoom() {
  sim.build({ room: cfg.room, cats: cfg.cats, cast: cfg.cast, weight: cfg.weight, strength: cfg.strength, gravity: cfg.gravity, destruct: cfg.destruct });
  room = sim.room();
  const top = sim.roomTop();
  cam.layout(cfg.room, room.hx, room.hz, top);
  const cats = Array.from({ length: Math.min(cfg.cats | 0, 64) }, (_, k) => sim.catKind(k));
  const info = { id: cfg.room, name: ROOMS[cfg.room], hx: room.hx, hz: room.hz, look: roomLook(cfg.room), cloths: room.cloths, rings: room.rings, cats, top, back: cam.back };
  input.roomHZ = room.hz;
  engine.loadRoom(info);
  sound.setRoom(cfg.room);
  resize();
}
buildRoom();

// --- HUD -------------------------------------------------------------------
const roomSel = $('room'), engSel = $('engine');
roomSel.innerHTML = ROOMS.map((n, i) => `<option value="${i}">${n}</option>`).join('');
roomSel.value = String(cfg.room);
roomSel.onchange = () => { cfg.room = +roomSel.value; save(); buildRoom(); };
engSel.innerHTML = Object.entries(ENGINES).map(([k, e]) => `<option value="${k}">${e.label}</option>`).join('');
engSel.value = cfg.engine;
// a canvas that has held a WebGL context cannot give a 2D one: switching engines reloads
engSel.onchange = () => { cfg.engine = engSel.value; save(); const u = new URL(location.href); u.searchParams.set('engine', cfg.engine); location.href = u.href; };
$('reset').onclick = () => { buildRoom(); cam.home(); };
$('toss').onclick = () => sim.tossCat(); // edge-fall rescue: lob the cat back in over the front
const scoreEl = $('score'), stateEl = $('state'), meterEl = $('meterfill'), statsEl = $('stats');

// --- GAME: the modes' contract, as main.js gives it -------------------------
// api: setRoom, score, damages, kindName, attract, bootRoom, input,
// presentation, appraise. Per frame: game.frozen (an opaque screen is up:
// park the sim and the renderer), game.event(code, dims) for every event
// code the frame's ticks emitted, game.frame(dtMs, { puddles, cats,
// loafing }), game.hudScore(dtMs) for what the HUD counts.
let game = null;
if (PLAY_MODE) {
  document.body.classList.add('game');
  const api = {
    // `cats`: how many, or a cast, one kind id per cat (a story case's)
    setRoom: (roomId, cats) => {
      cfg.cast = Array.isArray(cats) ? cats : null;
      cfg.room = roomId;
      cfg.cats = cfg.cast ? cfg.cast.length : cats;
      // a run's tuning is fixed
      cfg.destruct = 1; cfg.strength = 1; cfg.gravity = 1; cfg.weight = 1;
      buildRoom();
    },
    score: () => sim.score(),
    damages: sim.damages(),
    kindName: (id) => sim.kindName(id),
    // the title screen: the room plays itself; the room and cast built at boot for it
    attract: (on) => attract.set(on),
    bootRoom: BOOT_ROOM,
    // what the player's hands are doing, for the first-run coach (run.js)
    input: () => ({ laser: input.on, looks: cam.moves }),
    // story stages a flashback as a lettered exhibit on the evidence table,
    // in miniature; null hands the look back. An engine that cannot stage is asked nothing.
    presentation: (o) => engine.present?.(o && { tiltShift: 1, ...o }),
    appraise: (roomId, cats) => sim.appraise(roomId, cats),
  };
  // loaded on demand: Free Play fetches neither mode, Career never fetches the courtroom
  if (qs.has('story')) {
    const { Story } = await import('../../story.js?v=k81');
    game = new Story(api);
  } else {
    const { Career } = await import('../../career.js?v=k81');
    game = new Career(api);
  }
} else {
  mountNav({ left: '114px' }); // after reset + toss
}
// The settings panel: this engine has no settings of its own (it reads the
// shipping viewer's), so the panel holds one row, which engine to be on
// (nav.js). A run's pause menu opens it by its id, as it does over there.
{
  const panel = $('panel');
  $('gear').addEventListener('click', () => panel.classList.toggle('open'));
  mountEngineSetting(panel, () => (PLAY_MODE ? game?.shell?.host?.place?.() || {} : { room: cfg.room | 0, cats: cfg.cats | 0 }));
}

// --- the fixed-tick loop ---------------------------------------------------
const DT = 1000 / 60;
const ACC_CAP = TEST ? 400 : 100; // headless software GL runs ~2 fps
let last = performance.now(), acc = 0, paused = false, parked = false, frames = 0, lastEvents = [];
let clock = 0;
const codes = [];

function runFrame(frameDtMs, nowMs, forcedTicks = -1) {
  const prev = { ...input.ray };
  look.frame(frameDtMs);
  if (attract.on) attract.frame(frameDtMs, room.hx, room.hz);
  cam.update(frameDtMs, nowMs);
  const ray = input.update();
  let nTicks;
  if (forcedTicks >= 0) nTicks = forcedTicks;
  else { acc = Math.min(acc + frameDtMs, ACC_CAP); nTicks = Math.floor(acc / DT); acc -= nTicks * DT; }
  // a slow frame's catch-up ticks sweep the ray from last frame's aim to this one's,
  // so the cat sees continuous dot motion, not park-then-teleport
  for (let k = 1; k <= nTicks; k++) {
    const f = nTicks > 1 ? k / nTicks : 1;
    let dx = prev.dx + (ray.dx - prev.dx) * f, dy = prev.dy + (ray.dy - prev.dy) * f, dz = prev.dz + (ray.dz - prev.dz) * f;
    const dl = Math.hypot(dx, dy, dz) || 1;
    sim.step(prev.ox + (ray.ox - prev.ox) * f, prev.oy + (ray.oy - prev.oy) * f, prev.oz + (ray.oz - prev.oz) * f, dx / dl, dy / dl, dz / dl, input.on);
  }
  if (game) {
    // the mode hears the frame's events and takes its frame BEFORE the
    // engine is handed anything: a mode may rebuild the room here (the
    // title, a flashback), and the rows below must be the new room's
    const count0 = sim.count(), rows0 = sim.rows(count0);
    codes.length = 0;
    for (let e = 0; e < sim.eventCount; e++) {
      const c = sim.events[e], p = evProp(c);
      codes.push(c, evType(c) === EV.BROKE && p < count0 ? [rows0[p * ROW + F.A], rows0[p * ROW + F.B], rows0[p * ROW + F.C]] : null);
    }
    const tally = census(rows0, count0);
    for (let k = 0; k < codes.length; k += 2) game.event(codes[k], codes[k + 1]);
    game.frame(frameDtMs, { puddles: tally.puddles, cats: tally.cats, loafing: tally.loafing });
  }
  const count = sim.count();
  const fs = {
    rows: sim.rows(count),
    count,
    events: sim.events,
    eventCount: sim.eventCount,
    materials: sim.materials(count),
    laser: sim.laser(),
    laserOn: input.on,
    beamFrom: cam.belt(),
    camera: cam.pose(),
    dt: frameDtMs / 1000,
    // a render clock, not the wall's: it advances by the frames' dt, so a
    // stepped driver (advance) and a real phone see the same effect timing
    time: (clock += frameDtMs / 1000),
    ticks: nTicks,
    plan: (i) => sim.plan(i),
    piece: (i) => sim.piece(i),
    page: cam.page(),
  };
  feedback(fs);
  lastEvents = Array.from(fs.events.subarray(0, fs.eventCount), (c) => ({ type: c >>> 28, prop: (c >>> 12) & 0x1fff, score: c & 0xfff }));
  engine.frame(fs);
  sim.clearEvents();
  frames++;
  hud(fs, frameDtMs);
}

/** what the modes and the HUD read off the rows: the most engaged cat, puddles, loafers */
function census(rows, count) {
  const t = { puddles: 0, cats: 0, loafing: 0, st: 0, act: -1, interest: 0 };
  let best = -1;
  for (let i = 0; i < count; i++) {
    const o = i * ROW, cls = rows[o];
    if (cls === CLS.CAT) {
      const f = rows[o + F.FLAG] | 0, st = f & 15, act = f >> 4;
      t.cats++;
      if (st === 0 && act === 2) t.loafing++;
      const eng = (CAT_PRIORITY[st] ?? 0) * 10 + rows[o + F.GLOSS];
      if (eng > best) { best = eng; t.st = st; t.act = st === 0 ? act : -1; t.interest = rows[o + F.GLOSS]; }
    } else if (cls === CLS.STATIC && rows[o + F.GLOSS] > 0.8 && rows[o + F.B] < 0.004 && rows[o + F.PY] < 0.1) t.puddles++;
  }
  return t;
}

// app-side punctuation: the camera shake (the rig is the app's)
let calm = false; // test drivers hold the camera still for frame-by-frame shots
function feedback(fs) {
  if (calm) return;
  for (let e = 0; e < fs.eventCount; e++) {
    const code = fs.events[e], t = evType(code), chain = evChain(code);
    if (t === EV.TOPPLED || t === EV.BROKE) {
      if (chain >= 4) cam.kick(0.5 + chain * 0.06);
      if (t === EV.BROKE) cam.kick(0.5);
    } else if (t === EV.SEVERED) cam.kick(1.0);
  }
}

function hud(fs, dtMs) {
  // story counts dollars where the other modes count score
  scoreEl.textContent = game && game.hudScore ? game.hudScore(dtMs) : sim.score();
  const t = census(fs.rows, fs.count);
  stateEl.textContent = t.st === 0 && t.act >= 0 ? `IDLE·${AMB_NAMES[t.act] ?? '?'}` : STATE_NAMES[t.st] ?? '?';
  meterEl.style.width = `${(t.interest * 100).toFixed(0)}%`;
  if (!PLAY_MODE && frames % 20 === 1) {
    const s = engine.stats();
    statsEl.textContent = `${engine.name} · ${s.calls} draws · ${(s.triangles / 1000).toFixed(1)}k tris · ${fs.count} bodies`;
  }
}

function loop(now) {
  // a mode holding an opaque screen (story's courtroom) parks the sim and
  // the renderer behind it: nothing to see, and a phone's battery to spare
  if (game && game.frozen) {
    if (!parked) { parked = true; sound.park(); }
    last = now;
    requestAnimationFrame(loop);
    return;
  }
  parked = false;
  const dt = Math.min(now - last, ACC_CAP);
  last = now;
  if (!paused) runFrame(dt, now);
  requestAnimationFrame(loop);
}
stateEl.textContent = 'PAD = LASER · DRAG ROOM = LOOK';
requestAnimationFrame(loop);

// test hooks (the PewPew pattern): a driver can pause the wall clock and
// step exact ticks, so a crumble can be shot frame by frame at any fps
window.__lke = {
  engine: () => engine.name,
  pause: (p = true) => { paused = p; last = performance.now(); },
  advance(ticks = 1) {
    const now = performance.now();
    runFrame((ticks * 1000) / 60, now, ticks);
    return engine.stats();
  },
  stats: () => ({ ...engine.stats(), bodies: sim.count(), frames }),
  room: (n) => { cfg.room = n; buildRoom(); },
  aimAt: (x, y, z) => { input.override = [x, y, z]; },
  release: () => { input.override = null; },
  fling: (rec, x, y, z) => sim.fling(rec, x, y, z),
  spin: (rec, x, y, z) => sim.spin(rec, x, y, z),
  strike: (rec, x, y, z) => sim.strike(rec, x, y, z),
  tune: (s, g, d) => sim.tune(s, g, d),
  score: () => sim.score(),
  damages: () => sim.damages().total(),
  hash: () => sim.hash(),
  bodies() {
    const n = sim.count(), r = sim.rows(n), m = sim.materials(n), out = [];
    for (let i = 0; i < n; i++) {
      const o = i * 15;
      out.push({ i, cls: r[o], shape: r[o + 1], a: r[o + 2], b: r[o + 3], c: r[o + 4], p: [r[o + 5], r[o + 6], r[o + 7]], flag: r[o + 12], gloss: r[o + 13], tint: r[o + 14], mat: m[i] });
    }
    return out;
  },
  screenOf: (x, y, z) => cam.project([x, y, z]),
  lookAt: (x, y, z, zoom) => cam.aimAt([x, y, z], zoom),
  home: () => cam.home(),
  calm: (c = true) => { calm = c; },
  present: (o) => engine.present?.(o),
  /** this frame's event codes (decoded) — the driver reads what the sim said */
  lastEvents: () => lastEvents,
};
