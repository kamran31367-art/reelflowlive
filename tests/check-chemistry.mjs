import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const runtime = fs.readFileSync(new URL('../src/assets/js/tools/chemistry.js', import.meta.url), 'utf8');
const configs = JSON.parse(fs.readFileSync(new URL('../src/_data/chemistryTools.json', import.meta.url), 'utf8'));
const context = { window: {} };
vm.createContext(context);
vm.runInContext(runtime, context);
const operations = context.window.CT_CHEMISTRY_OPERATIONS;
const internal = context.window.CT_CHEMISTRY_INTERNAL;
let checks = 0;

function test(name, callback) {
  callback();
  checks += 1;
  console.log('PASS  ' + name);
}

function run(slug, values) {
  assert.equal(typeof operations[slug], 'function', slug + ' operation is registered');
  const output = operations[slug](values);
  assert.equal(typeof output, 'string');
  assert.ok(output.length > 20);
  assert.ok(!output.startsWith('Error:'));
  return output;
}

function field(output, label) {
  const match = output.match(new RegExp('^' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ': (.+)$', 'm'));
  assert.ok(match, label + ' is present');
  return match[1];
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

function guide(slug) {
  return fs.readFileSync(new URL('../src/blog/posts/' + slug + '.md', import.meta.url), 'utf8');
}

function close(actual, expected, tolerance = 0.002) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' is close to ' + expected);
}

test('all 23 chemistry operations match generated configurations', () => {
  assert.equal(Object.keys(configs).length, 23);
  assert.equal(Object.keys(operations).length, 23);
  Object.keys(configs).forEach((slug) => assert.equal(typeof operations[slug], 'function', slug + ' operation is registered'));
});

test('every generated default configuration produces a result', () => {
  Object.entries(configs).forEach(([slug, config]) => {
    const values = Object.fromEntries(config.fields.map((field) => [field.id, field.value]));
    run(slug, values);
  });
});

test('molar mass and formula parsing handle nested groups and hydrates', () => {
  const glucose = internal.parseFormula('C6H12O6');
  close(glucose.molarMass, 180.156, 0.001);
  assert.deepEqual(plain(glucose.counts), { C: 6, H: 12, O: 6 });
  const hydrate = internal.parseFormula('CuSO4·5H2O');
  assert.deepEqual(plain(hydrate.counts), { Cu: 1, S: 1, O: 9, H: 10 });
  close(hydrate.molarMass, 249.685, 0.01);
  assert.deepEqual(plain(internal.parseFormula('CuSO4.5H2O').counts), plain(hydrate.counts));
  assert.equal(internal.parseFormula('Ca2+').charge, 2);
  assert.equal(internal.parseFormula('SO4^2-').charge, -2);
});

test('percent composition uses atomic mass fractions', () => {
  const output = run('percent-composition-calculator', { formula: 'H2O', precision: 2 });
  close(parseFloat(field(output, 'H')), 11.19, 0.02);
  close(parseFloat(field(output, 'O')), 88.81, 0.02);
});

test('empirical and molecular formulas reduce to whole-number ratios', () => {
  const output = run('empirical-formula-calculator', { percentages: 'C=40.00, H=6.71, O=53.29', molarMass: 180.156, precision: 4 });
  assert.equal(field(output, 'Empirical formula'), 'CH2O');
  assert.equal(field(output, 'Molecular formula'), 'C6H12O6');
  assert.equal(field(output, 'Multiplier'), '6');
});

test('equation balancer finds smallest whole-number coefficients', () => {
  const simple = run('chemical-equation-balancer', { equation: 'H2 + O2 -> H2O' });
  assert.equal(field(simple, 'Equation'), '2H2 + O2 -> 2H2O');
  const redox = run('chemical-equation-balancer', { equation: 'KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2' });
  assert.equal(field(redox, 'Equation'), '2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 8H2O + 5Cl2');
});

test('equation balancer also balances ionic charge', () => {
  const output = run('chemical-equation-balancer', { equation: 'H+ + Cl- -> HCl' });
  assert.equal(field(output, 'Equation'), 'H+ + Cl- -> HCl');
  assert.match(field(output, 'Coefficient check'), /charge balanced/);
});

