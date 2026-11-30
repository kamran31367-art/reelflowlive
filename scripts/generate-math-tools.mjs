import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const text = (id, label, value = '', extra = {}) => ({ id, label, type: 'text', value, ...extra });
const num = (id, label, value, min = -1e15, max = 1e15, step = 'any', extra = {}) => ({ id, label, type: 'number', value, min, max, step, ...extra });
const whole = (id, label, value, min = 0, max = 1000000, extra = {}) => num(id, label, value, min, max, 1, extra);
const optionList = (options) => options.map(([value, label]) => ({ value, label }));
const select = (id, label, value, options) => ({ id, label, type: 'select', value, options: optionList(options) });

const tools = [
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    metaTitle: 'Percentage Calculator - Find Part Percent or Whole',
    desc: 'Find a percentage, part or whole from two known values with a clear formula and worked result.',
    primaryKeyword: 'percentage calculator',
    relatedTerms: ['find percentage', 'part percent whole', 'percentage formula'],
    fields: [select('solveFor', 'Solve for', 'part', [['part', 'Part'], ['percentage', 'Percentage'], ['whole', 'Whole']]), num('percentage', 'Percentage (%)', 20), num('part', 'Part', 25), num('whole', 'Whole', 125)],
    actionLabel: 'Calculate percentage',
    outputTitle: 'Percentage result',
    outputNote: 'Part = percentage x whole / 100; percentage = part x 100 / whole; whole = part x 100 / percentage.',
    relatedSlugs: ['percentage-change-calculator', 'reverse-percentage-calculator', 'discount-calculator']
  },
  {
    slug: 'percentage-change-calculator',
    name: 'Percentage Change Calculator',
    metaTitle: 'Percentage Change Calculator - Increase or Decrease',
    desc: 'Calculate percentage increase or decrease between an original value and a final value, with direction and difference.',
    primaryKeyword: 'percentage change calculator',
    relatedTerms: ['percent increase', 'percent decrease', 'change formula'],
    fields: [num('original', 'Original value', 80), num('final', 'Final value', 100)],
    actionLabel: 'Calculate change',
    outputTitle: 'Percentage change',
    outputNote: 'Percentage change = (final - original) / original x 100; the original value cannot be zero.',
    relatedSlugs: ['percentage-calculator', 'reverse-percentage-calculator', 'discount-calculator']
  },
  {
    slug: 'reverse-percentage-calculator',
    name: 'Reverse Percentage Calculator',
    metaTitle: 'Reverse Percentage Calculator - Find Original Value',
    desc: 'Find the original value before a known percentage increase or decrease from the final value.',
    primaryKeyword: 'reverse percentage calculator',
    relatedTerms: ['original value before percentage', 'reverse percent', 'before after percentage'],
    fields: [num('finalValue', 'Final value', 120), num('percentage', 'Change (%)', 20), select('direction', 'Direction of change', 'increase', [['increase', 'Increase'], ['decrease', 'Decrease']])],
    actionLabel: 'Find original value',
    outputTitle: 'Reverse percentage result',
    outputNote: 'Original = final / (1 +/- percentage / 100); an increase adds the rate and a decrease subtracts it.',
    relatedSlugs: ['percentage-calculator', 'percentage-change-calculator', 'discount-calculator']
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    metaTitle: 'Discount Calculator - Sale Price and Savings',
    desc: 'Calculate sale price, discount amount and savings percentage from an original price and discount rate.',
    primaryKeyword: 'discount calculator',
    relatedTerms: ['sale price calculator', 'percent off', 'discount amount'],
    fields: [num('originalPrice', 'Original price', 100, 0), num('discountPercent', 'Discount (%)', 25, 0, 100)],
    actionLabel: 'Calculate discount',
    outputTitle: 'Discount result',
    outputNote: 'Savings = original price x discount / 100; sale price = original price - savings.',
    relatedSlugs: ['percentage-calculator', 'percentage-change-calculator', 'tip-calculator']
  },
  {
    slug: 'tip-calculator',
    name: 'Tip Calculator',
    metaTitle: 'Tip Calculator - Split Bill and Gratuity',
    desc: 'Calculate a tip, total bill and amount per person with a selectable tip percentage and bill split.',
    primaryKeyword: 'tip calculator',
    relatedTerms: ['gratuity calculator', 'split bill', 'tip per person'],
    fields: [num('bill', 'Bill amount', 80, 0), num('tipPercent', 'Tip (%)', 18, 0, 100), whole('people', 'Number of people', 2, 1, 1000)],
    actionLabel: 'Calculate tip',
    outputTitle: 'Tip and bill result',
    outputNote: 'Tip = bill x tip rate; total = bill + tip; each person pays total / people.',
    relatedSlugs: ['percentage-calculator', 'discount-calculator', 'average-calculator']
  },
  {
    slug: 'average-calculator',
    name: 'Average Calculator',
    metaTitle: 'Average Calculator - Mean of Numbers Online',
    desc: 'Calculate the arithmetic mean of a comma-separated list of numbers with count, sum and formula details.',
    primaryKeyword: 'average calculator',
    relatedTerms: ['mean calculator', 'average of numbers', 'arithmetic mean'],
    fields: [text('numbers', 'Numbers (comma separated)', '4, 8, 15, 16, 23, 42', { help: 'Separate numbers with commas, spaces or semicolons. Up to 1000 values are supported.' })],
    actionLabel: 'Calculate average',
    outputTitle: 'Average result',
    outputNote: 'Average = sum of all values / number of values.',
    relatedSlugs: ['mean-median-mode-calculator', 'weighted-average-calculator', 'standard-deviation-calculator']
  },
  {
    slug: 'weighted-average-calculator',
    name: 'Weighted Average Calculator',
    metaTitle: 'Weighted Average Calculator - Values and Weights',
    desc: 'Calculate a weighted mean from matching lists of values and weights, with total weight and normalized formula.',
    primaryKeyword: 'weighted average calculator',
    relatedTerms: ['weighted mean', 'weighted grade', 'weighted average formula'],
    fields: [text('values', 'Values (comma separated)', '80, 90, 100'), text('weights', 'Weights (comma separated)', '20, 30, 50', { help: 'Use the same number of weights as values. Weights may be zero but their sum must be positive.' })],
    actionLabel: 'Calculate weighted average',
    outputTitle: 'Weighted average result',
    outputNote: 'Weighted average = sum(value x weight) / sum(weights); the two lists must have equal length.',
    relatedSlugs: ['average-calculator', 'mean-median-mode-calculator', 'probability-calculator']
  },
  {
    slug: 'ratio-calculator',
    name: 'Ratio Calculator',
    metaTitle: 'Ratio Calculator - Simplify and Scale Ratios',
    desc: 'Simplify a ratio, find an equivalent ratio and calculate a missing value from a proportional relationship.',
    primaryKeyword: 'ratio calculator',
    relatedTerms: ['simplify ratio', 'equivalent ratio', 'ratio formula'],
    fields: [num('first', 'First value', 3), num('second', 'Second value', 7)],
    actionLabel: 'Calculate ratio',
    outputTitle: 'Ratio result',
    outputNote: 'Ratios compare quantities; dividing both terms by their GCD gives the simplest whole-number ratio.',
    relatedSlugs: ['proportion-calculator', 'percentage-calculator', 'gcd-hcf-calculator']
  },
  {
    slug: 'proportion-calculator',
    name: 'Proportion Calculator',
    metaTitle: 'Proportion Calculator - Solve Missing Value',
    desc: 'Solve any missing term in a proportion using cross multiplication, with an exact decimal result.',
    primaryKeyword: 'proportion calculator',
    relatedTerms: ['solve proportion', 'cross multiplication', 'missing ratio'],
    fields: [select('solveFor', 'Solve for', 'fourth', [['first', 'First term'], ['second', 'Second term'], ['third', 'Third term'], ['fourth', 'Fourth term']]), num('first', 'First term', 3), num('second', 'Second term', 4), num('third', 'Third term', 9), num('fourth', 'Fourth term', 12)],
    actionLabel: 'Solve proportion',
    outputTitle: 'Proportion result',
    outputNote: 'In a / b = c / d, the cross products are equal: a x d = b x c.',
    relatedSlugs: ['ratio-calculator', 'percentage-calculator', 'fraction-calculator']
  },
  {
    slug: 'fraction-calculator',
    name: 'Fraction Calculator',
    metaTitle: 'Fraction Calculator - Add Subtract Multiply Divide',
    desc: 'Add, subtract, multiply or divide two fractions with exact reduced results and decimal equivalents.',
    primaryKeyword: 'fraction calculator',
    relatedTerms: ['adding fractions', 'fraction arithmetic', 'multiply fractions'],
    fields: [select('operation', 'Operation', 'add', [['add', 'Add'], ['subtract', 'Subtract'], ['multiply', 'Multiply'], ['divide', 'Divide']]), text('numeratorA', 'First numerator', '1'), whole('denominatorA', 'First denominator', 2, 1, 1e15), text('numeratorB', 'Second numerator', '1'), whole('denominatorB', 'Second denominator', 3, 1, 1e15)],
    actionLabel: 'Calculate fraction',
    outputTitle: 'Fraction result',
    outputNote: 'Exact integer arithmetic reduces the final fraction; division by a zero denominator is rejected.',
    relatedSlugs: ['fraction-to-decimal-converter', 'decimal-to-fraction-converter', 'mixed-number-converter']
  },
  {
    slug: 'fraction-to-decimal-converter',
    name: 'Fraction to Decimal Converter',
    metaTitle: 'Fraction to Decimal Converter - Exact and Rounded',
    desc: 'Convert a fraction to a decimal with selectable precision and an exact terminating decimal when available.',
    primaryKeyword: 'fraction to decimal converter',
    relatedTerms: ['fraction decimal', 'convert fraction', 'repeating decimal'],
    fields: [text('numerator', 'Numerator', '3'), whole('denominator', 'Denominator', 8, 1, 1e15), whole('decimalPlaces', 'Decimal places', 6, 0, 12)],
    actionLabel: 'Convert to decimal',
    outputTitle: 'Fraction to decimal result',
    outputNote: 'Decimal places control rounding from 0 to 12; halves are rounded away from zero.',
    relatedSlugs: ['decimal-to-fraction-converter', 'fraction-calculator', 'mixed-number-converter']
  },
  {
    slug: 'decimal-to-fraction-converter',
    name: 'Decimal to Fraction Converter',
    metaTitle: 'Decimal to Fraction Converter - Exact Fraction',
    desc: 'Convert an exact decimal or scientific-notation value to a reduced fraction and mixed number.',
    primaryKeyword: 'decimal to fraction converter',
    relatedTerms: ['convert decimal', 'decimal fraction', 'simplest fraction'],
    fields: [text('decimal', 'Decimal value', '0.125', { placeholder: 'For example 0.125 or 1.25e-3', help: 'The entered decimal is converted exactly, including scientific notation.' })],
    actionLabel: 'Convert to fraction',
    outputTitle: 'Decimal to fraction result',
    outputNote: 'The exact entered decimal becomes a numerator over a power of ten, then reduces by the GCD.',
    relatedSlugs: ['fraction-to-decimal-converter', 'fraction-calculator', 'scientific-notation-calculator']
  },
  {
    slug: 'mixed-number-converter',
    name: 'Mixed Number Converter',
    metaTitle: 'Mixed Number Converter - Improper Fraction and Decimal',
    desc: 'Convert between mixed numbers and improper fractions and show the reduced fraction and decimal.',
    primaryKeyword: 'mixed number converter',
    relatedTerms: ['improper fraction', 'mixed to improper', 'mixed number to decimal'],
    fields: [select('mode', 'Conversion', 'toImproper', [['toImproper', 'Mixed to improper fraction'], ['toMixed', 'Improper fraction to mixed number']]), text('whole', 'Whole number', '2'), text('numerator', 'Numerator', '1'), whole('denominator', 'Denominator', 3, 1, 1e15)],
    actionLabel: 'Convert mixed number',
    outputTitle: 'Mixed number result',
    outputNote: 'Mixed to improper uses whole x denominator + numerator; the whole-number sign applies to the entire value.',
    relatedSlugs: ['fraction-calculator', 'fraction-to-decimal-converter', 'decimal-to-fraction-converter']
  },
  {
    slug: 'scientific-notation-calculator',
    name: 'Scientific Notation Calculator',
    metaTitle: 'Scientific Notation Calculator - Standard and Exponential',
    desc: 'Convert between standard decimal and scientific notation, or expand a coefficient and exponent exactly.',
    primaryKeyword: 'scientific notation calculator',
    relatedTerms: ['scientific notation converter', 'standard notation', 'coefficient exponent'],
    fields: [select('mode', 'Conversion', 'toScientific', [['toScientific', 'Decimal to scientific notation'], ['toStandard', 'Scientific to standard decimal']]), text('decimal', 'Decimal value', '0.00125'), text('coefficient', 'Coefficient', '1.25'), whole('exponent', 'Power of ten', -3, -1000, 1000)],
    actionLabel: 'Convert notation',
    outputTitle: 'Scientific notation result',
    outputNote: 'Scientific notation uses coefficient x 10^exponent; exact decimal input avoids binary rounding.',
    relatedSlugs: ['decimal-to-fraction-converter', 'exponent-calculator', 'square-root-calculator']
  },
  {
    slug: 'exponent-calculator',
    name: 'Exponent Calculator',
    metaTitle: 'Exponent Calculator - Powers and Repeated Multiplication',
    desc: 'Calculate a base raised to a whole or fractional exponent with sign and domain checks.',
    primaryKeyword: 'exponent calculator',
    relatedTerms: ['power calculator', 'base exponent', 'exponentiation'],
    fields: [num('base', 'Base', 2), num('exponent', 'Exponent', 10)],
    actionLabel: 'Calculate power',
    outputTitle: 'Exponent result',
    outputNote: 'A negative base requires a whole-number exponent; zero cannot have a negative exponent.',
    relatedSlugs: ['scientific-notation-calculator', 'square-root-calculator', 'factorial-calculator']
  },
  {
    slug: 'square-root-calculator',
    name: 'Square Root Calculator',
    metaTitle: 'Square Root Calculator - Principal Root of a Number',
    desc: 'Find the principal square root of a nonnegative number with a clear result and domain check.',
    primaryKeyword: 'square root calculator',
    relatedTerms: ['sqrt calculator', 'root of number', 'principal square root'],
    fields: [num('number', 'Number', 144, 0)],
    actionLabel: 'Calculate square root',
    outputTitle: 'Square root result',
    outputNote: 'Returns the nonnegative principal root; negative real inputs are outside this calculator’s scope.',
    relatedSlugs: ['exponent-calculator', 'scientific-notation-calculator', 'quadratic-equation-calculator']
  },
  {
    slug: 'lcm-calculator',
    name: 'LCM Calculator',
    metaTitle: 'LCM Calculator - Least Common Multiple of Numbers',
    desc: 'Find the least common multiple of a list of nonnegative whole numbers using exact integer arithmetic.',
    primaryKeyword: 'lcm calculator',
    relatedTerms: ['least common multiple', 'LCM of numbers', 'lowest common multiple'],
    fields: [text('numbers', 'Whole numbers (comma separated)', '12, 18, 30', { help: 'Enter up to 100 nonnegative whole numbers.' })],
    actionLabel: 'Calculate LCM',
    outputTitle: 'LCM result',
    outputNote: 'LCM(a, b) = a x b / GCD(a, b); if any input is zero, the LCM is zero.',
    relatedSlugs: ['gcd-hcf-calculator', 'ratio-calculator', 'fraction-calculator']
  },
  {
    slug: 'gcd-hcf-calculator',
    name: 'GCD / HCF Calculator',
    metaTitle: 'GCD and HCF Calculator - Greatest Common Divisor',
    desc: 'Find the greatest common divisor or highest common factor of a list of whole numbers exactly.',
    primaryKeyword: 'GCD HCF calculator',
    relatedTerms: ['greatest common divisor', 'highest common factor', 'GCD of numbers'],
    fields: [text('numbers', 'Whole numbers (comma separated)', '54, 24, 90', { help: 'Enter up to 100 whole numbers; signs are ignored.' })],
    actionLabel: 'Calculate GCD / HCF',
    outputTitle: 'GCD / HCF result',
    outputNote: 'GCD is the greatest positive whole number that divides every input; all-zero input is rejected.',
    relatedSlugs: ['lcm-calculator', 'ratio-calculator', 'fraction-calculator']
  },
  {
    slug: 'prime-factorization-calculator',
    name: 'Prime Factorization Calculator',
    metaTitle: 'Prime Factorization Calculator - Prime Factors Online',
    desc: 'Break a whole number into prime factors and show repeated factors with exponent notation.',
    primaryKeyword: 'prime factorization calculator',
    relatedTerms: ['prime factors', 'factor tree', 'prime factorization'],
    fields: [whole('number', 'Whole number', 360, 2, 1000000000000)],
    actionLabel: 'Find prime factors',
    outputTitle: 'Prime factorization result',
    outputNote: 'Supports whole numbers from 2 through 1,000,000,000,000 using trial division by primes and odd candidates.',
    relatedSlugs: ['prime-number-checker', 'gcd-hcf-calculator', 'lcm-calculator']
  },
  {
    slug: 'prime-number-checker',
    name: 'Prime Number Checker',
    metaTitle: 'Prime Number Checker - Test Any 64-bit Integer',
    desc: 'Check whether a whole number is prime or composite using a deterministic 64-bit primality test.',
    primaryKeyword: 'prime number checker',
    relatedTerms: ['is prime', 'primality test', 'composite number'],
    fields: [text('number', 'Whole number', '18446744073709551557', { maxlength: 20, help: 'Enter a whole number from 2 through 18,446,744,073,709,551,615.' })],
    actionLabel: 'Check prime number',
    outputTitle: 'Prime number result',
    outputNote: 'Uses deterministic Miller-Rabin bases valid for every unsigned 64-bit integer.',
    relatedSlugs: ['prime-factorization-calculator', 'gcd-hcf-calculator', 'factorial-calculator']
  },
  {
    slug: 'factorial-calculator',
    name: 'Factorial Calculator',
    metaTitle: 'Factorial Calculator - Exact n! up to 1000',
    desc: 'Calculate an exact factorial, digit count and scientific approximation for whole numbers from 0 to 1000.',
    primaryKeyword: 'factorial calculator',
    relatedTerms: ['n factorial', 'factorial formula', 'factorial value'],
    fields: [whole('number', 'Whole number (n)', 10, 0, 1000)],
    actionLabel: 'Calculate factorial',
    outputTitle: 'Factorial result',
    outputNote: 'Exact BigInt arithmetic is used; 0! = 1 and the largest supported input is 1000.',
    relatedSlugs: ['combination-calculator', 'permutation-calculator', 'prime-factorization-calculator']
  },
  {
    slug: 'arithmetic-sequence-calculator',
    name: 'Arithmetic Sequence Calculator',
    metaTitle: 'Arithmetic Sequence Calculator - Nth Term and Sum',
    desc: 'Find the nth term and sum of an arithmetic sequence from its first term, common difference and term count.',
    primaryKeyword: 'arithmetic sequence calculator',
    relatedTerms: ['arithmetic progression', 'nth term', 'sequence sum'],
    fields: [num('firstTerm', 'First term', 3), num('commonDifference', 'Common difference', 4), whole('terms', 'Number of terms', 10, 1, 1000000)],
    actionLabel: 'Calculate sequence',
    outputTitle: 'Arithmetic sequence result',
    outputNote: 'Nth term = first + (n - 1) x difference; sum = n x (first + nth) / 2.',
    relatedSlugs: ['geometric-sequence-calculator', 'average-calculator', 'standard-deviation-calculator']
  },
  {
    slug: 'geometric-sequence-calculator',
    name: 'Geometric Sequence Calculator',
    metaTitle: 'Geometric Sequence Calculator - Nth Term and Sum',
    desc: 'Calculate the nth term and finite sum of a geometric sequence with a constant common ratio.',
    primaryKeyword: 'geometric sequence calculator',
    relatedTerms: ['geometric progression', 'common ratio', 'geometric sum'],
    fields: [num('firstTerm', 'First term', 2), num('ratio', 'Common ratio', 3), whole('terms', 'Number of terms', 5, 1, 1000000)],
    actionLabel: 'Calculate sequence',
    outputTitle: 'Geometric sequence result',
    outputNote: 'Nth term = first x ratio^(n - 1); ratio = 1 uses the separate sum rule n x first.',
    relatedSlugs: ['arithmetic-sequence-calculator', 'exponent-calculator', 'standard-deviation-calculator']
  },
  {
    slug: 'mean-median-mode-calculator',
    name: 'Mean Median Mode Calculator',
    metaTitle: 'Mean Median Mode Calculator - All Three Averages',
    desc: 'Calculate mean, median and mode together from a list of numbers, including multimode and no-mode cases.',
    primaryKeyword: 'mean median mode calculator',
    relatedTerms: ['central tendency', 'find median', 'mode of numbers'],
    fields: [text('numbers', 'Numbers (comma separated)', '2, 4, 4, 4, 5, 5, 7, 9')],
    actionLabel: 'Calculate statistics',
    outputTitle: 'Mean, median and mode',
    outputNote: 'Mode is reported as none when every value is unique; multiple tied modes are all listed.',
    relatedSlugs: ['average-calculator', 'standard-deviation-calculator', 'weighted-average-calculator']
  },
  {
    slug: 'standard-deviation-calculator',
    name: 'Standard Deviation Calculator',
    metaTitle: 'Standard Deviation Calculator - Population or Sample',
    desc: 'Calculate population or sample variance and standard deviation with a numerically stable online algorithm.',
    primaryKeyword: 'standard deviation calculator',
    relatedTerms: ['sample deviation', 'population variance', 'statistics spread'],
    fields: [select('mode', 'Data represents', 'population', [['population', 'Population'], ['sample', 'Sample']]), text('numbers', 'Numbers (comma separated)', '2, 4, 4, 4, 5, 5, 7, 9')],
    actionLabel: 'Calculate deviation',
    outputTitle: 'Standard deviation result',
    outputNote: 'Population variance divides by n; sample variance divides by n - 1 and needs at least two values.',
    relatedSlugs: ['mean-median-mode-calculator', 'average-calculator', 'probability-calculator']
  },
  {
    slug: 'combination-calculator',
    name: 'Combination Calculator',
    metaTitle: 'Combination Calculator - n Choose r Without Order',
    desc: 'Calculate exact combinations for n choose r when order does not matter, with factorial notation and assumptions.',
    primaryKeyword: 'combination calculator',
    relatedTerms: ['n choose r', 'combinations without repetition', 'nCr'],
    fields: [whole('n', 'Total items (n)', 10, 0, 1000), whole('r', 'Chosen items (r)', 3, 0, 1000)],
    actionLabel: 'Calculate combinations',
    outputTitle: 'Combination result',
    outputNote: 'nCr = n! / (r! x (n - r)!); exact BigInt arithmetic is used and r cannot exceed n.',
    relatedSlugs: ['permutation-calculator', 'factorial-calculator', 'probability-calculator']
  },
  {
    slug: 'permutation-calculator',
    name: 'Permutation Calculator',
    metaTitle: 'Permutation Calculator - nPr When Order Matters',
    desc: 'Calculate exact permutations for arranging r items from n when order matters and repetition is excluded.',
    primaryKeyword: 'permutation calculator',
    relatedTerms: ['nPr', 'ordered arrangements', 'permutation formula'],
    fields: [whole('n', 'Total items (n)', 10, 0, 1000), whole('r', 'Arranged items (r)', 3, 0, 1000)],
    actionLabel: 'Calculate permutations',
    outputTitle: 'Permutation result',
    outputNote: 'nPr = n! / (n - r)!; exact BigInt arithmetic is used and r cannot exceed n.',
    relatedSlugs: ['combination-calculator', 'factorial-calculator', 'probability-calculator']
  },
  {
    slug: 'probability-calculator',
    name: 'Probability Calculator',
    metaTitle: 'Probability Calculator - Odds Percentage and Fraction',
    desc: 'Calculate probability, percentage and odds in favor from favorable and total equally likely outcomes.',
    primaryKeyword: 'probability calculator',
    relatedTerms: ['probability formula', 'odds in favor', 'event probability'],
    fields: [whole('favorable', 'Favorable outcomes', 3, 0, 1e15), whole('total', 'Total outcomes', 10, 1, 1e15)],
    actionLabel: 'Calculate probability',
    outputTitle: 'Probability result',
    outputNote: 'Probability = favorable / total; outcomes must be equally likely and favorable cannot exceed total.',
    relatedSlugs: ['combination-calculator', 'permutation-calculator', 'percentage-calculator']
  },
  {
    slug: 'quadratic-equation-calculator',
    name: 'Quadratic Equation Calculator',
    metaTitle: 'Quadratic Equation Calculator - Roots and Discriminant',
    desc: 'Solve a quadratic equation for real, repeated or complex roots and show the discriminant and vertex.',
    primaryKeyword: 'quadratic equation calculator',
    relatedTerms: ['quadratic formula', 'find roots', 'discriminant'],
    fields: [num('a', 'Coefficient a', 1), num('b', 'Coefficient b', -3), num('c', 'Coefficient c', 2)],
    actionLabel: 'Solve quadratic equation',
    outputTitle: 'Quadratic equation result',
    outputNote: 'Uses the quadratic formula and a scaled discriminant for stability; coefficient a cannot be zero.',
    relatedSlugs: ['slope-calculator', 'exponent-calculator', 'square-root-calculator']
  },
  {
    slug: 'slope-calculator',
    name: 'Slope Calculator',
    metaTitle: 'Slope Calculator - Slope Between Two Points',
    desc: 'Find slope, line equation, angle, distance and midpoint from two coordinate points, including vertical lines.',
    primaryKeyword: 'slope calculator',
    relatedTerms: ['slope between two points', 'line equation', 'find gradient'],
    fields: [num('x1', 'First point x', 1), num('y1', 'First point y', 2), num('x2', 'Second point x', 4), num('y2', 'Second point y', 8)],
    actionLabel: 'Calculate slope',
    outputTitle: 'Slope result',
    outputNote: 'Slope = change in y / change in x; identical points are rejected and vertical lines have undefined slope.',
    relatedSlugs: ['quadratic-equation-calculator', 'proportion-calculator', 'ratio-calculator']
  }
];

