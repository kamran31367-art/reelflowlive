import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const runtimePath = new URL('../src/assets/js/tools/math.js', import.meta.url);
const runtime = fs.readFileSync(runtimePath, 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(runtime, context);
const operations = context.window.CT_MATH_OPERATIONS;
const internal = context.window.CT_MATH_INTERNAL;
const configs = JSON.parse(fs.readFileSync(new URL('../src/_data/mathTools.json', import.meta.url), 'utf8'));
const registry = JSON.parse(fs.readFileSync(new URL('../src/_data/tools.json', import.meta.url), 'utf8')).tools;
const taxonomy = JSON.parse(fs.readFileSync(new URL('../src/_data/taxonomy.json', import.meta.url), 'utf8'));
const relatedTools = JSON.parse(fs.readFileSync(new URL('../src/_data/relatedTools.json', import.meta.url), 'utf8'));
const toolpages = JSON.parse(fs.readFileSync(new URL('../src/_data/toolpages/percentage-calculator.json', import.meta.url), 'utf8'));
let checks = 0;

const slugs = [
  'percentage-calculator',
  'percentage-change-calculator',
  'reverse-percentage-calculator',
  'discount-calculator',
  'tip-calculator',
  'average-calculator',
  'weighted-average-calculator',
  'ratio-calculator',
  'proportion-calculator',
  'fraction-calculator',
  'fraction-to-decimal-converter',
  'decimal-to-fraction-converter',
  'mixed-number-converter',
  'scientific-notation-calculator',
  'exponent-calculator',
  'square-root-calculator',
  'lcm-calculator',
  'gcd-hcf-calculator',
  'prime-factorization-calculator',
  'prime-number-checker',
  'factorial-calculator',
  'arithmetic-sequence-calculator',
  'geometric-sequence-calculator',
  'mean-median-mode-calculator',
  'standard-deviation-calculator',
  'combination-calculator',
  'permutation-calculator',
  'probability-calculator',
  'quadratic-equation-calculator',
  'slope-calculator',
  'linear-equation-solver',
  'system-of-equations-solver',
  'circle-calculator',
  'triangle-calculator',
  'pythagorean-theorem-calculator',
  'distance-between-points-calculator',
  'midpoint-calculator',
  'rectangle-calculator',
  'trapezoid-calculator',
  'regular-polygon-calculator',
  'cylinder-calculator',
  'sphere-calculator',
  'cone-calculator',
  'right-triangle-trigonometry-calculator',
  'logarithm-calculator',
  'number-base-converter',
  '2x2-matrix-calculator',
  'simple-interest-calculator',
  'compound-interest-calculator',
  'loan-emi-calculator',
  'roi-calculator',
  'profit-margin-markup-calculator'
];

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
  assert.ok(match, label + ' is present in\n' + output);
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

const defaults = (slug) => Object.fromEntries(configs[slug].fields.map((entry) => [entry.id, entry.value]));

test('all 52 math operations are registered and return labeled reports', () => {
  assert.deepEqual(Array.from(Object.keys(operations)).sort(), slugs.slice().sort());
  slugs.forEach((slug) => run(slug, defaults(slug)));
});

test('all generated default configurations run through their matching operation', () => {
  assert.deepEqual(Object.keys(configs).sort(), slugs.slice().sort());
  slugs.forEach((slug) => {
    assert.equal(configs[slug].engine, 'math');
    assert.equal(configs[slug].operation, slug);
    assert.equal(configs[slug].autoRun, false);
    assert.ok(Array.isArray(configs[slug].fields) && configs[slug].fields.length > 0);
    assert.equal(new Set(configs[slug].fields.map((entry) => entry.id)).size, configs[slug].fields.length);
    run(slug, defaults(slug));
  });
});

test('every generated select option is accepted in its default context', () => {
  slugs.forEach((slug) => {
    const fields = configs[slug].fields;
    fields.filter((entry) => entry.type === 'select').forEach((entry) => {
      entry.options.forEach((option) => run(slug, { ...defaults(slug), [entry.id]: option.value }));
    });
  });
});

test('percentage calculator solves part, percentage and whole', () => {
  assert.equal(field(run('percentage-calculator', { solveFor: 'part', percentage: 20, whole: 125 }), 'Part'), '25');
  assert.equal(field(run('percentage-calculator', { solveFor: 'percentage', part: 25, whole: 125 }), 'Percentage'), '20%');
  assert.equal(field(run('percentage-calculator', { solveFor: 'whole', percentage: 20, part: 25 }), 'Whole'), '125');
  rejects('percentage-calculator', { solveFor: 'percentage', part: 1, whole: 0 }, /Whole cannot be zero/);
  rejects('percentage-calculator', { solveFor: 'whole', percentage: 0, part: 1 }, /Percentage cannot be zero/);
});

test('percentage change handles increase, decrease, signed values and zero original rejection', () => {
  const increase = run('percentage-change-calculator', { original: 80, final: 100 });
  assert.equal(field(increase, 'Percentage change'), '25%');
  assert.equal(field(increase, 'Direction'), 'increase');
  const decrease = run('percentage-change-calculator', { original: 100, final: 80 });
  assert.equal(field(decrease, 'Percentage change'), '-20%');
  assert.equal(field(decrease, 'Direction'), 'decrease');
  assert.equal(field(run('percentage-change-calculator', { original: -50, final: -25 }), 'Percentage change'), '-50%');
  assert.equal(field(run('percentage-change-calculator', { original: 5, final: 5 }), 'Direction'), 'no change');
  rejects('percentage-change-calculator', { original: 0, final: 1 }, /Original value cannot be zero/);
});

test('reverse percentage applies increase and decrease to the correct base', () => {
  const increase = run('reverse-percentage-calculator', { finalValue: 120, percentage: 20, direction: 'increase' });
  assert.equal(field(increase, 'Original value'), '100');
  assert.equal(field(increase, 'Change'), '20% increase');
  const decrease = run('reverse-percentage-calculator', { finalValue: 80, percentage: 20, direction: 'decrease' });
  assert.equal(field(decrease, 'Original value'), '100');
  assert.equal(field(decrease, 'Change'), '20% decrease');
  rejects('reverse-percentage-calculator', { finalValue: 80, percentage: 100, direction: 'decrease' }, /less than 100/);
  rejects('reverse-percentage-calculator', { finalValue: 80, percentage: -20, direction: 'decrease' }, /cannot be negative/);
});

test('discount and tip calculators calculate amounts and splits', () => {
  const discount = run('discount-calculator', { originalPrice: 100, discountPercent: 25 });
  assert.equal(field(discount, 'Savings'), '25');
  assert.equal(field(discount, 'Sale price'), '75');
  assert.equal(field(run('discount-calculator', { originalPrice: 80, discountPercent: 100 }), 'Sale price'), '0');
  const tip = run('tip-calculator', { bill: 80, tipPercent: 18, people: 2 });
  assert.equal(field(tip, 'Tip amount'), '14.4');
  assert.equal(field(tip, 'Total amount'), '94.4');
  assert.equal(field(tip, 'Amount per person'), '47.2');
  rejects('discount-calculator', { originalPrice: 100, discountPercent: 101 }, /greater than 100/);
  rejects('discount-calculator', { originalPrice: -1, discountPercent: 20 }, /cannot be negative/);
  rejects('tip-calculator', { bill: 100, tipPercent: 20, people: 0 }, /at least 1/);
  rejects('tip-calculator', { bill: 100, tipPercent: 101, people: 2 }, /greater than 100/);
  rejects('tip-calculator', { bill: 100, tipPercent: 20, people: 1001 }, /at most 1000/);
});

test('average and weighted average match independent references', () => {
  const average = run('average-calculator', { numbers: '1, 2, 3, 4, 10' });
  assert.equal(field(average, 'Count'), '5');
  assert.equal(field(average, 'Sum'), '20');
  assert.equal(field(average, 'Average'), '4');
  const weighted = run('weighted-average-calculator', { values: '80, 90, 100', weights: '20, 30, 50' });
  assert.equal(field(weighted, 'Total weight'), '100');
  assert.equal(field(weighted, 'Weighted average'), '93');
  assert.equal(field(run('weighted-average-calculator', { values: '10, 20', weights: '0, 1' }), 'Weighted average'), '20');
  assert.equal(field(run('weighted-average-calculator', { values: '1e308, 1e308', weights: '1, 1' }), 'Weighted average'), '1e+308');
  assert.equal(field(run('average-calculator', { numbers: '10000000000000000, 1, -10000000000000000' }), 'Average'), '0.33333333');
  assert.equal(field(run('weighted-average-calculator', { values: '10000000000000000, 1, -10000000000000000', weights: '1, 1, 1' }), 'Weighted average'), '0.33333333');
  const largeAverage = run('average-calculator', { numbers: '1e308, 1e308' });
  assert.equal(field(largeAverage, 'Sum'), '2e+308');
  assert.equal(field(largeAverage, 'Average'), '1e+308');
  rejects('weighted-average-calculator', { values: '1, 2', weights: '1' }, /same number/);
  rejects('weighted-average-calculator', { values: '1, 2', weights: '0, 0' }, /greater than zero/);
  rejects('weighted-average-calculator', { values: '1, 2', weights: '-1, 2' }, /cannot be negative/);
});

test('ratio and proportion calculators simplify and solve every position', () => {
  const ratio = run('ratio-calculator', { first: 12, second: 18 });
  assert.equal(field(ratio, 'Ratio'), '2:3');
  assert.equal(field(ratio, 'First / second'), '0.66666667');
  const values = { first: 3, second: 4, third: 9, fourth: 12 };
  const solved = { first: 3, second: 4, third: 9, fourth: 12 };
  Object.keys(values).forEach((solveFor) => {
    const input = { ...values, solveFor };
    delete input[solveFor];
    const output = run('proportion-calculator', input);
    const label = solveFor.charAt(0).toUpperCase() + solveFor.slice(1);
    assert.equal(field(output, label), String(solved[solveFor]));
  });
  rejects('ratio-calculator', { first: 0, second: 1 }, /greater than zero/);
  rejects('proportion-calculator', { solveFor: 'fourth', first: 0, second: 4, third: 9 }, /First value cannot be zero/);
});

test('fraction arithmetic uses exact reduced integer results', () => {
  const base = { numeratorA: '1', denominatorA: 2, numeratorB: '1', denominatorB: 3 };
  assert.equal(field(run('fraction-calculator', { ...base, operation: 'add' }), 'Result fraction'), '5/6');
  assert.equal(field(run('fraction-calculator', { ...base, operation: 'subtract' }), 'Result fraction'), '1/6');
  assert.equal(field(run('fraction-calculator', { ...base, operation: 'multiply' }), 'Result fraction'), '1/6');
  assert.equal(field(run('fraction-calculator', { ...base, operation: 'divide' }), 'Result fraction'), '3/2');
  assert.equal(field(run('fraction-calculator', { operation: 'subtract', numeratorA: '-1', denominatorA: 2, numeratorB: '1', denominatorB: 3 }), 'Result fraction'), '-5/6');
  rejects('fraction-calculator', { ...base, operation: 'divide', numeratorB: '0' }, /zero numerator/);
  rejects('fraction-calculator', { ...base, operation: 'add', denominatorA: 0 }, /at least 1/);
});

test('fraction and decimal converters preserve exact entered values', () => {
  const fraction = run('fraction-to-decimal-converter', { numerator: '1', denominator: 8, decimalPlaces: 6 });
  assert.equal(field(fraction, 'Decimal'), '0.125');
  assert.equal(field(run('fraction-to-decimal-converter', { numerator: '1', denominator: 3, decimalPlaces: 4 }), 'Decimal'), '0.3333');
  assert.equal(field(run('fraction-to-decimal-converter', { numerator: '-1', denominator: 2, decimalPlaces: 0 }), 'Decimal'), '-1');
  const decimal = run('decimal-to-fraction-converter', { decimal: '0.125' });
  assert.equal(field(decimal, 'Fraction'), '1/8');
  assert.equal(field(decimal, 'Mixed number'), '1/8');
  assert.equal(field(decimal, 'Standard decimal'), '0.125');
  assert.equal(field(run('decimal-to-fraction-converter', { decimal: '-1.25e-3' }), 'Fraction'), '-1/800');
  rejects('decimal-to-fraction-converter', { decimal: '1/3' }, /valid decimal/);
  rejects('decimal-to-fraction-converter', { decimal: '1e1001' }, /between -1000 and 1000/);
  rejects('decimal-to-fraction-converter', { decimal: '1'.repeat(1001) }, /too long/);
});

test('mixed number and scientific notation conversions match exact references', () => {
  const improper = run('mixed-number-converter', { mode: 'toImproper', whole: '2', numerator: '1', denominator: 3 });
  assert.equal(field(improper, 'Improper fraction'), '7/3');
  assert.equal(field(improper, 'Mixed number'), '2 1/3');
  const negativeImproper = run('mixed-number-converter', { mode: 'toImproper', whole: '-2', numerator: '1', denominator: 3 });
  assert.equal(field(negativeImproper, 'Improper fraction'), '-7/3');
  assert.equal(field(negativeImproper, 'Mixed number'), '-2 1/3');
  const mixed = run('mixed-number-converter', { mode: 'toMixed', whole: 'ignored', numerator: '-7', denominator: 3 });
  assert.equal(field(mixed, 'Mixed number'), '-2 1/3');
  const scientific = run('scientific-notation-calculator', { mode: 'toScientific', decimal: '0.00125' });
  assert.equal(field(scientific, 'Scientific notation'), '1.25e-3');
  assert.equal(field(scientific, 'Standard decimal'), '0.00125');
  assert.equal(field(run('scientific-notation-calculator', { mode: 'toScientific', decimal: '9.999999999' }), 'Scientific notation'), '1e+1');
  assert.equal(field(run('scientific-notation-calculator', { mode: 'toScientific', decimal: '0.9999999999' }), 'Scientific notation'), '1e+0');
  const standard = run('scientific-notation-calculator', { mode: 'toStandard', decimal: 'ignored', coefficient: '-1.25', exponent: -3 });
  assert.equal(field(standard, 'Scientific notation'), '-1.25e-3');
  assert.equal(field(standard, 'Standard decimal'), '-0.00125');
  rejects('mixed-number-converter', { mode: 'toImproper', whole: 2, numerator: 1, denominator: 0 }, /at least 1/);
});

test('exponents and square roots follow real-domain rules', () => {
  assert.equal(field(run('exponent-calculator', { base: 2, exponent: 10 }), 'Power'), '1024');
  assert.equal(field(run('exponent-calculator', { base: -2, exponent: 3 }), 'Power'), '-8');
  assert.equal(field(run('exponent-calculator', { base: 9, exponent: 0.5 }), 'Power'), '3');
  assert.equal(field(run('exponent-calculator', { base: 0, exponent: 0 }), 'Power'), '1');
  assert.equal(field(run('square-root-calculator', { number: 144 }), 'Square root'), '12');
  assert.equal(field(run('square-root-calculator', { number: 0 }), 'Square root'), '0');
  rejects('exponent-calculator', { base: -2, exponent: 0.5 }, /whole-number exponent/);
  rejects('exponent-calculator', { base: 0, exponent: -1 }, /negative exponent/);
  rejects('exponent-calculator', { base: 1e308, exponent: 2 }, /non-finite power/);
  rejects('square-root-calculator', { number: -1 }, /cannot be negative/);
});

test('LCM and GCD use exact arithmetic beyond Number precision', () => {
  assert.equal(field(run('lcm-calculator', { numbers: '12, 18, 30' }), 'LCM'), '180');
  assert.equal(field(run('lcm-calculator', { numbers: '0, 12, 18' }), 'LCM'), '0');
  const huge = '9007199254740993123456789, 9007199254740993123456790';
  assert.equal(field(run('lcm-calculator', { numbers: huge }), 'LCM'), (9007199254740993123456789n * 9007199254740993123456790n).toString());
  assert.equal(field(run('gcd-hcf-calculator', { numbers: '54, 24, 90' }), 'GCD/HCF'), '6');
  assert.equal(field(run('gcd-hcf-calculator', { numbers: '-54, 24, 90' }), 'GCD/HCF'), '6');
  assert.equal(field(run('gcd-hcf-calculator', { numbers: '0, 12, 18' }), 'GCD/HCF'), '6');
  rejects('lcm-calculator', { numbers: '1, 2.5' }, /whole number/);
  rejects('gcd-hcf-calculator', { numbers: '0, 0' }, /undefined/);
});

test('prime factorization and 64-bit primality cover known pseudoprimes and boundaries', () => {
  const factorization = run('prime-factorization-calculator', { number: 360 });
  assert.equal(field(factorization, 'Prime factors'), '2 x 2 x 2 x 3 x 3 x 5');
  assert.equal(field(factorization, 'Factorization'), '2^3 x 3^2 x 5');
  assert.equal(field(factorization, 'Factor count'), '6');
  const cases = [
    ['2', 'Prime'],
    ['3', 'Prime'],
    ['41', 'Prime'],
    ['1', 'whole number'],
    ['18446744073709551557', 'Prime'],
    ['18446744073709551615', 'Composite'],
    ['341550071728321', 'Composite'],
    ['3825123056546413051', 'Composite']
  ];
  cases.slice(0, 3).concat(cases.slice(4)).forEach(([number, classification]) => {
    assert.equal(field(run('prime-number-checker', { number }), 'Classification'), classification);
  });
  rejects('prime-number-checker', { number: '1' }, /at least 2/);
  rejects('prime-number-checker', { number: '18446744073709551616' }, /at most/);
  rejects('prime-number-checker', { number: '2.5' }, /whole number/);
  rejects('prime-factorization-calculator', { number: 1 }, /at least 2/);
});

test('factorial, combinations and permutations retain exact large integers', () => {
  const factorial = run('factorial-calculator', { number: 20 });
  assert.equal(field(factorial, 'Factorial'), '2432902008176640000');
  assert.equal(field(factorial, 'Digits'), '19');
  assert.equal(field(run('factorial-calculator', { number: 0 }), 'Factorial'), '1');
  const hugeFactorial = run('factorial-calculator', { number: 1000 });
  assert.equal(field(hugeFactorial, 'Digits'), '2568');
  assert.equal(field(run('combination-calculator', { n: 10, r: 3 }), 'Combination'), '120');
  assert.equal(field(run('combination-calculator', { n: 100, r: 50 }), 'Combination'), '100891344545564193334812497256');
  assert.equal(field(run('combination-calculator', { n: 1000, r: 0 }), 'Combination'), '1');
  assert.equal(field(run('permutation-calculator', { n: 10, r: 3 }), 'Permutation'), '720');
  assert.equal(field(run('permutation-calculator', { n: 10, r: 0 }), 'Permutation'), '1');
  rejects('factorial-calculator', { number: 1001 }, /at most 1000/);
  rejects('combination-calculator', { n: 3, r: 4 }, /at most 3/);
  rejects('permutation-calculator', { n: -1, r: 0 }, /at least 0/);
});

test('arithmetic and geometric sequences calculate nth terms and sums', () => {
  const arithmetic = run('arithmetic-sequence-calculator', { firstTerm: 3, commonDifference: 4, terms: 10 });
  assert.equal(field(arithmetic, 'Nth term'), '39');
  assert.equal(field(arithmetic, 'Sum'), '210');
  const geometric = run('geometric-sequence-calculator', { firstTerm: 2, ratio: 3, terms: 5 });
  assert.equal(field(geometric, 'Nth term'), '162');
  assert.equal(field(geometric, 'Sum'), '242');
  assert.equal(field(run('geometric-sequence-calculator', { firstTerm: 2, ratio: 1, terms: 5 }), 'Sum'), '10');
  close(numberField(run('geometric-sequence-calculator', { firstTerm: 8, ratio: 0.5, terms: 4 }), 'Sum'), 15);
  const largeGeometric = run('geometric-sequence-calculator', { firstTerm: 1, ratio: 10, terms: 309 });
  assert.equal(field(largeGeometric, 'Nth term'), '1e+308');
  assert.equal(field(largeGeometric, 'Sum'), '1.1111111e+308');
  const compensatedGeometric = run('geometric-sequence-calculator', { firstTerm: 1e-300, ratio: 1e15, terms: 23 });
  assert.equal(field(compensatedGeometric, 'Nth term'), '1e+30');
  close(numberField(compensatedGeometric, 'Sum'), 1e30);
  rejects('arithmetic-sequence-calculator', { firstTerm: 1, commonDifference: 1, terms: 0 }, /at least 1/);
  rejects('geometric-sequence-calculator', { firstTerm: 1e308, ratio: 2, terms: 3 }, /non-finite/);
});

test('mean, median and mode handle odd, even, tied and unique data', () => {
  const data = run('mean-median-mode-calculator', { numbers: '2, 4, 4, 4, 5, 5, 7, 9' });
  assert.equal(field(data, 'Count'), '8');
  assert.equal(field(data, 'Mean'), '5');
  assert.equal(field(data, 'Median'), '4.5');
  assert.equal(field(data, 'Mode'), '4');
  const tied = run('mean-median-mode-calculator', { numbers: '1, 1, 2, 2, 3' });
  assert.equal(field(tied, 'Median'), '2');
  assert.equal(field(tied, 'Mode'), '1, 2');
  assert.equal(field(run('mean-median-mode-calculator', { numbers: '3, 1, 2' }), 'Median'), '2');
  assert.equal(field(run('mean-median-mode-calculator', { numbers: '1, 2, 3' }), 'Mode'), 'none');
  assert.equal(field(run('mean-median-mode-calculator', { numbers: '10000000000000000, 1, -10000000000000000' }), 'Mean'), '0.33333333');
  rejects('mean-median-mode-calculator', { numbers: '' }, /Enter number/);
});

test('population and sample standard deviation use the correct divisor', () => {
  const numbers = '2, 4, 4, 4, 5, 5, 7, 9';
  const population = run('standard-deviation-calculator', { mode: 'population', numbers });
  assert.equal(field(population, 'Mean'), '5');
  assert.equal(field(population, 'Variance'), '4');
  assert.equal(field(population, 'Standard deviation'), '2');
  const sample = run('standard-deviation-calculator', { mode: 'sample', numbers });
  assert.equal(field(sample, 'Variance'), '4.5714286');
  assert.equal(field(sample, 'Standard deviation'), '2.1380899');
  assert.equal(field(run('standard-deviation-calculator', { mode: 'population', numbers: '1e308, 1e308' }), 'Standard deviation'), '0');
  const largeDeviation = run('standard-deviation-calculator', { mode: 'population', numbers: Array(999).fill('0').concat('1e155').join(',') });
  assert.equal(field(largeDeviation, 'Mean'), '1e+152');
  assert.equal(field(largeDeviation, 'Variance'), '9.99e+306');
  assert.equal(field(largeDeviation, 'Standard deviation'), '3.1606961e+153');
  const overflowVariance = run('standard-deviation-calculator', { mode: 'population', numbers: '-1e308, 1e308' });
  assert.equal(field(overflowVariance, 'Variance'), '1e+616');
  assert.equal(field(overflowVariance, 'Standard deviation'), '1e+308');
  rejects('standard-deviation-calculator', { mode: 'sample', numbers: '5' }, /At least two values/);
});

test('probability reports decimal, percentage and reduced odds', () => {
  const probability = run('probability-calculator', { favorable: 3, total: 10 });
  assert.equal(field(probability, 'Probability'), '0.3');
  assert.equal(field(probability, 'Percentage'), '30%');
  assert.equal(field(probability, 'Odds in favor'), '3:7');
  assert.equal(field(run('probability-calculator', { favorable: 0, total: 10 }), 'Odds in favor'), '0:1');
  assert.equal(field(run('probability-calculator', { favorable: 10, total: 10 }), 'Odds in favor'), '1:0');
  rejects('probability-calculator', { favorable: 11, total: 10 }, /cannot exceed/);
  rejects('probability-calculator', { favorable: 0, total: 0 }, /at least 1/);
});

test('quadratic solver handles distinct, repeated and complex roots', () => {
  const distinct = run('quadratic-equation-calculator', { a: 1, b: -3, c: 2 });
  assert.equal(field(distinct, 'Discriminant'), '1');
  assert.equal(field(distinct, 'Root 1'), '2');
  assert.equal(field(distinct, 'Root 2'), '1');
  const repeated = run('quadratic-equation-calculator', { a: 1, b: -2, c: 1 });
  assert.equal(field(repeated, 'Discriminant'), '0');
  assert.equal(field(repeated, 'Root 1'), '1');
  assert.equal(field(repeated, 'Root 2'), '1');
  const complex = run('quadratic-equation-calculator', { a: 1, b: 0, c: 1 });
  assert.equal(field(complex, 'Discriminant'), '-4');
  assert.equal(field(complex, 'Root 1'), '0 + 1i');
  assert.equal(field(complex, 'Root 2'), '0 - 1i');
  const tinyDiscriminant = run('quadratic-equation-calculator', { a: 1e-200, b: 0, c: -1e-200 });
  assert.equal(field(tinyDiscriminant, 'Discriminant'), '4e-400');
  assert.equal(field(tinyDiscriminant, 'Root 1'), '-1');
  assert.equal(field(tinyDiscriminant, 'Root 2'), '1');
  const largeDiscriminant = run('quadratic-equation-calculator', { a: 1e200, b: 0, c: -1e200 });
  assert.equal(field(largeDiscriminant, 'Discriminant'), '4e+400');
  rejects('quadratic-equation-calculator', { a: 0, b: 1, c: 1 }, /cannot be zero/);
});

test('slope calculator handles positive, negative, horizontal, vertical and identical points', () => {
  const slope = run('slope-calculator', { x1: 1, y1: 2, x2: 4, y2: 8 });
  assert.equal(field(slope, 'Slope'), '2');
  assert.equal(field(slope, 'Equation'), 'y = 2x + 0');
  assert.equal(field(slope, 'Midpoint'), '2.5, 5');
  close(numberField(slope, 'Distance'), Math.sqrt(45));
  const negative = run('slope-calculator', { x1: 1, y1: 5, x2: 4, y2: 1 });
  assert.equal(field(negative, 'Slope'), '-1.3333333');
  const horizontal = run('slope-calculator', { x1: 1, y1: 2, x2: 4, y2: 2 });
  assert.equal(field(horizontal, 'Slope'), '0');
  const vertical = run('slope-calculator', { x1: 2, y1: 1, x2: 2, y2: 5 });
  assert.equal(field(vertical, 'Slope'), 'undefined');
  assert.equal(field(vertical, 'Equation'), 'x = 2');
  assert.equal(field(vertical, 'Angle'), '90 degrees');
  rejects('slope-calculator', { x1: 1, y1: 2, x2: 1, y2: 2 }, /identical points/);
});

test('linear and system equation solvers classify and calculate solutions', () => {
  const linear = run('linear-equation-solver', { a: 2, b: -8, c: 6 });
  assert.equal(field(linear, 'x'), '7');
  assert.equal(field(linear, 'Left side check'), '6');
  rejects('linear-equation-solver', { a: 0, b: 1, c: 2 }, /cannot be zero/);
  const unique = run('system-of-equations-solver', { a1: 2, b1: 3, c1: 7, a2: 1, b2: -1, c2: 1 });
  assert.equal(field(unique, 'Solution type'), 'unique');
  assert.equal(field(unique, 'x'), '2');
  assert.equal(field(unique, 'y'), '1');
  const infinite = run('system-of-equations-solver', { a1: 1, b1: 1, c1: 3, a2: 2, b2: 2, c2: 6 });
  assert.equal(field(infinite, 'Solution type'), 'infinitely many');
  const none = run('system-of-equations-solver', { a1: 1, b1: 1, c1: 3, a2: 2, b2: 2, c2: 7 });
  assert.equal(field(none, 'Solution type'), 'none');
  assert.equal(field(run('system-of-equations-solver', { a1: 0, b1: 0, c1: 0, a2: 0, b2: 0, c2: 0 }), 'Solution type'), 'infinitely many');
  assert.equal(field(run('system-of-equations-solver', { a1: 0, b1: 0, c1: 0, a2: 0, b2: 0, c2: 1 }), 'Solution type'), 'none');
  assert.equal(field(run('system-of-equations-solver', { a1: 0, b1: 0, c1: 1, a2: 1, b2: 1, c2: 2 }), 'Solution type'), 'none');
  const exactDeterminant = run('system-of-equations-solver', { a1: 499999999999999, b1: 5e14, c1: 0, a2: 5e14, b2: 500000000000001, c2: 0 });
  assert.equal(field(exactDeterminant, 'Determinant'), '-1');
  assert.equal(field(exactDeterminant, 'Solution type'), 'unique');
});

test('circle and rectangle geometry match independent formulas', () => {
  const circle = run('circle-calculator', { radius: 5 });
  assert.equal(field(circle, 'Diameter'), '10');
  close(numberField(circle, 'Circumference'), 10 * Math.PI);
  close(numberField(circle, 'Area'), 25 * Math.PI);
  const rectangle = run('rectangle-calculator', { width: 8, length: 5 });
  assert.equal(field(rectangle, 'Area'), '40');
  assert.equal(field(rectangle, 'Perimeter'), '26');
  close(numberField(rectangle, 'Diagonal'), Math.sqrt(89));
  rejects('circle-calculator', { radius: 0 }, /greater than zero/);
  rejects('rectangle-calculator', { width: -1, length: 5 }, /greater than zero/);
});

test('triangle calculator supports valid SSS SAS and ASA inputs', () => {
  const sss = run('triangle-calculator', { mode: 'sss', a: 3, b: 4, c: 5 });
  assert.equal(field(sss, 'Area'), '6');
  assert.equal(field(sss, 'Perimeter'), '12');
  close(numberField(sss, 'Angle A'), 36.86989765);
  close(numberField(sss, 'Angle B'), 53.13010235);
  assert.equal(field(sss, 'Angle C'), '90 degrees');
  const sas = run('triangle-calculator', { mode: 'sas', a: 3, b: 4, includedAngleC: 90 });
  assert.equal(field(sas, 'Side c'), '5');
  assert.equal(field(sas, 'Area'), '6');
  const asa = run('triangle-calculator', { mode: 'asa', c: 5, angleA: 30, angleB: 60 });
  close(numberField(asa, 'Side a'), 2.5);
  close(numberField(asa, 'Side b'), 5 * Math.sqrt(3) / 2);
  assert.equal(field(asa, 'Angle C'), '90 degrees');
  rejects('triangle-calculator', { mode: 'sss', a: 1, b: 2, c: 3 }, /strict triangle inequalities/);
  rejects('triangle-calculator', { mode: 'sas', a: 3, b: 4, includedAngleC: 180 }, /less than 180/);
  rejects('triangle-calculator', { mode: 'asa', c: 5, angleA: 100, angleB: 90 }, /sum below 180/);
  const thinSss = run('triangle-calculator', { mode: 'sss', a: 1e-9, b: 1e15, c: 1e15 });
  assert.equal(field(thinSss, 'Area'), '500000');
  const thinSas = run('triangle-calculator', { mode: 'sas', a: 1, b: 1, includedAngleC: 179.999999999 });
  close(numberField(thinSas, 'Side c'), 2 * Math.sin(179.999999999 * Math.PI / 360), 1e-6, 0);
  const thinAsa = run('triangle-calculator', { mode: 'asa', c: 5, angleA: 90, angleB: 89.99999999999999 });
  close(numberField(thinAsa, 'Angle C'), 1e-14, 1e-6, 0);
  assert.ok(numberField(thinAsa, 'Angle C') > 0);
  const tinySas = run('triangle-calculator', { mode: 'sas', a: 1, b: 1, includedAngleC: 1e-200 });
  close(numberField(tinySas, 'Side c'), 1.7453293e-202, 1e-6, 0);
  const flatAsa = run('triangle-calculator', { mode: 'asa', c: 5, angleA: 1e-16, angleB: 1e-16 });
  assert.equal(field(flatAsa, 'Side a'), '2.5');
  assert.equal(field(flatAsa, 'Side b'), '2.5');
  assert.equal(field(flatAsa, 'Area'), '1.0908308e-17');
});

test('Pythagorean, distance and midpoint calculators handle every mode', () => {
  const pythagorean = run('pythagorean-theorem-calculator', { solveFor: 'hypotenuse', a: 3, b: 4 });
  assert.equal(field(pythagorean, 'Hypotenuse c'), '5');
  assert.equal(field(run('pythagorean-theorem-calculator', { solveFor: 'legA', b: 4, c: 5 }), 'Leg a'), '3');
  assert.equal(field(run('pythagorean-theorem-calculator', { solveFor: 'legB', a: 3, c: 5 }), 'Leg b'), '4');
  rejects('pythagorean-theorem-calculator', { solveFor: 'legA', b: 5, c: 5 }, /greater than leg b/);
  const distance2d = run('distance-between-points-calculator', { dimensions: '2d', x1: 1, y1: 2, x2: 4, y2: 6 });
  assert.equal(field(distance2d, 'Distance'), '5');
  assert.equal(field(distance2d, 'Change z'), '0');
  const distance3d = run('distance-between-points-calculator', { dimensions: '3d', x1: 0, y1: 0, z1: 0, x2: 1, y2: 2, z2: 2 });
  assert.equal(field(distance3d, 'Distance'), '3');
  const midpoint = run('midpoint-calculator', { dimensions: '3d', x1: 1, y1: 2, z1: 3, x2: 5, y2: 10, z2: 9 });
  assert.equal(field(midpoint, 'Midpoint x'), '3');
  assert.equal(field(midpoint, 'Midpoint y'), '6');
  assert.equal(field(midpoint, 'Midpoint z'), '6');
  assert.equal(field(run('midpoint-calculator', { dimensions: '2d', x1: 1, y1: 2, x2: 5, y2: 10 }), 'Midpoint z'), '0');
  const subnormalMidpoint = run('midpoint-calculator', { dimensions: '2d', x1: Number.MIN_VALUE, y1: Number.MIN_VALUE, x2: Number.MIN_VALUE, y2: Number.MIN_VALUE });
  assert.equal(field(subnormalMidpoint, 'Midpoint x'), '5e-324');
  assert.equal(field(subnormalMidpoint, 'Midpoint y'), '5e-324');
});

test('trapezoid and regular polygon geometry match reference formulas', () => {
  const trapezoid = run('trapezoid-calculator', { baseA: 8, baseB: 5, height: 4, legC: 5, legD: 5 });
  assert.equal(field(trapezoid, 'Midsegment'), '6.5');
  assert.equal(field(trapezoid, 'Area'), '26');
  assert.equal(field(trapezoid, 'Perimeter'), '23');
  const hexagon = run('regular-polygon-calculator', { sides: 6, sideLength: 4 });
  assert.equal(field(hexagon, 'Perimeter'), '24');
  close(numberField(hexagon, 'Area'), 24 * Math.sqrt(3));
  assert.equal(field(hexagon, 'Interior angle'), '120 degrees');
  assert.equal(field(hexagon, 'Exterior angle'), '60 degrees');
  rejects('regular-polygon-calculator', { sides: 2, sideLength: 4 }, /at least 3/);
  rejects('regular-polygon-calculator', { sides: 10001, sideLength: 4 }, /at most 10000/);
});

test('cylinder sphere and cone calculate volume and surface measures', () => {
  const cylinder = run('cylinder-calculator', { radius: 3, height: 10 });
  close(numberField(cylinder, 'Volume'), 90 * Math.PI);
  close(numberField(cylinder, 'Total surface area'), 78 * Math.PI);
  const sphere = run('sphere-calculator', { radius: 3 });
  close(numberField(sphere, 'Surface area'), 36 * Math.PI);
  close(numberField(sphere, 'Volume'), 36 * Math.PI);
  const cone = run('cone-calculator', { radius: 3, height: 4 });
  assert.equal(field(cone, 'Slant height'), '5');
  close(numberField(cone, 'Volume'), 12 * Math.PI);
  close(numberField(cone, 'Total surface area'), 24 * Math.PI);
});

test('right triangle trigonometry derives sides and ratios from every known side', () => {
  const opposite = run('right-triangle-trigonometry-calculator', { angleUnit: 'radians', angle: 0.5, knownSide: 'opposite', sideLength: 5 });
  close(numberField(opposite, 'sin'), Math.sin(0.5));
  close(numberField(opposite, 'cos'), Math.cos(0.5));
  close(numberField(opposite, 'tan'), Math.tan(0.5));
  close(numberField(opposite, 'Hypotenuse'), 5 / Math.sin(0.5));
  const adjacent = run('right-triangle-trigonometry-calculator', { angleUnit: 'degrees', angle: 30, knownSide: 'adjacent', sideLength: 3 });
  assert.equal(field(adjacent, 'Opposite'), '1.7320508');
  assert.equal(field(adjacent, 'Hypotenuse'), '3.4641016');
  const hypotenuse = run('right-triangle-trigonometry-calculator', { angleUnit: 'radians', angle: Math.PI / 6, knownSide: 'hypotenuse', sideLength: 2 });
  assert.equal(field(hypotenuse, 'Opposite'), '1');
  close(numberField(hypotenuse, 'Adjacent'), Math.sqrt(3));
  rejects('right-triangle-trigonometry-calculator', { angleUnit: 'radians', angle: Math.PI / 2, knownSide: 'opposite', sideLength: 5 }, /acute/);
  rejects('right-triangle-trigonometry-calculator', { angleUnit: 'degrees', angle: 90, knownSide: 'adjacent', sideLength: 5 }, /acute/);
});

test('logarithms and exact base conversion respect domains', () => {
  const logarithm = run('logarithm-calculator', { value: 100, base: 10 });
  assert.equal(field(logarithm, 'Logarithm'), '2');
  close(numberField(logarithm, 'Natural logarithm'), Math.log(100));
  assert.equal(field(run('logarithm-calculator', { value: 8, base: 2 }), 'Logarithm'), '3');
  rejects('logarithm-calculator', { value: 0, base: 10 }, /greater than zero/);
  rejects('logarithm-calculator', { value: 10, base: 1 }, /cannot be 1/);
  const conversion = run('number-base-converter', { value: '101010', fromBase: 2 });
  assert.equal(field(conversion, 'Decimal'), '42');
  assert.equal(field(conversion, 'Octal'), '52');
  assert.equal(field(conversion, 'Hexadecimal'), '2A');
  assert.equal(field(run('number-base-converter', { value: '-ff', fromBase: 16 }), 'Decimal'), '-255');
  assert.equal(field(run('number-base-converter', { value: '000', fromBase: 2 }), 'Decimal'), '0');
  rejects('number-base-converter', { value: '102', fromBase: 2 }, /not valid in base 2/);
  rejects('number-base-converter', { value: '1.5', fromBase: 10 }, /not valid in base 10/);
  rejects('number-base-converter', { value: '1'.repeat(257), fromBase: 10 }, /at most 256/);
  const signedLimit = '-' + '9'.repeat(256);
  assert.equal(field(run('number-base-converter', { value: signedLimit, fromBase: 10 }), 'Decimal'), signedLimit);
  assert.equal(configs['number-base-converter'].fields.find((entry) => entry.id === 'value').maxlength, 257);
});

test('2x2 matrix determinant and inverse reject singular matrices', () => {
  const matrix = run('2x2-matrix-calculator', { a: 4, b: 7, c: 2, d: 6 });
  assert.equal(field(matrix, 'Determinant'), '10');
  assert.equal(field(matrix, 'Inverse row 1'), '0.6, -0.7');
  assert.equal(field(matrix, 'Inverse row 2'), '-0.2, 0.4');
  rejects('2x2-matrix-calculator', { a: 1, b: 2, c: 2, d: 4 }, /singular/);
  const exactMatrix = run('2x2-matrix-calculator', { a: 499999999999999, b: 5e14, c: 5e14, d: 500000000000001 });
  assert.equal(field(exactMatrix, 'Determinant'), '-1');
  assert.equal(field(exactMatrix, 'Inverse row 1'), '-500000000000000, 500000000000000');
  assert.equal(field(exactMatrix, 'Inverse row 2'), '500000000000000, -500000000000000');
  const hugeMatrix = run('2x2-matrix-calculator', { a: 1e308, b: 0, c: 0, d: 1e308 });
  assert.equal(field(hugeMatrix, 'Determinant'), '1e+616');
  assert.equal(field(hugeMatrix, 'Inverse row 1'), '1e-308, 0');
  const tinyMatrix = run('2x2-matrix-calculator', { a: 1e-200, b: 0, c: 0, d: 9.999999999e-200 });
  assert.equal(field(tinyMatrix, 'Determinant'), '1e-399');
});

test('simple and compound interest match independent growth formulas', () => {
  const simple = run('simple-interest-calculator', { principal: 1000, annualRate: 5, years: 2 });
  assert.equal(field(simple, 'Interest'), '100');
  assert.equal(field(simple, 'Total amount'), '1100');
  const compound = run('compound-interest-calculator', { principal: 1000, annualRate: 5, years: 10, compoundsPerYear: 12 });
  close(numberField(compound, 'Amount'), 1000 * Math.pow(1 + 0.05 / 12, 120));
  close(numberField(compound, 'Effective annual rate'), (Math.pow(1 + 0.05 / 12, 12) - 1) * 100);
  assert.equal(field(run('compound-interest-calculator', { principal: 1000, annualRate: 0, years: 10, compoundsPerYear: '12' }), 'Amount'), '1000');
  const tinyCompound = run('compound-interest-calculator', { principal: 1e15, annualRate: 1e-10, years: 1e-10, compoundsPerYear: '12' });
  close(numberField(tinyCompound, 'Interest'), 1e-7, 1e-6, 0);
  const tinyDailyCompound = run('compound-interest-calculator', { principal: 1e15, annualRate: 1e-320, years: 100, compoundsPerYear: '365' });
  close(numberField(tinyDailyCompound, 'Interest'), 1e-305, 1e-6, 0);
  rejects('simple-interest-calculator', { principal: 1000, annualRate: -1, years: 2 }, /cannot be negative/);
  rejects('compound-interest-calculator', { principal: 1e300, annualRate: 100, years: 100, compoundsPerYear: '365' }, /non-finite/);
});

test('loan EMI handles interest and zero-rate amortization', () => {
  const loan = run('loan-emi-calculator', { principal: 200000, annualRate: 9, months: 240 });
  const rate = 0.09 / 12;
  const expectedPayment = 200000 * rate * Math.pow(1 + rate, 240) / (Math.pow(1 + rate, 240) - 1);
  close(numberField(loan, 'Monthly payment'), expectedPayment);
  close(numberField(loan, 'Total interest'), expectedPayment * 240 - 200000);
  const zero = run('loan-emi-calculator', { principal: 1200, annualRate: 0, months: 12 });
  assert.equal(field(zero, 'Monthly payment'), '100');
  assert.equal(field(zero, 'Total interest'), '0');
  const tinyLoan = run('loan-emi-calculator', { principal: 1e-320, annualRate: 1e-10, months: 1200 });
  assert.ok(numberField(tinyLoan, 'Monthly payment') > 0);
  assert.ok(numberField(tinyLoan, 'Total interest') >= 0);
  const tinyInterestLoan = run('loan-emi-calculator', { principal: 1e15, annualRate: 1e-16, months: 1200 });
  close(numberField(tinyInterestLoan, 'Total interest'), 0.0500416666667, 1e-7, 0);
  const smallRateLoan = run('loan-emi-calculator', { principal: 1e15, annualRate: 0.0009, months: 12 });
  close(numberField(smallRateLoan, 'Total interest'), 4875006703.122486, 1e-7, 0);
  const subnormalRateLoan = run('loan-emi-calculator', { principal: 1e15, annualRate: Number.MIN_VALUE, months: 1200 });
  close(numberField(subnormalRateLoan, 'Total interest'), Number.MIN_VALUE * 1e15 * (1201 / 2400), 1e-7, 0);
  rejects('loan-emi-calculator', { principal: 1000, annualRate: 5, months: 0 }, /at least 1/);
});

test('ROI and margin or markup use the correct denominators', () => {
  const roi = run('roi-calculator', { initialInvestment: 1000, finalValue: 1250, years: 2 });
  assert.equal(field(roi, 'Net profit'), '250');
  assert.equal(field(roi, 'ROI'), '25%');
  close(numberField(roi, 'Annualized return'), (Math.sqrt(1.25) - 1) * 100);
  assert.equal(field(run('roi-calculator', { initialInvestment: 1000, finalValue: 1250, years: 0 }), 'Annualized return'), 'not calculated');
  assert.equal(field(run('roi-calculator', { initialInvestment: 1000, finalValue: 0, years: 2 }), 'Annualized return'), '-100%');
  const tinyRoi = run('roi-calculator', { initialInvestment: 1e14, finalValue: 100000000000001, years: 100 });
  close(numberField(tinyRoi, 'Annualized return'), 1e-14, 1e-6, 0);
  const nearTotalLoss = run('roi-calculator', { initialInvestment: 1e15, finalValue: 1e-10, years: 100 });
  assert.equal(field(nearTotalLoss, 'Annualized return'), '-43.765867%');
  const margin = run('profit-margin-markup-calculator', { cost: 80, sellingPrice: 100 });
  assert.equal(field(margin, 'Profit'), '20');
  assert.equal(field(margin, 'Margin'), '20%');
  assert.equal(field(margin, 'Markup'), '25%');
  assert.equal(field(run('profit-margin-markup-calculator', { cost: 80, sellingPrice: 0 }), 'Margin'), 'undefined');
  rejects('roi-calculator', { initialInvestment: 0, finalValue: 10, years: 1 }, /greater than zero/);
});

test('numeric formatting rejects non-finite values and prints exact zero', () => {
  assert.equal(internal.fmt(0), '0');
  assert.equal(internal.fmt(-0), '0');
  assert.equal(internal.fmt(1 / 3), '0.33333333');
  assert.equal(internal.fmt(100000000), '100000000');
  assert.throws(() => internal.fmt(Infinity), /non-finite/);
  assert.throws(() => internal.fmt(NaN), /non-finite/);
  assert.equal(internal.scaledRatioText(internal.scaledRatioParts([4, 1e-200, 1e-200], [], 'discriminant'), 'discriminant'), '4e-400');
  assert.equal(internal.scaledRatioText(internal.scaledRatioParts([4, 1e200, 1e200], [], 'discriminant'), 'discriminant'), '4e+400');
  assert.throws(() => internal.scaledRatio([Infinity], [1], 'value'), /non-finite value/);
  assert.throws(() => internal.scaledRatio([1], [0], 'value'), /non-finite value/);
  assert.equal(internal.exactDecimalString(1n, 8n), '0.125');
  assert.equal(internal.exactDecimalString(-1n, 8n), '-0.125');
  assert.throws(() => internal.exactDecimalString(1n, 3n), /terminating decimal/);
});

test('all tool operations reject missing, malformed and non-object inputs clearly', () => {
  slugs.forEach((slug) => {
    rejects(slug, null, /plain object/);
    rejects(slug, [], /plain object/);
    rejects(slug, {}, /Enter|Choose|whole number|valid decimal/);
  });
  rejects('average-calculator', { numbers: '1, nope' }, /finite number/);
  rejects('average-calculator', { numbers: '1e309' }, /finite number/);
  rejects('average-calculator', { numbers: Array.from({ length: 1001 }, (_, index) => String(index)).join(',') }, /no more than 1000/);
});

test('generated registry and page metadata are complete and internally consistent', () => {
  slugs.forEach((slug) => {
    const entry = registry.find((item) => item.slug === slug);
    assert.ok(entry, slug + ' is registered');
    assert.equal(entry.url, '/' + slug + '/');
    assert.equal(entry.category, 'Math');
    assert.equal(entry.icon, 'counter');
    assert.ok(entry.name.length > 3);
    assert.ok(entry.desc.length >= 40 && entry.desc.length <= 160);
    assert.ok(entry.relatedTerms.length >= 2 && entry.relatedTerms.length <= 4);
    const page = JSON.parse(fs.readFileSync(new URL('../src/_data/toolpages/' + slug + '.json', import.meta.url), 'utf8'));
    assert.equal(page.h1, entry.name);
    assert.ok(page.metaTitle.length <= 60, slug + ' title is at most 60 characters');
    assert.equal(page.description, entry.desc);
    assert.equal(page.primaryKeyword, entry.primaryKeyword);
    assert.equal(page.related.length, 3);
    page.related.forEach((related) => {
      assert.ok(registry.some((item) => item.slug === related.slug), related.slug + ' exists');
      assert.notEqual(related.slug, slug);
    });
  });
  assert.equal(toolpages.kicker, 'Math calculator');
  assert.equal(toolpages.faq.length, 3);
});

test('Math taxonomy and guide references use current descriptive SEO content', () => {
  const category = taxonomy.toolCategories.find((entry) => entry.name === 'Math');
  assert.equal(category.heading, 'Math calculators');
  assert.match(category.description, /percentages, fractions, sequences, statistics, geometry, matrices, trigonometry, finance and number theory/i);
  assert.doesNotMatch(category.description, /digit sums|vanity phone|Minecraft/i);
  slugs.forEach((slug) => {
    const reference = relatedTools[slug].find((entry) => entry.href === 'https://dlmf.nist.gov/');
    assert.ok(reference, slug + ' links to the NIST DLMF');
    assert.equal(reference.name, 'NIST Digital Library of Mathematical Functions');
  });
  assert.doesNotMatch(JSON.stringify(relatedTools), /nist\.gov\/itl\/ssd\/software-quality-group/);
});

test('Math guides explain current numerical handling and configured limits', () => {
  assert.match(guideParts('average-calculator').body, /compensated summation/i);
  assert.match(guideParts('mixed-number-converter').body, /negative whole-number sign to the entire value/i);
  assert.match(guideParts('standard-deviation-calculator').body, /beyond Number range/i);
  assert.match(guideParts('standard-deviation-calculator').body, /scaled square root/i);
  assert.match(guideParts('tip-calculator').body, /1 through 1000/i);
  assert.match(guideParts('geometric-sequence-calculator').body, /expm1 with logarithms/i);
  assert.match(guideParts('geometric-sequence-calculator').body, /ratio 1e15 and 23 terms/i);
  assert.match(guideParts('quadratic-equation-calculator').body, /4e-400/);
  assert.match(guideParts('quadratic-equation-calculator').body, /beyond ordinary Number range/i);
  assert.match(guideParts('trapezoid-calculator').body, /8 \+ 5 \+ 5 \+ 5 = 23/);
});

function guideParts(slug) {
  const markdown = fs.readFileSync(new URL('../src/blog/posts/' + slug + '.md', import.meta.url), 'utf8');
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/);
  assert.ok(match, slug + ' has frontmatter and a body');
  return { frontmatter: match[1], body: match[2] };
}

