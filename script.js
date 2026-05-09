/* =========================================================
   Year in footer
   ========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 900;

/* =========================================================
   Scroll progress bar
   ========================================================= */
const progressBar = document.querySelector('.scroll-progress-bar');
function updateProgress() {
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const max = h.scrollHeight - h.clientHeight;
  const pct = max > 0 ? (scrolled / max) * 100 : 0;
  if (progressBar) progressBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

/* =========================================================
   Nav scrolled state + back-to-top visibility
   ========================================================= */
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');
function onScroll() {
  const y = window.scrollY;
  if (nav) nav.classList.toggle('scrolled', y > 24);
  if (toTop) toTop.classList.toggle('visible', y > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =========================================================
   Active nav link on scroll
   ========================================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((s) => sectionObserver.observe(s));

/* =========================================================
   Reveal-on-scroll (cards, timeline, paragraphs, headings)
   ========================================================= */
const revealTargets = document.querySelectorAll(
  '.reveal, .section-head, .skill-card, .timeline-item, .highlight-card, .pillar-card, .contact-card'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger by index within the same parent
        const parent = entry.target.parentElement;
        const siblings = Array.from(parent?.children || []).filter(c => c.classList.contains('reveal') || c.classList.contains('skill-card') || c.classList.contains('timeline-item') || c.classList.contains('highlight-card') || c.classList.contains('pillar-card') || c.classList.contains('contact-card'));
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx, 8) * 80;
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
);
revealTargets.forEach((el) => revealObserver.observe(el));

/* =========================================================
   Counter animation (hero stats)
   ========================================================= */
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const startTime = performance.now();
        const easeOut = (t) => 1 - Math.pow(1 - t, 3);
        function tick(now) {
          const t = Math.min(1, (now - startTime) / duration);
          const value = Math.round(target * easeOut(t));
          el.textContent = value + suffix;
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);
counters.forEach((c) => counterObserver.observe(c));

/* =========================================================
   Hero spotlight (mouse-following light)
   ========================================================= */
const hero = document.getElementById('hero');
if (hero && !prefersReducedMotion) {
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty('--mouse-x', x + '%');
    hero.style.setProperty('--mouse-y', y + '%');
  });
}

/* =========================================================
   Hero blob parallax
   ========================================================= */
const blobs = document.querySelectorAll('.hero-blob');
if (blobs.length && !prefersReducedMotion && !isCoarsePointer) {
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  hero?.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
  });
  function animateBlobs() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    blobs.forEach((b, i) => {
      const f = (i + 1) * 0.6;
      b.style.translate = `${currentX * f}px ${currentY * f}px`;
    });
    requestAnimationFrame(animateBlobs);
  }
  animateBlobs();
}

/* =========================================================
   Custom cursor
   ========================================================= */
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (cursorDot && cursorRing && !isCoarsePointer && !prefersReducedMotion) {
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let dx = mx, dy = my, rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  function tickCursor() {
    dx += (mx - dx) * 0.5;
    dy += (my - dy) * 0.5;
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    cursorDot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
    cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(tickCursor);
  }
  tickCursor();

  // Cursor hover state on interactive elements
  const hoverables = 'a, button, [data-magnetic], [data-tilt], .timeline-card, .highlight-card, .skill-card, .pillar-card, .contact-card, .floating-tag, mark.hl, mark.hl-teal, mark.hl-plum';
  document.body.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) document.body.classList.add('cursor-hover');
  });
  document.body.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) document.body.classList.remove('cursor-hover');
  });

  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });
}

/* =========================================================
   Magnetic buttons
   ========================================================= */
const magnets = document.querySelectorAll('[data-magnetic]');
if (!isCoarsePointer && !prefersReducedMotion) {
  magnets.forEach((el) => {
    let raf;
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
    });
    el.addEventListener('mouseleave', () => {
      cancelAnimationFrame(raf);
      el.style.transform = '';
    });
  });
}

/* =========================================================
   Card tilt (subtle 3D tilt on cards)
   ========================================================= */
const tilters = document.querySelectorAll('[data-tilt]');
if (!isCoarsePointer && !prefersReducedMotion) {
  tilters.forEach((card) => {
    let raf;
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -6;
      const ry = (px - 0.5) * 6;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
    });
    card.addEventListener('mouseleave', () => {
      cancelAnimationFrame(raf);
      card.style.transform = '';
    });
  });
}