if (tools.length !== 30 || new Set(tools.map((tool) => tool.slug)).size !== 30) {
  throw new Error('Math Phase 1 must contain exactly 30 unique tools.');
}

const readJson = (relativePath, fallback) => {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : fallback;
};
const writeJson = (relativePath, value) => fs.writeFileSync(path.join(root, relativePath), JSON.stringify(value, null, 2) + '\n');
const requested = process.argv.slice(2).filter((argument) => !argument.startsWith('--'));
const selected = requested.includes('--all') || requested.length === 0 ? tools : tools.filter((tool) => requested.includes(tool.slug));
const unknown = requested.filter((slug) => !tools.some((tool) => tool.slug === slug));
if (unknown.length) throw new Error('Unknown math tool(s): ' + unknown.join(', '));

const toolsData = readJson('src/_data/tools.json', { tools: [] });
const previousCount = toolsData.tools.length;
const mathConfig = readJson('src/_data/mathTools.json', {});
let cms = fs.readFileSync(path.join(root, '.pages.yml'), 'utf8');
if (!cms.includes('- name: Math\n')) {
  cms = cms.replaceAll('                - name: Chemistry\n                  label: Chemistry\n', '                - name: Chemistry\n                  label: Chemistry\n                - name: Math\n                  label: Math\n');
  cms = cms.replaceAll('            - name: Chemistry\n              label: Chemistry\n', '            - name: Chemistry\n              label: Chemistry\n            - name: Math\n              label: Math\n');
}
const tones = ['', 'mint', 'amber', 'rose'];
const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));