test('stoichiometry converts the first reactant to product mass', () => {
  const output = run('stoichiometry-calculator', { equation: '2H2 + O2 -> 2H2O', knownAmount: 4, knownUnit: 'g', targetFormula: 'H2O' });
  close(parseFloat(field(output, 'Product mass')), 35.744, 0.01);
  assert.match(field(output, 'Known substance'), /first reactant/);
});

test('limiting reagent identifies excess reactant and product amount', () => {
  const output = run('limiting-reagent-calculator', { equation: '2H2 + O2 -> 2H2O', reactantAmounts: '4, 32', unit: 'g' });
  assert.equal(field(output, 'Limiting reactant'), 'H2');
  close(parseFloat(field(output, 'Product H2O').match(/\(([\d.]+) g\)/)[1]), 35.744, 0.01);
});

test('percent yield and over-100 warning work', () => {
  const output = run('percent-yield-calculator', { theoreticalYield: 18, actualYield: 15, unit: 'g' });
  assert.equal(field(output, 'Percent yield'), '83.3333%');
  const warning = run('percent-yield-calculator', { theoreticalYield: 18, actualYield: 20, unit: 'g' });
  assert.match(warning, /above 100%/);
});

test('molarity, dilution and solution preparation are internally consistent', () => {
  const molarity = run('molarity-calculator', { inputMode: 'mass', amount: 10, molarMass: 40, volume: 500, volumeUnit: 'mL' });
  assert.equal(field(molarity, 'Molarity'), '0.5 mol/L');
  const dilution = run('dilution-calculator', { solveFor: 'v2', c1: 2, c2: 0.5, v1: 100, v2: '', concentrationUnit: 'mol/L', volumeUnit: 'mL' });
  assert.equal(field(dilution, 'V2'), '400 mL');
  const stock = run('solution-preparation-calculator', { mode: 'stock', concentration: 0.1, volume: 250, volumeUnit: 'mL', molarMass: 40, stockConcentration: 1 });
  assert.equal(field(stock, 'Stock volume required'), '25 mL');
  assert.equal(field(stock, 'Diluent volume'), '225 mL');
});

test('concentration converter handles molar, mass, percent and ppm', () => {
  const molar = run('concentration-converter', { value: 1, fromUnit: 'mol/L', toUnit: 'mmol/L', molarMass: 40, density: 1 });
  assert.equal(field(molar, 'Output'), '1000 mmol/L');
  const ppm = run('concentration-converter', { value: 1, fromUnit: 'ppm', toUnit: 'g/L', molarMass: 40, density: 1 });
  assert.equal(field(ppm, 'Output'), '0.001 g/L');
  const percent = run('concentration-converter', { value: 10, fromUnit: 'g/L', toUnit: '%', molarMass: 40, density: 1 });
  close(parseFloat(field(percent, 'Output')), 1, 0.0001);
});

test('pH and buffer pH match standard equations', () => {
  const strong = run('ph-calculator', { mode: 'strong-acid', concentration: 0.1, ka: 0.000018, temperatureC: 25 });
  assert.equal(field(strong, 'pH'), '1');
  const buffer = run('buffer-ph-calculator', { pka: 4.76, acidConcentration: 0.1, baseConcentration: 0.1, temperatureC: 25 });
  assert.equal(field(buffer, 'pH'), '4.76');
});

test('ideal gas law and combined gas law convert units correctly', () => {
  const ideal = run('ideal-gas-calculator', { solveFor: 'n', n: 1, p: 101.325, pUnit: 'kPa', v: 24.465, vUnit: 'L', t: 25, tUnit: 'C' });
  close(parseFloat(field(ideal, 'Moles')), 1, 0.001);
  const combined = run('gas-law-converter', { law: 'combined', p1: 100, pUnit1: 'kPa', v1: 10, vUnit1: 'L', t1: 25, tUnit1: 'C', p2: 120, pUnit2: 'kPa', v2: '', vUnit2: 'L', t2: 50, tUnit2: 'C' });
  close(parseFloat(field(combined, 'V2')), 9.03, 0.01);
});

