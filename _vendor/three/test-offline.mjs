import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs' // predinštalovaný Playwright v behu;
import fs from 'fs'; import path from 'path';
const [,, dir, file, vendor, shot] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => errs.push('FAILED ' + r.url()));
await p.route(/https:\/\/(cdn\.jsdelivr\.net\/npm|unpkg\.com)\/three@[^/]+\/(.*)/, r => {
  const rest = r.request().url().replace(/.*three@[^/]+\//, '');
  const f = path.join(vendor, rest.replace(/^build\//, '').replace(/^examples\/jsm\//, 'jsm/'));
  fs.existsSync(f) ? r.fulfill({ path: f, contentType: 'application/javascript' }) : (errs.push('chyba v kópii: ' + rest), r.abort());
});
await p.route(/^https?:\/\/(?!local\.test)/, r => { if (!/three@/.test(r.request().url())) r.abort(); else r.fallback(); });
await p.route('http://local.test/**', r => { const f = path.join(dir, new URL(r.request().url()).pathname); fs.existsSync(f) ? r.fulfill({ path: f }) : r.fulfill({ status: 404 }); });
await p.goto('http://local.test/' + file); await p.waitForTimeout(4000);
await p.screenshot({ path: shot });
const px = await p.evaluate(() => { const c = document.querySelector('canvas'); if (!c) return 'bez canvasu'; return c.width + 'x' + c.height; });
console.log('canvas:', px, '| chyby:', errs.filter(e => !/fonts|FAILED https:\/\/(fonts)/.test(e)).slice(0,5).join(' || ') || 0);
await b.close();
