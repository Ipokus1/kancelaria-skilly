#!/usr/bin/env node
// Offline renderer kancelárie pre kompozície HyperFrames (HTML -> MP4) bez npm a bez siete.
// Použitie: node render-offline.mjs <priečinok-s-index.html> <výstup.mp4> [--fps 30] [--w 1920] [--h 1080]
// Potrebuje len to, čo behy majú: Node 22, Playwright (Chromium) a ffmpeg.
// shortcut: nepodporuje shadery, Lottie, media-treatment ani registry bloky; na tie treba skutočné CLI (PC agent).
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Playwright je v behoch nainštalovaný globálne (NODE_PATH) – ESM import ho nenájde, require áno.
const { chromium } = createRequire(import.meta.url)('playwright');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? Number(args[i + 1]) : d; };
const [dir, out] = args;
if (!dir || !out) { console.error('Použitie: node render-offline.mjs <priečinok> <výstup.mp4> [--fps 30] [--w 1920] [--h 1080]'); process.exit(1); }
const root = path.resolve(dir), fps = opt('--fps', 30), W = opt('--w', 1920), H = opt('--h', 1080);
const here = path.dirname(fileURLToPath(import.meta.url));
const GSAP = path.resolve(here, '../motionmaxxing/runtime/vendor/gsap.min.js');

// Lokálny server – file:// by blokoval načítanie scén.
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
// Sieť von je zakázaná (pravidlo 4 kontraktu); GSAP z CDN sa nahradí lokálnou kópiou.
await page.route('**/*', r => {
  const u = r.request().url();
  if (u.startsWith(base)) return r.continue();
  if (/gsap(@[\d.]+)?\/dist\/gsap(\.min)?\.js|gsap\.min\.js/.test(u) && fs.existsSync(GSAP)) return r.fulfill({ path: GSAP, contentType: 'text/javascript' });
  return r.abort();
});
await page.goto(`${base}/index.html`, { waitUntil: 'load' });

// Pripojí scény z data-composition-src (obsah <template>) a spustí ich skripty v poradí.
await page.evaluate(async () => {
  for (const host of [...document.querySelectorAll('[data-composition-src]')]) {
    const html = await (await fetch(host.getAttribute('data-composition-src'))).text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const tpl = doc.querySelector('template');
    const frag = (tpl ? tpl.content : doc.body).cloneNode(true);
    const scripts = [...frag.querySelectorAll('script')];
    scripts.forEach(s => s.remove());
    host.appendChild(frag);
    for (const s of scripts) {
      const n = document.createElement('script');
      if (s.src) { n.src = s.src; await new Promise(ok => { n.onload = n.onerror = ok; host.appendChild(n); }); }
      else { n.textContent = s.textContent; host.appendChild(n); }
    }
  }
  await document.fonts.ready;
});

const dur = await page.evaluate(() => {
  window.__timelines = window.__timelines || {};
  const r = document.querySelector('[data-composition-id]');
  return Number(r?.getAttribute('data-duration')) || Math.max(1, ...Object.values(window.__timelines).map(t => t.duration()));
});

// Absolútny začiatok prvku = vlastný data-start + data-start všetkých hostiteľov nad ním.
await page.evaluate(() => {
  const abs = el => { let s = 0; for (let e = el; e; e = e.parentElement) if (e.hasAttribute?.('data-start') && (e === el || e.hasAttribute('data-composition-id') || e.hasAttribute('data-composition-src'))) s += Number(e.getAttribute('data-start')) || 0; return s; };
  window.__hfSeek = t => {
    for (const c of document.querySelectorAll('.clip')) {
      const s = abs(c), d = Number(c.getAttribute('data-duration')) || Infinity;
      c.style.visibility = t >= s && t < s + d ? 'visible' : 'hidden';
    }
    for (const [id, tl] of Object.entries(window.__timelines)) {
      const host = document.querySelector(`[data-composition-id="${id}"]`);
      const off = host && host !== document.querySelector('[data-composition-id]') ? abs(host) : 0;
      tl.pause(); tl.seek(Math.max(0, t - off), false);
    }
  };
});

const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-crf', '20', `${out}.video.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
const frames = Math.round(dur * fps);
for (let f = 0; f < frames; f++) {
  await page.evaluate(t => window.__hfSeek(t), f / fps);
  const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
  if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok));
}
ff.stdin.end();
await new Promise(ok => ff.on('close', ok));

// Zvuk: každé <audio id> so src a data-start sa vloží na svoje miesto.
const audio = await page.evaluate(() => [...document.querySelectorAll('audio[id][src]')].map(a => ({ src: a.getAttribute('src'), start: Number(a.getAttribute('data-start')) || 0, vol: Number(a.getAttribute('data-volume')) || 1 })));
await browser.close(); server.close();
const inputs = audio.filter(a => fs.existsSync(path.join(root, a.src)));
if (inputs.length) {
  const fa = ['-y', '-loglevel', 'error', '-i', `${out}.video.mp4`];
  inputs.forEach(a => fa.push('-i', path.join(root, a.src)));
  const chains = inputs.map((a, i) => `[${i + 1}:a]adelay=${Math.round(a.start * 1000)}:all=1,volume=${a.vol}[a${i}]`);
  const mix = `${inputs.map((_, i) => `[a${i}]`).join('')}amix=inputs=${inputs.length}:normalize=0[aout]`;
  fa.push('-filter_complex', [...chains, mix].join(';'), '-map', '0:v', '-map', '[aout]', '-c:v', 'copy', '-c:a', 'aac', '-t', String(dur), out);
  await new Promise(ok => spawn('ffmpeg', fa, { stdio: 'inherit' }).on('close', ok));
  fs.unlinkSync(`${out}.video.mp4`);
} else fs.renameSync(`${out}.video.mp4`, out);

console.log(JSON.stringify({ ok: errors.length === 0, out, seconds: dur, frames, fps, size: `${W}x${H}`, audio: inputs.length, errors }));
process.exit(errors.length ? 2 : 0);