function guideWords(body) {
  return (body.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).map((word) => word.toLowerCase());
}

function shingles(words, size = 8) {
  const result = new Set();
  for (let index = 0; index <= words.length - size; index += 1) result.add(words.slice(index, index + size).join(' '));
  return result;
}

test('Math guides keep required structure and avoid duplicated boilerplate', () => {
  const expectedHeadings = [
    'What this tool is for',
    'Inputs and defaults',
    'Worked example',
    'Reading the result',
    'Assumptions and limits',
    'Common mistakes',
    'Browser use and privacy',
    'A practical workflow',
    'Preflight checklist'
  ];
  const paragraphOwners = new Map();
  const shingleSets = new Map();
  slugs.forEach((slug) => {
    const { frontmatter, body } = guideParts(slug);
    const headings = Array.from(body.matchAll(/^## (.+)$/gm), (match) => match[1]);
    assert.deepEqual(headings, expectedHeadings, slug + ' keeps nine guide sections');
    assert.equal((body.match(/<figure>/g) || []).length, 2, slug + ' keeps two inline figures');
    assert.equal((frontmatter.match(/^  - /gm) || []).length >= 9, true, slug + ' keeps takeaways and FAQs');
    const words = guideWords(body);
    assert.ok(words.length >= 1000 && words.length <= 1300, slug + ' body has ' + words.length + ' words');
    shingleSets.set(slug, shingles(words));
    body.split(/\n\s*\n/).forEach((paragraph) => {
      const normalized = paragraph.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!normalized || normalized.startsWith('#') || normalized.startsWith('- ') || normalized.startsWith('```') || normalized.startsWith('<figure')) return;
      if (guideWords(normalized).length < 35) return;
      const owner = paragraphOwners.get(normalized);
      assert.equal(owner, undefined, slug + ' repeats a substantive paragraph from ' + owner);
      paragraphOwners.set(normalized, slug);
    });
  });
  let maximum = 0;
  let closest = '';
  for (let first = 0; first < slugs.length; first += 1) {
    for (let second = first + 1; second < slugs.length; second += 1) {
      const left = shingleSets.get(slugs[first]);
      const right = shingleSets.get(slugs[second]);
      const intersection = Array.from(left).filter((value) => right.has(value)).length;
      const union = left.size + right.size - intersection;
      const similarity = union ? intersection / union : 0;
      if (similarity > maximum) {
        maximum = similarity;
        closest = slugs[first] + ' / ' + slugs[second];
      }
    }
  }
  assert.ok(maximum < 0.36, 'maximum eight-word shingle similarity is ' + maximum + ' for ' + closest);
});

function mockElement(value = '') {
  const listeners = {};
  return {
    value: String(value),
    checked: false,
    disabled: false,
    hidden: false,
    textContent: '',
    style: {},
    addEventListener(type, callback) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(callback);
    },
    dispatch(type) {
      (listeners[type] || []).forEach((callback) => callback());
    }
  };
}