test('gas law converter solves the missing relevant value for each law', () => {
  const base = { p1: 100, pUnit1: 'kPa', v1: 10, vUnit1: 'L', t1: 300, tUnit1: 'K', p2: '', pUnit2: 'kPa', v2: 5, vUnit2: 'L', t2: '', tUnit2: 'K' };
  const boyle = run('gas-law-converter', { ...base, law: 'boyle' });
  assert.equal(field(boyle, 'Solved value'), 'P2');
  assert.equal(field(boyle, 'P2'), '200 kPa');
  const charles = run('gas-law-converter', { ...base, law: 'charles', p2: 100, v2: '', t2: 600 });
  assert.equal(field(charles, 'V2'), '20 L');
  const gay = run('gas-law-converter', { ...base, law: 'gay-lussac', p2: 200, t2: '' });
  assert.equal(field(gay, 'T2'), '600 K');
});

test('chemistry unit converter supports length and temperature', () => {
  const length = run('chemistry-unit-converter', { value: 1, fromUnit: 'm', toUnit: 'cm' });
  assert.equal(field(length, 'Output'), '100 cm');
  const temperature = run('chemistry-unit-converter', { value: 32, fromUnit: 'F', toUnit: 'C' });
  assert.equal(field(temperature, 'Output'), '0 C');
});

test('titration supports forward and reverse equivalence calculations', () => {
  const forward = run('titration-calculator', { mode: 'find-analyte', titrantConcentration: 0.1, titrantVolume: 25, volumeUnit: 'mL', analyteVolume: 50, analyteConcentration: '', protonRatio: 1 });
  assert.equal(field(forward, 'Analyte concentration'), '0.05 mol/L');
  const reverse = run('titration-calculator', { mode: 'find-titrant', titrantConcentration: 0.1, titrantVolume: 25, volumeUnit: 'mL', analyteVolume: 50, analyteConcentration: 0.05, protonRatio: 1 });
  assert.equal(field(reverse, 'Required titrant volume'), '25 mL');
});

test('half-life and radioactive decay retain 25% after two half-lives', () => {
  const half = run('half-life-calculator', { solveFor: 'remaining', halfLife: 10, time: 20, timeUnit: 'day', initialAmount: 100, remainingAmount: '' });
  assert.equal(field(half, 'Remaining amount'), '25');
  assert.equal(field(half, 'Remaining fraction'), '0.25');
  const carbon = run('radioactive-decay-calculator', { isotope: 'carbon-14', halfLife: '', time: 5730, timeUnit: 'year', initialValue: 100, valueUnit: 'g' });
  assert.equal(field(carbon, 'Remaining percent'), '50%');
});

test('boiling and freezing point effects use molality and van t Hoff factor', () => {
  const boiling = run('boiling-freezing-point-calculator', { mode: 'boiling', solvent: 'water', soluteMass: 10, solventMass: 0.5, vanthoff: 1, purePoint: 100, constantValue: 0.512, soluteMolarMass: 58.44 });
  close(parseFloat(field(boiling, 'New boiling point')), 100.1753, 0.001);
  const freezing = run('boiling-freezing-point-calculator', { mode: 'freezing', solvent: 'water', soluteMass: 10, solventMass: 0.5, vanthoff: 1, purePoint: 0, constantValue: 1.86, soluteMolarMass: 58.44 });
  close(parseFloat(field(freezing, 'New freezing point')), -0.6364, 0.001);
});

test('Arrhenius equation and reverse activation-energy calculation agree', () => {
  const k2 = run('arrhenius-equation-calculator', { mode: 'find-k2', k1: 0.01, t1: 298, k2: '', t2: 308, activationEnergy: 50000, tempUnit: 'K' });
  close(parseFloat(field(k2, 'k2')), 0.019255, 0.00001);
  const energy = run('arrhenius-equation-calculator', { mode: 'find-ea', k1: 0.01, t1: 298, k2: 0.019255129, t2: 308, activationEnergy: '', tempUnit: 'K' });
  close(parseFloat(field(energy, 'Activation energy')), 50000, 1);
});