/* =========================================================
   Animated timeline path drawing
   ========================================================= */
const timelinePath = document.querySelector('.timeline-path path');
const timelineEl = document.querySelector('.timeline');
if (timelinePath && timelineEl) {
  function drawTimeline() {
    const rect = timelineEl.getBoundingClientRect();
    const winH = window.innerHeight;
    const total = rect.height + winH * 0.4;
    const passed = Math.max(0, winH - rect.top);
    const pct = Math.max(0, Math.min(1, passed / total));
    timelinePath.style.strokeDashoffset = String(1 - pct);
  }
  window.addEventListener('scroll', drawTimeline, { passive: true });
  window.addEventListener('resize', drawTimeline);
  drawTimeline();
}

/* =========================================================
   Confetti on contact card click
   ========================================================= */
const confettiCanvas = document.querySelector('.confetti-canvas');
const ctx = confettiCanvas?.getContext('2d');
let confettiPieces = [];
let confettiRunning = false;

function sizeCanvas() {
  if (!confettiCanvas) return;
  const dpr = window.devicePixelRatio || 1;
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCanvas.style.width = window.innerWidth + 'px';
  confettiCanvas.style.height = window.innerHeight + 'px';
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
}
sizeCanvas();
window.addEventListener('resize', sizeCanvas);

const confettiColors = ['#E55934', '#F2A413', '#2D5F3F', '#5B3F6E', '#D85673', '#FFE45E', '#2E7CB8'];

function fireConfetti(originX, originY, count = 80) {
  if (!ctx) return;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 6 + Math.random() * 8;
    confettiPieces.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      g: 0.28,
      size: 6 + Math.random() * 8,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.4,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      life: 0,
      maxLife: 90 + Math.random() * 30,
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(stepConfetti);
  }
}

function stepConfetti() {
  if (!ctx) return;
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter((p) => p.life < p.maxLife);
  confettiPieces.forEach((p) => {
    p.vy += p.g;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    const alpha = 1 - (p.life / p.maxLife);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });
  if (confettiPieces.length) {
    requestAnimationFrame(stepConfetti);
  } else {
    confettiRunning = false;
  }
}

// Wire confetti to contact cards + nav CTA
document.querySelectorAll('[data-confetti]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (prefersReducedMotion) return;
    const rect = el.getBoundingClientRect();
    fireConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 90);
  });
});
document.querySelector('.nav-cta')?.addEventListener('click', () => {
  if (prefersReducedMotion) return;
  setTimeout(() => fireConfetti(window.innerWidth / 2, window.innerHeight / 2, 110), 600);
});

/* =========================================================
   Marker highlight trigger on scroll-in
   ========================================================= */
const marks = document.querySelectorAll('mark.hl, mark.hl-teal, mark.hl-plum');
const markObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger marks within the same parent paragraph
        const parent = entry.target.parentElement;
        const siblingMarks = Array.from(parent?.querySelectorAll('mark.hl, mark.hl-teal, mark.hl-plum') || []);
        const idx = siblingMarks.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('lit'), idx * 200);
        markObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
marks.forEach((m) => markObserver.observe(m));

/* =========================================================
   Floating tag random initial offsets
   ========================================================= */
document.querySelectorAll('[data-float]').forEach((el, i) => {
  el.style.animationDelay = (i * 0.6) + 's';
});

/* =========================================================
   Print mode: reveal hidden elements + restore
   ========================================================= */
function beforePrint() {
  document.body.classList.add('is-printing');
  revealTargets.forEach((el) => {
    el.classList.add('in-view');
    el.style.transitionDelay = '0s';
  });
  marks.forEach((m) => m.classList.add('lit'));
  // Reveal counter targets immediately
  counters.forEach((c) => {
    const target = parseInt(c.dataset.target, 10) || 0;
    const suffix = c.dataset.suffix || '';
    c.textContent = target + suffix;
  });
}

function afterPrint() {
  document.body.classList.remove('is-printing');
}

window.addEventListener('beforeprint', beforePrint);
window.addEventListener('afterprint', afterPrint);
window.matchMedia('print').addEventListener('change', (mq) => {
  if (mq.matches) beforePrint(); else afterPrint();
});
