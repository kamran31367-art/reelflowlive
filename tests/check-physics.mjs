import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const runtimePath = new URL('../src/assets/js/tools/physics.js', import.meta.url);
const runtime = fs.readFileSync(runtimePath, 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(runtime, context);
const operations = context.window.CT_PHYSICS_OPERATIONS;
const internal = context.window.CT_PHYSICS_INTERNAL;
const configs = JSON.parse(fs.readFileSync(new URL('../src/_data/physicsTools.json', import.meta.url), 'utf8'));
let checks = 0;

const slugs = [
  'length-distance-converter',
  'mass-weight-converter',
  'area-converter',
  'volume-capacity-converter',
  'time-duration-converter',
  'speed-velocity-converter',
  'acceleration-converter',
  'temperature-converter',
  'pressure-converter',
  'force-converter',
  'energy-work-heat-converter',
  'power-converter',
  'density-specific-gravity-converter',
  'torque-converter',
  'frequency-angular-velocity-converter',
  'speed-distance-time-calculator',
  'acceleration-calculator',
  'force-weight-calculator',
  'work-power-calculator',
  'momentum-impulse-calculator',
  'kinetic-potential-energy-calculator',
  'free-fall-calculator',
  'centripetal-force-calculator',
  'pendulum-calculator',
  'mechanical-advantage-calculator',
  'density-calculator',
  'hydrostatic-pressure-calculator',
  'buoyancy-calculator',
  'ohms-law-calculator',
  'series-parallel-resistance-calculator'
];

const examples = {
  'length-distance-converter': { value: 1, fromUnit: 'mi', toUnit: 'km' },
  'mass-weight-converter': { value: 1, fromUnit: 'lb', toUnit: 'kg' },
  'area-converter': { value: 1, fromUnit: 'acre', toUnit: 'm2' },
  'volume-capacity-converter': { value: 1, fromUnit: 'usGal', toUnit: 'mL' },
  'time-duration-converter': { value: 1, fromUnit: 'year', toUnit: 'day' },
  'speed-velocity-converter': { value: 60, fromUnit: 'mph', toUnit: 'mps' },
  'acceleration-converter': { value: 1, fromUnit: 'g', toUnit: 'mps2' },
  'temperature-converter': { value: 32, fromUnit: 'F', toUnit: 'C' },
  'pressure-converter': { value: 1, fromUnit: 'atm', toUnit: 'Pa' },
  'force-converter': { value: 1, fromUnit: 'lbf', toUnit: 'N' },
  'energy-work-heat-converter': { value: 1, fromUnit: 'kWh', toUnit: 'J' },
  'power-converter': { value: 1, fromUnit: 'hp', toUnit: 'W' },
  'density-specific-gravity-converter': { value: 1, fromUnit: 'SG', toUnit: 'kgm3' },
  'torque-converter': { value: 1, fromUnit: 'lbfFt', toUnit: 'Nm' },
  'frequency-angular-velocity-converter': { value: 60, fromUnit: 'rpm', toUnit: 'Hz' },
  'speed-distance-time-calculator': { solveFor: 'speed', distance: 100, distanceUnit: 'm', time: 20, timeUnit: 's', speed: 5, speedUnit: 'mps' },
  'acceleration-calculator': { solveFor: 'acceleration', initialVelocity: 0, finalVelocity: 10, velocityUnit: 'mps', time: 2, acceleration: 5, accelerationUnit: 'mps2' },
  'force-weight-calculator': { mode: 'force', solveFor: 'force', mass: 10, acceleration: 2, gravity: 9.80665, force: 20 },
  'work-power-calculator': { solveFor: 'work', force: 50, distance: 3, work: 150, power: 50, time: 3 },
  'momentum-impulse-calculator': { solveFor: 'momentum', impulseMethod: 'force', mass: 2, velocity: 3, initialVelocity: 0, finalVelocity: 3, force: 10, time: 2 },
  'kinetic-potential-energy-calculator': { mode: 'kinetic', mass: 2, velocity: 3, height: 5, referenceHeight: 0, gravity: 9.80665, springConstant: 200, displacement: 0.2 },
  'free-fall-calculator': { solveFor: 'time', height: 20, time: 2, gravity: 9.80665, initialVelocity: 0 },
  'centripetal-force-calculator': { solveFor: 'force', mass: 2, speed: 10, radius: 5, force: 40 },
  'pendulum-calculator': { solveFor: 'period', length: 1, gravity: 9.80665, period: 2 },
  'mechanical-advantage-calculator': { mode: 'general', effort: 20, load: 100, effortArm: 4, loadArm: 1, slopeLength: 10, height: 2, supportingStrands: 4 },
  'density-calculator': { solveFor: 'density', mass: 10, volume: 2, density: 5 },
  'hydrostatic-pressure-calculator': { solveFor: 'pressure', pressure: 98066.5, depth: 10, density: 1000, gravity: 9.80665 },
  'buoyancy-calculator': { solveFor: 'force', force: 98.0665, volume: 0.01, density: 1000, gravity: 9.80665 },
  'ohms-law-calculator': { solveFor: 'current', voltage: 12, current: 2, resistance: 6, power: 24 },
  'series-parallel-resistance-calculator': { solveFor: 'equivalent', mode: 'parallel', resistors: '6, 3', unit: 'ohm', target: 2 }
};

const referenceFactors = {
  length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, um: 0.000001, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852 },
  mass: { kg: 1, g: 0.001, mg: 0.000001, t: 1000, lb: 0.45359237, oz: 0.45359237 / 16, slug: 0.45359237 * 9.80665 / 0.3048 },
  force: { N: 1, kN: 1000, mN: 0.001, dyn: 0.00001, lbf: 0.45359237 * 9.80665, kgf: 9.80665 },
  area: { m2: 1, km2: 1000000, cm2: 0.0001, mm2: 0.000001, in2: 0.0254 ** 2, ft2: 0.3048 ** 2, yd2: 0.9144 ** 2, mi2: 1609.344 ** 2, ha: 10000, acre: 43560 * 0.3048 ** 2 },
  volume: { m3: 1, cm3: 0.000001, mm3: 0.000000001, L: 0.001, mL: 0.000001, in3: 0.0254 ** 3, ft3: 0.3048 ** 3, usGal: 231 * 0.0254 ** 3, usQt: 231 * 0.0254 ** 3 / 4, usPt: 231 * 0.0254 ** 3 / 8, usFlOz: 231 * 0.0254 ** 3 / 128, impGal: 0.00454609 },
  time: { ns: 0.000000001, us: 0.000001, ms: 0.001, s: 1, min: 60, h: 3600, day: 86400, week: 604800, year: 31557600 },
  speed: { mps: 1, kmph: 1000 / 3600, mph: 1609.344 / 3600, fps: 0.3048, knot: 1852 / 3600, cmps: 0.01 },
  acceleration: { mps2: 1, cmps2: 0.01, fps2: 0.3048, g: 9.80665 },
  pressure: { Pa: 1, kPa: 1000, MPa: 1000000, bar: 100000, mbar: 100, atm: 101325, mmHg: 133.322387415, Torr: 101325 / 760, psi: 0.45359237 * 9.80665 / (0.0254 ** 2), inHg: 3386.389 },
  energy: { J: 1, kJ: 1000, MJ: 1000000, cal: 4.184, kcal: 4184, eV: 1.602176634e-19, Wh: 3600, kWh: 3600000, BTU: 1055.05585262, erg: 0.0000001 },
  power: { W: 1, kW: 1000, MW: 1000000, hp: 550 * 0.3048 * 0.45359237 * 9.80665, btuPerH: 1055.05585262 / 3600, calPerS: 4.184 },
  density: { kgm3: 1, gcm3: 1000, kgL: 1000, lbmft3: 0.45359237 / (0.3048 ** 3), lbin3: 0.45359237 / (0.0254 ** 3) },
  torque: { Nm: 1, kNm: 1000, Ncm: 0.01, mNm: 0.001, lbfFt: 0.45359237 * 9.80665 * 0.3048, lbfIn: 0.45359237 * 9.80665 * 0.0254, kgfm: 9.80665 },
  frequency: { Hz: 1, kHz: 1000, MHz: 1000000, rpm: 1 / 60, radps: 1 / (2 * Math.PI), degps: 1 / 360 }
};

