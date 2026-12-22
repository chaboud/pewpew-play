// nav.js — the hamburger every page shares (founder: "add the hamburger
// to the playground and other pages so we can access them from the main
// menu and get back to it"). One button, one overlay, a link per page.
// The game modes (Story, Career) bring their own ☰ (pause menu) and skip
// this one. play.html is the front door: story mode's docket.
const LINKS = [
  ['Laser v. Kitty (main menu)', 'play.html'],
  ['Career', 'career.html'],
  ['Free Play', 'index.html'],
  ['Cat Lab', 'catlab.html'],
  ['Credits', 'credits.html'],
];
// THE TWO ENGINES, SIDE BY SIDE (founder, 2026-12-22: "Let's have parallel
// engine links so a user can go back and forth to try the different
// engines."). A is the shipping viewer (main.js, index.html); B is our own
// render engine (engine/, engine.html), a preview that is not at parity
// (wiki/research/render-engine.md). Each page links to the other one at
// the same place: the same query (so ?story=1 and ?fps=1 carry over) plus
// whatever the caller adds (the case being heard, Free Play's room).
// Nothing is carried but the address: a run in progress starts again.
export function engineSwitch(extra = {}) {
  const onB = /(^|\/)engine\.html$/.test(location.pathname);
  const q = new URLSearchParams(location.search);
  for (const [k, v] of Object.entries(extra)) { if (v == null) q.delete(k); else q.set(k, String(v)); }
  const qs = q.toString();
  return { here: onB ? 'B' : 'A', there: onB ? 'A' : 'B', href: `${onB ? 'index.html' : 'engine.html'}${qs ? `?${qs}` : ''}` };
}
// inside the native shells the workshop pages are not in the app
const IN_APP = !!globalThis.Capacitor?.isNativePlatform?.();
// `place`: () => what to add to the other engine's address (Free Play's room and cats)
export function mountNav({ left = '10px', right = null, top = null, place = null } = {}) {
  const style = document.createElement('style');
  style.textContent = `
#nav-btn { position: fixed; z-index: 30; width: 44px; height: 44px; border-radius: 10px;
  border: 1px solid #3a3644; background: rgba(30,27,38,0.85); color: #cfd4e6; font: 700 20px system-ui, sans-serif; }
#nav-ov { position: fixed; inset: 0; z-index: 60; display: none; align-items: center; justify-content: center;
  flex-direction: column; gap: 10px; background: rgba(14,12,20,0.88); }
#nav-ov.open { display: flex; }
#nav-ov a, #nav-ov button { width: min(280px, 80vw); padding: 12px; border-radius: 10px; text-align: center;
  border: 1px solid #53c8d8; background: rgba(40,80,90,0.5); color: #bff2fa; font: 700 15px system-ui, sans-serif; text-decoration: none; }
#nav-ov .cur { border-color: #3a3644; color: #8a8798; background: rgba(30,27,38,0.8); }`;
  document.head.appendChild(style);
  const btn = document.createElement('button');
  btn.id = 'nav-btn';
  btn.innerHTML = '&#9776;';
  btn.style.top = top || 'calc(env(safe-area-inset-top, 8px) + 4px)';
  if (right) btn.style.right = right; else btn.style.left = left;
  const ov = document.createElement('div');
  ov.id = 'nav-ov';
  const here = location.pathname.split('/').pop() || 'index.html';
  const sw = engineSwitch();
  ov.innerHTML = (IN_APP ? '' : `<a href="${sw.href}" id="nav-eng">Engine ${sw.here} &middot; switch to ${sw.there} &#9656;</a>`) +
    LINKS.filter(([, h]) => h !== 'engine.html' && (!IN_APP || h !== 'catlab.html')).map(([n, h]) => `<a href="${h}" class="${h === here ? 'cur' : ''}">${n}</a>`).join('') +
    '<button id="nav-close">Back</button>';
  document.body.appendChild(btn);
  document.body.appendChild(ov);
  btn.onclick = () => {
    // the other engine, at this room: read when the menu opens, not when the page did
    const eng = ov.querySelector('#nav-eng');
    if (eng && place) eng.href = engineSwitch(place()).href;
    ov.classList.add('open');
  };
  ov.querySelector('#nav-close').onclick = () => ov.classList.remove('open');
}