const cmsBlock = (tool) => `\n  - name: page-${tool.slug}\n    label: "Tool page: ${tool.name.replace(/"/g, '\\"')}"\n    type: file\n    path: src/_data/toolpages/${tool.slug}.json\n    fields:\n      - name: metaTitle\n        label: SEO title (maximum 60 characters)\n        type: string\n        required: true\n        options:\n          maxlength: 60\n      - name: description\n        label: SEO description (40-160 characters)\n        type: text\n        required: true\n        options:\n          maxlength: 160\n      - name: primaryKeyword\n        label: Primary keyword\n        type: string\n        required: true\n      - name: relatedTerms\n        label: Related terms (2-4)\n        type: string\n        list: true\n        required: true\n      - name: ogTitle\n        label: Social share title\n        type: string\n      - name: ogDescription\n        label: Social share description\n        type: text\n      - name: ldDescription\n        label: Structured data description\n        type: text\n      - name: breadcrumb\n        label: Breadcrumb label\n        type: string\n      - name: kicker\n        label: Kicker\n        type: string\n      - name: h1\n        label: Page heading\n        type: string\n      - name: lede\n        label: Intro paragraph\n        type: text\n      - name: faq\n        label: FAQ items\n        type: object\n        list: true\n        fields:\n          - name: q\n            label: Question\n            type: string\n          - name: a\n            label: Answer\n            type: text\n      - name: related\n        label: Next tools\n        type: object\n        list: true\n        fields:\n          - name: slug\n            label: Tool slug\n            type: string\n          - name: letter\n            label: Letter tile\n            type: string\n          - name: tone\n            label: Tile colour\n            type: select\n            options:\n              values:\n                - name: ""\n                  label: Blue (default)\n                - name: mint\n                  label: Mint\n                - name: amber\n                  label: Amber\n                - name: rose\n                  label: Rose\n          - name: note\n            label: Note\n            type: string\n`;