function createMathDom(overrides = {}) {
  const config = { ...configs['tip-calculator'], ...overrides };
  const elements = {};
  config.fields.forEach((field) => { elements[field.id] = mockElement(field.value); });
  Object.assign(elements, {
    mathConfig: { textContent: JSON.stringify(config) },
    mathRun: mockElement(),
    mathReset: mockElement(),
    mathDownload: { ...mockElement(), disabled: true },
    mathCopy: { ...mockElement(), disabled: true },
    mathText: { ...mockElement(), textContent: config.placeholder },
    mathEmpty: mockElement(),
    mathStatus: { ...mockElement(), textContent: 'Ready' }
  });
  const timers = [];
  const downloads = [];
  let copiedText = '';
  const context = {
    window: {
      CT: {
        downloadBlob(blob, filename) { downloads.push({ blob, filename }); },
        copy(text) { copiedText = text; return true; },
        toast() {}
      }
    },
    document: {
      readyState: 'complete',
      getElementById(id) { return elements[id] || null; },
      addEventListener() {}
    },
    Blob,
    setTimeout(callback) { timers.push(callback); return timers.length; },
    clearTimeout() {}
  };
  vm.createContext(context);
  vm.runInContext(runtime, context);
  return { elements, config, timers, downloads, copiedText: () => copiedText };
}

