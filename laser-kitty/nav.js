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
// THE TWO ENGINES. A is the shipping viewer (main.js, index.html); B is
// our own render engine (engine/, engine.html), a preview that is not at
// parity (wiki/research/render-engine.md). Which one a player is on is a
// SETTING (founder, 2026-12-24: "Make the engine toggle a setting in our
// setting menu"; two days earlier: "parallel engine links so a user can
// go back and forth to try the different engines"): one row at the top of
// the settings panel on both, mountEngineSetting below. Picking the other
// one reopens the game there AT THE SAME PLACE: the same query (so
// ?story=1 and ?fps=1 carry over) plus whatever the caller's `place` adds
// (the case being heard, Free Play's room). Nothing is carried but the
// address: a run in progress starts again.
//
// The pick is remembered (lk-settings.engine) and the front doors honour
// it (play.html, story.html, career.html). An address that names an
// engine's own page always gets that engine, whatever was picked.
export function engineSwitch(extra = {}) {
  const onB = /(^|\/)engine\.html$/.test(location.pathname);
  const q = new URLSearchParams(location.search);
  for (const [k, v] of Object.entries(extra)) { if (v == null) q.delete(k); else q.set(k, String(v)); }
  const qs = q.toString();
  return { here: onB ? 'B' : 'A', there: onB ? 'A' : 'B', href: `${onB ? 'index.html' : 'engine.html'}${qs ? `?${qs}` : ''}` };
}
// One row for a settings panel: "Engine", A or B. The row shows the engine
// this page IS. `place`: () => what to add to the other engine's address.
// This is the one key the engine's page writes to the shipping viewer's
// save, and it writes only that key. Not offered inside the native apps.
const SETTINGS_KEY = 'lk-settings';
export function mountEngineSetting(panel, place = null) {
  if (IN_APP || !panel) return;
  const here = engineSwitch().here;
  const box = document.createElement('div');
  box.id = 's-engine-row';
  box.innerHTML = `<label for="s-engine">Engine</label>
    <div class="row"><select id="s-engine" style="flex:1;background:#241f31;color:#cfd4e6;border:1px solid #3a3644;border-radius:6px;padding:4px;">
      <option value="A">A &middot; classic</option>
      <option value="B">B &middot; new (preview, no sound yet)</option>
    </select></div>
    <div class="note" style="margin:4px 0 6px">Switching reopens the game on the other engine, here. A run in progress starts again.</div>`;
  const h = panel.querySelector('h3');
  if (h) h.after(box); else panel.prepend(box);
  const sel = box.querySelector('#s-engine');
  sel.value = here;
  sel.addEventListener('change', () => {
    if (sel.value === here) return;
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      saved.engine = sel.value;
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(saved));
    } catch {}
    location.href = engineSwitch(place ? place() : {}).href;
  });
}
// inside the native shells the workshop pages are not in the app
const IN_APP = !!globalThis.Capacitor?.isNativePlatform?.();
export function mountNav({ left = '10px', right = null, top = null } = {}) {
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
  ov.innerHTML = LINKS.filter(([, h]) => !IN_APP || h !== 'catlab.html').map(([n, h]) => `<a href="${h}" class="${h === here ? 'cur' : ''}">${n}</a>`).join('') +
    '<button id="nav-close">Back</button>';
  document.body.appendChild(btn);
  document.body.appendChild(ov);
  btn.onclick = () => ov.classList.add('open');
  ov.querySelector('#nav-close').onclick = () => ov.classList.remove('open');
}