for (const tool of selected) {
  const index = tools.findIndex((entry) => entry.slug === tool.slug);
  mathConfig[tool.slug] = {
    engine: 'math',
    operation: tool.slug,
    autoRun: false,
    fields: tool.fields,
    actionLabel: tool.actionLabel,
    inputTitle: 'Math inputs',
    inputHint: 'Runs locally in your browser',
    outputTitle: tool.outputTitle,
    placeholder: 'Enter the values to see the formula, result and assumptions.',
    emptyText: 'Adjust the inputs to calculate a result.',
    note: 'Inputs stay on this device. Check the formula and assumptions with every result.',
    outputNote: tool.outputNote,
    downloadExt: 'txt'
  };

  const pageSource = `---\nlayout: layouts/base.njk\ncontentKey: ${tool.slug}\nldType: tool\ncontentType: tool\npermalink: /${tool.slug}/\nsitemap: true\nmainClass: wrap\npageScript: tools/math.js\n---\n{% include "partials/math-tool.njk" %}\n`;
  fs.writeFileSync(path.join(root, 'src', tool.slug + '.njk'), pageSource);

  const contentPath = 'src/_data/toolpages/' + tool.slug + '.json';
  if (!fs.existsSync(path.join(root, contentPath))) {
    const related = tool.relatedSlugs.map((slug, relatedIndex) => ({
      slug,
      letter: bySlug.get(slug).name.charAt(0).toUpperCase(),
      tone: tones[relatedIndex % tones.length],
      note: 'Related math tool'
    }));
    writeJson(contentPath, {
      metaTitle: tool.metaTitle,
      description: tool.desc,
      primaryKeyword: tool.primaryKeyword,
      relatedTerms: tool.relatedTerms,
      ogTitle: tool.name,
      ogDescription: tool.desc,
      ldDescription: tool.desc,
      breadcrumb: tool.name,
      kicker: 'Math calculator',
      h1: tool.name,
      lede: tool.desc,
      faq: [
        { q: 'Is this ' + tool.name + ' free?', a: 'Yes. It runs entirely in your browser with no account or upload.' },
        { q: 'Are my numbers uploaded?', a: 'No. The calculation happens locally on your device using JavaScript.' },
        { q: 'Can I use the result for homework or checking work?', a: 'Yes. Use it to check calculations, then verify the formula, assumptions and entered values.' }
      ],
      related
    });
  }

  const existingIndex = toolsData.tools.findIndex((entry) => entry.slug === tool.slug);
  const entry = {
    slug: tool.slug,
    url: '/' + tool.slug + '/',
    name: tool.name,
    footerName: tool.name,
    desc: tool.desc,
    tags: [...tool.relatedTerms],
    primaryKeyword: tool.primaryKeyword,
    relatedTerms: [...tool.relatedTerms],
    icon: 'counter',
    tone: tones[index % tones.length],
    category: 'Math'
  };
  if (existingIndex === -1) toolsData.tools.push(entry);
  else Object.assign(toolsData.tools[existingIndex], entry);
  if (!cms.includes('path: src/_data/toolpages/' + tool.slug + '.json')) cms += cmsBlock(tool);
}