test('reaction enthalpy supports formation values and bond estimates', () => {
  const formation = run('reaction-enthalpy-calculator', { mode: 'formation', equation: '2H2 + O2 -> 2H2O', formationValues: '0, 0, -285.83', bondsBroken: '', bondsFormed: '' });
  assert.equal(field(formation, 'Delta H'), '-571.66 kJ/mol');
  const bonds = run('reaction-enthalpy-calculator', { mode: 'bonds', equation: '', formationValues: '', bondsBroken: 700, bondsFormed: 500 });
  assert.equal(field(bonds, 'Delta H'), '200 kJ/mol');
});

test('formula parser supports every element and unambiguous ionic charge forms', () => {
  assert.equal(Object.keys(internal.atomicWeights).length, 118);
  Object.keys(internal.atomicWeights).forEach((symbol) => {
    const parsed = internal.parseFormula(symbol);
    assert.deepEqual(plain(parsed.counts), { [symbol]: 1 });
    assert.equal(parsed.charge, 0);
  });
  const ammonium = internal.parseFormula('NH4+');
  assert.deepEqual(plain(ammonium.counts), { N: 1, H: 4 });
  assert.equal(ammonium.charge, 1);
  const nitrate = internal.parseFormula('NO3-');
  assert.deepEqual(plain(nitrate.counts), { N: 1, O: 3 });
  assert.equal(nitrate.charge, -1);
  assert.equal(internal.parseFormula('Ca²⁺').charge, 2);
  assert.equal(internal.parseFormula('NH₄⁺').charge, 1);
  assert.equal(internal.parseFormula('SO₄²⁻').charge, -2);
});

test('formula parser rejects empty groups, zero counts and invalid charges', () => {
  assert.throws(() => internal.parseFormula('C()'), /groups cannot be empty/);
  assert.throws(() => internal.parseFormula('C0'), /counts must be positive/);
  assert.throws(() => internal.parseFormula('Na0+'), /charge must be a positive/);
  assert.throws(() => internal.parseFormula('Ca^0+'), /charge must be a positive/);
  assert.throws(() => internal.parseFormula('H2O·'), /both sides/);
  assert.throws(() => internal.parseFormula('C9007199254740991(C9007199254740991)2'), /counts are too large/);
});

test('equation balancer handles compact ionic terms and rejects zero coefficients', () => {
  const compact = internal.balanceEquation('H++Cl-=HCl');
  assert.equal(compact.text, 'H+ + Cl- -> HCl');
  assert.throws(() => internal.balanceEquation('0/1H2 + O2 -> H2O'), /positive finite numbers/);
});

test('stoichiometry target matching includes ionic charge', () => {
  const equation = 'Fe2+ + Ce4+ -> Fe3+ + Ce3+';
  const output = run('stoichiometry-calculator', { equation, knownAmount: 1, knownUnit: 'mol', targetFormula: 'Fe3+' });
  assert.equal(field(output, 'Product amount'), '1 mol');
  assert.throws(() => operations['stoichiometry-calculator']({ equation, knownAmount: 1, knownUnit: 'mol', targetFormula: 'Fe2+' }), /target formula was not found/);
});

test('limiting reagent reports co-limiting reactants', () => {
  const output = run('limiting-reagent-calculator', { equation: '2H2 + O2 -> 2H2O', reactantAmounts: '2, 1', unit: 'mol' });
  assert.equal(field(output, 'Limiting reactant'), 'H2 + O2 (co-limiting)');
  const trace = run('limiting-reagent-calculator', { equation: '2H2 + O2 -> 2H2O', reactantAmounts: '2e-12, 2e-12', unit: 'mol' });
  assert.equal(field(trace, 'Limiting reactant'), 'H2');
});

test('concentration converter handles direct same-family conversions without auxiliary data', () => {
  const molar = run('concentration-converter', { value: 1, fromUnit: 'mol/L', toUnit: 'mmol/L', molarMass: 'ignored', density: '' });
  assert.equal(field(molar, 'Output'), '1000 mmol/L');
  assert.equal(field(molar, 'Molar mass'), 'not required');
  const fraction = run('concentration-converter', { value: 1, fromUnit: 'ppm', toUnit: 'ppb', molarMass: '', density: 'ignored' });
  assert.equal(field(fraction, 'Output'), '1000 ppb');
  assert.equal(field(fraction, 'Solution density'), 'not required');
  const mass = run('concentration-converter', { value: 1, fromUnit: 'g/L', toUnit: 'mg/L', molarMass: '', density: '' });
  assert.equal(field(mass, 'Output'), '1000 mg/L');
  assert.throws(() => run('concentration-converter', { value: 101, fromUnit: '%', toUnit: 'ppm' }), /cannot exceed 100/);
});

