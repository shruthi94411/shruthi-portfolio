#!/usr/bin/env node
// Headless check of the static portfolio: screenshots + a JSON report of layout bugs.
// Usage: node .claude/skills/portfolio-verify/verify.mjs [--out .verify] [--only desktop|mobile|print]
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../..');
const args = process.argv.slice(2);
const arg = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const outDir = resolve(root, arg('out', '.verify'));
const only = arg('only', null);

const BANNED_FONTS = [
  'inter', 'roboto', 'arial', 'helvetica', 'open sans', 'lato', 'montserrat',
  'poppins', 'fraunces', 'dm sans', 'jetbrains mono',
];

const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.mjs': 'text/javascript', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const file = resolve(root, '.' + p);
    if (!file.startsWith(root)) throw new Error('outside root');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const report = { url, consoleErrors: [], pageErrors: [], failedRequests: [], overflow: {} };

async function open(viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, ...opts });
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && report.consoleErrors.push(m.text()));
  page.on('pageerror', (e) => report.pageErrors.push(String(e)));
  page.on('requestfailed', (r) => report.failedRequests.push(`${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => r.status() >= 400 && report.failedRequests.push(`${r.url()} HTTP ${r.status()}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  // Let entrance animations finish and force any scroll-reveal content visible.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      scrollTo(0, y); await new Promise((r) => setTimeout(r, 60));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(1800);
  return { ctx, page };
}

async function overflowAt(page) {
  return page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const bad = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.right > w + 1 || r.left < -1) {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed') continue;
        // Ignore content clipped by an ancestor: it cannot cause page scroll.
        let clipped = false;
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          const ox = getComputedStyle(a).overflowX;
          if (ox !== 'visible') { clipped = true; break; }
        }
        if (clipped) continue;
        bad.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} [${Math.round(r.left)}..${Math.round(r.right)} of ${w}]`);
      }
    }
    const sw = document.documentElement.scrollWidth;
    return { horizontalScroll: sw > w, docScrollWidth: sw, viewport: w, elements: bad.slice(0, 25) };
  });
}

if (!only || only === 'desktop') {
  const { ctx, page } = await open({ width: 1440, height: 900 });
  await page.screenshot({ path: join(outDir, 'hero-desktop.png') });
  await page.screenshot({ path: join(outDir, 'desktop.png'), fullPage: true });
  report.overflow.desktop = await overflowAt(page);
  Object.assign(report, await page.evaluate((banned) => {
    const fonts = {}, colors = {}, bgs = {};
    for (const el of document.querySelectorAll('body *')) {
      if (!el.childNodes.length || !el.getClientRects().length) continue;
      const cs = getComputedStyle(el);
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (hasText) {
        const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
        fonts[fam] = (fonts[fam] || 0) + 1;
        colors[cs.color] = (colors[cs.color] || 0) + 1;
      }
      if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') bgs[cs.backgroundColor] = (bgs[cs.backgroundColor] || 0) + 1;
    }
    const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
    const imgs = [...document.images];
    return {
      fontsUsed: top(fonts, 20),
      bannedFonts: Object.keys(fonts).filter((f) => banned.includes(f.toLowerCase())),
      colorsUsed: { text: top(colors, 10), background: top(bgs, 10) },
      imagesMissingAlt: imgs.filter((i) => !i.hasAttribute('alt')).map((i) => i.src),
      brokenImages: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      headings: [...document.querySelectorAll('h1,h2,h3')].map((h) => `${h.tagName} ${h.textContent.trim().replace(/\s+/g, ' ').slice(0, 60)}`),
    };
  }, BANNED_FONTS));
  await ctx.close();
}

if (!only || only === 'mobile') {
  const { ctx, page } = await open({ width: 390, height: 844 }, { isMobile: true, hasTouch: true });
  await page.screenshot({ path: join(outDir, 'mobile.png'), fullPage: true });
  report.overflow.mobile = await overflowAt(page);
  await ctx.close();
}

if (!only || only === 'print') {
  const { ctx, page } = await open({ width: 1240, height: 1754 });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: join(outDir, 'print.pdf'), format: 'A4', printBackground: true });
  await ctx.close();
}

await browser.close();
server.close();
await writeFile(join(outDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
console.log(`\nScreenshots in ${outDir}`);