function test(name, callback) {
  callback();
  checks += 1;
  console.log('PASS  ' + name);
}

function run(slug, values) {
  assert.equal(typeof operations[slug], 'function', slug + ' operation is registered');
  const output = operations[slug](values);
  assert.equal(typeof output, 'string');
  assert.ok(output.length > 20, slug + ' returns a substantive report');
  assert.ok(output.includes('\n'), slug + ' returns a multiline report');
  assert.match(output, /^Formula:/m, slug + ' includes a formula note');
  assert.match(output, /^Assumption:/m, slug + ' includes an assumption note');
  return output;
}

function field(output, label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = output.match(new RegExp('^' + escaped + ': (.+)$', 'm'));
  assert.ok(match, label + ' is present');
  return match[1];
}

function numberField(output, label) {
  return Number.parseFloat(field(output, label));
}

function close(actual, expected, relativeTolerance = 1e-7, absoluteTolerance = 1e-12) {
  const tolerance = Math.max(absoluteTolerance, Math.abs(expected) * relativeTolerance);
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' is close to ' + expected);
}

function rejects(slug, values, pattern) {
  assert.throws(() => operations[slug](values), pattern, slug + ' rejects invalid input');
}

test('all 30 physics operations are registered and return labeled reports', () => {
  assert.deepEqual(Array.from(Object.keys(operations)).sort(), slugs.slice().sort());
  slugs.forEach((slug) => run(slug, examples[slug]));
});

test('all generated default configurations run through their matching operation', () => {
  assert.deepEqual(Object.keys(configs).sort(), slugs.slice().sort());
  slugs.forEach((slug) => {
    const values = Object.fromEntries(configs[slug].fields.map((field) => [field.id, field.value]));
    run(slug, values);
  });
});

test('every converter unit converts to its base unit and back', () => {
  const families = [
    ['length-distance-converter', 'length', 'm'],
    ['mass-weight-converter', 'mass', 'kg'],
    ['mass-weight-converter', 'force', 'N'],
    ['area-converter', 'area', 'm2'],
    ['volume-capacity-converter', 'volume', 'm3'],
    ['time-duration-converter', 'time', 's'],
    ['speed-velocity-converter', 'speed', 'mps'],
    ['acceleration-converter', 'acceleration', 'mps2'],
    ['pressure-converter', 'pressure', 'Pa'],
    ['force-converter', 'force', 'N'],
    ['energy-work-heat-converter', 'energy', 'J'],
    ['power-converter', 'power', 'W'],
    ['density-specific-gravity-converter', 'density', 'kgm3'],
    ['torque-converter', 'torque', 'Nm'],
    ['frequency-angular-velocity-converter', 'frequency', 'Hz']
  ];
  families.forEach(([slug, family, base]) => {
    const table = referenceFactors[family];
    assert.deepEqual(Object.keys(internal.unitFactors[family]).sort(), Object.keys(table).sort());
    Object.keys(table).forEach((unit) => {
      const forward = run(slug, { value: 1, fromUnit: unit, toUnit: base, gravity: 'ignored', referenceDensity: 'ignored' });
      close(numberField(forward, 'Output'), table[unit]);
      const reverse = run(slug, { value: 1, fromUnit: base, toUnit: unit, gravity: 'ignored', referenceDensity: 'ignored' });
      close(numberField(reverse, 'Output'), 1 / table[unit]);
    });
  });
});

test('every generated select option is exposed and runs in a valid context', () => {
  const massFields = configs['mass-weight-converter'].fields;
  ['fromUnit', 'toUnit'].forEach((id) => {
    const field = massFields.find((entry) => entry.id === id);
    assert.ok(field.options.some((option) => option.value === 'mN'));
  });
  assert.equal(field(run('mass-weight-converter', { value: 1, fromUnit: 'mN', toUnit: 'N' }), 'Output'), '0.001 N');

  slugs.forEach((slug) => {
    const fields = configs[slug].fields;
    const values = Object.fromEntries(fields.map((field) => [field.id, field.value]));
    if (slug === 'force-weight-calculator') {
      const solveField = fields.find((field) => field.id === 'solveFor');
      assert.equal(solveField.optionsBy.field, 'mode');
      const modeField = fields.find((field) => field.id === 'mode');
      modeField.options.forEach((mode) => {
        const allowed = solveField.optionsBy.values[mode.value].map((option) => option.value);
        allowed.forEach((solveFor) => run(slug, { ...values, mode: mode.value, solveFor }));
      });
      return;
    }
    if (slug === 'series-parallel-resistance-calculator') {
      const modeField = fields.find((field) => field.id === 'mode');
      const solveField = fields.find((field) => field.id === 'solveFor');
      const unitField = fields.find((field) => field.id === 'unit');
      unitField.options.forEach((unit) => run(slug, { ...values, unit: unit.value }));
      modeField.options.forEach((mode) => {
        run(slug, { ...values, mode: mode.value });
        solveField.options.forEach((solveFor) => {
          run(slug, {
            ...values,
            mode: mode.value,
            solveFor: solveFor.value,
            target: mode.value === 'series' ? 30 : 1
          });
        });
      });
      return;
    }
    fields.filter((field) => field.type === 'select').forEach((field) => {
      field.options.forEach((option) => run(slug, { ...values, [field.id]: option.value }));
    });
  });
});

test('length, mass, area, volume and time use exact standard definitions', () => {
  assert.equal(field(run('length-distance-converter', { value: 1, fromUnit: 'mi', toUnit: 'm' }), 'Output'), '1609.344 m');
  assert.equal(field(run('length-distance-converter', { value: 1, fromUnit: 'nmi', toUnit: 'm' }), 'Output'), '1852 m');
  assert.equal(field(run('mass-weight-converter', { value: 1, fromUnit: 'lb', toUnit: 'kg', gravity: 'ignored' }), 'Output'), '0.45359237 kg');
  assert.equal(field(run('area-converter', { value: 1, fromUnit: 'acre', toUnit: 'm2' }), 'Output'), '4046.8564 m2');
  close(numberField(run('area-converter', { value: 1, fromUnit: 'acre', toUnit: 'm2' }), 'Output'), 4046.8564224);
  assert.equal(field(run('volume-capacity-converter', { value: 1, fromUnit: 'usGal', toUnit: 'mL' }), 'Output'), '3785.4118 mL');
  close(numberField(run('volume-capacity-converter', { value: 1, fromUnit: 'usGal', toUnit: 'mL' }), 'Output'), 3785.411784);
  close(numberField(run('volume-capacity-converter', { value: 1, fromUnit: 'usQt', toUnit: 'mL' }), 'Output'), 946.352946);
  close(numberField(run('volume-capacity-converter', { value: 1, fromUnit: 'usPt', toUnit: 'mL' }), 'Output'), 473.176473);
  close(numberField(run('volume-capacity-converter', { value: 1, fromUnit: 'usFlOz', toUnit: 'mL' }), 'Output'), 29.5735295625);
  assert.equal(field(run('volume-capacity-converter', { value: 1, fromUnit: 'impGal', toUnit: 'mL' }), 'Output'), '4546.09 mL');
  assert.equal(field(run('time-duration-converter', { value: 1, fromUnit: 'year', toUnit: 'day' }), 'Output'), '365.25 day');
  assert.equal(field(run('time-duration-converter', { value: 1, fromUnit: 'year', toUnit: 's' }), 'Output'), '31557600 s');
});

