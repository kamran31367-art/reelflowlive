import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const ROOT = path.resolve(process.cwd(), '_site');
let PORT = 0;
let BASE = '';
const CONCURRENCY = 3;

if (!fs.existsSync(ROOT)) {
  console.error('FAIL  _site folder missing; run npm run build first');
  process.exit(1);
}

const tools = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'src/_data/tools.json'), 'utf8')).tools;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf'
};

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
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      res.end(data);
    });
  });
});

await new Promise((resolve, reject) => {
  server.on('error', reject);
  server.listen(0, '127.0.0.1', () => { PORT = server.address().port; BASE = `http://127.0.0.1:${PORT}`; resolve(); });
});

const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!fs.existsSync(chromePath)) {
  console.error('FAIL  Chrome not found at ' + chromePath + '; set CHROME_PATH');
  process.exit(1);
}
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

let failed = 0;
let checked = 0;
const violationCounts = {};

async function checkTool(tool) {
  const context = await browser.newContext();
  const page = await context.newPage();
  let seriousOrCritical = [];
  let otherViolations = [];
  try {
    const response = await page.goto(`${BASE}${tool.url}`, { waitUntil: 'domcontentloaded', timeout: 20000 });
    if (!response || response.status() !== 200) {
      seriousOrCritical.push(`HTTP ${response ? response.status() : 0}`);
    } else {
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      for (const v of results.violations) {
        violationCounts[v.id] = (violationCounts[v.id] || 0) + v.nodes.length;
        if (v.impact === 'serious' || v.impact === 'critical') {
          seriousOrCritical.push(`${v.id} (${v.nodes.length})`);
        } else {
          otherViolations.push(`${v.id} (${v.nodes.length})`);
        }
      }
    }
  } catch (err) {
    seriousOrCritical.push(`navigation: ${err.message}`);
  }

  await context.close();
  checked += 1;

  if (seriousOrCritical.length) {
    failed += 1;
    console.log(`FAIL  ${tool.slug}  [${seriousOrCritical.join('; ')}]`);
  } else if (otherViolations.length) {
    console.log(`WARN  ${tool.slug}  [${otherViolations.join('; ')}]`);
  } else if (checked % 25 === 0) {
    console.log(`... ${checked}/${tools.length} checked`);
  }
}

let index = 0;
async function worker() {
  while (index < tools.length) {
    const i = index++;
    await checkTool(tools[i]);
  }
}

let runError = null;
try {
  const workers = Array.from({ length: CONCURRENCY }, () => worker());
  await Promise.all(workers);
} catch (err) {
  runError = err;
} finally {
  await browser.close().catch(() => {});
  server.close();
}
if (runError) { console.error('FAIL  ' + runError.message); process.exit(1); }

console.log('\n--- violation summary (all impacts) ---');
const sorted = Object.entries(violationCounts).sort((a, b) => b[1] - a[1]);
for (const [id, count] of sorted) console.log(`${id}: ${count}`);
console.log(`\n${checked - failed}/${checked} a11y checks passed` + (failed ? ` (${failed} failed)` : ''));
process.exit(failed ? 1 : 0);
NODE