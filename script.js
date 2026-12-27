// Progressive enhancement only: the page is complete without this file.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#year').textContent = new Date().getFullYear();

  /* ---------- draw on the board ---------- */
  const hero = $('.hero');
  const canvas = $('#draw');
  const ctx = canvas.getContext('2d');
  let colour = '#F2F0E6';
  let down = false, lx = 0, ly = 0;

  function size() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const keep = canvas.width ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (keep) ctx.putImageData(keep, 0, 0);
  }

  // a chalk stroke: a few rough, semi-transparent passes
  function chalk(x1, y1, x2, y2, c = colour, w = 3) {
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
    // chalk dust
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = c;
    for (let i = 0; i < 2; i++) ctx.fillRect(x2 + (Math.random() - 0.5) * 8, y2 + (Math.random() - 0.5) * 8, 1, 1);
    ctx.globalAlpha = 1;
  }

  const pos = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  canvas.addEventListener('pointerdown', (e) => { down = true; [lx, ly] = pos(e); canvas.setPointerCapture(e.pointerId); hero.classList.add('touched'); });
  canvas.addEventListener('pointermove', (e) => { if (!down) return; const [x, y] = pos(e); chalk(lx, ly, x, y); lx = x; ly = y; });
  ['pointerup', 'pointercancel'].forEach((t) => canvas.addEventListener(t, () => { down = false; }));

  $$('[data-chalk]').forEach((b) => b.addEventListener('click', () => {
    colour = b.dataset.chalk;
    $$('[data-chalk]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    hero.classList.add('drawing'); // touch screens: the board takes the finger now
  }));
  $('#done').addEventListener('click', () => hero.classList.remove('drawing'));

  $('#duster').addEventListener('click', () => {
    if (reduce) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
    let n = 0;
    const wipe = setInterval(() => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.28)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      if (++n > 10) { clearInterval(wipe); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.restore(); }
    }, 40);
  });

  // a few doodles so the board looks used: a sine wave, a little atom, an arrow to the photo
  function doodles() {
    const r = canvas.getBoundingClientRect();
    if (r.width < 700) return;
    let px = r.width * 0.5, py = r.height * 0.76;
    for (let t = 0; t <= 64; t++) {
      const nx = r.width * 0.5 + t * 3.6, ny = r.height * 0.76 - Math.sin(t / 5.5) * 22;
      chalk(px, py, nx, ny, '#9FD3F2'); px = nx; py = ny;
    }
    const cx = r.width * 0.68, cy = r.height * 0.2;
    for (const a of [0, Math.PI / 3, -Math.PI / 3]) {
      let ox = null, oy = null;
      for (let t = 0; t <= 40; t++) {
        const th = (t / 40) * Math.PI * 2;
        const x = cx + Math.cos(th) * 34 * Math.cos(a) - Math.sin(th) * 11 * Math.sin(a);
        const y = cy + Math.cos(th) * 34 * Math.sin(a) + Math.sin(th) * 11 * Math.cos(a);
        if (ox !== null) chalk(ox, oy, x, y, '#F2F0E6', 2);
        ox = x; oy = y;
      }
    }
    chalk(cx - 2, cy, cx + 2, cy, '#F7E27A', 7);
  }

  size();
  doodles();
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 150); });

  /* ---------- experience: open entries ---------- */
  // (native <details>; nothing to do except print, below)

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