test('speed, acceleration, temperature and pressure match reference values', () => {
  assert.equal(field(run('speed-velocity-converter', { value: 60, fromUnit: 'mph', toUnit: 'mps' }), 'Output'), '26.8224 mps');
  assert.equal(field(run('acceleration-converter', { value: 1, fromUnit: 'g', toUnit: 'mps2' }), 'Output'), '9.80665 mps2');
  assert.equal(field(run('temperature-converter', { value: 32, fromUnit: 'F', toUnit: 'C' }), 'Output'), '0 C');
  assert.equal(field(run('temperature-converter', { value: 273.15, fromUnit: 'K', toUnit: 'C' }), 'Output'), '0 C');
  assert.equal(field(run('pressure-converter', { value: 1, fromUnit: 'atm', toUnit: 'Pa' }), 'Output'), '101325 Pa');
  close(numberField(run('pressure-converter', { value: 1, fromUnit: 'psi', toUnit: 'Pa' }), 'Output'), 6894.757293168361);
  close(numberField(run('pressure-converter', { value: 1, fromUnit: 'inHg', toUnit: 'Pa' }), 'Output'), 3386.389);
  assert.equal(field(run('pressure-converter', { value: 760, fromUnit: 'mmHg', toUnit: 'atm' }), 'Output'), '1.0000001 atm');
  assert.equal(field(run('pressure-converter', { value: 1, fromUnit: 'mmHg', toUnit: 'Torr' }), 'Output'), '1.0000001 Torr');
  assert.equal(field(run('pressure-converter', { value: 760, fromUnit: 'Torr', toUnit: 'atm' }), 'Output'), '1 atm');
});

test('force, energy, power, density, torque and frequency conventions are disclosed and exact', () => {
  assert.equal(field(run('force-converter', { value: 1, fromUnit: 'lbf', toUnit: 'N' }), 'Output'), '4.4482216 N');
  assert.equal(field(run('force-converter', { value: 1, fromUnit: 'kgf', toUnit: 'N' }), 'Output'), '9.80665 N');
  assert.equal(field(run('energy-work-heat-converter', { value: 1, fromUnit: 'kWh', toUnit: 'J' }), 'Output'), '3600000 J');
  const electronVolt = run('energy-work-heat-converter', { value: 1, fromUnit: 'eV', toUnit: 'J' });
  close(numberField(electronVolt, 'Output'), 1.602176634e-19, 5e-8, 1e-27);
  assert.match(electronVolt, /thermochemical/);
  assert.match(electronVolt, /International Table/);
  assert.equal(field(run('energy-work-heat-converter', { value: 1, fromUnit: 'cal', toUnit: 'J' }), 'Output'), '4.184 J');
  close(numberField(run('power-converter', { value: 1, fromUnit: 'hp', toUnit: 'W' }), 'Output'), 745.6998715822702);
  assert.equal(field(run('torque-converter', { value: 1, fromUnit: 'lbfFt', toUnit: 'Nm' }), 'Output'), '1.3558179 Nm');
  assert.equal(field(run('torque-converter', { value: 1, fromUnit: 'kgfm', toUnit: 'Nm' }), 'Output'), '9.80665 Nm');
  assert.equal(field(run('frequency-angular-velocity-converter', { value: 60, fromUnit: 'rpm', toUnit: 'Hz' }), 'Output'), '1 Hz');
  assert.equal(field(run('frequency-angular-velocity-converter', { value: 360, fromUnit: 'degps', toUnit: 'Hz' }), 'Output'), '1 Hz');
  close(numberField(run('frequency-angular-velocity-converter', { value: 2 * Math.PI, fromUnit: 'radps', toUnit: 'Hz' }), 'Output'), 1);
});

test('mass and weight cross-conversion uses gravity only when required', () => {
  const sameFamily = run('mass-weight-converter', { value: 1, fromUnit: 'slug', toUnit: 'lb', gravity: 'not-a-number' });
  close(numberField(sameFamily, 'Output'), internal.constants.SLUG_KG / internal.constants.POUND_KG);
  assert.equal(field(sameFamily, 'Gravity'), 'not required');
  assert.equal(field(run('mass-weight-converter', { value: 1, fromUnit: 'kg', toUnit: 'N' }), 'Output'), '9.80665 N');
  assert.equal(field(run('mass-weight-converter', { value: 1, fromUnit: 'kg', toUnit: 'N', gravity: 1 }), 'Output'), '1 N');
  assert.equal(field(run('mass-weight-converter', { value: 1, fromUnit: 'lbf', toUnit: 'lb' }), 'Output'), '1 lb');
  rejects('mass-weight-converter', { value: 1, fromUnit: 'kg', toUnit: 'N', gravity: 0 }, /greater than zero/);
  rejects('mass-weight-converter', { value: 1, fromUnit: 'kg', toUnit: 'N', gravity: -2 }, /greater than zero/);
});

test('specific gravity cross-conversion uses a positive reference density only when required', () => {
  const sameFamily = run('density-specific-gravity-converter', { value: 2, fromUnit: 'SG', toUnit: 'SG', referenceDensity: 'ignored' });
  assert.equal(field(sameFamily, 'Output'), '2 SG');
  assert.equal(field(sameFamily, 'Reference density'), 'not required');
  assert.equal(field(run('density-specific-gravity-converter', { value: 1, fromUnit: 'SG', toUnit: 'kgm3' }), 'Output'), '1000 kgm3');
  assert.equal(field(run('density-specific-gravity-converter', { value: 1, fromUnit: 'SG', toUnit: 'kgm3', referenceDensity: 2000 }), 'Output'), '2000 kgm3');
  assert.equal(field(run('density-specific-gravity-converter', { value: 1000, fromUnit: 'kgm3', toUnit: 'SG' }), 'Output'), '1 SG');
  assert.equal(field(run('density-specific-gravity-converter', { value: 1000, fromUnit: 'kgm3', toUnit: 'SG', referenceDensity: 2000 }), 'Output'), '0.5 SG');
  rejects('density-specific-gravity-converter', { value: 1, fromUnit: 'SG', toUnit: 'kgm3', referenceDensity: 0 }, /greater than zero/);
});

