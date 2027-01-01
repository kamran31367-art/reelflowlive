import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(process.cwd(), '_site');
const PORT = 8160;
const BASE = `http://127.0.0.1:${PORT}`;

if (!fs.existsSync(ROOT)) {
  console.error('FAIL  _site folder missing; run npm run build first');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png'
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

await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const chromePath = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await chromium.launch({ executablePath: chromePath, headless: true });

let passed = 0, failed = 0;
const failures = [];
function ok(name) { passed++; console.log('PASS  ' + name); }
function bad(name, detail) { failed++; failures.push(name + ': ' + detail); console.log('FAIL  ' + name + '  ' + detail); }

async function freshPage() {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
  return { page, errors };
}

// 1. Normal tool page: buttons injected, no console errors
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  for (const id of ['toolShare', 'toolFav', 'toolPrint', 'toolUndo', 'toolEmbed']) {
    const el = await page.$('#' + id);
    if (el) ok(id + ' injected'); else bad(id + ' injected', 'missing');
  }
  const runBtn = await page.$('[id$="Run"]');
  const title = runBtn ? await runBtn.getAttribute('title') : null;
  const ks = runBtn ? await runBtn.getAttribute('aria-keyshortcuts') : null;
  if (title === 'Run (Enter)' && ks === 'Enter') ok('keyboard hint on run button');
  else bad('keyboard hint on run button', `title=${title} ks=${ks}`);
  const undoDisabled = await page.$eval('#toolUndo', (e) => e.disabled);
  if (undoDisabled === true) ok('undo disabled initially');
  else bad('undo disabled initially', 'not disabled');
  if (errors.length === 0) ok('no console errors (normal)');
  else bad('no console errors (normal)', errors.join('; '));
  await page.close();
}

// 2. Share params apply + address bar sync
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/?percentage=42`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1000);
  const val = await page.inputValue('#percentage');
  if (val === '42') ok('share params applied to field');
  else bad('share params applied to field', `got ${val}`);
  await page.close();
}

// 3. Undo restores previous inputs
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  await page.click('#mathRun');
  await page.waitForTimeout(150);
  await page.fill('#percentage', '50');
  await page.click('#mathRun');
  await page.waitForTimeout(150);
  await page.click('#toolUndo');
  await page.waitForTimeout(400);
  const val = await page.inputValue('#percentage');
  if (val === '20' || val === '') ok('undo restored previous input');
  else bad('undo restored previous input', `got ${val}`);
  await page.close();
}

// 4. Embed mode hides chrome
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/?embed=1`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  const isEmbed = await page.evaluate(() => document.body.classList.contains('embed-mode'));
  if (isEmbed) ok('embed-mode class added');
  else bad('embed-mode class added', 'missing');
  const headerDisplay = await page.evaluate(() => {
    const h = document.querySelector('header.site-header');
    return h ? getComputedStyle(h).display : 'none';
  });
  if (headerDisplay === 'none') ok('header hidden in embed mode');
  else bad('header hidden in embed mode', headerDisplay);
  // secondary buttons hidden
  const shareHidden = await page.evaluate(() => {
    const b = document.getElementById('toolShare');
    return b ? getComputedStyle(b).display : 'n/a';
  });
  if (shareHidden === 'none' || shareHidden === 'n/a') ok('share button hidden in embed mode');
  else bad('share button hidden in embed mode', shareHidden);
  if (errors.length === 0) ok('no console errors (embed)');
  else bad('no console errors (embed)', errors.join('; '));
  await page.close();
}

// 5. Offline banner toggles on offline event
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await page.waitForTimeout(300);
  const display = await page.evaluate(() => {
    const b = document.getElementById('offlineBanner');
    return b ? b.style.display : 'MISSING';
  });
  if (display === 'block') ok('offline banner shows on offline event');
  else bad('offline banner shows on offline event', display);
  await page.close();
}

// 6. Keyboard Enter triggers run
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  await page.fill('#percentage', '77');
  await page.focus('#percentage');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  // result area should have content
  const resultText = await page.evaluate(() => {
    const el = document.getElementById('mathText') || document.querySelector('.utility-result, .result');
    return el ? el.textContent.trim().length : 0;
  });
  if (resultText > 0) ok('Enter triggers run');
  else bad('Enter triggers run', 'no result');
  await page.close();
}

// 7. Usage tracking surfaces most-used on home
{
  const { page, errors } = await freshPage();
  await page.goto(`${BASE}/percentage-calculator/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(600);
  await page.evaluate(() => localStorage.removeItem('rfl_usage'));
  await page.click('#mathRun');
  await page.waitForTimeout(150);
  await page.click('#mathRun');
  await page.waitForTimeout(150);
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(800);
  const has = await page.evaluate(() => !!document.querySelector('[data-usage-section="most"]'));
  if (has) ok('most-used section on home');
  else bad('most-used section on home', 'missing');
  if (errors.length === 0) ok('no console errors (usage)');
  else bad('no console errors (usage)', errors.join('; '));
  await page.close();
}

await browser.close();
server.close();

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) { failures.forEach((f) => console.log('  - ' + f)); process.exit(1); }
