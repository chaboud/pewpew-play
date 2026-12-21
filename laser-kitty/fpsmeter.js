// fpsmeter.js — `?fps=1` on any viewer page puts one line of frame timing
// on screen. It exists because a headless sandbox renders in software: it
// can count what a frame asks for, but only a phone can say how long the
// phone takes. The same file measures both viewers (the shipping one and
// the engine), so two numbers read off the same phone are comparable.
//
// A classic script, loaded before the page's module: it wraps
// requestAnimationFrame, so neither viewer's loop is edited and neither
// can measure itself differently from the other.
//
//   fps      frames delivered per second, over the last ~2 s
//   frame    median time between frames; "worst" is the 95th percentile
//   script   median time spent inside the page's own frame callbacks
//
// Reading it: script well under frame means the page's JavaScript is idle
// most of the frame and the wait is the GPU (or a browser frame cap, which
// shows as a steady 33 ms on both viewers); script close to frame means the
// JavaScript is the limit.
(() => {
  if (!/[?&]fps=1\b/.test(location.search)) return;
  const raf = window.requestAnimationFrame.bind(window);
  const N = 120;
  const gaps = [], work = [];
  let stamp = -1, spent = 0;
  window.requestAnimationFrame = (cb) => raf((t) => {
    // every callback of one frame shares a timestamp: sum them as one frame
    if (t !== stamp) {
      if (stamp >= 0) {
        gaps.push(t - stamp);
        work.push(spent);
        if (gaps.length > N) { gaps.shift(); work.shift(); }
      }
      stamp = t;
      spent = 0;
    }
    const t0 = performance.now();
    try { cb(t); } finally { spent += performance.now() - t0; }
  });
  const at = (a, q) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(s.length * q))] : 0; };
  const who = /engine\.html/.test(location.pathname) ? 'engine' : 'shipping';
  let el = null;
  setInterval(() => {
    if (!document.body || gaps.length < 10) return;
    if (!el) {
      el = document.createElement('div');
      el.id = 'fpsmeter';
      el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 4px);z-index:99999;pointer-events:none;white-space:pre;text-align:center;font:600 11px/1.5 ui-monospace,Menlo,Consolas,monospace;color:#fff;background:rgba(0,0,0,.72);padding:2px 8px;border-radius:6px';
      document.body.appendChild(el);
    }
    const mean = gaps.reduce((s, v) => s + v, 0) / gaps.length;
    const cv = document.querySelector('canvas');
    el.textContent = `${who} · ${(1000 / mean).toFixed(0)} fps${cv ? ` · ${cv.width}×${cv.height}` : ''}\nframe ${at(gaps, 0.5).toFixed(1)} ms (worst ${at(gaps, 0.95).toFixed(0)}) · script ${at(work, 0.5).toFixed(1)} ms`;
  }, 500);
})();