test('temperature conversion accepts absolute zero and rejects every colder scale value', () => {
  const boundaries = [
    { value: -273.15, fromUnit: 'C', toUnit: 'K', expected: 0 },
    { value: -459.67, fromUnit: 'F', toUnit: 'K', expected: 0 },
    { value: 0, fromUnit: 'K', toUnit: 'C', expected: -273.15 },
    { value: 0, fromUnit: 'R', toUnit: 'F', expected: -459.67 }
  ];
  boundaries.forEach((entry) => close(numberField(run('temperature-converter', entry), 'Output'), entry.expected));
  rejects('temperature-converter', { value: -273.150001, fromUnit: 'C', toUnit: 'K' }, /absolute zero/);
  rejects('temperature-converter', { value: -459.670001, fromUnit: 'F', toUnit: 'K' }, /absolute zero/);
  rejects('temperature-converter', { value: -0.001, fromUnit: 'K', toUnit: 'C' }, /absolute zero/);
  rejects('temperature-converter', { value: -0.001, fromUnit: 'R', toUnit: 'K' }, /absolute zero/);
});

test('speed, distance and time solve every target with unit conversion', () => {
  assert.equal(field(run('speed-distance-time-calculator', { solveFor: 'speed', distance: 100, distanceUnit: 'm', time: 20, timeUnit: 's', speedUnit: 'mps' }), 'Speed'), '5 mps');
  assert.equal(field(run('speed-distance-time-calculator', { solveFor: 'distance', distanceUnit: 'mi', time: 2, timeUnit: 'h', speed: 60, speedUnit: 'mph' }), 'Distance'), '120 mi');
  assert.equal(field(run('speed-distance-time-calculator', { solveFor: 'time', distance: 1, distanceUnit: 'km', timeUnit: 'min', speed: 60, speedUnit: 'kmph' }), 'Time'), '1 min');
});

test('acceleration solves every target and supports signed motion', () => {
  const base = { velocityUnit: 'mps', accelerationUnit: 'mps2' };
  assert.equal(field(run('acceleration-calculator', { ...base, solveFor: 'acceleration', initialVelocity: 0, finalVelocity: 10, time: 2 }), 'Acceleration'), '5 mps2');
  assert.equal(field(run('acceleration-calculator', { ...base, solveFor: 'initialVelocity', finalVelocity: 10, time: 2, acceleration: 5 }), 'Initial velocity'), '0 mps');
  assert.equal(field(run('acceleration-calculator', { ...base, solveFor: 'finalVelocity', initialVelocity: 0, time: 2, acceleration: 5 }), 'Final velocity'), '10 mps');
  assert.equal(field(run('acceleration-calculator', { ...base, solveFor: 'time', initialVelocity: 0, finalVelocity: 10, acceleration: 5 }), 'Time'), '2 s');
  assert.equal(field(run('acceleration-calculator', { ...base, solveFor: 'acceleration', initialVelocity: 10, finalVelocity: 0, time: 2 }), 'Acceleration'), '-5 mps2');
  assert.equal(field(run('acceleration-calculator', { solveFor: 'acceleration', velocityUnit: 'kmph', accelerationUnit: 'cmps2', initialVelocity: 0, finalVelocity: 36, time: 2 }), 'Acceleration'), '500 cmps2');
  rejects('acceleration-calculator', { ...base, solveFor: 'time', initialVelocity: 0, finalVelocity: 10, acceleration: 0 }, /nonzero/);
  rejects('acceleration-calculator', { ...base, solveFor: 'time', initialVelocity: 10, finalVelocity: 0, acceleration: 5 }, /positive time/);
});

test('force and weight modes solve all relevant targets', () => {
  assert.equal(field(run('force-weight-calculator', { mode: 'force', solveFor: 'force', mass: 10, acceleration: 2 }), 'Force'), '20 N');
  assert.equal(field(run('force-weight-calculator', { mode: 'force', solveFor: 'mass', force: 20, acceleration: 2 }), 'Mass'), '10 kg');
  assert.equal(field(run('force-weight-calculator', { mode: 'force', solveFor: 'acceleration', force: 20, mass: 10 }), 'Acceleration'), '2 m/s2');
  assert.equal(field(run('force-weight-calculator', { mode: 'weight', solveFor: 'weight', mass: 10, gravity: 9.80665 }), 'Weight'), '98.0665 N');
  assert.equal(field(run('force-weight-calculator', { mode: 'weight', solveFor: 'mass', weight: 196.133, gravity: 9.80665 }), 'Mass'), '20 kg');
  assert.equal(field(run('force-weight-calculator', { mode: 'weight', solveFor: 'gravity', weight: 196.133, mass: 20 }), 'Gravity'), '9.80665 m/s2');
  rejects('force-weight-calculator', { mode: 'weight', solveFor: 'force', mass: 10, gravity: 9.80665 }, /supported value to solve for/);
});

test('generated force and weight controls support every browser solve mode', () => {
  const fields = configs['force-weight-calculator'].fields;
  const values = Object.fromEntries(fields.map((field) => [field.id, field.value]));
  assert.ok(fields.some((field) => field.id === 'weight' && field.type === 'number'));
  const cases = [
    ['force', 'force', 'Force'],
    ['force', 'mass', 'Mass'],
    ['force', 'acceleration', 'Acceleration'],
    ['weight', 'weight', 'Weight'],
    ['weight', 'mass', 'Mass'],
    ['weight', 'gravity', 'Gravity']
  ];
  cases.forEach(([mode, solveFor, label]) => {
    const output = run('force-weight-calculator', { ...values, mode, solveFor });
    assert.ok(field(output, label));
  });
});

test('work and power solve every target and preserve signs', () => {
  assert.equal(field(run('work-power-calculator', { solveFor: 'work', force: 50, distance: 3 }), 'Work'), '150 J');
  assert.equal(field(run('work-power-calculator', { solveFor: 'power', work: 150, time: 3 }), 'Power'), '50 W');
  assert.equal(field(run('work-power-calculator', { solveFor: 'time', work: 150, power: 50 }), 'Time'), '3 s');
  assert.equal(field(run('work-power-calculator', { solveFor: 'work', force: -50, distance: 3 }), 'Work'), '-150 J');
  assert.equal(field(run('work-power-calculator', { solveFor: 'time', work: -150, power: -50 }), 'Time'), '3 s');
  rejects('work-power-calculator', { solveFor: 'time', work: 150, power: 0 }, /nonzero/);
  rejects('work-power-calculator', { solveFor: 'time', work: -150, power: 50 }, /positive time/);
});

test('momentum and both impulse methods produce consistent results', () => {
  assert.equal(field(run('momentum-impulse-calculator', { solveFor: 'momentum', mass: 2, velocity: 3 }), 'Momentum'), '6 kg m/s');
  assert.equal(field(run('momentum-impulse-calculator', { solveFor: 'impulse', impulseMethod: 'force', force: 10, time: 2 }), 'Impulse'), '20 N s');
  assert.equal(field(run('momentum-impulse-calculator', { solveFor: 'impulse', impulseMethod: 'momentumChange', mass: 2, initialVelocity: 1, finalVelocity: 4 }), 'Impulse'), '6 N s');
  assert.equal(field(run('momentum-impulse-calculator', { solveFor: 'momentum', mass: 2, velocity: -3 }), 'Momentum'), '-6 kg m/s');
});