test('pH includes water autoionization for very dilute strong and weak electrolytes', () => {
  const strongAcid = run('ph-calculator', { mode: 'strong-acid', concentration: 1e-9, ka: '', temperatureC: 25 });
  close(parseFloat(field(strongAcid, 'pH')), 6.9978, 0.0001);
  const strongBase = run('ph-calculator', { mode: 'strong-base', concentration: 1e-9, ka: '', temperatureC: 25 });
  close(parseFloat(field(strongBase, 'pH')), 7.0022, 0.0001);
  const weakAcid = run('ph-calculator', { mode: 'weak-acid', concentration: 1e-9, ka: 1e-14, temperatureC: 25 });
  close(parseFloat(field(weakAcid, 'pH')), 7, 0.001);
  const weakBase = run('ph-calculator', { mode: 'weak-base', concentration: 1e-9, ka: 1e-14, temperatureC: 25 });
  close(parseFloat(field(weakBase, 'pH')), 7, 0.001);
});

test('buffer result distinguishes pH ratio from practical capacity', () => {
  const output = run('buffer-ph-calculator', { pka: 4.76, acidConcentration: 1e-9, baseConcentration: 1e-9, temperatureC: 25 });
  assert.equal(field(output, 'pH'), '4.76');
  assert.match(output, /ratio alone does not measure buffer capacity/);
});

test('gas law converter verifies fully entered states and rejects inconsistent states', () => {
  const consistent = run('gas-law-converter', { law: 'combined', p1: 100, pUnit1: 'kPa', v1: 10, vUnit1: 'L', t1: 300, tUnit1: 'K', p2: 200, pUnit2: 'kPa', v2: 5, vUnit2: 'L', t2: 300, tUnit2: 'K' });
  assert.equal(field(consistent, 'Solved value'), 'Final state checked');
  assert.match(field(consistent, 'State check'), /consistent/);
  const whitespace = run('gas-law-converter', { law: 'boyle', p1: 100, pUnit1: 'kPa', v1: 10, vUnit1: 'L', p2: ' ', pUnit2: 'kPa', v2: 5, vUnit2: 'L' });
  assert.equal(field(whitespace, 'Solved value'), 'P2');
  assert.equal(field(whitespace, 'P2'), '200 kPa');
  assert.throws(() => operations['gas-law-converter']({ law: 'combined', p1: 100, pUnit1: 'kPa', v1: 10, vUnit1: 'L', t1: 300, tUnit1: 'K', p2: 200, pUnit2: 'kPa', v2: 5, vUnit2: 'L', t2: 600, tUnit2: 'K' }), /inconsistent/);
});

test('chemistry unit converter preserves tiny values and rejects impossible inputs', () => {
  const energy = run('chemistry-unit-converter', { value: 1, fromUnit: 'eV', toUnit: 'J' });
  close(parseFloat(field(energy, 'Output')), 1.602176634e-19, 1e-25);
  assert.throws(() => operations['chemistry-unit-converter']({ value: -1, fromUnit: 'g', toUnit: 'mg' }), /cannot be negative/);
  assert.throws(() => operations['chemistry-unit-converter']({ value: -274, fromUnit: 'C', toUnit: 'K' }), /absolute zero/);
});

test('colligative property results cannot fall below absolute zero', () => {
  assert.throws(() => operations['boiling-freezing-point-calculator']({ mode: 'freezing', solvent: 'custom', soluteMass: 1000, solventMass: 1, vanthoff: 1, purePoint: -270, constantValue: 1000, soluteMolarMass: 1 }), /below absolute zero/);
});

test('Arrhenius modes ignore stale values belonging to other modes', () => {
  const k2 = run('arrhenius-equation-calculator', { mode: 'find-k2', k1: 0.01, t1: 298, k2: -5, t2: 308, activationEnergy: 50000, tempUnit: 'K' });
  close(parseFloat(field(k2, 'k2')), 0.019255, 0.00001);
  const energy = run('arrhenius-equation-calculator', { mode: 'find-ea', k1: 0.01, t1: 298, k2: 0.019255129, t2: 308, activationEnergy: -1, tempUnit: 'K' });
  close(parseFloat(field(energy, 'Activation energy')), 50000, 1);
});

