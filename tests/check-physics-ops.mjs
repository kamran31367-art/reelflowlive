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
  createElement: function (t) { return { tagName: t, style: {}, appendChild: function(){}, setAttribute: function(){}, classList: { add: function(){}, remove: function(){} }, textContent: '', getContext: function () { return { fillRect: function(){}, fill: function(){}, stroke: function(){}, beginPath: function(){}, moveTo: function(){}, lineTo: function(){}, arcTo: function(){}, closePath: function(){}, fillText: function(){}, measureText: function () { return { width: 0 }; } }; } }; }
};
Object.defineProperty(global, 'navigator', { value: { userAgent: 'node' }, writable: true });

const utilsCode = fs.readFileSync(new URL('../src/assets/js/utils.js', import.meta.url), 'utf8');
eval(utilsCode);
const physicsCode = fs.readFileSync(new URL('../src/assets/js/tools/physics.js', import.meta.url), 'utf8');
eval(physicsCode);
const operations = global.CT_PHYSICS_OPERATIONS;
const config = JSON.parse(fs.readFileSync(new URL('../src/_data/physicsTools.json', import.meta.url), 'utf8'));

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

test('physics operations object is exposed', function () {
  assert.equal(typeof operations, 'object');
  assert.ok(Object.keys(operations).length >= 25);
});

const slugs = Object.keys(config);
test('every physics tool has a matching operation', function () {
  const missing = slugs.filter(function (s) { return typeof operations[s] !== 'function' && typeof operations[config[s].operation] !== 'function'; });
  assert.deepEqual(missing, [], 'missing: ' + missing.join(', '));
});

slugs.forEach(function (slug) {
  test('physics op runs without throwing: ' + slug, function () {
    const op = operations[slug] || operations[config[slug].operation];
    assert.equal(typeof op, 'function');
    const res = op(defaultVals(config[slug]));
    const text = resultText(res);
    assert.ok(text && text.trim().length > 0, 'empty result');
  });
});

test('acceleration-calculator default gives 5 m/s^2', function () {
  const res = operations['acceleration-calculator'](defaultVals(config['acceleration-calculator']));
  assert.match(resultText(res), /5/);
});

console.log(checks + ' physics op checks passed');