test('kinetic, gravitational and elastic energy use the selected mode only', () => {
  assert.equal(field(run('kinetic-potential-energy-calculator', { mode: 'kinetic', mass: 2, velocity: 3 }), 'Energy'), '9 J');
  assert.equal(field(run('kinetic-potential-energy-calculator', { mode: 'gravitational', mass: 2, gravity: 9.80665, height: 5, referenceHeight: 0 }), 'Energy'), '98.0665 J');
  assert.equal(field(run('kinetic-potential-energy-calculator', { mode: 'gravitational', mass: 2, gravity: 10, height: 3, referenceHeight: 5 }), 'Energy'), '-40 J');
  assert.equal(field(run('kinetic-potential-energy-calculator', { mode: 'elastic', springConstant: 200, displacement: 0.2 }), 'Energy'), '4 J');
  assert.equal(field(run('kinetic-potential-energy-calculator', { mode: 'elastic', springConstant: 200, displacement: -0.2 }), 'Energy'), '4 J');
});

test('free fall solves every target and selects the physical nonnegative root', () => {
  const time = run('free-fall-calculator', { solveFor: 'time', height: 20, gravity: 9.80665, initialVelocity: 0 });
  close(numberField(time, 'Time'), Math.sqrt(40 / 9.80665));
  assert.equal(field(run('free-fall-calculator', { solveFor: 'velocity', time: 2, gravity: 9.80665, initialVelocity: 0 }), 'Velocity'), '19.6133 m/s');
  assert.equal(field(run('free-fall-calculator', { solveFor: 'distance', time: 2, gravity: 10, initialVelocity: 0 }), 'Distance'), '20 m');
  close(numberField(run('free-fall-calculator', { solveFor: 'time', height: 5, gravity: 10, initialVelocity: -10 }), 'Time'), 1 + Math.sqrt(2));
  close(internal.solveFreeFallTime(0, 10, -10), 2);
  assert.equal(internal.solveFreeFallTime(0, 10, 10), 0);
  rejects('free-fall-calculator', { solveFor: 'time', height: -1, gravity: 10, initialVelocity: 0 }, /cannot be negative/);
});

test('centripetal force, pendulum and mechanical advantage solve every mode', () => {
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'force', mass: 2, speed: 10, radius: 5 }), 'Force'), '40 N');
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'radius', mass: 2, speed: 10, force: 40 }), 'Radius'), '5 m');
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'speed', mass: 2, radius: 5, force: 40 }), 'Speed'), '10 m/s');
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'mass', speed: 10, radius: 5, force: 40 }), 'Mass'), '2 kg');
  close(numberField(run('pendulum-calculator', { solveFor: 'period', length: 1, gravity: 9.80665 }), 'Period'), 2 * Math.PI * Math.sqrt(1 / 9.80665));
  close(numberField(run('pendulum-calculator', { solveFor: 'length', gravity: 9.80665, period: 2 }), 'Length'), 9.80665 * 4 / (4 * Math.PI * Math.PI));
  close(numberField(run('pendulum-calculator', { solveFor: 'gravity', length: 1, period: 2 }), 'Gravity'), Math.PI * Math.PI);
  assert.equal(field(run('mechanical-advantage-calculator', { mode: 'general', effort: 20, load: 100 }), 'Mechanical advantage'), '5');
  assert.equal(field(run('mechanical-advantage-calculator', { mode: 'lever', effortArm: 4, loadArm: 1 }), 'Mechanical advantage'), '4');
  assert.equal(field(run('mechanical-advantage-calculator', { mode: 'inclinedPlane', slopeLength: 10, height: 2 }), 'Mechanical advantage'), '5');
  assert.equal(field(run('mechanical-advantage-calculator', { mode: 'pulley', supportingStrands: 4 }), 'Mechanical advantage'), '4');
  rejects('centripetal-force-calculator', { solveFor: 'radius', mass: 2, speed: 0, force: 40 }, /Positive speed and force/);
  rejects('mechanical-advantage-calculator', { mode: 'inclinedPlane', slopeLength: 1, height: 2 }, /Height cannot be greater/);
  const strands = configs['mechanical-advantage-calculator'].fields.find((field) => field.id === 'supportingStrands');
  assert.equal(strands.step, 1);
  assert.ok(strands.max >= 4);
});

test('density, hydrostatic pressure and buoyancy solve every target', () => {
  assert.equal(field(run('density-calculator', { solveFor: 'density', mass: 10, volume: 2 }), 'Density'), '5 kg/m3');
  assert.equal(field(run('density-calculator', { solveFor: 'mass', density: 5, volume: 2 }), 'Mass'), '10 kg');
  assert.equal(field(run('density-calculator', { solveFor: 'volume', mass: 10, density: 5 }), 'Volume'), '2 m3');
  assert.equal(field(run('hydrostatic-pressure-calculator', { solveFor: 'pressure', density: 1000, gravity: 9.80665, depth: 10 }), 'Pressure'), '98066.5 Pa');
  assert.equal(field(run('hydrostatic-pressure-calculator', { solveFor: 'depth', pressure: 98066.5, density: 1000, gravity: 9.80665 }), 'Depth'), '10 m');
  assert.equal(field(run('hydrostatic-pressure-calculator', { solveFor: 'density', pressure: 98066.5, gravity: 9.80665, depth: 10 }), 'Density'), '1000 kg/m3');
  assert.equal(field(run('hydrostatic-pressure-calculator', { solveFor: 'gravity', pressure: 98066.5, density: 1000, depth: 10 }), 'Gravity'), '9.80665 m/s2');
  assert.equal(field(run('buoyancy-calculator', { solveFor: 'force', density: 1000, gravity: 9.80665, volume: 0.01 }), 'Buoyant force'), '98.0665 N');
  assert.equal(field(run('buoyancy-calculator', { solveFor: 'volume', force: 98.0665, density: 1000, gravity: 9.80665 }), 'Volume'), '0.01 m3');
  assert.equal(field(run('buoyancy-calculator', { solveFor: 'density', force: 98.0665, volume: 0.01, gravity: 9.80665 }), 'Density'), '1000 kg/m3');
});

test('Ohm law solves voltage, current, resistance and power', () => {
  assert.equal(field(run('ohms-law-calculator', { solveFor: 'voltage', current: 2, resistance: 6 }), 'Voltage'), '12 V');
  assert.equal(field(run('ohms-law-calculator', { solveFor: 'current', voltage: 12, resistance: 6 }), 'Current'), '2 A');
  assert.equal(field(run('ohms-law-calculator', { solveFor: 'resistance', voltage: 12, current: 2 }), 'Resistance'), '6 ohm');
  assert.equal(field(run('ohms-law-calculator', { solveFor: 'power', voltage: 12, current: 2 }), 'Power'), '24 W');
  rejects('ohms-law-calculator', { solveFor: 'resistance', voltage: 12, current: 0 }, /greater than zero/);
});