test('math UI reset, copy and download preserve result lifecycle and extension', () => {
  const dom = createMathDom({ downloadExt: '.CSV' });
  dom.elements.bill.value = '120';
  dom.elements.mathRun.dispatch('click');
  assert.equal(dom.elements.mathStatus.textContent, 'Complete');
  assert.match(dom.elements.mathText.textContent, /Bill amount: 120/);
  assert.equal(dom.elements.mathDownload.disabled, false);
  dom.elements.mathCopy.dispatch('click');
  assert.equal(dom.copiedText(), dom.elements.mathText.textContent);
  dom.elements.mathDownload.dispatch('click');
  assert.equal(dom.downloads.length, 1);
  assert.equal(dom.downloads[0].filename, 'tip-calculator.csv');
  assert.ok(dom.downloads[0].blob instanceof Blob);
  dom.elements.mathReset.dispatch('click');
  assert.equal(dom.elements.bill.value, String(dom.config.fields.find((field) => field.id === 'bill').value));
  assert.equal(dom.elements.mathText.textContent, dom.config.placeholder);
  assert.equal(dom.elements.mathStatus.textContent, 'Ready');
  assert.equal(dom.elements.mathDownload.disabled, true);
  assert.equal(dom.elements.mathCopy.disabled, true);
});

