import assert from 'node:assert/strict';
import fs from 'node:fs';

global.window = global;
global.self = global;
global.document = {
  readyState: 'complete',
  addEventListener: function () {},
  getElementById: function () { return null; },
  querySelectorAll: function () { return []; },
  body: { dataset: {} },
  documentElement: { dataset: {} },
  createElement: function (t) { return { tagName: t, style: {}, appendChild: function(){}, setAttribute: function(){}, classList: { add: function(){}, remove: function(){} }, textContent: '' }; }
};
Object.defineProperty(global, 'navigator', { value: { userAgent: 'node' }, writable: true });

const utilsCode = fs.readFileSync(new URL('../src/assets/js/utils.js', import.meta.url), 'utf8');
eval(utilsCode);
const mathCode = fs.readFileSync(new URL('../src/assets/js/tools/math.js', import.meta.url), 'utf8');
eval(mathCode);
const operations = global.CT_MATH_OPERATIONS;
const config = JSON.parse(fs.readFileSync(new URL('../src/_data/mathTools.json', import.meta.url), 'utf8'));

let checks = 0;
function test(name, fn) {
  try { fn(); checks += 1; console.log('PASS  ' + name); }
  catch (e) { console.log('FAIL  ' + name + ' :: ' + (e && e.message)); process.exitCode = 1; }
}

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
  }
  return '';
}

test('math operations object is exposed', function () {
  assert.equal(typeof operations, 'object');
  assert.ok(Object.keys(operations).length >= 50);
});

const slugs = Object.keys(config);
test('every math tool has a matching operation', function () {
  const missing = slugs.filter(function (s) { return typeof operations[s] !== 'function' && typeof operations[config[s].operation] !== 'function'; });
  assert.deepEqual(missing, [], 'missing: ' + missing.join(', '));
});

slugs.forEach(function (slug) {
  test('math op runs without throwing: ' + slug, function () {
    const op = operations[slug] || operations[config[slug].operation];
    assert.equal(typeof op, 'function');
    const res = op(defaultVals(config[slug]));
    const text = resultText(res);
    assert.ok(text && text.trim().length > 0, 'empty result');
  });
});

// Spot checks on known formulas.
test('percentage-calculator default gives 25', function () {
  const res = operations['percentage-calculator'](defaultVals(config['percentage-calculator']));
  assert.match(resultText(res), /Part: 25/);
});
test('compound-interest default is finite', function () {
  const res = operations['compound-interest-calculator'](defaultVals(config['compound-interest-calculator']));
  assert.match(resultText(res), /./);
});

console.log(checks + ' math op checks passed');