test('series and parallel resistance handle equivalent and missing resistors', () => {
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '6,3', unit: 'ohm' }), 'Equivalent resistance'), '9 ohm');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'parallel', resistors: '6,3', unit: 'ohm' }), 'Equivalent resistance'), '2 ohm');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'series', resistors: '6,3', unit: 'ohm', target: 12 }), 'Missing resistance'), '3 ohm');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'parallel', resistors: '6,3', unit: 'ohm', target: 1 }), 'Missing resistance'), '2 ohm');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '1,2', unit: 'kohm' }), 'Equivalent resistance'), '3 kohm');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'parallel', resistors: '1000000,1000000', unit: 'ohm' }), 'Equivalent resistance'), '500000 ohm');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '1', unit: 'mohm' }), 'Equivalent resistance'), '1 mohm');
  assert.equal(internal.resistanceFactors.mohm, 1000000);
  rejects('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'series', resistors: '6,3', unit: 'ohm', target: 9 }, /greater than/);
  rejects('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'parallel', resistors: '6,3', unit: 'ohm', target: 2 }, /less than/);
  rejects('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'parallel', resistors: '6,3', unit: 'ohm', target: 3 }, /less than/);
});

test('irrelevant stale numeric fields do not block any selected mode or solve target', () => {
  const stale = 'not-a-number';
  const cases = [
    ['speed-distance-time-calculator', { solveFor: 'speed', distance: 100, distanceUnit: 'm', time: 20, timeUnit: 's', speed: stale, speedUnit: 'mps' }],
    ['speed-distance-time-calculator', { solveFor: 'distance', distance: stale, distanceUnit: 'm', time: 20, timeUnit: 's', speed: 5, speedUnit: 'mps' }],
    ['speed-distance-time-calculator', { solveFor: 'time', distance: 100, distanceUnit: 'm', time: stale, timeUnit: 's', speed: 5, speedUnit: 'mps' }],
    ['acceleration-calculator', { solveFor: 'acceleration', initialVelocity: 0, finalVelocity: 10, velocityUnit: 'mps', time: 2, acceleration: stale, accelerationUnit: 'mps2' }],
    ['acceleration-calculator', { solveFor: 'initialVelocity', initialVelocity: stale, finalVelocity: 10, velocityUnit: 'mps', time: 2, acceleration: 5, accelerationUnit: 'mps2' }],
    ['acceleration-calculator', { solveFor: 'finalVelocity', initialVelocity: 0, finalVelocity: stale, velocityUnit: 'mps', time: 2, acceleration: 5, accelerationUnit: 'mps2' }],
    ['acceleration-calculator', { solveFor: 'time', initialVelocity: 0, finalVelocity: 10, velocityUnit: 'mps', time: stale, acceleration: 5, accelerationUnit: 'mps2' }],
    ['force-weight-calculator', { mode: 'force', solveFor: 'force', mass: 10, acceleration: 2, force: stale, gravity: stale }],
    ['force-weight-calculator', { mode: 'force', solveFor: 'mass', mass: stale, force: 20, acceleration: 2, gravity: stale }],
    ['force-weight-calculator', { mode: 'force', solveFor: 'acceleration', mass: 10, force: 20, acceleration: stale, gravity: stale }],
    ['force-weight-calculator', { mode: 'weight', solveFor: 'weight', mass: 10, gravity: 9.80665, weight: stale, acceleration: stale, force: stale }],
    ['force-weight-calculator', { mode: 'weight', solveFor: 'mass', mass: stale, weight: 98.0665, gravity: 9.80665, acceleration: stale, force: stale }],
    ['force-weight-calculator', { mode: 'weight', solveFor: 'gravity', mass: 10, weight: 98.0665, gravity: stale, acceleration: stale, force: stale }],
    ['work-power-calculator', { solveFor: 'work', force: 50, distance: 3, work: stale, power: stale, time: stale }],
    ['work-power-calculator', { solveFor: 'power', work: 150, time: 3, force: stale, distance: stale }],
    ['work-power-calculator', { solveFor: 'time', work: 150, power: 50, force: stale, distance: stale }],
    ['momentum-impulse-calculator', { solveFor: 'momentum', mass: 2, velocity: 3, impulseMethod: stale, force: stale, time: stale }],
    ['momentum-impulse-calculator', { solveFor: 'impulse', impulseMethod: 'force', force: 10, time: 2, mass: stale, velocity: stale, initialVelocity: stale, finalVelocity: stale }],
    ['momentum-impulse-calculator', { solveFor: 'impulse', impulseMethod: 'momentumChange', mass: 2, initialVelocity: 0, finalVelocity: 3, force: stale, time: stale }],
    ['kinetic-potential-energy-calculator', { mode: 'kinetic', mass: 2, velocity: 3, height: stale, referenceHeight: stale, gravity: stale, springConstant: stale, displacement: stale }],
    ['kinetic-potential-energy-calculator', { mode: 'gravitational', mass: 2, gravity: 10, height: 5, referenceHeight: 0, velocity: stale, springConstant: stale, displacement: stale }],
    ['kinetic-potential-energy-calculator', { mode: 'elastic', springConstant: 200, displacement: 0.2, mass: stale, velocity: stale, height: stale, referenceHeight: stale, gravity: stale }],
    ['free-fall-calculator', { solveFor: 'time', height: 20, gravity: 10, initialVelocity: 0, time: stale }],
    ['free-fall-calculator', { solveFor: 'velocity', time: 2, gravity: 10, initialVelocity: 0, height: stale }],
    ['free-fall-calculator', { solveFor: 'distance', time: 2, gravity: 10, initialVelocity: 0, height: stale }],
    ['centripetal-force-calculator', { solveFor: 'force', mass: 2, speed: 10, radius: 5, force: stale }],
    ['centripetal-force-calculator', { solveFor: 'radius', mass: 2, speed: 10, force: 40, radius: stale }],
    ['centripetal-force-calculator', { solveFor: 'speed', mass: 2, radius: 5, force: 40, speed: stale }],
    ['centripetal-force-calculator', { solveFor: 'mass', speed: 10, radius: 5, force: 40, mass: stale }],
    ['pendulum-calculator', { solveFor: 'period', length: 1, gravity: 10, period: stale }],
    ['pendulum-calculator', { solveFor: 'length', gravity: 10, period: 2, length: stale }],
    ['pendulum-calculator', { solveFor: 'gravity', length: 1, period: 2, gravity: stale }],
    ['mechanical-advantage-calculator', { mode: 'general', effort: 20, load: 100, effortArm: stale, loadArm: stale, slopeLength: stale, height: stale, supportingStrands: stale }],
    ['mechanical-advantage-calculator', { mode: 'lever', effortArm: 4, loadArm: 1, effort: stale, load: stale, slopeLength: stale, height: stale, supportingStrands: stale }],
    ['mechanical-advantage-calculator', { mode: 'inclinedPlane', slopeLength: 10, height: 2, effort: stale, load: stale, effortArm: stale, loadArm: stale, supportingStrands: stale }],
    ['mechanical-advantage-calculator', { mode: 'pulley', supportingStrands: 4, effort: stale, load: stale, effortArm: stale, loadArm: stale, slopeLength: stale, height: stale }],
    ['density-calculator', { solveFor: 'density', mass: 10, volume: 2, density: stale }],
    ['density-calculator', { solveFor: 'mass', density: 5, volume: 2, mass: stale }],
    ['density-calculator', { solveFor: 'volume', mass: 10, density: 5, volume: stale }],
    ['hydrostatic-pressure-calculator', { solveFor: 'pressure', density: 1000, gravity: 10, depth: 2, pressure: stale }],
    ['hydrostatic-pressure-calculator', { solveFor: 'depth', pressure: 20000, density: 1000, gravity: 10, depth: stale }],
    ['hydrostatic-pressure-calculator', { solveFor: 'density', pressure: 20000, gravity: 10, depth: 2, density: stale }],
    ['hydrostatic-pressure-calculator', { solveFor: 'gravity', pressure: 20000, density: 1000, depth: 2, gravity: stale }],
    ['buoyancy-calculator', { solveFor: 'force', density: 1000, gravity: 10, volume: 2, force: stale }],
    ['buoyancy-calculator', { solveFor: 'volume', force: 20000, density: 1000, gravity: 10, volume: stale }],
    ['buoyancy-calculator', { solveFor: 'density', force: 20000, volume: 2, gravity: 10, density: stale }],
    ['ohms-law-calculator', { solveFor: 'voltage', current: 2, resistance: 6, voltage: stale, power: stale }],
    ['ohms-law-calculator', { solveFor: 'current', voltage: 12, resistance: 6, current: stale, power: stale }],
    ['ohms-law-calculator', { solveFor: 'resistance', voltage: 12, current: 2, resistance: stale, power: stale }],
    ['ohms-law-calculator', { solveFor: 'power', voltage: 12, current: 2, resistance: stale }],
    ['series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '6,3', unit: 'ohm', target: stale }]
  ];
  cases.forEach(([slug, values]) => run(slug, values));
});

test('all converters reject unsupported units and physically negative magnitudes', () => {
  slugs.slice(0, 15).forEach((slug) => {
    const base = examples[slug];
    rejects(slug, { ...base, fromUnit: 'unsupported' }, /from unit/);
    rejects(slug, { ...base, toUnit: 'unsupported' }, /to unit/);
  });
  const negativeCases = [
    ['length-distance-converter', { value: -1, fromUnit: 'm', toUnit: 'cm' }],
    ['mass-weight-converter', { value: -1, fromUnit: 'kg', toUnit: 'lb' }],
    ['area-converter', { value: -1, fromUnit: 'm2', toUnit: 'ft2' }],
    ['volume-capacity-converter', { value: -1, fromUnit: 'L', toUnit: 'mL' }],
    ['time-duration-converter', { value: -1, fromUnit: 's', toUnit: 'min' }],
    ['speed-velocity-converter', { value: -1, fromUnit: 'mps', toUnit: 'mph' }],
    ['pressure-converter', { value: -1, fromUnit: 'Pa', toUnit: 'atm' }],
    ['force-converter', { value: -1, fromUnit: 'N', toUnit: 'lbf' }],
    ['energy-work-heat-converter', { value: -1, fromUnit: 'J', toUnit: 'cal' }],
    ['power-converter', { value: -1, fromUnit: 'W', toUnit: 'hp' }],
    ['density-specific-gravity-converter', { value: -1, fromUnit: 'kgm3', toUnit: 'gcm3' }],
    ['frequency-angular-velocity-converter', { value: -1, fromUnit: 'Hz', toUnit: 'rpm' }]
  ];
  negativeCases.forEach(([slug, values]) => rejects(slug, values, /cannot be negative/));
  assert.equal(field(run('acceleration-converter', { value: -1, fromUnit: 'mps2', toUnit: 'cmps2' }), 'Output'), '-100 cmps2');
  assert.equal(field(run('torque-converter', { value: -1, fromUnit: 'Nm', toUnit: 'Ncm' }), 'Output'), '-100 Ncm');
});

test('calculators reject zero, negative, nonfinite and impossible relevant inputs', () => {
  const cases = [
    ['speed-distance-time-calculator', { solveFor: 'speed', distance: -1, distanceUnit: 'm', time: 1, timeUnit: 's', speedUnit: 'mps' }, /cannot be negative/],
    ['speed-distance-time-calculator', { solveFor: 'speed', distance: 1, distanceUnit: 'm', time: 0, timeUnit: 's', speedUnit: 'mps' }, /greater than zero/],
    ['speed-distance-time-calculator', { solveFor: 'time', distance: 1, distanceUnit: 'm', speed: 0, speedUnit: 'mps', timeUnit: 's' }, /greater than zero/],
    ['acceleration-calculator', { solveFor: 'acceleration', initialVelocity: 0, finalVelocity: 1, velocityUnit: 'mps', time: 0, accelerationUnit: 'mps2' }, /greater than zero/],
    ['force-weight-calculator', { mode: 'force', solveFor: 'force', mass: 0, acceleration: 2 }, /greater than zero/],
    ['force-weight-calculator', { mode: 'force', solveFor: 'force', mass: 1, acceleration: -2 }, /cannot be negative/],
    ['force-weight-calculator', { mode: 'weight', solveFor: 'weight', mass: 1, gravity: 0 }, /greater than zero/],
    ['work-power-calculator', { solveFor: 'work', force: 1, distance: 0 }, /greater than zero/],
    ['work-power-calculator', { solveFor: 'power', work: 1, time: -1 }, /greater than zero/],
    ['momentum-impulse-calculator', { solveFor: 'momentum', mass: 0, velocity: 1 }, /greater than zero/],
    ['momentum-impulse-calculator', { solveFor: 'impulse', impulseMethod: 'force', force: 1, time: 0 }, /greater than zero/],
    ['kinetic-potential-energy-calculator', { mode: 'kinetic', mass: -1, velocity: 1 }, /greater than zero/],
    ['kinetic-potential-energy-calculator', { mode: 'gravitational', mass: 1, gravity: 0, height: 1, referenceHeight: 0 }, /greater than zero/],
    ['kinetic-potential-energy-calculator', { mode: 'elastic', springConstant: 0, displacement: 1 }, /greater than zero/],
    ['free-fall-calculator', { solveFor: 'velocity', time: 0, gravity: 10, initialVelocity: 0 }, /greater than zero/],
    ['free-fall-calculator', { solveFor: 'distance', time: 1, gravity: -10, initialVelocity: 0 }, /greater than zero/],
    ['centripetal-force-calculator', { solveFor: 'force', mass: 1, speed: -1, radius: 1 }, /cannot be negative/],
    ['centripetal-force-calculator', { solveFor: 'force', mass: 1, speed: 1, radius: 0 }, /greater than zero/],
    ['pendulum-calculator', { solveFor: 'period', length: 0, gravity: 10 }, /greater than zero/],
    ['pendulum-calculator', { solveFor: 'length', gravity: 10, period: -1 }, /greater than zero/],
    ['mechanical-advantage-calculator', { mode: 'general', effort: 0, load: 1 }, /greater than zero/],
    ['mechanical-advantage-calculator', { mode: 'lever', effortArm: 1, loadArm: -1 }, /greater than zero/],
    ['mechanical-advantage-calculator', { mode: 'inclinedPlane', slopeLength: 1, height: 0 }, /greater than zero/],
    ['mechanical-advantage-calculator', { mode: 'pulley', supportingStrands: 0 }, /greater than zero/],
    ['density-calculator', { solveFor: 'density', mass: -1, volume: 1 }, /cannot be negative/],
    ['density-calculator', { solveFor: 'mass', density: 1, volume: 0 }, /greater than zero/],
    ['hydrostatic-pressure-calculator', { solveFor: 'pressure', density: 1, gravity: 10, depth: 0 }, /greater than zero/],
    ['hydrostatic-pressure-calculator', { solveFor: 'depth', pressure: -1, density: 1, gravity: 10 }, /cannot be negative/],
    ['hydrostatic-pressure-calculator', { solveFor: 'density', pressure: 0, gravity: 10, depth: 1 }, /positive density/],
    ['buoyancy-calculator', { solveFor: 'force', density: 1, gravity: 10, volume: 0 }, /greater than zero/],
    ['buoyancy-calculator', { solveFor: 'volume', force: -1, density: 1, gravity: 10 }, /cannot be negative/],
    ['ohms-law-calculator', { solveFor: 'current', voltage: 1, resistance: 0 }, /greater than zero/],
    ['ohms-law-calculator', { solveFor: 'voltage', current: -1, resistance: 1 }, /cannot be negative/],
    ['series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '0,1', unit: 'ohm' }, /greater than zero/],
    ['series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'parallel', resistors: '-1,2', unit: 'ohm' }, /greater than zero/],
    ['series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: 'Infinity,2', unit: 'ohm' }, /finite number/],
    ['series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '1,,2', unit: 'ohm' }, /cannot be empty/],
    ['series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: '', unit: 'ohm' }, /Enter resistor list/]
  ];
  cases.forEach(([slug, values, pattern]) => rejects(slug, values, pattern));
});

test('all operations reject invalid objects, missing values and nonfinite relevant numbers', () => {
  slugs.forEach((slug) => {
    assert.throws(() => operations[slug](null), /plain object/);
    assert.throws(() => operations[slug]([]), /plain object/);
    assert.throws(() => operations[slug]({}), /.+/);
  });
  slugs.forEach((slug) => {
    if (slug === 'series-parallel-resistance-calculator') {
      rejects(slug, { solveFor: 'equivalent', mode: 'series', resistors: 'NaN', unit: 'ohm' }, /finite number/);
      return;
    }
    const values = { ...examples[slug] };
    const relevantKey = slug === 'hydrostatic-pressure-calculator' || slug === 'buoyancy-calculator' ? 'density' : null;
    const numericKey = relevantKey || Object.keys(values).find((key) => typeof values[key] === 'number');
    values[numericKey] = Infinity;
    rejects(slug, values, /finite number/);
  });
  rejects('length-distance-converter', { value: 'NaN', fromUnit: 'm', toUnit: 'cm' }, /finite number/);
  rejects('length-distance-converter', { value: '', fromUnit: 'm', toUnit: 'cm' }, /Enter value/);
  rejects('length-distance-converter', { value: true, fromUnit: 'm', toUnit: 'cm' }, /finite number/);
  rejects('length-distance-converter', { value: 1e308, fromUnit: 'km', toUnit: 'm' }, /non-finite/);
  rejects('speed-distance-time-calculator', { solveFor: 'speed', distance: 1e308, distanceUnit: 'm', time: 1e-308, timeUnit: 's', speedUnit: 'mps' }, /non-finite/);
});

test('resistor lists enforce the 100-resistor limit for equivalent and missing solves', () => {
  const hundred = Array.from({ length: 100 }, (_, index) => String(index + 1)).join(',');
  const ninetyNine = Array.from({ length: 99 }, (_, index) => String(index + 1)).join(',');
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: hundred, unit: 'ohm' }), 'Equivalent resistance'), '5050 ohm');
  run('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'series', resistors: ninetyNine, unit: 'ohm', target: 6000 });
  rejects('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'series', resistors: hundred + ',101', unit: 'ohm' }, /no more than 100/);
  rejects('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'series', resistors: hundred, unit: 'ohm', target: 6000 }, /no more than 100/);
  assert.deepEqual(Array.from(internal.parseResistors('1, 2.5, 3e2')), [1, 2.5, 300]);
});

test('formatter preserves tiny nonzero values at eight significant digits and prints only exact zero as zero', () => {
  assert.equal(internal.fmt(0), '0');
  assert.equal(internal.fmt(-0), '0');
  assert.equal(internal.fmt(1e-30), '1e-30');
  assert.equal(internal.fmt(1 / 3), '0.33333333');
  assert.equal(internal.fmt(1.2345678912), '1.2345679');
  assert.throws(() => internal.fmt(Infinity), /non-finite/);
  assert.throws(() => internal.fmt(NaN), /non-finite/);
  assert.equal(field(run('length-distance-converter', { value: 1e-30, fromUnit: 'm', toUnit: 'um' }), 'Output'), '1e-24 um');
  assert.equal(field(run('time-duration-converter', { value: 1, fromUnit: 'ns', toUnit: 's' }), 'Output'), '1e-9 s');
  assert.equal(field(run('speed-distance-time-calculator', { solveFor: 'speed', distance: 0, distanceUnit: 'm', time: 1, timeUnit: 's', speedUnit: 'mps' }), 'Speed'), '0 mps');
  const tinyParallel = run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'parallel', resistors: '1e-12,2e-12', unit: 'ohm' });
  close(numberField(tinyParallel, 'Equivalent resistance'), 2e-12 / 3, 1e-7, 1e-27);
});

test('extreme but representable results avoid intermediate underflow and overflow', () => {
  assert.equal(field(run('mass-weight-converter', { value: 1e-320, fromUnit: 'mg', toUnit: 'N', gravity: 1000 }), 'Output'), '1e-323 N');
  close(numberField(run('mass-weight-converter', { value: 1e-323, fromUnit: 'N', toUnit: 'mg', gravity: 1000 }), 'Output'), 1e-320, 0.02, 0);
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'force', mass: 1e15, speed: 1e-170, radius: 1e-12 }), 'Force'), '1e-313 N');
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'radius', mass: 1e15, speed: 1e-170, force: 1e-313 }), 'Radius'), '1e-12 m');
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'speed', mass: 1e15, radius: 1e-12, force: 1e-313 }), 'Speed'), '1e-170 m/s');
  assert.equal(field(run('centripetal-force-calculator', { solveFor: 'mass', speed: 1e-170, radius: 1e-12, force: 1e-313 }), 'Mass'), '1000000000000000 kg');
  close(numberField(run('free-fall-calculator', { solveFor: 'time', height: 1e-315, gravity: 1e-12, initialVelocity: 0 }), 'Time'), Math.sqrt(2e-315 / 1e-12), 1e-7, 0);
  close(numberField(run('free-fall-calculator', { solveFor: 'time', height: 1e308, gravity: 1e308, initialVelocity: 1e308 }), 'Time'), Math.sqrt(3) - 1, 1e-7, 0);
  assert.equal(field(run('series-parallel-resistance-calculator', { solveFor: 'equivalent', mode: 'parallel', resistors: '1e-320,1e-320', unit: 'ohm' }), 'Equivalent resistance'), '5e-321 ohm');
  const target = 0.11999999999999998;
  const known = 1 / (1 / 0.2 + 1 / 0.3);
  close(numberField(run('series-parallel-resistance-calculator', { solveFor: 'missing', mode: 'parallel', resistors: '0.2,0.3', unit: 'ohm', target }), 'Missing resistance'), target * known / (known - target), 1e-6, 0);
  close(numberField(run('pendulum-calculator', { solveFor: 'period', length: 1e-320, gravity: 1e12 }), 'Period'), 2 * Math.PI * Math.sqrt(1e-320) / Math.sqrt(1e12), 1e-7, 0);
  close(numberField(run('pendulum-calculator', { solveFor: 'gravity', length: 1e300, period: 1e160 }), 'Gravity'), 4 * Math.PI * Math.PI * 1e-20, 1e-7, 0);
  assert.equal(field(run('hydrostatic-pressure-calculator', { solveFor: 'pressure', density: 1e-300, gravity: 1e-300, depth: 1e300 }), 'Pressure'), '1e-300 Pa');
  assert.equal(field(run('buoyancy-calculator', { solveFor: 'force', density: 1e-300, gravity: 1e-300, volume: 1e300 }), 'Buoyant force'), '1e-300 N');
  assert.equal(field(run('kinetic-potential-energy-calculator', { mode: 'gravitational', mass: 1e-300, gravity: 1e-300, height: 1e300, referenceHeight: 0 }), 'Energy'), '1e-300 J');
});

console.log('\n' + checks + ' physics test groups passed.');