test('math UI enforces configured numeric bounds before running', () => {
  const dom = createMathDom();
  dom.elements.people.value = '1001';
  dom.elements.mathRun.dispatch('click');
  assert.match(dom.elements.mathStatus.textContent, /at most 1000/);
  assert.equal(dom.elements.mathText.textContent, '');
  assert.equal(dom.elements.mathDownload.disabled, true);
  dom.elements.people.value = '2';
  dom.elements.tipPercent.value = '101';
  dom.elements.mathRun.dispatch('click');
  assert.match(dom.elements.mathStatus.textContent, /at most 100/);
});

test('math UI ignores bounds on fields excluded by the selected mode', () => {
  const pythagorean = createMathDom(configs['pythagorean-theorem-calculator']);
  pythagorean.elements.c.value = '0';
  pythagorean.elements.mathRun.dispatch('click');
  assert.equal(pythagorean.elements.mathStatus.textContent, 'Complete');
  assert.match(pythagorean.elements.mathText.textContent, /Hypotenuse c: 5/);
  const triangle = createMathDom(configs['triangle-calculator']);
  triangle.elements.mode.value = 'sas';
  triangle.elements.c.value = '0';
  triangle.elements.angleA.value = '200';
  triangle.elements.mathRun.dispatch('click');
  assert.equal(triangle.elements.mathStatus.textContent, 'Complete');
  assert.match(triangle.elements.mathText.textContent, /Side c: 5/);
  triangle.elements.mode.value = 'asa';
  triangle.elements.c.value = '10000000000000000';
  triangle.elements.mathRun.dispatch('click');
  assert.match(triangle.elements.mathStatus.textContent, /Side c must be at most 1000000000000000/);
  const percentage = createMathDom(configs['percentage-calculator']);
  percentage.elements.solveFor.value = 'part';
  percentage.elements.part.value = '10000000000000000';
  percentage.elements.mathRun.dispatch('click');
  assert.equal(percentage.elements.mathStatus.textContent, 'Complete');
  assert.match(percentage.elements.mathText.textContent, /Part: 25/);
  percentage.elements.solveFor.value = 'whole';
  percentage.elements.mathRun.dispatch('click');
  assert.match(percentage.elements.mathStatus.textContent, /Part must be at most 1000000000000000/);
  assert.equal(percentage.elements.mathDownload.disabled, true);
});

test('math UI honors autoRun and recalculates after input changes', () => {
  const dom = createMathDom({ autoRun: true });
  assert.equal(dom.elements.mathStatus.textContent, 'Complete');
  assert.match(dom.elements.mathText.textContent, /Tip result/);
  dom.elements.bill.value = '120';
  dom.elements.bill.dispatch('input');
  assert.equal(dom.timers.length, 1);
  dom.timers[0]();
  assert.match(dom.elements.mathText.textContent, /Bill amount: 120/);
});

console.log('\n' + checks + ' math test groups passed.');