test('bond energies are entered as nonnegative magnitudes', () => {
  assert.throws(() => operations['reaction-enthalpy-calculator']({ mode: 'bonds', bondsBroken: -700, bondsFormed: 500 }), /cannot be negative/);
});

test('solution tools cover alternate input and solve modes', () => {
  const moles = run('molarity-calculator', { inputMode: 'moles', amount: 1, molarMass: '', volume: 1000, volumeUnit: 'mL' });
  assert.equal(field(moles, 'Molarity'), '1 mol/L');
  const stockC1 = run('dilution-calculator', { solveFor: 'c1', c1: '', c2: 0.5, v1: 100, v2: 400, concentrationUnit: 'mol/L', volumeUnit: 'mL' });
  assert.equal(field(stockC1, 'C1'), '2 mol/L');
  const stockV1 = run('dilution-calculator', { solveFor: 'v1', c1: 2, c2: 0.5, v1: '', v2: 400, concentrationUnit: 'mol/L', volumeUnit: 'mL' });
  assert.equal(field(stockV1, 'V1'), '100 mL');
  const dilutedC2 = run('dilution-calculator', { solveFor: 'c2', c1: 2, c2: '', v1: 100, v2: 400, concentrationUnit: 'mol/L', volumeUnit: 'mL' });
  assert.equal(field(dilutedC2, 'C2'), '0.5 mol/L');
  const solid = run('solution-preparation-calculator', { mode: 'solid', concentration: 0.1, volume: 250, volumeUnit: 'mL', molarMass: 40, stockConcentration: '' });
  assert.equal(field(solid, 'Solute mass'), '1 g');
});

test('concentration converter crosses molar and mass families with the required property', () => {
  const toMass = run('concentration-converter', { value: 1, fromUnit: 'mol/L', toUnit: 'g/L', molarMass: 40, density: '' });
  assert.equal(field(toMass, 'Output'), '40 g/L');
  const toMolar = run('concentration-converter', { value: 40, fromUnit: 'g/L', toUnit: 'mol/L', molarMass: 40, density: '' });
  assert.equal(field(toMolar, 'Output'), '1 mol/L');
  const percent = run('concentration-converter', { value: 100, fromUnit: '%', toUnit: 'ppm', molarMass: '', density: '' });
  assert.equal(field(percent, 'Output'), '1000000 ppm');
});

test('ideal gas calculator solves pressure, volume, temperature and moles consistently', () => {
  const expectedVolume = 8.314462618 * 300 / 101.325;
  const state = { n: 1, p: 101.325, pUnit: 'kPa', v: expectedVolume, vUnit: 'L', t: 300, tUnit: 'K' };
  const pressure = run('ideal-gas-calculator', { ...state, solveFor: 'p', p: '' });
  close(parseFloat(field(pressure, 'Pressure')), 101.325, 0.002);
  const volume = run('ideal-gas-calculator', { ...state, solveFor: 'v', v: '' });
  close(parseFloat(field(volume, 'Volume')), expectedVolume, 0.002);
  const temperature = run('ideal-gas-calculator', { ...state, solveFor: 't', t: '' });
  close(parseFloat(field(temperature, 'Temperature')), 300, 0.002);
  const amount = run('ideal-gas-calculator', { ...state, solveFor: 'n', n: '' });
  close(parseFloat(field(amount, 'Moles')), 1, 0.001);
});

test('chemistry unit converter covers every supported measurement family', () => {
  const cases = [
    ['kg', 'g', '1000'],
    ['mol', 'mmol', '1000'],
    ['kPa', 'Pa', '1000'],
    ['L', 'mL', '1000'],
    ['kJ', 'J', '1000']
  ];
  cases.forEach(([fromUnit, toUnit, expected]) => {
    const output = run('chemistry-unit-converter', { value: 1, fromUnit, toUnit });
    assert.equal(field(output, 'Output'), expected + ' ' + toUnit);
  });
});

