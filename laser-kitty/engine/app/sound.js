// sound.js — the app's side of the sound: the demo's own engine (sfx.js: a
// procedural bank built in a worker, recordings over it, a dry bus, a room
// reverb and a compressor), imported, and brought up on the first gesture
// (a browser will not start audio before one).
//
// What is wired: the engine itself, its room, its levels, and the player
// the game modes drive (window.__sfx: story mode's gavel, murmur, stenotype,
// register, tick and stamp go straight to it).
//
// What is NOT wired yet: the game's own voices — a knock, a topple, a
// shatter, a snap, a scratch, the cats. In the shipping viewer those are
// ~450 lines inside main.js (its `sfx` object) that read each body's mesh
// for where it is and what it is made of. They are not a module and cannot
// be imported; copying them here would be a second copy to drift. When they
// are lifted out of main.js into a module that takes "where is body i" and
// "what is body i made of" as functions, this file feeds it the frame's
// events and both viewers sound the same.
import { SfxEngine } from '../../sfx.js?v=k78';

export class Sound {
  /** cfg: the shipping viewer's sound settings ({ sound, catVolume, fxVolume, catReal, recLevel }) */
  constructor(cfg, { samples = true } = {}) {
    this.cfg = cfg;
    this.samples = samples;
    this.ac = null;
    this.engine = null;
    this.roomId = 0;
    addEventListener('pointerdown', () => {
      this.init();
      if (this.ac.state === 'suspended') this.ac.resume();
    });
  }

  init() {
    if (this.ac) return;
    const c = this.cfg;
    this.ac = new (window.AudioContext || window.webkitAudioContext)();
    const e = (this.engine = new SfxEngine(this.ac));
    e.master.gain.value = c.sound ? 0.7 : 0;
    e.setRoom(this.roomId);
    e.loadWorker(new URL('../../sfxbank.worker.js?v=k78', import.meta.url));
    // the recordings: fetched and decoded in the background; until they are in, the bank plays
    if (this.samples) e.loadSamples(new URL('../../sounds/', import.meta.url).href);
    e.setLevel('cats', c.catVolume);
    e.setLevel('fx', c.fxVolume);
    e.catReal = c.catReal;
    e.recLevel = c.recLevel;
    window.__sfx = e; // the player the game modes cue (and a test hook)
  }

  setRoom(room) {
    this.roomId = room | 0;
    if (this.engine) this.engine.setRoom(this.roomId);
  }

  /** a mode is holding an opaque screen: the loops the frame drives go quiet */
  park() {
    if (this.engine && this.engine.ready) this.engine.bed(0);
  }
}
