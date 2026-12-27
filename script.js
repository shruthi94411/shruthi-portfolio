// Progressive enhancement only: the page is complete without this file.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  $('#year').textContent = new Date().getFullYear();

  /* ---------- sound: synthesised in the browser, no audio files ----------
     Browsers keep sound off until the visitor first clicks, taps or types,
     so sound is on by default and starts at that first click, which also
     retypes the name so it can be heard. The top-bar switch turns it off. */
  const sound = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    let wanted = true;
    try { wanted = localStorage.getItem('sound') !== 'off'; } catch { /* storage blocked */ }
    let ac = null, out = null, noise = null, chalkGain = null, chalkBand = null, chalkSrc = null;
    const btn = $('#sound');
    let heard = false, onLink = false;
    const heroInView = () => $('.hero').getBoundingClientRect().bottom > innerHeight * 0.4;

    function grainyNoise(a) {
      // 2 s of noise with sparse bright grains: chalk crackle and key clicks
      const len = a.sampleRate * 2, b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.003 ? 1 : 0.4);
      return b;
    }
    function start() {
      if (!AC) return null;
      if (!ac) {
        ac = new AC();
        out = ac.createGain(); out.gain.value = 0.7; out.connect(ac.destination);
        noise = grainyNoise(ac);
        ac.addEventListener('statechange', () => {
          if (!live() || heard) return;
          heard = true;
          if (!typing && !onLink && heroInView()) writeName();
        });
      }
      if (ac.state === 'suspended') ac.resume().then(show, show);
      return ac;
    }
    const live = () => wanted && ac && ac.state === 'running';
    function show() {
      if (!btn) return;
      const on = Boolean(wanted && AC);
      btn.setAttribute('aria-pressed', String(on));
      $('.sound-label', btn).textContent = on ? 'Sound on' : 'Sound off';
    }

    function burst(t, freq, q, peak, len) {
      const src = ac.createBufferSource(); src.buffer = noise;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = q;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      src.connect(bp).connect(g).connect(out);
      src.start(t, Math.random() * 1.8, len + 0.02);
    }
    // one typewriter key: the strike, the thunk of the typebar, the key coming back up
    function key() {
      if (!live()) return;
      const t = ac.currentTime;
      burst(t, 2600 + Math.random() * 1600, 1.4, 0.55, 0.035);
      const o = ac.createOscillator(); o.type = 'triangle';
      o.frequency.setValueAtTime(190 + Math.random() * 50, t);
      o.frequency.exponentialRampToValueAtTime(55, t + 0.05);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g).connect(out); o.start(t); o.stop(t + 0.08);
      burst(t + 0.045 + Math.random() * 0.02, 1500, 2, 0.12, 0.025);
    }
    // the bell at the end of the line
    function bell() {
      if (!live()) return;
      const t = ac.currentTime;
      for (const [f, v] of [[2093, 0.12], [2637, 0.06], [4186, 0.02]]) {
        const o = ac.createOscillator(); o.frequency.value = f;
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
        o.connect(g).connect(out); o.start(t); o.stop(t + 1.2);
      }
    }
    // chalk: a looping scratch whose loudness and pitch follow the stroke speed
    function chalk(speed) {
      if (!live()) return;
      const t = ac.currentTime;
      if (!chalkSrc) {
        chalkSrc = ac.createBufferSource(); chalkSrc.buffer = noise; chalkSrc.loop = true;
        const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
        chalkBand = ac.createBiquadFilter(); chalkBand.type = 'bandpass'; chalkBand.Q.value = 0.9;
        chalkGain = ac.createGain(); chalkGain.gain.value = 0;
        chalkSrc.connect(hp).connect(chalkBand).connect(chalkGain).connect(out);
        chalkSrc.start();
      }
      const v = Math.min(speed, 3);
      chalkGain.gain.setTargetAtTime(Math.min(1.5, 0.25 + v * 0.5), t, 0.025);
      chalkBand.frequency.setTargetAtTime(1700 + v * 700, t, 0.05);
      chalkSrc.playbackRate.setTargetAtTime(0.8 + v * 0.15, t, 0.05);
    }
    function lift() { if (chalkGain) chalkGain.gain.setTargetAtTime(0, ac.currentTime, 0.04); }

    // the first click, tap or key press lets the browser start sound
    // (not on the switch itself: its own click handler decides)
    const unlock = (e) => { if (e.target.closest?.('#sound')) return; onLink = Boolean(e.target.closest?.('a')); if (wanted) start(); show(); };
    ['pointerdown', 'pointerup', 'keydown'].forEach((t) => addEventListener(t, unlock, { capture: true, passive: true }));

    btn?.addEventListener('click', () => {
      const turningOn = !live();
      wanted = turningOn;
      try { localStorage.setItem('sound', wanted ? 'on' : 'off'); } catch { /* storage blocked */ }
      if (wanted) start(); else lift();
      show();
      if (live() && heroInView()) { heard = true; writeName(); } // replay it with sound
    });
    if (wanted) start(); // works straight away where the browser already trusts this site
    show();
    return { key, bell, chalk, lift };
  })();

  /* ---------- the name, written letter by letter ---------- */
  const name = $('#name');
  const letters = [];
  name.setAttribute('aria-label', name.textContent.replace(/\s+/g, ' ').trim());
  $$(':scope > span', name).forEach((word, w) => {
    const text = word.textContent;
    word.textContent = '';
    word.setAttribute('aria-hidden', 'true');
    [...text].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'ch'; s.textContent = c;
      if (w > 0 && i === 0) s.dataset.newWord = '';
      word.append(s); letters.push(s);
    });
  });
  let run = 0, typing = false;
  function writeName() {
    const me = ++run;
    if (reduce) { letters.forEach((l) => l.classList.add('on')); return; }
    typing = true;
    letters.forEach((l) => l.classList.remove('on'));
    let t = 350;
    letters.forEach((l, k) => {
      t += 'newWord' in l.dataset ? 420 : 105 + Math.random() * 75;
      setTimeout(() => {
        if (me !== run) return;
        l.classList.add('on');
        sound.key();
        if (k === letters.length - 1) typing = false;
        if (k === letters.length - 1) setTimeout(() => me === run && sound.bell(), 220);
      }, t);
    });
  }
  writeName();

  /* ---------- draw on the boards ---------- */
  let colour = '#F2F0E6';
  const boards = [];

  function board(canvas, maxArea) {
    const ctx = canvas.getContext('2d');
    let down = false, lx = 0, ly = 0, lt = 0;
    function size() {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(maxArea / (r.width * r.height)));
      const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (w === canvas.width && h === canvas.height) return;
      const keep = canvas.width ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
      canvas.width = w; canvas.height = h;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (keep) ctx.putImageData(keep, 0, 0);
    }
    // a chalk stroke: a few rough, semi-transparent passes plus dust
    function stroke(x1, y1, x2, y2, c = colour, w = 3) {
      ctx.strokeStyle = c;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        ctx.globalAlpha = 0.3 + Math.random() * 0.45;
        ctx.lineWidth = w - 1 + Math.random() * 2.5;
        ctx.beginPath();
        ctx.moveTo(x1 + Math.random() * 1.8, y1 + Math.random() * 1.8);
        ctx.lineTo(x2 + Math.random() * 1.8, y2 + Math.random() * 1.8);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = c;
      for (let i = 0; i < 2; i++) ctx.fillRect(x2 + (Math.random() - 0.5) * 8, y2 + (Math.random() - 0.5) * 8, 1, 1);
      ctx.globalAlpha = 1;
    }
    function wipe() {
      const clear = () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.restore(); };
      if (reduce) return clear();
      let n = 0;
      const id = setInterval(() => {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0,0,0,.28)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
        if (++n > 10) { clearInterval(id); clear(); }
      }, 40);
    }
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener('pointerdown', (e) => {
      down = true; [lx, ly] = pos(e); lt = e.timeStamp;
      canvas.setPointerCapture(e.pointerId);
      sound.chalk(0.4);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!down) return;
      const [x, y] = pos(e);
      const dt = Math.max(e.timeStamp - lt, 8);
      stroke(lx, ly, x, y);
      sound.chalk(Math.hypot(x - lx, y - ly) / dt);
      lx = x; ly = y; lt = e.timeStamp;
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => canvas.addEventListener(t, () => {
      if (down) sound.lift();
      down = false;
    }));
    size();
    let raf = 0;
    new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(size); }).observe(canvas);
    const b = { canvas, stroke, wipe };
    boards.push(b);
    return b;
  }

  const hero = board($('#draw'), 4e6);
  const longCanvas = $('#draw-long');
  if (longCanvas) board(longCanvas, 8e6);

  // a few doodles so the hero board looks used: a sine wave and a little atom
  (function doodles() {
    const r = hero.canvas.getBoundingClientRect();
    if (r.width < 700) return;
    let px = r.width * 0.5, py = r.height * 0.76;
    for (let t = 0; t <= 64; t++) {
      const nx = r.width * 0.5 + t * 3.6, ny = r.height * 0.76 - Math.sin(t / 5.5) * 22;
      hero.stroke(px, py, nx, ny, '#9FD3F2'); px = nx; py = ny;
    }
    const cx = r.width * 0.68, cy = r.height * 0.2;
    for (const a of [0, Math.PI / 3, -Math.PI / 3]) {
      let ox = null, oy = null;
      for (let t = 0; t <= 40; t++) {
        const th = (t / 40) * Math.PI * 2;
        const x = cx + Math.cos(th) * 34 * Math.cos(a) - Math.sin(th) * 11 * Math.sin(a);
        const y = cy + Math.cos(th) * 34 * Math.sin(a) + Math.sin(th) * 11 * Math.cos(a);
        if (ox !== null) hero.stroke(ox, oy, x, y, '#F2F0E6', 2);
        ox = x; oy = y;
      }
    }
    hero.stroke(cx - 2, cy, cx + 2, cy, '#F7E27A', 7);
  })();

  // picking up a chalk turns the whole page into a board; Done (or Esc) puts it down
  const startDrawing = () => root.classList.add('drawing');
  const stopDrawing = () => { root.classList.remove('drawing'); sound.lift(); };
  $$('[data-chalk]').forEach((b) => b.addEventListener('click', () => {
    colour = b.dataset.chalk;
    $$('[data-chalk]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.chalk === colour)));
    startDrawing();
  }));
  $$('[data-pick]').forEach((b) => b.addEventListener('click', startDrawing));
  $$('[data-done]').forEach((b) => b.addEventListener('click', stopDrawing));
  $$('[data-wipe]').forEach((b) => b.addEventListener('click', () => boards.forEach((x) => x.wipe())));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') stopDrawing(); });

  // the floating tray appears once the hero's chalk ledge is off screen
  new IntersectionObserver(([e]) => root.classList.toggle('ledge-off', !e.isIntersecting)).observe($('.ledge'));

  /* ---------- pop quiz ---------- */
  const qs = $$('.q');
  const score = $('#score');
  function updateScore() {
    const n = qs.filter((q) => q.classList.contains('open')).length;
    score.textContent = n === qs.length ? `Score: ${n} of ${n}. Gold star!` : `Score: ${n} of ${qs.length} revealed`;
  }
  qs.forEach((q) => {
    const b = $('button', q);
    b.addEventListener('click', () => {
      const open = q.classList.toggle('open');
      b.setAttribute('aria-expanded', String(open));
      updateScore();
    });
  });
  $('#reveal-all').addEventListener('click', () => {
    qs.forEach((q) => { q.classList.add('open'); $('button', q).setAttribute('aria-expanded', 'true'); });
    updateScore();
  });

  /* ---------- copy email ---------- */
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const out = $('.copied');
    try { await navigator.clipboard.writeText(b.dataset.copy); out.textContent = 'Copied!'; }
    catch { out.textContent = 'Select the address to copy it'; }
    setTimeout(() => { out.textContent = ''; }, 2500);
  }));

  /* ---------- active section in the top bar ---------- */
  const links = new Map($$('.timetable nav a').map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.removeAttribute('aria-current'));
    links.get(e.target.id)?.setAttribute('aria-current', 'true');
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  /* ---------- print / Download as PDF ---------- */
  $$('[data-print]').forEach((b) => b.addEventListener('click', () => print()));
  let closed = [];
  addEventListener('beforeprint', () => { closed = $$('details:not([open])'); closed.forEach((d) => { d.open = true; }); });
  addEventListener('afterprint', () => { closed.forEach((d) => { d.open = false; }); });
})();