writeJson('src/_data/mathTools.json', mathConfig);
writeJson('src/_data/tools.json', toolsData);
fs.writeFileSync(path.join(root, '.pages.yml'), cms);

const count = toolsData.tools.length;
const site = readJson('src/_data/site.json', {});
site.badges = site.badges || {};
site.badges.tools = count + ' free tools';
site.tagline = 'Free, browser-based tools for creators, students and everyday work. Processing stays on your device. No signup.';
site.description = 'Free browser-based creator, chemistry, physics, math and everyday utility tools.';
site.lastUpdated = '2026-11-30';
writeJson('src/_data/site.json', site);

const home = readJson('src/_data/home.json', {});
for (const field of ['metaTitle', 'description', 'ogDescription', 'toolsTitle']) {
  if (typeof home[field] === 'string') home[field] = home[field].replace(new RegExp('\\b' + previousCount + '\\b', 'g'), String(count));
}
home.description = count + ' free browser tools for thumbnails, images, subtitles, video, audio, PDF, chemistry, physics, math and developer work. Files stay on your device.';
home.ogDescription = home.ogDescription.replace('PDF, chemistry and physics calculators', 'PDF, chemistry, physics and math calculators');
home.heroLead = home.heroLead.replace('chemistry and physics calculators and everyday utilities', 'chemistry, physics and math calculators and everyday utilities');
home.toolsNote = 'Each tool has its own page and runs locally in your browser.';
writeJson('src/_data/home.json', home);

console.log('Generated ' + selected.length + ' math tool(s): ' + selected.map((tool) => tool.slug).join(', '));
console.log('Toolkit total: ' + count);
