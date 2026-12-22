// story.js — story mode: a civil trial (founder, 2026-11-11: "a civil
// trial in which people are litigating damages to locations. We're looking
// retrospectively, playing the flashbacks, and our three stars of
// completion are basically dollars of damage"). Design and what is
// measured: wiki/game/story.md.
//
// The game is called "Laser v. Kitty": the title is the caption of the
// consolidated proceeding, and each location's claim is heard under it.
// The trial is the menu and every level is testimony:
//   title -> docket -> testimony (the courtroom) -> flashback (the run)
//         -> statement of damages -> stars -> the next case
// The title screen is the game itself: a room on the evidence table with a
// dot wandering it and nobody's thumb on the pad (main.js: attractAim).
//
// What lives where:
//   * the cases — who sues, where, what is said — are data: storycases.js
//   * the courtroom is drawn in storycourt.js
//   * the run itself (locked room, three-minute clock, in-run menu) is
//     run.js, shared with Career
//   * every dollar comes from the sim's ledger (core/src/damages.rs) via
//     the `damages` reader main.js hands in. This file only decides how a
//     claim form READS: which heading an unnamed thing is filed under,
//     how one exhibit's several claims collapse to a line.
//
// Story does not run Career's medal bus: the corner of the screen the
// medal toasts use is where exhibits call themselves out, and the two
// modes keep separate saves ('lk-story' here, 'lk-career' there).

import { RunShell, IN_APP } from './run.js?v=k80';
import { engineSwitch } from './nav.js?v=k80';
import { CASES, PROCEEDING, COURT, SPEAKERS, NO_STARS, EMPTY_ROOM, KIND_NOTES } from './storycases.js?v=k80';
import { buildCourt, COURT_CSS } from './storycourt.js?v=k80';
// the leaderboard, when there is one (board.js; nothing shows while there is not)
import { boardUrl, groupCode, submitRun, fetchBoard, savedInitials } from './board.js?v=k80';

const SAVE_KEY = 'lk-story';
// the room the title plays (main.js builds the same one at boot: api.bootRoom)
const SPLASH_ROOM = { room: 0, cats: 2 };
// THE TITLE'S PICTURE. The founder's key art (a cat mid-leap at the dot,
// punk-comic inks; shared 2026-11-11, asked for on the title 2026-11-25).
// It is a 5:4 landscape and a phone is a tall portrait, so the picture is
// laid out by hand (layoutArt): a wide screen is covered; a tall one is
// fitted to the part that matters (`roi`, the leap and the dot) and the
// picture sits on the bottom edge under the caption. `dot` is where the
// laser lands in it, for the one thing on the page that moves.
// `?title=live` shows the other title instead: the room playing itself.
const TITLE_ART = { src: 'assets/title-key-art.jpg', w: 1402, h: 1122, roi: [545, 1195], focus: [0.62, 0.5], dot: [1142, 707] };
const TITLE_LIVE = /[?&]title=live\b/.test(location.search);
// The hearing's clock, in milliseconds (showTestimony). Typing is paced to
// be watched, not waited for: about 60 characters a second, so an answer
// is under two seconds. `hold` is how long a full panel stays before the
// flashback when the player watched it type; `holdTapped` when a tap
// filled it and everything on it is new to them.
const HEAR = { ask: 450, tick: 33, step: 2, gap: 350, hold: 3200, holdTapped: 4500 };
const COUNT_WORD = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen'];

// --- how an unnamed claim is filed --------------------------------------------
// Presentation only: the sim says what the body is made of and why the
// claim was filed; the form picks a heading. Services (fees that are not
// any object's value) are told apart by cause.
const HEADINGS = {
  glass: 'Glassware and mirrors',
  ceramics: 'Ceramics and breakables',
  electronics: 'Electronics and appliances',
  soft: 'Upholstery and soft furnishings',
  furniture: 'Furniture',
  pantry: 'Food and beverages',
  goods: 'Household goods',
  clean: 'Cleaning and refinishing',
  plumb: 'Emergency plumbing',
  paws: 'Spot cleaning',
};
const SERVICES = { clean: ['spill', 'spills'], plumb: ['call-out', 'call-outs'], paws: ['paw print', 'paw prints'] };
const ORDER = ['furniture', 'electronics', 'glass', 'ceramics', 'soft', 'pantry', 'goods', 'clean', 'plumb', 'paws'];

function heading(row) {
  if (row.cause === 'spill') return 'clean';
  if (row.cause === 'plumbing') return 'plumb';
  if (row.cause === 'pawprint') return 'paws';
  const kind = row.material & 3;
  if (row.material & 4) return 'electronics';
  if (kind === 1) return row.gloss >= 0.84 ? 'glass' : 'ceramics';
  if (kind === 2) return 'soft';
  if (row.cause === 'severed' || row.cls === 1) return 'furniture';
  if (row.material & 8) return 'pantry';
  return 'goods';
}

// how each speaker is set down in the transcript
const RECORD = { counsel: 'Q.', witness: 'A.', court: 'THE COURT:', defense: 'DEFENSE:', reporter: 'REPORTER:' };

// SOUND. The bank's courtroom cues (a `ui:` family — gavel, gavel2,
// register, tick, stamp, page, steno, murmur) are being built alongside
// this file and their keys may still move, so every cue in story mode goes
// through these two helpers and nowhere else. Both are harmless no-ops
// until the page exposes a player at window.__sfx.
const cue = (k, o) => window.__sfx?.play?.(`ui:${k}`, o);
// ui: keys are baked at their intended level, so loops play at gain 1
const cueLoop = (k, on) => window.__sfx?.loop?.(`ui:${k}`, on, { gain: 1 });

// a line of copy with the case's exhibit letter filled in
const lettered = (text, c) => text.replace(/\{X\}/g, c.exhibit);

// the title as a caption: Laser <i>v.</i> Kitty
const TITLE_HTML = `${PROCEEDING.parties[0]} <i>v.</i> ${PROCEEDING.parties[1]}`;

const usd = (n) => `$${Math.round(n).toLocaleString('en-US')}`;
const cents = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const starRow = (n) => `${'★'.repeat(n)}${'☆'.repeat(3 - n)}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// what happened to a named exhibit, in claim-form English
function causeText(causes) {
  const out = [];
  if (causes.moved) out.push('knocked out of place');
  if (causes.toppled) out.push('knocked over');
  if (causes.scratched) out.push(causes.scratched > 1 ? `clawed (${causes.scratched} times)` : 'clawed');
  if (causes.severed) out.push('knocked apart');
  if (causes.broken) out.push('broken');
  return out.join(', ');
}

const css = `
#st-ov { position: fixed; inset: 0; z-index: 41; display: none; flex-direction: column; align-items: center;
  background: #14121a; color: #e6e2f0; font: 500 14px system-ui, sans-serif;
  overflow-y: auto; overflow-x: hidden; touch-action: pan-y; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
  padding: calc(env(safe-area-inset-top, 8px) + 10px) 0 calc(env(safe-area-inset-bottom, 0px) + 14px); box-sizing: border-box; }
#st-ov button { font-family: inherit; cursor: pointer; }
.st-col { width: min(560px, 100vw); padding: 0 14px; box-sizing: border-box; }

