// The game's side of the leaderboard (ADR-0003): send a finished run to
// the board, read a case's board back. The board is a separate service
// (board/ in the repo) that re-simulates what it is sent, so nothing here
// is trusted and nothing here needs to be clever.
//
// There is no board yet: BOARD_URL is null until one has a home, and
// while it is null the game shows no trace of any of this.
export const BOARD_URL = null;

// A developer's own board, on their own machine: ?board=http://localhost:8787
// Only a local address is taken from the page's address; a link cannot
// point somebody's game at a stranger's server.
function localOverride() {
  try {
    const v = new URLSearchParams(location.search).get('board');
    if (!v) return null;
    const u = new URL(v);
    return /^(localhost|127\.0\.0\.1)$/.test(u.hostname) ? u.origin : null;
  } catch { return null; }
}

export const boardUrl = () => localOverride() || BOARD_URL;

// which private board this page was opened for, if any (?g=<code>)
export const groupCode = () => {
  const v = new URLSearchParams(location.search).get('g');
  return v && /^[A-Za-z0-9_-]{6,32}$/.test(v) ? v : null;
};

// Who this device is, to the board: a random word it makes up once. It
// names nobody; clearing site data makes a new one. A board uses it to
// keep one line a case per device and to slow a noisy one down.
export function deviceId() {
  try {
    let id = localStorage.getItem('lk-device');
    if (!id || !/^[A-Za-z0-9_-]{16,64}$/.test(id)) {
      const b = crypto.getRandomValues(new Uint8Array(16));
      id = btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      localStorage.setItem('lk-device', id);
    }
    return id;
  } catch { return null; }
}

export const savedInitials = () => { try { return localStorage.getItem('lk-initials') || ''; } catch { return ''; } };

async function call(path, opts) {
  const base = boardUrl();
  if (!base) return { status: 'no-board' };
  try {
    const ctl = new AbortController();
    // a run can wait its turn for the verifier, and the showroom takes it fifteen seconds
    const timer = setTimeout(() => ctl.abort(), 120000);
    const res = await fetch(base + path, { ...opts, signal: ctl.signal });
    clearTimeout(timer);
    if (res.status === 429) return { status: 'slow-down' };
    return await res.json();
  } catch { return { status: 'unreachable' }; }
}

// bytes: the run file (replay.js). Answers the board's own verdict:
// { status: listed | not-listed | rejected | busy | slow-down | unreachable, ... }
export async function submitRun(bytes, initials) {
  const device = deviceId();
  if (!device) return { status: 'unreachable' };
  try { localStorage.setItem('lk-initials', initials); } catch {}
  const q = new URLSearchParams({ initials, device });
  const g = groupCode();
  if (g) q.set('group', g);
  return call(`/v1/runs?${q}`, { method: 'POST', body: bytes, headers: { 'content-type': 'application/octet-stream' } });
}

// { rows: [{ rank, initials, dollars, id }], ... } or { status }
export function fetchBoard(caseId, limit = 5) {
  const q = new URLSearchParams({ limit: String(limit) });
  const g = groupCode();
  if (g) q.set('group', g);
  return call(`/v1/boards/${encodeURIComponent(caseId)}?${q}`);
}
