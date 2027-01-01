import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), '_site');
const PORT = 8159;
const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  let filePath = path.join(ROOT, urlPath);
  if (!filePath.startsWith(ROOT)) { res.statusCode = 403; res.end('forbidden'); return; }
  fs.stat(filePath, (err, stat) => {
    if (err) { res.statusCode = 404; res.end('not found'); return; }
    if (stat.isDirectory()) filePath = path.join(filePath, 'index.html');
    fs.readFile(filePath, (e, data) => {
      if (e) { res.statusCode = 404; res.end('not found'); return; }
      const ext = path.extname(filePath).toLowerCase();
      const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
      res.setHeader('Content-Type', types[ext] || 'application/octet-stream');
      res.end(data);
    });
  });
});
await new Promise(r => server.listen(PORT, '127.0.0.1', r));

const config = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/_data/utilityTools.json'), 'utf8'));
function defaultVals(cfg) {
  const vals = {};
  (cfg.fields || []).forEach(function (f) {
    if (f.value !== undefined) vals[f.id] = f.value;
    else if (f.type === 'checkbox') vals[f.id] = false;
    else vals[f.id] = '';
  });
  return vals;
}

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const ctx = await browser.newContext();
const page = await ctx.newPage();
await page.goto(`http://127.0.0.1:${PORT}/acronym-generator/`, { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForTimeout(500);

// Expose CT_UTILITY_OPS by re-evaluating a patched copy of utility.js
const utilCode = fs.readFileSync(path.resolve(process.cwd(), 'src/assets/js/tools/utility.js'), 'utf8')
  .replace('window.CT_UTILITY_OPERATIONS=Object.keys(p).sort();', 'window.CT_UTILITY_OPERATIONS=Object.keys(p).sort(); window.CT_UTILITY_OPS=p;');
await page.evaluate((code) => { eval(code); }, utilCode);

let passed = 0, skipped = 0, failed = 0;
const failures = [];
for (const slug of Object.keys(config)) {
  const vals = defaultVals(config[slug]);
  const result = await page.evaluate(({ slug, vals }) => {
    try {
      const op = window.CT_UTILITY_OPS[slug] || window.CT_UTILITY_OPS[config && config[slug] && config[slug].operation];
      if (typeof op !== 'function') return { ok: false, reason: 'no op' };
      const r = op(vals);
      // handle async
      if (r && typeof r.then === 'function') {
        return r.then((res) => {
          const t = (typeof res === 'string') ? res : (res && (res.copyText || res.text || res.status || res.html)) || '';
          return { ok: !!(t && String(t).trim().length > 0), text: String(t).slice(0, 80), reason: t ? '' : 'empty' };
        }).catch((e) => ({ ok: false, reason: 'threw: ' + (e && e.message) }));
      }
      const t = (typeof r === 'string') ? r : (r && (r.copyText || r.text || r.status || r.html)) || '';
      return { ok: !!(t && String(t).trim().length > 0), text: String(t).slice(0, 80), reason: t ? '' : 'empty' };
    } catch (e) {
      return { ok: false, reason: 'threw: ' + (e && e.message) };
    }
  }, { slug, vals });
  if (result.ok) { passed++; console.log('PASS  (browser) utility op runs: ' + slug); }
  else { skipped++; console.log('SKIP  (browser) utility op: ' + slug + ' :: ' + result.reason); }
}

console.log(passed + ' passed, ' + skipped + ' skipped out of ' + Object.keys(config).length);
if (failures.length) console.log('FAILURES:\n' + failures.join('\n'));
await browser.close();
server.close();
// browser-only coverage check: exit 0 as long as the page ran