/* the docket */
.st-court { font: 700 10px ui-monospace, monospace; letter-spacing: 0.16em; color: #8a8798; text-align: center; }
.st-h1 { font: 700 38px Georgia, 'Times New Roman', serif; color: #ffe86b; text-align: center; margin: 6px 0 4px; letter-spacing: 0.01em; line-height: 1.05; }
.st-h1 i { font-weight: 400; font-size: 0.72em; color: #ff5a5a; padding: 0 0.08em; }
.st-sub { text-align: center; color: #9ad; font-size: 11px; letter-spacing: 0.16em; }
.st-sum { text-align: center; color: #8a8798; font: 600 11px ui-monospace, monospace; margin: 5px 0 14px; }
.st-case { display: block; width: 100%; text-align: left; margin: 0 0 9px; padding: 11px 13px 12px; border-radius: 12px;
  border: 1px solid #3a3644; background: #1e1b26; color: inherit; position: relative; }
.st-case.next { border-color: #ffe86b; background: #231f2c; }
.st-case.locked { opacity: 0.5; }
.st-no { display: flex; justify-content: space-between; align-items: baseline; font: 600 10.5px ui-monospace, monospace; color: #8a8798; letter-spacing: 0.08em; }
.st-stars { color: #ffd75e; font: 400 15px system-ui, sans-serif; letter-spacing: 0.12em; }
.st-tag { display: inline-block; margin-top: 5px; padding: 1px 7px; border-radius: 9px; background: #ff5a5a; color: #1c1826; font: 800 9.5px system-ui, sans-serif; letter-spacing: 0.12em; }
.st-tag.nx { background: #ffe86b; }
.st-cap { font: 400 17px Georgia, 'Times New Roman', serif; color: #fff; margin-top: 4px; line-height: 1.25; }
.st-seal { font: 700 9.5px ui-monospace, monospace; letter-spacing: 0.18em; color: #8a8798; border: 1px solid #3a3644; border-radius: 4px; padding: 1px 6px; }
.st-meta { color: #9ad; font-size: 11.5px; margin-top: 3px; letter-spacing: 0.04em; }
.st-claim { color: #cfc9dc; font: italic 400 13.5px Georgia, 'Times New Roman', serif; margin-top: 6px; }
.st-best { margin-top: 7px; font: 600 11px ui-monospace, monospace; color: #7dffd0; display: flex; flex-wrap: wrap; gap: 2px 12px; }
.st-best span { color: #8a8798; }
.st-foot { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin: 8px 0 4px; }
.st-btn { padding: 11px 18px; border-radius: 10px; border: 1px solid #53c8d8; background: rgba(40,80,90,0.5); color: #bff2fa; font: 700 15px system-ui, sans-serif; }
.st-btn.dim { border-color: #3a3644; color: #a9a4b8; background: #1e1b26; }
.st-btn.sm { padding: 8px 14px; font-size: 13px; }

/* the title: the room plays itself behind it, so the page is glass with a
   scrim at the top for the caption and at the foot for the buttons. A
   curtain (::before) covers the first frames while the room is built. */
#st-ov.splash { background: linear-gradient(to bottom, rgba(13,11,18,0.94) 0%, rgba(13,11,18,0.7) 20%, rgba(13,11,18,0) 38%, rgba(13,11,18,0) 60%, rgba(13,11,18,0.8) 80%, rgba(13,11,18,0.96) 100%);
  overflow: hidden; justify-content: space-between; }
#st-ov.splash.art { background: #0d0b12; }
.st-art { position: absolute; left: 0; top: 0; overflow: hidden; opacity: 0; transition: opacity 0.7s ease;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 7%, #000 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 7%, #000 100%); }
.st-art.in { opacity: 1; }
.st-art img { display: block; width: 100%; height: 100%; animation: st-drift 11s ease-in-out infinite alternate; }
.st-art-dot { position: absolute; width: 22%; aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none; mix-blend-mode: screen;
  background: radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,90,170,0.75) 9%, rgba(255,40,130,0.28) 26%, rgba(255,40,130,0) 62%);
  animation: st-dot 1.1s ease-in-out infinite alternate; }
.st-art-scrim { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(to bottom, rgba(13,11,18,0.9) 0%, rgba(13,11,18,0.55) 16%, rgba(13,11,18,0) 30%, rgba(13,11,18,0) 62%, rgba(13,11,18,0.82) 80%, rgba(13,11,18,0.97) 100%); }
/* a wide screen: the caption and the buttons take the left, over the wrecked
   room, and the cat and the dot have the right to themselves */
#st-ov.splash.art.wide { align-items: flex-start; }
#st-ov.splash.art.wide .st-sp { margin-left: max(22px, 4vw); width: min(600px, 48vw); text-align: left; }
#st-ov.splash.art.wide .st-sp .st-h1, #st-ov.splash.art.wide .st-sp .st-court, #st-ov.splash.art.wide .st-sp .st-sum { text-align: left; }
#st-ov.splash.art.wide .st-sp .st-h1 { font-size: min(72px, 5.6vw); }
#st-ov.splash.art.wide .st-sp .st-foot { justify-content: flex-start; }
#st-ov.splash.art.wide .st-art-scrim { background:
  linear-gradient(to right, rgba(13,11,18,0.9) 0%, rgba(13,11,18,0.62) 30%, rgba(13,11,18,0) 58%),
  linear-gradient(to bottom, rgba(13,11,18,0.5) 0%, rgba(13,11,18,0) 22%, rgba(13,11,18,0) 78%, rgba(13,11,18,0.7) 100%); }
#st-ov.splash .st-sp .st-court { white-space: nowrap; font-size: min(10px, 2.5vw); }
@keyframes st-drift { from { transform: scale(1); } to { transform: scale(1.035); } }
@keyframes st-dot { from { opacity: 0.55; transform: translate(-50%, -50%) scale(0.8); } to { opacity: 1; transform: translate(-50%, -50%) scale(1.15); } }
#st-ov.splash::before { content: ''; position: absolute; inset: 0; background: #14121a; opacity: 0; transition: opacity 0.9s ease; pointer-events: none; }
#st-ov.splash.curtain::before { opacity: 1; transition: none; }
.st-sp { position: relative; width: min(560px, 100vw); padding: 0 16px; box-sizing: border-box; text-align: center; }
.st-sp-top { padding-top: min(4vh, 26px); }
/* one line, on a phone's own Georgia: the lettering is about 6.6 em wide
   in Georgia Bold (measured off an iOS simulator's screenshot, where 15vw
   wrapped it onto two lines and into the art) */
.st-sp .st-h1 { font-size: clamp(36px, 13vw, 76px); white-space: nowrap; margin: 8px 0 6px; text-shadow: 0 3px 18px rgba(0,0,0,0.75); }
.st-sp-tag { font: italic 400 16px/1.4 Georgia, 'Times New Roman', serif; color: #e6e2f0; text-shadow: 0 2px 8px #000; }
.st-sp-go { display: block; width: 100%; margin: 0 0 9px; padding: 14px 16px 13px; border-radius: 14px; border: 1px solid #ffe86b;
  background: rgba(60,52,20,0.72); color: #ffe86b; font-weight: 700; font-size: 19px; letter-spacing: 0.01em;
  animation: st-glow 1.6s ease-in-out infinite alternate; }
.st-sp-go small { display: block; margin-top: 3px; font: 600 11px ui-monospace, monospace; letter-spacing: 0.1em; color: #cfc9dc; }
.st-sp .st-sum { margin: 0 0 9px; color: #b9b4c6; text-shadow: 0 1px 4px #000; }
.st-sp .st-foot { margin: 0; }
.st-cred { display: inline-block; margin-top: 7px; padding: 4px 10px; color: #8a8798; font: 600 11px ui-monospace, monospace; letter-spacing: 0.14em; text-decoration: none; }
@keyframes st-glow { from { box-shadow: 0 0 0 rgba(255,232,107,0); } to { box-shadow: 0 0 18px rgba(255,232,107,0.35); } }
body.st-splash-on #hud, body.st-splash-on #pad, body.st-splash-on #panhand, body.st-splash-on .wing,
body.st-splash-on #pops, body.st-splash-on #tags, body.st-splash-on .ctl { visibility: hidden; }
.st-back { display: block; margin: 0 auto 6px; padding: 5px 12px; border-radius: 9px; border: 1px solid #3a3644; background: none; color: #8a8798;
  font: 700 10.5px ui-monospace, monospace; letter-spacing: 0.14em; }

/* testimony */
.st-q { font: italic 400 14.5px/1.35 Georgia, 'Times New Roman', serif; color: #a9a4b8; margin-bottom: 8px; }
.st-q b { font: 700 10px ui-monospace, monospace; font-style: normal; letter-spacing: 0.08em; color: #9ad; margin-right: 4px; }
.st-bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 8px; }
.st-bar .st-no { display: block; font-size: 10.5px; line-height: 1.5; }
.st-bar b { color: #cfc9dc; font: 400 13px Georgia, 'Times New Roman', serif; letter-spacing: 0; }
.st-wide { width: min(760px, 100vw, calc(60vh * 1.25)); padding: 0 10px; box-sizing: border-box; cursor: pointer; }
.st-stage { border-radius: 12px; overflow: hidden; border: 1px solid #3a3644; background: #19142a; }
.st-dlg { margin-top: 10px; padding: 12px 14px 14px; border-radius: 12px; border: 1px solid #3a3644; background: #1e1b26; min-height: 118px; box-sizing: border-box; position: relative; }
.st-who { font: 800 10.5px system-ui, sans-serif; letter-spacing: 0.14em; color: #9ad; }
.st-who.witness { color: #ffe86b; } .st-who.court { color: #c9b8ff; } .st-who.defense { color: #ff8fb1; } .st-who.reporter { color: #8a8798; }
.st-line { font: 400 18px/1.4 Georgia, 'Times New Roman', serif; color: #f2eefb; margin-top: 6px; min-height: 2.8em; }
/* the hearing is laid out to the screen: everything a player has to read
   keeps its size and the courtroom picture gives up height for it, from
   the top (the cats and the lectern are at the bottom of the picture) */
.st-hear { height: 100%; min-height: 0; display: flex; flex-direction: column; }
.st-hear > * { flex: 0 0 auto; }
.st-hear > .st-stage { flex: 0 1 auto; min-height: 0; display: flex; flex-direction: column; justify-content: flex-end; }
.st-hear .st-stage .sc-wrap { flex: 0 0 auto; }
.st-hear .st-dlg { min-height: 0; padding-bottom: 12px; }
.st-turn + .st-turn { margin-top: 10px; padding-top: 9px; border-top: 1px solid #2c2838; }
.st-turn.later { opacity: 0; }
.st-turn { transition: opacity 0.25s ease; }
.st-turn + .st-turn .st-line { font-size: 15.5px; color: #cfc9dc; }
.st-hear .st-line { min-height: 0; }
.st-rest { visibility: hidden; }
.st-brief { margin-top: 10px; padding: 11px 12px 12px; border-radius: 12px; border: 1px solid #3a3644; background: #17141f; text-align: center;
  opacity: 0; transform: translateY(6px); transition: opacity 0.45s ease, transform 0.45s ease; }
.st-hear.full .st-brief { opacity: 1; transform: none; }
.st-br-t { font: italic 400 21px Georgia, 'Times New Roman', serif; color: #ffe86b; }
.st-br-d { font: 400 12px/1.5 system-ui, sans-serif; color: #a9a4b8; margin-top: 3px; }
.st-br-s { font: 600 13px ui-monospace, monospace; color: #9ad; margin-top: 9px; } .st-br-s b { color: #ffd75e; font-weight: 600; }
.st-br-m { font: 600 11.5px ui-monospace, monospace; color: #9ad; margin-top: 4px; letter-spacing: 0.04em; }
.st-brief .st-fl-new { margin-top: 10px; }
.st-go { position: relative; margin: 10px 2px 0; height: 22px; }
.st-go i { position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 1px; background: #ffe86b; transform: scaleX(0); transform-origin: 0 50%; }
.st-go::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 1px; background: #2c2838; }
.st-go span { position: absolute; right: 0; top: 7px; color: #8a8798; font: 600 11px system-ui, sans-serif; letter-spacing: 0.1em; }
.st-hear.full .st-go span { color: #ffe86b; }
@media (max-height: 700px) { .st-hear .st-line { font-size: 16px; } .st-turn + .st-turn .st-line { font-size: 14px; } .st-br-t { font-size: 18px; }
  .st-hear .st-q { font-size: 13.5px; margin-bottom: 6px; } .st-hear .st-dlg { padding: 10px 12px; } .st-turn + .st-turn { margin-top: 7px; padding-top: 7px; }
  .st-brief { padding: 8px 10px 9px; margin-top: 8px; } .st-br-s { margin-top: 6px; } .st-brief .st-fl-new { margin-top: 7px; padding: 5px 10px 6px; }
  .st-brief .st-fl-new small { font-size: 12.5px; } .st-go { margin-top: 7px; } .st-hear .st-bar { margin-bottom: 6px; } }
/* a very short screen has no room for the picture at all */
@media (max-height: 600px) { .st-hear > .st-stage { display: none; } }
/* a phone on its side: what is said on the left, the brief on the right */
@media (max-height: 480px) and (orientation: landscape) {
  .st-hear { width: min(900px, 100vw); height: auto; display: grid; grid-template-columns: 1.35fr 1fr; column-gap: 10px; align-items: start; }
  .st-hear > .st-bar, .st-hear > .st-go { grid-column: 1 / -1; }
  .st-hear > .st-dlg, .st-hear > .st-brief { margin-top: 0; } }
@keyframes st-pulse { from { opacity: 0.45; } to { opacity: 1; } }

/* the cut to the evening in question */
#st-flash { position: fixed; inset: 0; z-index: 42; display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: #0d0b12; color: #f2eefb; text-align: center; padding: 20px; opacity: 0; transition: opacity 0.45s ease; }
#st-flash.in { opacity: 1; }
#st-flash.out { opacity: 0; transition: opacity 1s ease 0.1s; pointer-events: none; }
#st-flash.out .st-fl-in { transform: scale(1.12); filter: blur(5px); transition: transform 1.1s ease-in, filter 1.1s ease-in; }
.st-fl-k { font: 700 11px ui-monospace, monospace; letter-spacing: 0.3em; color: #8a8798; }
.st-fl-t { font: italic 400 32px Georgia, 'Times New Roman', serif; margin: 10px 0 12px; color: #ffe86b; }
.st-fl-d { font: 600 15px ui-monospace, monospace; letter-spacing: 0.08em; }
.st-fl-p { color: #a9a4b8; font-size: 13px; margin-top: 6px; }
.st-fl-rule { width: 46px; height: 1px; background: #3a3644; margin: 16px auto; }
.st-fl-s { font: 600 12px ui-monospace, monospace; color: #9ad; line-height: 1.8; }
.st-fl-s b { color: #ffd75e; font-weight: 600; }
.st-fl-new { margin: 14px auto 0; padding: 8px 14px 9px; border: 1px solid #ff5a5a; border-radius: 12px; max-width: 300px;
  font: 700 19px Georgia, 'Times New Roman', serif; color: #fff; }
.st-fl-new b { display: block; font: 800 9.5px ui-monospace, monospace; letter-spacing: 0.2em; color: #ff8a8a; margin-bottom: 3px; }
.st-fl-new small { display: block; font: italic 400 13.5px Georgia, 'Times New Roman', serif; color: #cfc9dc; margin-top: 2px; }

/* during the run: a caption, and exhibits calling themselves out */
#st-frame { position: fixed; left: 12px; top: calc(env(safe-area-inset-top, 8px) + 54px); z-index: 5; pointer-events: none; display: none;
  font: 700 9px ui-monospace, monospace; letter-spacing: 0.16em; color: #c9b8ff; opacity: 0.8; text-shadow: 0 1px 3px #000; line-height: 1.6; }
#st-frame b { color: #ffe86b; font-weight: 700; }
#st-calls { position: fixed; right: 8px; top: calc(env(safe-area-inset-top, 8px) + 54px); z-index: 6; pointer-events: none;
  display: flex; flex-direction: column; align-items: flex-end; gap: 4px; width: min(calc(50vw - 36px), 230px); }
.st-call { width: 100%; box-sizing: border-box; padding: 4px 7px 5px; border-radius: 8px; border-left: 3px solid #ffe86b;
  background: rgba(24,21,32,0.88); color: #f2eefb; font: 500 10.5px/1.25 system-ui, sans-serif;
  transform: translateX(110%); opacity: 0; transition: transform 0.28s cubic-bezier(.2,.9,.3,1), opacity 0.28s; }
.st-call.in { transform: none; opacity: 1; }
.st-call .k { font: 800 8.5px ui-monospace, monospace; letter-spacing: 0.16em; color: #ffe86b; display: flex; justify-content: space-between; }
.st-call .k b { color: #7dffd0; font: 700 11px ui-monospace, monospace; letter-spacing: 0; }
.st-call .n { margin-top: 1px; }
.st-call .n small { color: #a9a4b8; font-size: 9.5px; white-space: nowrap; }
.st-call.total { border-left-color: #ff5a5a; }
.st-call.total .n small { color: #ff8a8a; font-weight: 800; letter-spacing: 0.1em; }

/* the statement of damages */
#st-ov.pinned { overflow: hidden; }
.st-stmt { width: min(1040px, 100vw); height: 100%; min-height: 0; padding: 0 10px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; align-items: center; }
.st-scroll { flex: 1 1 auto; min-height: 0; width: min(560px, 100%); overflow-y: auto; touch-action: pan-y; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
  border-radius: 3px; box-shadow: 0 6px 22px rgba(0,0,0,0.5); background: #f1e9d6; }
.st-paper { box-sizing: border-box; min-height: 100%; background: #f1e9d6; color: #2a2530; padding: 16px 16px 0; display: flex; flex-direction: column;
  font: 400 13px/1.35 Georgia, 'Times New Roman', serif; position: relative; }
.st-p-top { display: flex; justify-content: space-between; font: 700 9.5px ui-monospace, monospace; letter-spacing: 0.1em; color: #6b6472; }
.st-p-cap { text-align: center; font-size: 16px; margin: 9px 0 0; letter-spacing: 0.06em; text-transform: uppercase; }
.st-p-cap i { text-transform: none; }
.st-p-in { text-align: center; font-size: 12.5px; color: #5a5360; margin-bottom: 2px; }
.st-paper h2 { text-align: center; font: 700 17px Georgia, 'Times New Roman', serif; letter-spacing: 0.14em; margin: 8px 0 2px; }
.st-p-re { text-align: center; font-style: italic; color: #5a5360; font-size: 12px; padding-bottom: 9px; border-bottom: 2px solid #2a2530; }
.st-p-sec { font: 700 9.5px ui-monospace, monospace; letter-spacing: 0.14em; color: #6b6472; margin: 11px 0 3px; }
.st-row { display: grid; grid-template-columns: 36px 1fr auto; gap: 0 6px; padding: 4px 0; border-bottom: 1px dotted #b9ae96; align-items: baseline;
  animation: st-ink 0.3s ease both; }
.st-row .l { font: 700 11px ui-monospace, monospace; color: #8a2f38; }
.st-row .d small { display: block; color: #6b6472; font-style: italic; font-size: 11.5px; }
.st-row .a { font: 600 12.5px ui-monospace, monospace; white-space: nowrap; }
.st-none { text-align: center; font-style: italic; color: #5a5360; padding: 22px 0 16px; }
.st-p-end { flex: 1 1 auto; min-height: 10px; }
.st-foot2 { position: sticky; bottom: 0; background: #f1e9d6; padding-bottom: 10px; box-shadow: 0 -10px 10px -8px rgba(42,37,48,0.28); }
.st-total { display: flex; justify-content: space-between; align-items: baseline; padding-top: 8px; border-top: 2px solid #2a2530;
  font: 700 11px ui-monospace, monospace; letter-spacing: 0.1em; animation: st-ink 0.3s ease both; }
.st-total b { font-size: 19px; letter-spacing: 0; }
.st-filed { display: flex; justify-content: space-between; align-items: center; margin-top: 7px; min-height: 30px;
  font: italic 400 10.5px/1.35 Georgia, 'Times New Roman', serif; color: #6b6472; text-align: right; }
.st-stamp { display: inline-block; padding: 2px 8px; border: 3px double #b8323f; color: #b8323f; border-radius: 4px; margin-left: 6px;
  font: 800 12px ui-monospace, monospace; letter-spacing: 0.16em; transform: rotate(-5deg); opacity: 0; animation: st-stamp 0.35s cubic-bezier(.2,1.6,.4,1) both; }
.st-stamp.no { color: #5a5360; border-color: #5a5360; }
@keyframes st-ink { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
@keyframes st-stamp { from { opacity: 0; transform: rotate(-5deg) scale(1.9); } to { opacity: 0.86; transform: rotate(-5deg) scale(1); } }
.st-verdict { flex: none; width: min(560px, 100%); text-align: center; }
.st-v-stars { font-size: 34px; letter-spacing: 0.12em; color: #3a3644; line-height: 1; }
.st-v-stars i { font-style: normal; display: inline-block; }
.st-v-stars i.on { color: #ffd75e; animation: st-star 0.45s cubic-bezier(.2,1.7,.4,1) both; }
@keyframes st-star { from { transform: scale(0.2) rotate(-40deg); opacity: 0; } to { transform: none; opacity: 1; } }
.st-v-thr { font: 600 11px ui-monospace, monospace; color: #8a8798; margin-top: 6px; }
.st-v-thr b { color: #ffd75e; font-weight: 600; }
.st-v-new { color: #7dffd0; font: 700 11px ui-monospace, monospace; letter-spacing: 0.12em; margin-top: 5px; min-height: 14px; }
.st-v-judge { margin: 10px auto 0; padding: 10px 13px 12px; border-radius: 12px; border: 1px solid #3a3644; background: #1e1b26; text-align: left;
  animation: st-ink 0.4s ease both; }
.st-v-judge .st-line { font-size: 16px; min-height: 0; margin-top: 4px; }
.st-v-btns { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-top: 10px; }
/* the record: this case's board, and the three letters that go on it */
.st-rec { margin: 10px auto 12px; width: min(330px, 100%); font: 600 12px ui-monospace, monospace; color: #a9a4b8; }
.st-rec-h { letter-spacing: 0.14em; font-size: 10px; color: #7d7890; margin-bottom: 4px; }
.st-rec-row { display: flex; gap: 8px; padding: 2px 0; }
.st-rec-row .n { width: 26px; text-align: right; color: #7d7890; }
.st-rec-row .i { letter-spacing: 0.2em; color: #e8e4f2; }
.st-rec-row .d { margin-left: auto; color: #e8e4f2; }
.st-rec-row.me .i, .st-rec-row.me .d { color: #7dffd0; }
.st-rec-in { display: flex; gap: 8px; justify-content: center; align-items: center; margin-top: 6px; }
.st-rec-in input { width: 74px; padding: 9px 6px; text-align: center; text-transform: uppercase; letter-spacing: 0.3em; border-radius: 8px; border: 1px solid #3a3644; background: #14121a; color: #fff; font: 700 16px ui-monospace, monospace; }
.st-rec-msg { min-height: 15px; margin-top: 5px; font-size: 11px; color: #a9a4b8; }
.st-v-btns .st-btn { padding: 11px 14px; }
@media (min-width: 940px) and (min-height: 520px) {
  .st-stmt { flex-direction: row; align-items: stretch; justify-content: center; gap: 34px; }
  .st-scroll { flex: 0 1 560px; }
  .st-verdict { width: 380px; align-self: center; }
  .st-v-stars { font-size: 44px; }
}
@media (prefers-reduced-motion: reduce) { .st-row, .st-total, .st-stamp, .st-v-stars i.on, .st-v-judge { animation: none; opacity: 1; } .st-sp-go, .st-art img, .st-art-dot { animation: none; } }
`;

function loadSave() {
  const base = { v: 1, best: {}, stars: {}, tries: {} };
  try { return { ...base, ...JSON.parse(localStorage.getItem(SAVE_KEY) || '{}') }; } catch { return base; }
}

export class Story {
  // api: { setRoom(room, cats), damages, appraise(room, cats) } from main.js
  constructor(api) {
    this.api = api;
    this.cases = CASES; // (test hook: a driver may move a case's thresholds)
    // a case with a named cast has as many cats as its cast
    for (const c of this.cases) if (c.cast) c.cats = c.cast.length;
    this.save = loadSave();
    this.screen = 'splash'; // splash | docket | testimony | flashback | run | statement
    this.frozen = true; // main.js parks sim and renderer behind an opaque screen
    this.ci = 0;
    this.dollars = 0;
    this.shown = 0;
    this.inventories = new Map();
    this.cardMs = 1100; // how long the flashback card holds before the dissolve
    this.pace = 1; // the hearing's clock, scaled (a test driver may hurry it)
    this.shell = new RunShell(api, {
      pauseTitle: () => this.claimOf(this.cases[this.ci]),
      quitLabel: 'Return to the docket',
      place: () => ({ case: this.cases[this.ci].id }), // where the other engine should open (nav.js)
      onQuit: () => { this.endFraming(); this.showDocket(); },
      onTimeUp: () => this.showStatement(),
    });
    const style = document.createElement('style');
    style.textContent = css + COURT_CSS;
    document.head.appendChild(style);
    const mk = (id) => { const el = document.createElement('div'); el.id = id; document.body.appendChild(el); return el; };
    this.ov = mk('st-ov');
    this.frameEl = mk('st-frame');
    this.callsEl = mk('st-calls');
    this.calls = new Map(); // exhibit id -> live call-out chip
    this.timers = [];
    // a keyboard advances testimony too (desktop)
    addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      if (this.screen === 'splash') { e.preventDefault(); this.ov.querySelector('#st-go')?.click(); return; }
      if (this.screen !== 'testimony') return;
      e.preventDefault();
      this.advance();
    });
    addEventListener('resize', () => { if (this.screen === 'splash' && this.ov.classList.contains('art')) this.layoutArt?.(); });
    // back (the native shell's button), outside a run: one screen back; on
    // the title it is left alone, and the shell backgrounds the app
    addEventListener('lk-back', (e) => {
      if (e.defaultPrevented) return; // the run shell took it
      if (this.screen === 'docket') { this.showSplash(); e.preventDefault(); }
      else if (this.screen === 'testimony') { this.stopTestimony?.(); this.showDocket(); e.preventDefault(); }
      else if (this.screen === 'statement') { this.showDocket(); e.preventDefault(); }
      else if (this.screen === 'flashback') e.preventDefault(); // the cut is seconds long: let it finish
    });
    document.title = PROCEEDING.title;
    this.showSplash();
    // ?case=<id> opens straight on that case's hearing, if it is unsealed:
    // what the other engine's link carries (nav.js), so going back and
    // forth lands on the same level and not on the title
    const want = new URLSearchParams(location.search).get('case');
    const wi = want ? this.cases.findIndex((c) => c.id === want) : -1;
    if (wi >= 0 && this.unlocked(wi)) this.showTestimony(wi);
    window.__story = this; // test hook (skip(), screen, cases)
  }

  persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.save)); } catch {} }

  // "Claim of Halvorsen" — one matter under the consolidated caption
  claimOf(c) {
    return `Claim of ${c.claimant.replace(/^The /, 'the ')}${c.classAction ? ', a class' : ''}`;
  }

  unlocked(i) { return i === 0 || (this.save.stars[this.cases[i - 1].id] || 0) >= 1; }

  // -- the lineup ---------------------------------------------------------------
  kindName(id) { return this.api.kindName?.(id) || KIND_NOTES[id]?.name || KIND_NOTES[0].name; }

  // "2 cats", or for a mixed cast "House Cat · Springs" (two of a kind: "2 House Cats")
  lineup(c) {
    if (!c.cast || c.cast.every((k) => !k)) return `${c.cats} cat${c.cats > 1 ? 's' : ''}`;
    const n = new Map();
    for (const k of c.cast) n.set(k, (n.get(k) || 0) + 1);
    return [...n].map(([k, q]) => (q > 1 ? `${q} ${esc(this.kindName(k))}s` : esc(this.kindName(k)))).join(' &middot; ');
  }

  // the kinds on this case's lineup that the player has not been dealt before
  newKinds(c) {
    const seen = this.save.kinds || [];
    return [...new Set(c.cast || [])].filter((k) => k && !seen.includes(k));
  }

  // three dollar thresholds, or null for a room with nothing in it
  thresholds(c) {
    if (c.stars) return c.stars;
    if (!this.inventories.has(c.id)) this.inventories.set(c.id, this.api.appraise(c.room, c.cats));
    const inv = this.inventories.get(c.id);
    if (!(inv >= 1)) return null;
    // to the nearest fifty: a threshold should read like a figure someone chose
    return c.starsOf.map((f) => Math.max(50, Math.round((f * inv) / 50) * 50));
  }

  starsFor(c, dollars) {
    const t = this.thresholds(c);
    if (!t) return 1; // an empty room is taken as heard (see EMPTY_ROOM)
    return dollars >= t[2] ? 3 : dollars >= t[1] ? 2 : dollars >= t[0] ? 1 : 0;
  }

  thresholdHTML(c) {
    const t = this.thresholds(c);
    return t ? `<b>★</b> ${usd(t[0])} &nbsp;<b>★★</b> ${usd(t[1])} &nbsp;<b>★★★</b> ${usd(t[2])}` : '';
  }

  // `pinned`: the screen lays itself out to the viewport and scrolls a
  // part of itself (the claim form) instead of the whole page
  show(html, pinned = false) {
    for (const t of this.timers) clearTimeout(t);
    this.timers.length = 0;
    // any screen but the title is opaque: the room stops playing itself
    this.api.attract?.(false);
    this.ov.classList.remove('splash', 'curtain', 'art', 'wide');
    document.body.classList.remove('st-splash-on');
    this.ov.innerHTML = html;
    this.ov.classList.toggle('pinned', pinned);
    this.ov.style.display = 'flex';
    this.ov.scrollTop = 0;
    this.frozen = true;
  }

  // a timed beat (a sound cue) that is dropped if the screen changes first
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); }

  // the case the docket would send a player to next (-1: every case heard)
  nextCase() { return this.cases.findIndex((c, i) => this.unlocked(i) && !(this.save.stars[c.id] >= 1)); }

  // -- the title ------------------------------------------------------------------
  // Founder, 2026-11-25: "We need a splash screen for the main screen.
  // Something that isn't just a list of the docket." The title is the
  // caption and the picture is the game: the first room, as an exhibit on
  // the evidence table, with cats after a dot nobody is holding. One
  // button goes straight to the next hearing; the docket is a second one.
  showSplash() {
    const next = this.nextCase();
    let total = 0, stars = 0;
    for (const c of this.cases) { total += this.save.best[c.id] || 0; stars += this.save.stars[c.id] || 0; }
    const begun = Object.keys(this.save.tries).length > 0;
    const nc = next >= 0 ? this.cases[next] : null;
    const go = !begun ? ['Call the first case &#9656;', `NO. ${this.cases[0].no} &middot; ${esc(this.claimOf(this.cases[0]).toUpperCase())}`]
      : nc ? ['Call the next case &#9656;', `NO. ${nc.no} &middot; ${esc(this.claimOf(nc).toUpperCase())}`]
        : ['Open the docket &#9656;', 'EVERY CLAIM HAS BEEN HEARD'];
    // the picture, unless it has failed to load once (then, and under
    // ?title=live, the room plays itself behind the caption instead)
    const art = !TITLE_LIVE && !this.artFailed;
    // the other engine's title (nav.js); a ?case= the page was opened with is not carried back
    const sw = engineSwitch({ case: null });
    this.show(`${art ? `<div class="st-art"><img alt="" src="${TITLE_ART.src}"><div class="st-art-dot" style="left:${(TITLE_ART.dot[0] / TITLE_ART.w) * 100}%;top:${(TITLE_ART.dot[1] / TITLE_ART.h) * 100}%"></div></div><div class="st-art-scrim"></div>` : ''}
      <div class="st-sp st-sp-top">
        <div class="st-court">${COURT.name.toUpperCase()} &middot; ${COURT.division.toUpperCase()} &middot; ${COURT.dept.toUpperCase()}</div>
        <div class="st-h1">${TITLE_HTML}</div>
        <div class="st-sp-tag">${COUNT_WORD[this.cases.length] || this.cases.length} claims. One red dot.<br>The defendant has no comment.</div>
      </div>
      <div class="st-sp st-sp-bot">
        ${begun ? `<div class="st-sum">${usd(total)} established &middot; ★ ${stars} of ${this.cases.length * 3}</div>` : ''}
        <button class="st-sp-go" id="st-go">${go[0]}<small>${go[1]}</small></button>
        <div class="st-foot">${nc || !begun ? '<button class="st-btn dim sm" id="st-dk">The docket</button>' : ''}
          <button class="st-btn dim sm" id="st-career">Career</button><button class="st-btn dim sm" id="st-free">Free Play</button>${IN_APP ? '' : '<button class="st-btn dim sm" id="st-lab">Cat Lab</button>'}</div>
        <a class="st-cred" href="credits.html">Credits</a>${IN_APP ? '' : `<a class="st-cred" id="st-eng" href="${sw.href}">Engine ${sw.here} &middot; try ${sw.there} &#9656;</a>`}
      </div>`);
    this.screen = 'splash';
    cueLoop('murmur', false);
    document.body.classList.add('st-splash-on');
    if (art) {
      // a picture: the page is opaque, so the sim and renderer stay parked
      this.ov.classList.add('splash', 'art');
      const box = this.ov.querySelector('.st-art'), img = box.querySelector('img');
      this.layoutArt = () => {
        const W = this.ov.clientWidth, H = this.ov.clientHeight, A = TITLE_ART;
        this.ov.classList.toggle('wide', W > H * 1.15);
        // cover a wide screen; on a tall one stop at the width that shows
        // the leap and the dot whole, and let the caption have the rest
        const sc = Math.max(W / A.w, Math.min(H / A.h, W / (A.roi[1] - A.roi[0])));
        const w = A.w * sc, h = A.h * sc;
        const mid = h < H ? (A.roi[0] + A.roi[1]) / 2 / A.w : A.focus[0];
        box.style.width = `${w}px`;
        box.style.height = `${h}px`;
        box.style.left = `${Math.min(0, Math.max(W - w, W / 2 - mid * w))}px`;
        box.style.top = `${h < H ? H - h : Math.min(0, Math.max(H - h, H / 2 - A.focus[1] * h))}px`;
        img.style.transformOrigin = `${(A.dot[0] / A.w) * 100}% ${(A.dot[1] / A.h) * 100}%`;
      };
      this.layoutArt();
      const up = () => box.classList.add('in');
      if (img.complete && img.naturalWidth) up(); else img.onload = up;
      img.onerror = () => { this.artFailed = true; if (this.screen === 'splash') this.showSplash(); };
    } else {
      this.ov.classList.add('splash', 'curtain');
      // the room is (re)built on the next frame: main.js is still starting
      // up when the first title is shown, and frame() is only ever called
      // once it has finished
      this.splashAt = 0;
      this.frozen = false;
    }
    this.ov.querySelector('#st-go').onclick = () => { if (nc || !begun) this.showTestimony(Math.max(0, next)); else this.showDocket(); };
    const dk = this.ov.querySelector('#st-dk');
    if (dk) dk.onclick = () => this.showDocket();
    this.ov.querySelector('#st-career').onclick = () => { location.href = 'career.html'; };
    this.ov.querySelector('#st-free').onclick = () => { location.href = 'index.html'; };
    { const lab = this.ov.querySelector('#st-lab'); if (lab) lab.onclick = () => { location.href = 'catlab.html'; }; }
  }

  // per frame on the title: stage the room once, then lift the curtain
  // when it has had frames to build its meshes
  splashFrame() {
    if (!this.splashAt) {
      const boot = this.api.bootRoom;
      // the first title finds its room already built (main.js builds it at
      // boot); a return to the title after a run does not
      if (this.splashBuilt || !boot) this.shell.load(SPLASH_ROOM.room, SPLASH_ROOM.cats);
      this.splashBuilt = true;
      this.api.presentation?.({ backdrop: 'court', exhibit: this.cases[0].exhibit });
      this.api.attract?.(true);
      this.splashAt = performance.now();
      this.framesUp = 0;
      return;
    }
    this.framesUp += 1;
    if (this.framesUp >= 3 && performance.now() - this.splashAt > 350) this.ov.classList.remove('curtain');
  }

  // -- the docket ---------------------------------------------------------------
  showDocket() {
    this.screen = 'docket';
    cueLoop('murmur', false);
    const next = this.nextCase();
    let total = 0, stars = 0;
    for (const c of this.cases) { total += this.save.best[c.id] || 0; stars += this.save.stars[c.id] || 0; }
    const cards = this.cases.map((c, i) => {
      const locked = !this.unlocked(i);
      const best = this.save.best[c.id] || 0;
      const st = this.save.stars[c.id] || 0;
      const thr = locked ? '' : this.thresholdHTML(c);
      return `<button class="st-case${locked ? ' locked' : ''}${i === next ? ' next' : ''}" data-i="${i}"${locked ? ' aria-disabled="true"' : ''}>
        <div class="st-no"><span>No. ${c.no}</span>${locked ? '<span class="st-seal">SEALED</span>' : `<span class="st-stars">${starRow(st)}</span>`}</div>
        ${c.title ? `<span class="st-tag">${esc(c.title.toUpperCase())}</span> ` : ''}${i === next ? '<span class="st-tag nx">NEXT HEARING</span>' : ''}
        <div class="st-cap"><i>Claim of</i> ${esc(this.claimOf(c).replace(/^Claim of /, ''))}</div>
        <div class="st-meta">Exhibit ${c.exhibit} &middot; ${esc(c.place)} &middot; ${this.lineup(c)}${c.classAction ? ' &middot; class action' : ''}</div>
        ${locked ? (this.unlocked(i - 1) ? '<div class="st-claim">Establish damages in the case above to unseal this one.</div>' : '') : `<div class="st-claim">&ldquo;${esc(c.claim)}&rdquo;</div>
        <div class="st-best">${best ? `established ${usd(best)}` : 'not yet heard'}<span>${thr}</span></div>`}
      </button>`;
    }).join('');
    this.show(`<div class="st-col">
      <button class="st-back" id="st-title">&#9666; TITLE</button>
      <div class="st-court">${COURT.name.toUpperCase()} &middot; ${COURT.division.toUpperCase()} &middot; ${COURT.dept.toUpperCase()}</div>
      <div class="st-h1">${TITLE_HTML}</div>
      <div class="st-sub">THE DOCKET &middot; ${PROCEEDING.kind.toUpperCase()}</div>
      <div class="st-sum">${usd(total)} established &middot; ★ ${stars} of ${this.cases.length * 3}</div>
      ${cards}
      <div class="st-foot"><button class="st-btn dim sm" id="st-career">Career</button>
        <button class="st-btn dim sm" id="st-free">Free Play</button>${IN_APP ? '' : '<button class="st-btn dim sm" id="st-lab">Cat Lab</button>'}</div>
    </div>`);
    this.ov.querySelectorAll('.st-case').forEach((el) => {
      el.onclick = () => { const i = +el.dataset.i; if (this.unlocked(i)) this.showTestimony(i); };
    });
    this.ov.querySelector('#st-title').onclick = () => this.showSplash();
    this.ov.querySelector('#st-career').onclick = () => { location.href = 'career.html'; };
    this.ov.querySelector('#st-free').onclick = () => { location.href = 'index.html'; };
    { const lab = this.ov.querySelector('#st-lab'); if (lab) lab.onclick = () => { location.href = 'catlab.html'; }; }
    const nx = this.ov.querySelector('.st-case.next');
    if (nx && next > 1) nx.scrollIntoView({ block: 'center' });
  }

  // -- the hearing ---------------------------------------------------------------
  // Founder, 2026-12-22: "we should really have like one panel of type in
  // text and then the start criteria. A tap anywhere should advance to
  // full, showing the star targets etc. then we should get to the level by
  // time. If someone doesn't tap at all, it should type itself out, fade
  // up the metadata, and get to the level on its own. Basically, we're
  // boring our users." (2026-11-25 had already cut it from five taps to
  // two: "Too many taps.")
  //
  // So a hearing is ONE panel and needs no tap at all. Counsel's question
  // is simply there; the answer and the bench type themselves, one after
  // the other; the brief (what the evening is, the star targets, the
  // clock, the lineup) fades up under them; a bar runs out and the
  // flashback begins. A tap before the panel is full fills it; a tap on a
  // full panel begins at once.
  showTestimony(i) {
    this.ci = i;
    this.screen = 'testimony';
    const c = this.cases[i];
    const said = c.testimony.map(([who, text]) => ({ who, text: lettered(text, c) }));
    // a question the witness answers is set above the answer, not typed
    const q = said.length > 1 && said[0].who === 'counsel' && said[1].who === 'witness' ? said.shift() : null;
    const fresh = this.newKinds(c);
    const thr = this.thresholdHTML(c);
    const label = (who) => (who === 'witness' ? esc(c.witnessName) : SPEAKERS[who]);
    this.show(`<div class="st-wide st-hear" id="st-tap">
      <div class="st-bar"><div class="st-no">${PROCEEDING.parties[0].toUpperCase()} v. ${PROCEEDING.parties[1].toUpperCase()} &middot; No. ${c.no}<br><b>${esc(this.claimOf(c))}</b></div></div>
      <div class="st-stage"></div>
      <div class="st-dlg">${q ? `<div class="st-q"><b>${RECORD.counsel}</b>${esc(q.text)}</div>` : ''}
        ${said.map((l, k) => `<div class="st-turn${k ? ' later' : ''}"><div class="st-who ${l.who}">${label(l.who)}</div><div class="st-line"><span></span><span class="st-rest">${esc(l.text)}</span></div></div>`).join('')}
      </div>
      <div class="st-brief">
        <div class="st-br-t">${c.title ? esc(c.title) : 'The evening in question'}</div>
        <div class="st-br-d">${esc(c.when)} &middot; ${esc(c.time)} &middot; Exhibit ${c.exhibit}, ${esc(c.place)}</div>
        ${thr ? `<div class="st-br-s">${thr}</div>` : ''}
        <div class="st-br-m">three minutes &middot; ${this.lineup(c)}</div>
        ${fresh.map((k) => `<div class="st-fl-new"><b>NEW ON THE LINEUP</b>${esc(this.kindName(k))}<small>${esc(KIND_NOTES[k]?.does || '')}</small></div>`).join('')}
      </div>
      <div class="st-go"><i></i><span>TAP &#9656;</span></div>
    </div>`, true);
    cue('gavel'); // court is in session
    cueLoop('murmur', true);
    const court = buildCourt({ witness: c.witness, cats: c.cats, exhibit: c.exhibit });
    this.ov.querySelector('.st-stage').appendChild(court.el);
    const panel = this.ov.querySelector('#st-tap');
    const turns = [...panel.querySelectorAll('.st-turn')];
    const bar = panel.querySelector('.st-go i'), hint = panel.querySelector('.st-go span');
    // the whole line is laid out from the start (the untyped part is
    // there, unseen), so nothing on the panel moves as it types
    const put = (k, n) => {
      const [done, rest] = turns[k].querySelectorAll('.st-line span');
      done.textContent = said[k].text.slice(0, n);
      rest.textContent = said[k].text.slice(n);
    };
    let typing = null, full = false, wait = null;
    const stop = () => { clearInterval(typing); clearTimeout(wait); typing = wait = null; };
    const begin = () => { if (this.screen === 'testimony') { stop(); this.flashback(); } };
    // the panel, whole: every line, the brief, and a bar that runs out
    const fill = (holdMs) => {
      if (full) return;
      full = true;
      stop();
      said.forEach((l, k) => { turns[k].classList.remove('later'); put(k, l.text.length); });
      court.speak(said[said.length - 1].who, false);
      court.nudge(said.length - 1, said.length);
      panel.classList.add('full');
      hint.innerHTML = 'TAP TO BEGIN &#9656;';
      // a new kind of cat on the lineup is a line more to read
      const ms = Math.round((holdMs + fresh.length * 1600) * this.pace);
      bar.style.transition = `transform ${ms}ms linear`;
      void bar.offsetWidth;
      bar.style.transform = 'scaleX(1)';
      wait = setTimeout(begin, ms);
    };
    const type = (k) => {
      if (k >= said.length) return fill(HEAR.hold);
      const l = said[k];
      turns[k].classList.remove('later');
      court.speak(l.who);
      court.nudge(k, said.length);
      let n = 0;
      typing = setInterval(() => {
        n += HEAR.step;
        if (n % (HEAR.step * 5) === 0) cue('steno'); // the reporter keeps up
        put(k, Math.min(n, l.text.length));
        if (n < l.text.length) return;
        clearInterval(typing);
        typing = null;
        court.speak(l.who, false);
        wait = setTimeout(() => type(k + 1), HEAR.gap * this.pace);
      }, HEAR.tick * this.pace);
    };
    // counsel is seen to ask before the witness is seen to answer
    if (q) { court.speak('counsel'); wait = setTimeout(() => type(0), HEAR.ask * this.pace); }
    else type(0);
    // a tap fills the panel (with longer to read what just appeared than a
    // watcher needs); a tap on a full panel begins
    this.advance = () => { if (this.screen !== 'testimony') return; if (full) begin(); else fill(HEAR.holdTapped); };
    panel.onclick = this.advance;
    this.stopTestimony = stop;
  }

  // -- the flashback --------------------------------------------------------------
  // A title card covers the cut: the room is rebuilt behind it (a hitch on
  // a phone, hidden here), then the card dissolves into the evening. The
  // cut is a caption and a dissolve and assumes nothing about what is
  // under it — the room alone in the dark, or staged as a model on the
  // evidence table (the presentation hook below).
  flashback() {
    if (this.stopTestimony) this.stopTestimony();
    cueLoop('murmur', false);
    cue('page');
    this.screen = 'flashback';
    const c = this.cases[this.ci];
    this.splashBuilt = true; // a live title after this must build its own room again
    this.resetRun();
    if (this.flash) this.flash.remove();
    const card = document.createElement('div');
    card.id = 'st-flash';
    this.flash = card;
    const thr = this.thresholdHTML(c);
    // the hearing's brief has already said all of this; the card is the
    // cut, and repeats only what a player wants in mind as the run opens
    card.innerHTML = `<div class="st-fl-in">
      <div class="st-fl-k">${esc(c.witnessName)} RECALLS</div>
      <div class="st-fl-t">${c.title ? esc(c.title) : 'The evening in question'}</div>
      <div class="st-fl-d">${esc(c.when)} &middot; ${esc(c.time)}</div>
      <div class="st-fl-rule"></div>
      <div class="st-fl-s">${thr ? `${thr}<br>` : ''}three minutes &middot; ${this.lineup(c)}</div>
    </div>`;
    document.body.appendChild(card);
    void card.offsetWidth;
    card.classList.add('in');
    setTimeout(() => {
      if (this.flash !== card || this.screen !== 'flashback') return;
      this.ov.style.display = 'none';
      this.shell.load(c.room, c.cast || c.cats);
      // HOOK (presentation), start of a flashback: how the level is staged
      // — e.g. the room as a scale model on the evidence table, tagged
      // with this case's exhibit letter. A no-op until main.js passes a
      // `presentation` function in the api; endFraming() is the restore.
      this.api.presentation?.({ backdrop: 'court', exhibit: c.exhibit });
      this.frozen = false; // the room builds and draws behind the card
      this.framesUp = 0;
      this.flashAt = performance.now();
    }, 480);
  }

  resetRun() {
    this.dollars = 0;
    this.shown = 0;
    this.cursor = 0;
    this.base = 0;
    this.exhibits = new Map(); // exhibit id -> { id, name, letter, dollars, causes }
    this.other = new Map(); // heading key -> { dollars, recs:Set, events }
    for (const chip of this.calls.values()) chip.el.remove();
    this.calls.clear();
  }

  beginRun() {
    const c = this.cases[this.ci], d = this.api.damages;
    const fresh = this.newKinds(c);
    if (fresh.length) { this.save.kinds = [...(this.save.kinds || []), ...fresh]; this.persist(); }
    this.inventories.set(c.id, d.inventory());
    // anything a wandering cat did while the card was up is not on the record
    this.cursor = d.count();
    this.base = d.total();
    this.screen = 'run';
    this.lastRun = null;
    this.api.record?.go();
    this.shell.go();
    const card = this.flash;
    card.classList.add('out');
    setTimeout(() => { card.remove(); if (this.flash === card) this.flash = null; }, 1300);
    const [, mon, day] = c.when.match(/, (\w{3})\w* (\d+)/) || [];
    this.frameEl.innerHTML = `FLASHBACK<br>EXHIBIT ${c.exhibit}<br><b>${mon ? `${mon.toUpperCase()} ${day} · ` : ''}${esc(c.time.toUpperCase())}</b>`;
    this.frameEl.style.display = 'block';
  }

  endFraming() {
    // HOOK (presentation), end of a flashback: back to the plain staging
    this.api.presentation?.(null);
    this.frameEl.style.display = 'none';
    for (const chip of this.calls.values()) chip.el.remove();
    this.calls.clear();
    if (this.flash) { this.flash.remove(); this.flash = null; }
  }

  // -- feeds from main.js ---------------------------------------------------------
  event() {} // story reads the ledger, not the score events

  hudScore(dtMs) {
    const gap = this.dollars - this.shown;
    this.shown = Math.abs(gap) < 1 ? this.dollars : this.shown + gap * (1 - Math.exp(-dtMs / 160));
    // called every frame: only format when the figure moved
    const whole = Math.round(this.shown);
    if (whole !== this.hudWhole) { this.hudWhole = whole; this.hudText = usd(whole); }
    return this.hudText;
  }

  // main.js holds the sim while the pause menu is up
  get held() { return this.shell.state === 'paused'; }

  frame(dtMs) {
    if (this.screen === 'splash') return this.splashFrame();
    if (this.screen === 'flashback' && !this.frozen) {
      // hold the card until the room has had frames to build its meshes
      this.framesUp += 1;
      const hold = this.cardMs;
      if (this.framesUp >= 3 && performance.now() - this.flashAt > hold) this.beginRun();
      return;
    }
    if (this.shell.state !== 'run') return;
    const d = this.api.damages;
    const rows = d.rows(this.cursor);
    if (rows.length) {
      this.cursor += rows.length;
      for (const row of rows) this.file(row);
      this.dollars = d.total() - this.base;
    }
    this.shell.tick(dtMs); // calls showStatement when the clock runs out
  }

  // one ledger row onto the claim form
  file(row) {
    const key = heading(row);
    if (row.exhibit && !SERVICES[key]) {
      let ex = this.exhibits.get(row.exhibit);
      if (!ex) {
        // the room is Exhibit C; the things in it are C-1, C-2 ... in the order they are damaged
        ex = { id: row.exhibit, name: row.name, letter: `${this.cases[this.ci].exhibit}-${this.exhibits.size + 1}`, dollars: 0, causes: {}, price: this.api.damages.exhibitPrice(row.exhibit) };
        this.exhibits.set(row.exhibit, ex);
      }
      ex.dollars += row.dollars;
      ex.causes[row.cause] = (ex.causes[row.cause] || 0) + 1;
      this.callOut(ex);
      return;
    }
    let h = this.other.get(key);
    if (!h) { h = { dollars: 0, recs: new Set(), events: 0 }; this.other.set(key, h); }
    h.dollars += row.dollars;
    h.recs.add(row.rec);
    h.events += 1;
  }

  // "EXHIBIT D-3 · Grandfather clock, eight-day movement · $816", small, in
  // the corner (founder's standing rule: nothing covers the view). One
  // chip per exhibit while it is live, so a shelf of bottles going over is
  // one line counting up, not forty.
  callOut(ex) {
    let chip = this.calls.get(ex.id);
    if (!chip) {
      if (this.calls.size >= 3) {
        const [oldId, old] = this.calls.entries().next().value;
        clearTimeout(old.timer);
        old.el.remove();
        this.calls.delete(oldId);
      }
      const el = document.createElement('div');
      el.className = 'st-call';
      el.innerHTML = `<div class="k"><span>EXHIBIT ${ex.letter}</span><b></b></div><div class="n">${esc(ex.name)} <small></small></div>`;
      this.callsEl.appendChild(el);
      void el.offsetWidth;
      el.classList.add('in');
      chip = { el, amt: el.querySelector('b'), list: el.querySelector('small'), timer: 0 };
      cue('register');
      this.calls.set(ex.id, chip);
    }
    chip.amt.textContent = usd(ex.dollars);
    // a nudged television claims a sliver of its price, and "$18" beside
    // "Television" reads as an $18 television (founder: "values of things
    // are sometimes low"): the chip says what the thing lists at, and says
    // so when the whole of it has been claimed
    // (several of the same thing share an exhibit: three perfume bottles)
    const qty = ex.price > 0 ? Math.max(1, Math.ceil(ex.dollars / ex.price - 0.02)) : 1;
    const total = ex.price > 0 && ex.dollars >= ex.price * qty - 0.5;
    chip.el.classList.toggle('total', total);
    chip.list.textContent = total ? `TOTAL LOSS${qty > 1 ? ` ×${qty}` : ''}` : ex.price > 0 ? `list ${usd(ex.price)}${qty > 1 ? ' each' : ''}` : '';
    clearTimeout(chip.timer);
    chip.timer = setTimeout(() => {
      chip.el.classList.remove('in');
      setTimeout(() => { chip.el.remove(); if (this.calls.get(ex.id) === chip) this.calls.delete(ex.id); }, 300);
    }, 3200);
  }

  // -- the statement of damages -----------------------------------------------------
  showStatement() {
    const c = this.cases[this.ci];
    this.screen = 'statement';
    this.endFraming();
    this.shell.timerEl.textContent = '';
    const total = this.dollars;
    // the evening as the sim saw it: what a board would re-simulate
    // (ADR-0003). A promise of a file, or of null.
    this.lastRun = this.api.record?.end({ mode: 'story', case: c.id, dollars: Math.round(total) }) ?? null;
    const thr = this.thresholds(c);
    const stars = this.starsFor(c, total);
    const prevBest = this.save.best[c.id] || 0, prevStars = this.save.stars[c.id] || 0;
    const tries = this.save.tries[c.id] || 0;
    this.save.best[c.id] = Math.max(prevBest, Math.round(total));
    this.save.stars[c.id] = Math.max(prevStars, stars);
    this.save.tries[c.id] = tries + 1;
    this.persist();
    const nextCase = this.cases[this.ci + 1];
    const opened = nextCase && stars >= 1 && prevStars < 1;

    // Schedule 1: named exhibits, in the order they were damaged. A long
    // evening keeps its dozen largest and rolls the rest into one line.
    let named = [...this.exhibits.values()];
    let rest = null;
    if (named.length > 14) {
      const keep = new Set([...named].sort((a, b) => b.dollars - a.dollars).slice(0, 12).map((e) => e.id));
      const cut = named.filter((e) => !keep.has(e.id));
      rest = { n: cut.length, dollars: cut.reduce((s, e) => s + e.dollars, 0) };
      named = named.filter((e) => keep.has(e.id));
    }
    // the form's total is the sum of its printed lines, to the cent (the
    // sim's own total is whole dollars; a claim form has to add up)
    let delay = 0, formCents = 0;
    const beats = []; // when each line inks in: the adding machine keeps time
    const row = (l, d, small, a) => {
      formCents += Math.round(a * 100);
      beats.push(delay + 70);
      return `<div class="st-row" style="animation-delay:${(delay += 70)}ms"><span class="l">${l}</span><span class="d">${d}${small ? `<small>${small}</small>` : ''}</span><span class="a">${cents(a)}</span></div>`;
    };
    const schedA = named.map((e) => {
      // several of the same thing (three perfume bottles) share an exhibit:
      // more than one list price claimed means more than one of them
      const qty = e.price > 0 ? Math.max(1, Math.ceil(e.dollars / e.price - 0.02)) : 1;
      const totalLoss = e.price > 0 && e.dollars >= e.price * qty - 0.5;
      // a total loss prints the list price: the sim splits a compound's
      // price across its pieces in f32, and the pieces add back a cent off
      return row(e.letter, `${esc(e.name)}${qty > 1 ? ` &times;${qty}` : ''}`,
        `${causeText(e.causes)}${totalLoss ? ' &mdash; a total loss' : ` &middot; list ${cents(e.price)}`}`, totalLoss ? e.price * qty : e.dollars);
    }).join('') + (rest ? row('&hellip;', `Further named exhibits (${rest.n})`, 'itemized in the record', rest.dollars) : '');
    const keys = ORDER.filter((k) => this.other.has(k));
    const line = (k) => {
      const h = this.other.get(k), sv = SERVICES[k];
      const n = sv ? h.events : h.recs.size;
      const unit = sv ? sv[n === 1 ? 0 : 1] : n === 1 ? 'item' : 'items';
      return row('', HEADINGS[k], `${n} ${unit}`, h.dollars);
    };
    const schedB = keys.filter((k) => !SERVICES[k]).map(line).join('');
    const schedC = keys.filter((k) => SERVICES[k]).map(line).join('');
    const nothing = !schedA && !schedB && !schedC;
    const ruling = lettered(!thr ? EMPTY_ROOM : stars ? c.ruling[stars - 1] : NO_STARS[tries % NO_STARS.length], c);
    const day = c.when;
    this.show(`<div class="st-stmt">
      <div class="st-scroll"><div class="st-paper">
        <div class="st-p-top"><span>${COURT.name.toUpperCase()} &middot; ${COURT.division.toUpperCase()}</span><span>No. ${c.no}</span></div>
        <div class="st-p-cap">${TITLE_HTML}</div>
        <div class="st-p-in">${esc(this.claimOf(c))}</div>
        <h2>STATEMENT OF DAMAGES</h2>
        <div class="st-p-re">Exhibit ${c.exhibit}: ${esc(c.place.replace(/^The /, 'the '))}, ${esc(c.address)} &middot; ${esc(day)}</div>
        ${nothing ? '<div class="st-none">No damages were established on this record.</div>' : ''}
        ${schedA ? `<div class="st-p-sec">SCHEDULE 1 &middot; NAMED EXHIBITS</div>${schedA}` : ''}
        ${schedB ? `<div class="st-p-sec">SCHEDULE 2 &middot; OTHER PROPERTY</div>${schedB}` : ''}
        ${schedC ? `<div class="st-p-sec">SCHEDULE 3 &middot; SERVICES</div>${schedC}` : ''}
        <div class="st-p-end"></div>
        <div class="st-foot2">
          <div class="st-total" style="animation-delay:${(delay += 160)}ms"><span>TOTAL DAMAGES ESTABLISHED</span><b>${cents(formCents / 100)}</b></div>
          <div class="st-filed"><span class="st-stamp${stars && thr ? '' : ' no'}" style="animation-delay:${(delay += 320)}ms">${!thr ? 'TAKEN AS HEARD' : stars ? 'ESTABLISHED' : 'NOT ESTABLISHED'}</span>
            <span>Entered in open court<br>${COURT.dept} &middot; the Clerk</span></div>
        </div>
      </div></div>
      <div class="st-verdict">
        <div class="st-v-stars">${[0, 1, 2].map((k) => `<i${k < stars ? ` class="on" style="animation-delay:${delay + 260 + k * 240}ms"` : ''}>★</i>`).join('')}</div>
        <div class="st-v-thr">${this.thresholdHTML(c)}</div>
        <div class="st-v-new">${total > prevBest && prevBest > 0 ? 'A NEW HIGH FOR THIS CASE' : prevBest > total ? `BEST ON RECORD ${usd(prevBest)}` : ''}${opened ? `${total > prevBest && prevBest > 0 ? ' · ' : ''}NEXT CASE UNSEALED` : ''}</div>
        <div class="st-v-judge" style="animation-delay:${delay + 900}ms"><div class="st-who court">${SPEAKERS.court}</div><div class="st-line">${esc(ruling)}</div></div>
        <div class="st-v-btns">
          <button class="st-btn${stars && nextCase ? ' dim' : ''}" id="st-again">Play it again</button>
          ${nextCase && this.unlocked(this.ci + 1) ? '<button class="st-btn" id="st-next">Next case &#9656;</button>' : ''}
          <button class="st-btn dim" id="st-docket">Docket</button>
        </div>
        ${boardUrl() ? '<div class="st-rec" id="st-rec"></div>' : ''}
      </div>
    </div>`, true);
    if (boardUrl()) this.showRecord(c, Math.round(total));
    // back in court: a double rap, the form, the adding machine down the
    // lines, the stamp as the stars land
    cue('gavel2');
    cue('page');
    for (const t of beats.slice(0, 24)) this.later(t, () => cue('tick'));
    this.later(delay, () => cue('stamp'));
    this.ov.querySelector('#st-again').onclick = () => this.flashback(); // the testimony was heard already
    this.ov.querySelector('#st-docket').onclick = () => this.showDocket();
    const nx = this.ov.querySelector('#st-next');
    if (nx) nx.onclick = () => this.showTestimony(this.ci + 1);
  }

  // The record: this case's board under the statement, and a way onto
  // it. Three letters, no account. What is sent is the run itself, and
  // the figure listed is the board's own after it has played the run
  // back (ADR-0003); nothing here decides anything.
  async showRecord(c, dollars) {
    const el = this.ov.querySelector('#st-rec');
    if (!el) return;
    const here = () => this.screen === 'statement' && el.isConnected;
    const file = await this.lastRun;
    let mine = null; // the row this device just made
    const draw = async (msg = '') => {
      const b = await fetchBoard(c.id);
      if (!here()) return;
      const rows = (b.rows || []).map((r) => `<div class="st-rec-row${mine && r.id === mine.id ? ' me' : ''}"><span class="n">${r.rank}</span><span class="i">${esc(r.initials)}</span><span class="d">${usd(r.dollars)}</span></div>`).join('');
      const off = b.status === 'unreachable' || b.status === 'slow-down';
      el.innerHTML = `<div class="st-rec-h">${groupCode() ? 'THE RECORD &middot; A PRIVATE BOARD' : 'THE RECORD'} &middot; ${esc(c.place.toUpperCase())}</div>
        ${off ? '' : rows || '<div class="st-rec-msg">Nothing entered yet.</div>'}
        ${file && !mine && dollars > 0 && !off ? `<div class="st-rec-in"><input id="st-rec-i" maxlength="3" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Three initials" value="${esc(savedInitials())}"><button class="st-btn sm" id="st-rec-go">Enter ${usd(dollars)}</button></div>` : ''}
        <div class="st-rec-msg">${off ? 'The Clerk&rsquo;s office is closed. The record will keep.' : msg}</div>`;
      const go = el.querySelector('#st-rec-go'), inp = el.querySelector('#st-rec-i');
      if (!go) return;
      go.onclick = async () => {
        const initials = inp.value.toUpperCase();
        if (!/^[A-Z0-9]{3}$/.test(initials)) { el.querySelector('.st-rec-msg').textContent = 'Three letters, for the record.'; return; }
        go.disabled = true;
        inp.disabled = true;
        el.querySelector('.st-rec-msg').textContent = 'The Clerk is reviewing the evening…';
        const r = await submitRun(file, initials);
        if (!here()) return;
        if (r.status === 'listed') { mine = r; return draw(`Entered. No. ${r.rank} on the record.`); }
        draw(RECORD_SAYS[r.reason] || RECORD_SAYS[r.status] || 'Not entered.');
      };
    };
    draw();
  }

  // test hook: fast-forward the clock
  skip(seconds) { this.shell.skip(seconds); }
}

// what the Clerk says when a run is not entered (the board's verdicts, board/board.mjs)
const RECORD_SAYS = {
  'not-a-best': 'Your earlier evening stands. It was worse for the claimant.',
  'below-the-board': 'Noted, but not among the evenings the record keeps.',
  'already-listed': 'That evening is already on the record.',
  initials: 'The Clerk declines to enter those three letters.',
  'other-sim': 'The record is being kept for a newer edition of the premises. Reload and try again.',
  'no-sim-id': 'This copy of the game cannot sign its evenings.',
  diverged: 'The Clerk played it back and got a different evening. Not entered.',
  busy: 'The Clerk has a line. Try again in a moment.',
  'slow-down': 'One at a time. Try again in a moment.',
  unreachable: 'The Clerk’s office is closed. The record will keep.',
};
