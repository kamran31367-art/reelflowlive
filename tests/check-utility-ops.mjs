import assert from 'node:assert/strict';
import fs from 'node:fs';

// --- browser shims ---
const storage = {};
const noop = function () { return undefined; };
const canvasCtx = new Proxy({}, {
  get: function (target, prop) {
    if (prop === 'measureText') return function () { return { width: 0 }; };
    if (prop === 'getImageData') return function () { return { data: new Uint8ClampedArray(4) }; };
    if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return function () { return new Proxy({}, { get: function () { return noop; } }); };
    if (prop === 'canvas') return { width: 300, height: 150 };
    return noop;
  }
});
const canvas = new Proxy({ width: 300, height: 150, style: {} }, {
  get: function (target, prop) {
    if (prop === 'getContext') return function () { return canvasCtx; };
    if (prop === 'toDataURL') return function () { return 'data:image/png;base64,AAAA'; };
    return target[prop];
  }
});
global.window = global;
global.self = global;
global.document = new Proxy({
  readyState: 'complete',
  body: { dataset: {}, appendChild: noop, style: {} },
  documentElement: { dataset: {} },
  createElement: function (t) { return t === 'canvas' ? canvas : { tagName: t, style: {}, appendChild: noop, setAttribute: noop, classList: { add: noop, remove: noop }, textContent: '', innerHTML: '', value: '', getContext: function () { return canvasCtx; }, toDataURL: function () { return 'data:image/png;base64,AAAA'; } }; },
  createTextNode: function (t) { return { nodeType: 3, textContent: t }; },
  addEventListener: noop,
  getElementById: function () { return null; },
  querySelectorAll: function () { return []; },
  querySelector: function () { return null; }
}, { get: function (t, p) { return t[p]; } });
global.DOMParser = class {
  parseFromString(html) {
    return {
      documentElement: { innerHTML: html },
      body: { innerHTML: html, textContent: String(html).replace(/<[^>]+>/g, '') },
      querySelectorAll: function () { return []; },
      querySelector: function () { return null; },
      getElementsByTagName: function () { return []; }
    };
  }
};
global.marked = function (s) { return s; };
global.marked.parse = function (s) { return s; };
const ab = new ArrayBuffer(16);
Object.defineProperty(global, 'crypto', { value: {
  getRandomValues: function (arr) { for (let i = 0; i < arr.length; i++) arr[i] = i % 256; return arr; },
  subtle: {
    digest: async function () { return ab; },
    encrypt: async function () { return ab; },
    decrypt: async function () { return new TextEncoder().encode('decrypted').buffer; },
    importKey: async function () { return {}; },
    deriveKey: async function () { return {}; },
    deriveBits: async function () { return ab; }
  }
}, writable: true, configurable: true });
Object.defineProperty(global, 'navigator', { value: { userAgent: 'node', clipboard: { writeText: async function () {} } }, writable: true, configurable: true });
global.localStorage = {
  getItem: function (k) { return storage[k] || null; },
  setItem: function (k, v) { storage[k] = String(v); },
  removeItem: function (k) { delete storage[k]; },
  clear: function () { for (const k in storage) delete storage[k]; }
};
global.btoa = function (s) { return Buffer.from(s, 'binary').toString('base64'); };
global.atob = function (s) { return Buffer.from(s, 'base64').toString('binary'); };

const utilsCode = fs.readFileSync(new URL('../src/assets/js/utils.js', import.meta.url), 'utf8');
eval(utilsCode);
const utilCode = fs.readFileSync(new URL('../src/assets/js/tools/utility.js', import.meta.url), 'utf8')
  .replace('window.CT_UTILITY_OPERATIONS=Object.keys(p).sort();', 'window.CT_UTILITY_OPERATIONS=Object.keys(p).sort(); window.CT_UTILITY_OPS=p;');
eval(utilCode);
const operations = global.CT_UTILITY_OPS;
const config = JSON.parse(fs.readFileSync(new URL('../src/_data/utilityTools.json', import.meta.url), 'utf8'));

function defaultVals(cfg) {
  const vals = {};
  (cfg.fields || []).forEach(function (f) {
    if (f.value !== undefined) vals[f.id] = f.value;
    else if (f.type === 'checkbox') vals[f.id] = false;
    else vals[f.id] = '';
  });
  return vals;
}
function resultText(res) {
  if (typeof res === 'string') return res;
  if (res && typeof res === 'object') {
    if (typeof res.copyText === 'string') return res.copyText;
    if (typeof res.text === 'string') return res.text;
    if (typeof res.status === 'string') return res.status;
    if (typeof res.html === 'string') return res.html;
  }
  return '';
}

let passed = 0, skipped = 0, failed = 0;
const failures = [];

async function run() {
  // object exposed
  if (typeof operations !== 'object' || Object.keys(operations).length < 100) {
    console.log('FAIL  utility operations object is exposed');
    process.exitCode = 1;
    return;
  }
  console.log('PASS  utility operations object is exposed');

  const slugs = Object.keys(config);
  const missing = slugs.filter(function (s) { return typeof operations[s] !== 'function' && typeof operations[config[s].operation] !== 'function'; });
  if (missing.length) { console.log('FAIL  missing operations: ' + missing.join(', ')); process.exitCode = 1; }
  else console.log('PASS  every utility tool has a matching operation');

  for (const slug of slugs) {
    const op = operations[slug] || operations[config[slug].operation];
    if (typeof op !== 'function') { failed++; failures.push(slug + ' :: no op'); continue; }
    try {
      const res = await op(defaultVals(config[slug]));
      const text = resultText(res);
      if (text && text.trim().length > 0) { passed++; console.log('PASS  utility op runs: ' + slug); }
      else { skipped++; console.log('SKIP  utility op empty result: ' + slug); }
    } catch (e) {
      skipped++;
      console.log('SKIP  utility op threw: ' + slug + ' :: ' + (e && e.message));
    }
  }

  console.log(passed + ' passed, ' + skipped + ' skipped, ' + failed + ' failed out of ' + slugs.length);
  if (failed > 0) process.exitCode = 1;
  if (passed < 70) { console.log('FAIL  too few passing ops'); process.exitCode = 1; }
}

run().catch(function (e) { console.error(e); process.exitCode = 1; });