test('half-life calculator solves every missing value and decay supports custom isotopes', () => {
  const base = { halfLife: 10, time: 20, timeUnit: 'day', initialAmount: 100, remainingAmount: 25 };
  const elapsed = run('half-life-calculator', { ...base, solveFor: 'elapsed', time: '' });
  close(parseFloat(field(elapsed, 'Elapsed time')), 20, 0.0001);
  const halfLife = run('half-life-calculator', { ...base, solveFor: 'halfLife', halfLife: '' });
  close(parseFloat(field(halfLife, 'Half-life')), 10, 0.0001);
  const initial = run('half-life-calculator', { ...base, solveFor: 'initial', initialAmount: '' });
  close(parseFloat(field(initial, 'Initial amount')), 100, 0.0001);
  const custom = run('radioactive-decay-calculator', { isotope: 'custom', halfLife: 10, time: 20, timeUnit: 'day', initialValue: 100, valueUnit: 'g' });
  assert.equal(field(custom, 'Remaining value'), '25 g');
  assert.equal(field(custom, 'Remaining percent'), '25%');
});

test('Arrhenius calculator solves the final temperature', () => {
  const output = run('arrhenius-equation-calculator', { mode: 'find-t2', k1: 0.01, t1: 298, k2: 0.019255129, t2: '', activationEnergy: 50000, tempUnit: 'K' });
  close(parseFloat(field(output, 'T2')), 308, 0.001);
});

test('empirical formula configuration has no unused precision control', () => {
  assert.equal(configs['empirical-formula-calculator'].fields.some((item) => item.id === 'precision'), false);
  const metadata = JSON.parse(fs.readFileSync(new URL('../src/_data/toolpages/empirical-formula-calculator.json', import.meta.url), 'utf8'));
  assert.doesNotMatch(metadata.description, /masses/);
});

test('corrected chemistry guide examples match calculator outputs and current controls', () => {
  const composition = guide('percent-composition-calculator');
  assert.match(composition, /H: 11\.1907% \(2\.016 g\/mol\)/);
  assert.match(composition, /O: 88\.8093% \(15\.999 g\/mol\)/);
  const boiling = guide('boiling-freezing-point-calculator');
  assert.match(boiling, /Solute moles: 0\.17111567 mol/);
  assert.match(boiling, /Molality: 0\.34223135 mol\/kg/);
  assert.match(boiling, /Boiling-point elevation: 0\.17522 C/);
  assert.match(boiling, /New boiling point: 100\.17522 C/);
  const empirical = guide('empirical-formula-calculator');
  assert.doesNotMatch(empirical, /Decimal places/);
  const concentration = guide('concentration-converter');
  assert.match(concentration, /ppm-to-ppb/i);
  const ph = guide('ph-calculator');
  assert.match(ph, /autoionization/i);
});

test('chemistry guide artwork and related mappings stay aligned', () => {
  const related = JSON.parse(fs.readFileSync(new URL('../src/_data/relatedTools.json', import.meta.url), 'utf8'));
  Object.keys(configs).forEach((slug) => {
    const example = fs.readFileSync(new URL('../src/assets/img/blog/' + slug + '/example.svg', import.meta.url), 'utf8');
    assert.match(example, /Example inputs and report layout/);
    assert.match(example, /RESULT PANE/);
    assert.doesNotMatch(example, /EXPECTED RESULT/);
    assert.equal(related[slug].length, 10);
    assert.equal(related[slug][0].href, '/' + slug + '/');
  });
});

test('invalid formulas and unbalanced stoichiometry fail clearly', () => {
  assert.throws(() => internal.parseFormula('Xx2'), /Unknown element/);
  assert.throws(() => operations['stoichiometry-calculator']({ equation: 'H2 + O2 -> H2O', knownAmount: 4, knownUnit: 'g', targetFormula: 'H2O' }), /Balance the equation first/);
  assert.throws(() => operations['dilution-calculator']({ solveFor: 'v2', c1: 2, c2: '', v1: 100, v2: '', concentrationUnit: 'mol/L', volumeUnit: 'mL' }), /Enter C2/);
});

console.log('ALL ' + checks + ' CHEMISTRY CHECKS PASSED');
