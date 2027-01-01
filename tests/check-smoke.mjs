import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(process.cwd(), '_site');
const PORT = 8099;
const BASE = `http://127.0.0.1:${PORT}`;
const CONCURRENCY = 4;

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

function serveFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, data) => {
    if (err) { res.statusCode = 404; res.end('not found'); return; }
    res.setHeader('Content-Type', type);
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  let filePath = path.join(ROOT, urlPath);
  if (!filePath.startsWith(ROOT)) { res.statusCode = 403; res.end('forbidden'); return; }
  fs.stat(filePath, (err, stat) => {
    if (err) { res.statusCode = 404; res.end('not found'); return; }
    if (stat.isDirectory()) filePath = path.join(filePath, 'index.html');
    serveFile(filePath, res);
  });
});

await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));

const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!fs.existsSync(chromePath)) {
  console.error('FAIL  Chrome not found at ' + chromePath + '; set CHROME_PATH');
  process.exit(1);
}
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true
});

let failed = 0;
let checked = 0;

async function checkTool(tool) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  let runButtonOk = false;
  let status = 0;
  try {
    const response = await page.goto(`${BASE}${tool.url}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    status = response ? response.status() : 0;
    await page.waitForTimeout(500);
    runButtonOk = await page.evaluate(() => {
      const sel = 'button.btn-primary, [id$="Run"]';
      const el = document.querySelector(sel);
      return !!el;
    });
  } catch (err) {
    errors.push(`navigation: ${err.message}`);
  }

  await page.close();
  checked += 1;

  const problems = [];
  if (status !== 200) problems.push(`HTTP ${status}`);
  if (errors.length) problems.push(errors.join(' | '));
  if (!runButtonOk) problems.push('no run button found');

  if (problems.length) {
    failed += 1;
    console.log(`FAIL  ${tool.slug}  [${problems.join('; ')}]`);
  } else if (checked % 25 === 0) {
    console.log(`... ${checked}/${tools.length} checked`);
  }
}

// Run with bounded concurrency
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

console.log(`\n${checked - failed}/${checked} smoke checks passed` + (failed ? ` (${failed} failed)` : ''));
process.exit(failed ? 1 : 0);
NODE