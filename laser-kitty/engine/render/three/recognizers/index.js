// recognizers/index.js — the registry. A recognizer is a small module:
// { name, ports, match(row) -> bool, build(row, kit, room) -> { parts,
// glows?, light?, anim?, grow?, emitter? } }. `ports` is the id of the
// main.js meshFor branch it was moved from (chain.js lists them in the old
// chain's order), and the registry checks recognizers in that order, so a
// body the shipping viewer decorated one way is not claimed by a later,
// broader signature. Porting a branch = one module + one line here; the
// audit (scripts/engine/audit.mjs) says which bodies of which rooms still
// fall through.
import { CHAIN } from './chain.js?v=k78';
import spark from './spark.js?v=k78';
import paint from './paint.js?v=k78';
import { tv, flatscreen } from './tv.js?v=k78';
import chandelier from './chandelier.js?v=k78';
import { fridgeDoor, cabinetDoor } from './doors.js?v=k78';
import { steelPot, mug, plate } from './kitchenware.js?v=k78';
import cardboard from './cardboard.js?v=k78';
import { floorLampShade, tableLamp } from './lamps.js?v=k78';
import neon from './neon.js?v=k78';
import windowR from './window.js?v=k78';
import fixture from './fixtures.js?v=k78';
import bottle from './bottle.js?v=k78';
import { droplet, dribble } from './drips.js?v=k78';
import { martini } from './barware.js?v=k78';
import { speaker, stereo } from './hifi.js?v=k78';
import { blindRail, blindSlat } from './blinds.js?v=k78';
import { planterPiece, dirtClod, standingPlant } from './plants.js?v=k78';
import { trayTop, trayLegs } from './tvtray.js?v=k78';
import { snowGlobe, mobilePhone } from './smalls.js?v=k78';

const ORD = new Map(CHAIN.map((id, k) => [id, k]));
const RECOGNIZERS = [];
export function register(r) {
  // a recognizer for a branch the chain no longer has would sort nowhere:
  // it is kept (last) so the room still draws, and the audit reports it
  r.order = ORD.has(r.ports) ? ORD.get(r.ports) : CHAIN.length;
  RECOGNIZERS.push(r);
  RECOGNIZERS.sort((x, y) => x.order - y.order);
}
for (const r of [spark, droplet, dribble, paint, martini, speaker, tv, chandelier, stereo, flatscreen, fridgeDoor, cabinetDoor, steelPot, cardboard, bottle,
  neon, windowR, blindRail, blindSlat, fixture, floorLampShade, tableLamp, planterPiece, dirtClod, snowGlobe, standingPlant, trayTop, trayLegs, mobilePhone, mug, plate]) register(r);

/** the first recognizer (in main.js chain order) that claims this row */
export function recognize(row) {
  for (const r of RECOGNIZERS) if (r.match(row)) return r;
  return null;
}
export const recognizers = () => RECOGNIZERS.map((r) => ({ name: r.name, ports: r.ports, known: ORD.has(r.ports) }));
