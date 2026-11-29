(function (root) {
  'use strict';

  const atomicWeights = {
    H: 1.008, He: 4.002602, Li: 6.94, Be: 9.0121831, B: 10.81, C: 12.011, N: 14.007, O: 15.999,
    F: 18.998403163, Ne: 20.1797, Na: 22.98976928, Mg: 24.305, Al: 26.9815385, Si: 28.085,
    P: 30.97376185, S: 32.06, Cl: 35.45, Ar: 39.948, K: 39.0983, Ca: 40.078, Sc: 44.955908,
    Ti: 47.867, V: 50.9415, Cr: 51.9961, Mn: 54.938044, Fe: 55.845, Co: 58.933194, Ni: 58.6934,
    Cu: 63.546, Zn: 65.38, Ga: 69.723, Ge: 72.63, As: 74.921595, Se: 78.971, Br: 79.904,
    Kr: 83.798, Rb: 85.4678, Sr: 87.62, Y: 88.90584, Zr: 91.224, Nb: 92.90637, Mo: 95.95,
    Tc: 98, Ru: 101.07, Rh: 102.9055, Pd: 106.42, Ag: 107.8682, Cd: 112.414, In: 114.818,
    Sn: 118.71, Sb: 121.76, Te: 127.6, I: 126.90447, Xe: 131.293, Cs: 132.90545196, Ba: 137.327,
    La: 138.90547, Ce: 140.116, Pr: 140.90766, Nd: 144.242, Pm: 145, Sm: 150.36, Eu: 151.964,
    Gd: 157.25, Tb: 158.92535, Dy: 162.5, Ho: 164.93033, Er: 167.259, Tm: 168.93422, Yb: 173.045,
    Lu: 174.9668, Hf: 178.49, Ta: 180.94788, W: 183.84, Re: 186.207, Os: 190.23, Ir: 192.217,
    Pt: 195.084, Au: 196.966569, Hg: 200.592, Tl: 204.38, Pb: 207.2, Bi: 208.9804, Po: 209,
    At: 210, Rn: 222, Fr: 223, Ra: 226, Ac: 227, Th: 232.0377, Pa: 231.03588, U: 238.02891,
    Np: 237, Pu: 244, Am: 243, Cm: 247, Bk: 247, Cf: 251, Es: 252, Fm: 257, Md: 258, No: 259,
    Lr: 266, Rf: 267, Db: 268, Sg: 269, Bh: 270, Hs: 277, Mt: 278, Ds: 281, Rg: 282, Cn: 285,
    Nh: 286, Fl: 289, Mc: 290, Lv: 293, Ts: 294, Og: 294
  };

  const operations = {};
  const R = 8.314462618;
  const KW = 1e-14;
  const timeSeconds = { second: 1, minute: 60, hour: 3600, day: 86400, year: 31557600 };
  const isotopes = {
    'carbon-14': { name: 'Carbon-14', halfLife: 5730 * timeSeconds.year },
    'potassium-40': { name: 'Potassium-40', halfLife: 1.248e9 * timeSeconds.year },
    'uranium-238': { name: 'Uranium-238', halfLife: 4.468e9 * timeSeconds.year },
    'iodine-131': { name: 'Iodine-131', halfLife: 8.02 * timeSeconds.day },
    'cobalt-60': { name: 'Cobalt-60', halfLife: 5.27 * timeSeconds.year },
    tritium: { name: 'Tritium', halfLife: 12.32 * timeSeconds.year }
  };

  function fail(message) {
    throw new Error(message);
  }

  function fmt(value, digits) {
    const number = Number(value);
    if (!Number.isFinite(number)) fail('The calculation produced a non-finite result.');
    if (number === 0) return '0';
    return Number(number.toPrecision(digits || 8)).toString();
  }

  function fixed(value, digits) {
    const number = Number(value);
    if (!Number.isFinite(number)) fail('The calculation produced a non-finite result.');
    return Number(number.toFixed(digits == null ? 4 : digits)).toString();
  }

  function requiredText(value, label) {
    const text = String(value == null ? '' : value).trim();
    if (!text) fail('Enter ' + label + '.');
    return text;
  }

  function requiredNumber(value, label, options) {
    const settings = options || {};
    if (value === '' || value == null || String(value).trim() === '') fail('Enter ' + label + '.');
    const number = Number(value);
    if (!Number.isFinite(number)) fail(label + ' must be a finite number.');
    if (settings.positive && number <= 0) fail(label + ' must be greater than zero.');
    if (settings.nonNegative && number < 0) fail(label + ' cannot be negative.');
    if (settings.min != null && number < settings.min) fail(label + ' is below the allowed minimum.');
    return number;
  }

  function optionalNumber(value, label, options) {
    if (value === '' || value == null || String(value).trim() === '') return null;
    return requiredNumber(value, label, options);
  }

  function gcd(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y) {
      const remainder = x % y;
      x = y;
      y = remainder;
    }
    return x || 1;
  }

  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }

  function bestRational(value, maxDenominator) {
    const limit = maxDenominator || 1000;
    let bestNumerator = Math.round(value);
    let bestDenominator = 1;
    let bestError = Math.abs(value - bestNumerator);
    for (let denominator = 2; denominator <= limit; denominator += 1) {
      const numerator = Math.round(value * denominator);
      const error = Math.abs(value - numerator / denominator);
      if (error < bestError - 1e-12) {
        bestNumerator = numerator;
        bestDenominator = denominator;
        bestError = error;
      }
    }
    return [bestNumerator, bestDenominator];
  }

  function normalizeFormulaInput(value) {
    const subscripts = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
    const superscripts = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
    return String(value || '')
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (character) => subscripts[character])
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+(?=[⁺⁻])/g, (digits) => '^' + digits.split('').map((digit) => superscripts[digit]).join(''))
      .replace(/⁺/g, '+')
      .replace(/⁻/g, '-')
      .replace(/[·•⋅.]/g, '·')
      .replace(/\s+/g, '');
  }

  function parseFormula(value) {
    let formula = normalizeFormulaInput(value);
    if (!formula) fail('Enter a chemical formula.');
    let charge = 0;
    const explicitCharge = formula.match(/\^(\d*)([+-])$/);
    if (explicitCharge) {
      const magnitude = Number(explicitCharge[1] || 1);
      if (!Number.isSafeInteger(magnitude) || magnitude <= 0) fail('Ionic charge must be a positive whole-number magnitude.');
      charge = explicitCharge[2] === '+' ? magnitude : -magnitude;
      formula = formula.slice(0, explicitCharge.index);
    } else {
      const sign = formula.slice(-1);
      if (sign === '+' || sign === '-') {
        let digitStart = formula.length - 1;
        while (digitStart > 0 && /[0-9]/.test(formula[digitStart - 1])) digitStart -= 1;
        const digits = formula.slice(digitStart, formula.length - 1);
        const prefix = formula.slice(0, digitStart);
        const digitsAreCharge = !!digits && (/^[A-Z][a-z]?$/.test(prefix) || /[)\]]$/.test(prefix));
        const magnitude = digitsAreCharge ? Number(digits) : 1;
        if (!Number.isSafeInteger(magnitude) || magnitude <= 0) fail('Ionic charge must be a positive whole-number magnitude.');
        charge = sign === '+' ? magnitude : -magnitude;
        formula = digitsAreCharge ? prefix : formula.slice(0, formula.length - 1);
      }
    }
    if (!formula) fail('The formula needs an element or group before the charge.');

    const parts = formula.split('·');
    if (parts.some((part) => !part)) fail('Hydrate dots must have a formula on both sides.');
    const totals = {};

    function addCounts(target, counts, multiplier) {
      Object.keys(counts).forEach((element) => {
        const total = (target[element] || 0) + counts[element] * multiplier;
        if (!Number.isSafeInteger(total) || total <= 0) fail('Formula atom counts are too large.');
        target[element] = total;
      });
    }

    function parseSequence(source, start, closing) {
      const counts = {};
      let index = start;
      while (index < source.length) {
        const character = source[index];
        if (closing && character === closing) {
          if (!Object.keys(counts).length) fail('Chemical groups cannot be empty.');
          return { counts, index: index + 1 };
        }
        if (character === '(' || character === '[') {
          const expected = character === '(' ? ')' : ']';
          const nested = parseSequence(source, index + 1, expected);
          let multiplierEnd = nested.index;
          while (/[0-9]/.test(source[multiplierEnd] || '')) multiplierEnd += 1;
          const multiplierText = source.slice(nested.index, multiplierEnd);
          const multiplier = multiplierText ? Number(multiplierText) : 1;
          if (!Number.isSafeInteger(multiplier) || multiplier <= 0) fail('Group multipliers must be positive whole numbers.');
          addCounts(counts, nested.counts, multiplier);
          index = multiplierEnd;
          continue;
        }
        if (!/[A-Z]/.test(character)) fail('Unexpected character "' + character + '" in the formula.');
        let elementEnd = index + 1;
        if (/[a-z]/.test(source[elementEnd] || '')) elementEnd += 1;
        const element = source.slice(index, elementEnd);
        if (!atomicWeights[element]) fail('Unknown element symbol "' + element + '".');
        let countEnd = elementEnd;
        while (/[0-9]/.test(source[countEnd] || '')) countEnd += 1;
        const countText = source.slice(elementEnd, countEnd);
        const count = countText ? Number(countText) : 1;
        if (!Number.isSafeInteger(count) || count <= 0) fail('Element counts must be positive whole numbers.');
        counts[element] = (counts[element] || 0) + count;
        index = countEnd;
      }
      if (closing) fail('A closing ' + closing + ' is missing.');
      return { counts, index };
    }

    parts.forEach((rawPart) => {
      const match = rawPart.match(/^(\d+)?(.+)$/);
      if (!match) fail('The formula contains an invalid part.');
      const multiplier = match[1] ? Number(match[1]) : 1;
      if (!Number.isSafeInteger(multiplier) || multiplier <= 0) fail('Formula multipliers must be positive whole numbers.');
      const parsed = parseSequence(match[2], 0, null);
      if (parsed.index !== match[2].length) fail('The formula could not be read completely.');
      addCounts(totals, parsed.counts, multiplier);
    });

    const symbols = Object.keys(totals).sort();
    if (!symbols.length) fail('The formula does not contain any elements.');
    const molarMass = symbols.reduce((sum, element) => sum + totals[element] * atomicWeights[element], 0);
    return { counts: totals, symbols, charge, atoms: symbols.reduce((sum, element) => sum + totals[element], 0), molarMass };
  }

  function formulaFromCounts(counts) {
    const symbols = Object.keys(counts).filter((symbol) => counts[symbol] > 0);
    symbols.sort((a, b) => {
      if (counts.C && a === 'C') return -1;
      if (counts.C && b === 'C') return 1;
      if (counts.C && a === 'H') return -1;
      if (counts.C && b === 'H') return 1;
      return a.localeCompare(b);
    });
    return symbols.map((symbol) => symbol + (counts[symbol] === 1 ? '' : counts[symbol])).join('');
  }

  function parseCoefficient(text) {
    if (!text) return 1;
    if (/^\d+\/\d+$/.test(text)) {
      const parts = text.split('/').map(Number);
      if (!parts[1]) fail('A coefficient denominator cannot be zero.');
      const number = parts[0] / parts[1];
      if (!Number.isFinite(number) || number <= 0) fail('Equation coefficients must be positive finite numbers.');
      return number;
    }
    const number = Number(text);
    if (!Number.isFinite(number) || number <= 0) fail('Equation coefficients must be positive finite numbers.');
    return number;
  }

  function splitTerms(side, label) {
    const normalized = side
      .replace(/\+\+(?=[A-Z[(0-9])/g, '+ + ')
      .replace(/([+-])\+(?=[A-Z[(0-9])/g, '$1 + ')
      .replace(/([A-Za-z0-9)\]])\+(?=[A-Z(])/g, '$1 + ');
    const terms = normalized.split(/\s+\+\s+/).map((term) => term.trim()).filter(Boolean);
    if (!terms.length) fail('The ' + label + ' side needs at least one term.');
    return terms;
  }

  function nullspaceVector(matrix, variableCount) {
    const rows = matrix.map((row) => row.slice());
    const pivotColumns = [];
    let pivotRow = 0;
    for (let column = 0; column < variableCount && pivotRow < rows.length; column += 1) {
      let bestRow = pivotRow;
      for (let row = pivotRow + 1; row < rows.length; row += 1) {
        if (Math.abs(rows[row][column]) > Math.abs(rows[bestRow][column])) bestRow = row;
      }
      if (Math.abs(rows[bestRow][column]) < 1e-9) continue;
      [rows[pivotRow], rows[bestRow]] = [rows[bestRow], rows[pivotRow]];
      const divisor = rows[pivotRow][column];
      rows[pivotRow] = rows[pivotRow].map((value) => value / divisor);
      for (let row = 0; row < rows.length; row += 1) {
        if (row === pivotRow) continue;
        const factor = rows[row][column];
        if (Math.abs(factor) < 1e-12) continue;
        rows[row] = rows[row].map((value, index) => value - factor * rows[pivotRow][index]);
      }
      pivotColumns.push(column);
      pivotRow += 1;
    }
    const freeColumns = Array.from({ length: variableCount }, (_, index) => index).filter((column) => !pivotColumns.includes(column));
    if (freeColumns.length !== 1) fail('This equation does not have one unique coefficient ratio. Check the formulas and terms.');
    const free = freeColumns[0];
    const vector = Array(variableCount).fill(0);
    vector[free] = 1;
    pivotColumns.forEach((column, index) => {
      vector[column] = -rows[index][free];
    });
    if (vector.every((value) => value < 0)) return vector.map((value) => -value);
    if (vector.some((value) => value <= 0)) fail('The equation does not produce a valid set of positive coefficients.');
    return vector;
  }

  function balanceEquation(value) {
    const equation = requiredText(value, 'a chemical equation');
    const sides = equation.split(/\s*(?:->|=|→)\s*/);
    if (sides.length !== 2) fail('Use one arrow such as -> or = between reactants and products.');
    const reactantTexts = splitTerms(sides[0], 'reactant');
    const productTexts = splitTerms(sides[1], 'product');
    const texts = reactantTexts.concat(productTexts);
    const terms = texts.map((raw, index) => {
      const source = raw.replace(/\((?:s|l|g|aq|cr)\)/gi, '').trim();
      const match = source.match(/^((?:\d+(?:\.\d+)?|\d*\.\d+)(?:\/\d+(?:\.\d+)?)?)?(.+)$/);
      if (!match) fail('Could not read the term "' + raw + '".');
      const formula = match[2];
      const parsed = parseFormula(formula);
      return {
        formula,
        coefficient: parseCoefficient(match[1]),
        parsed,
        side: index < reactantTexts.length ? 'reactant' : 'product'
      };
    });
    const elements = [...new Set(terms.flatMap((term) => term.parsed.symbols))].sort();
    const includeCharge = terms.some((term) => term.parsed.charge !== 0);
    const rows = elements.map((element) => terms.map((term) => {
      const sign = term.side === 'reactant' ? -1 : 1;
      return sign * (term.parsed.counts[element] || 0);
    }));
    if (includeCharge) rows.push(terms.map((term) => (term.side === 'reactant' ? -1 : 1) * term.parsed.charge));
    const vector = nullspaceVector(rows, terms.length);
    const rationals = vector.map((number) => bestRational(number, 1000));
    let denominator = 1;
    rationals.forEach(([, part]) => { denominator = lcm(denominator, part); });
    let integers = rationals.map(([numerator, part]) => numerator * (denominator / part));
    const common = integers.reduce((value, integer) => gcd(value, integer), 0);
    integers = integers.map((integer) => integer / common);
    if (integers.some((integer) => !Number.isSafeInteger(integer) || integer <= 0)) fail('The coefficients are too large or could not be normalised.');
    const ratios = terms.map((term, index) => term.coefficient / integers[index]);
    const inputBalanced = ratios.every((ratio) => Math.abs(ratio - ratios[0]) <= 1e-7 * Math.max(1, Math.abs(ratios[0])));
    const balancedTerms = terms.map((term, index) => ({ ...term, coefficient: integers[index] }));
    const render = (side) => balancedTerms.filter((term) => term.side === side)
      .map((term) => (term.coefficient === 1 ? '' : term.coefficient) + term.formula).join(' + ');
    return {
      text: render('reactant') + ' -> ' + render('product'),
      reactants: balancedTerms.filter((term) => term.side === 'reactant'),
      products: balancedTerms.filter((term) => term.side === 'product'),
      terms: balancedTerms,
      inputBalanced,
      includeCharge
    };
  }

  function report(title, rows, notes) {
    return [title].concat(rows.map((row) => row[0] + ': ' + row[1]), notes || []).join('\n');
  }

  operations['molar-mass-calculator'] = function (values) {
    const parsed = parseFormula(values.formula);
    const rows = parsed.symbols.map((element) => [element, parsed.counts[element] + ' atom' + (parsed.counts[element] === 1 ? '' : 's') + ' × ' + fmt(atomicWeights[element], 6)]);
    return report('Molar mass result', [
      ['Molar mass', fmt(parsed.molarMass, 8) + ' g/mol'],
      ['Total atoms', parsed.atoms],
      ...rows,
      ['Net charge', parsed.charge > 0 ? '+' + parsed.charge : parsed.charge]
    ], ['Atomic weights are standard reference values.']);
  };

  operations['chemical-formula-parser'] = function (values) {
    const parsed = parseFormula(values.formula);
    return report('Parsed formula', [
      ['Input', normalizeFormulaInput(values.formula)],
      ['Element counts', parsed.symbols.map((element) => element + '=' + parsed.counts[element]).join(', ')],
      ['Total atoms', parsed.atoms],
      ['Molar mass', fmt(parsed.molarMass, 8) + ' g/mol'],
      ['Net charge', parsed.charge > 0 ? '+' + parsed.charge : parsed.charge]
    ], ['Brackets, hydrate multipliers and common charge notation are supported.']);
  };

  operations['percent-composition-calculator'] = function (values) {
    const parsed = parseFormula(values.formula);
    const digits = requiredNumber(values.precision, 'decimal places', { min: 0 });
    if (!Number.isInteger(digits) || digits > 8) fail('Decimal places must be a whole number from 0 to 8.');
    return report('Percent composition', parsed.symbols.map((element) => {
      const mass = parsed.counts[element] * atomicWeights[element];
      return [element, fixed(mass / parsed.molarMass * 100, digits) + '% (' + fixed(mass, digits) + ' g/mol)'];
    }), ['Molar mass: ' + fmt(parsed.molarMass, 8) + ' g/mol', 'Rounded percentages may not total exactly 100%.']);
  };

  operations['empirical-formula-calculator'] = function (values) {
    const source = requiredText(values.percentages, 'element percentages');
    const entries = source.split(/[,;\n]+/).map((entry) => entry.trim()).filter(Boolean);
    if (!entries.length) fail('Enter at least one symbol=percentage pair.');
    const percentages = {};
    entries.forEach((entry) => {
      const match = entry.match(/^([A-Z][a-z]?)\s*(?:=|:|\s)\s*(\d*\.?\d+)\s*%?$/i) || entry.match(/^(\d*\.?\d+)\s*%?\s*([A-Z][a-z]?)$/);
      if (!match) fail('Use pairs such as C=40.00, H=6.71, O=53.29.');
      const element = (match[1] && /[A-Z]/.test(match[1]) ? match[1] : match[2]).replace(/^[a-z]/, (character) => character.toUpperCase());
      const percent = Number(match[1] && /[A-Z]/.test(match[1]) ? match[2] : match[1]);
      if (!atomicWeights[element]) fail('Unknown element symbol "' + element + '".');
      if (!Number.isFinite(percent) || percent <= 0) fail('Percentages must be greater than zero.');
      if (percentages[element] != null) fail('Enter each element only once.');
      percentages[element] = percent;
    });
    const total = Object.values(percentages).reduce((sum, value) => sum + value, 0);
    if (total < 95 || total > 105) fail('Percentages should total approximately 100%; received ' + fixed(total, 3) + '.');
    const symbols = Object.keys(percentages).sort();
    const moles = symbols.map((element) => percentages[element] / atomicWeights[element]);
    const smallest = Math.min(...moles);
    const ratios = moles.map((value) => value / smallest);
    const rationals = ratios.map((ratio) => bestRational(ratio, 20));
    let multiplier = 1;
    rationals.forEach(([, denominator]) => { multiplier = lcm(multiplier, denominator); });
    let counts = symbols.map((symbol, index) => ({ symbol, count: rationals[index][0] * (multiplier / rationals[index][1]) }));
    const common = counts.reduce((value, item) => gcd(value, item.count), 0);
    counts = counts.map((item) => ({ ...item, count: item.count / common }));
    const countObject = Object.fromEntries(counts.map((item) => [item.symbol, item.count]));
    const empiricalFormula = formulaFromCounts(countObject);
    const empiricalMass = symbols.reduce((sum, element) => sum + countObject[element] * atomicWeights[element], 0);
    const molarMass = optionalNumber(values.molarMass, 'molar mass', { positive: true });
    const rows = [
      ['Total percentage', fixed(total, 3) + '%'],
      ['Empirical formula', empiricalFormula],
      ['Empirical formula mass', fmt(empiricalMass, 8) + ' g/mol'],
      ...counts.map((item) => [item.symbol, 'ratio ' + fmt(item.count, 6)])
    ];
    if (molarMass) {
      const factor = Math.round(molarMass / empiricalMass);
      if (factor < 1 || factor > 100 || Math.abs(factor * empiricalMass - molarMass) / molarMass > 0.03) {
        fail('The molar mass is not a close whole-number multiple of the empirical formula mass.');
      }
      const molecularCounts = Object.fromEntries(counts.map((item) => [item.symbol, item.count * factor]));
      rows.push(['Molecular formula', formulaFromCounts(molecularCounts)], ['Molecular mass', fmt(factor * empiricalMass, 8) + ' g/mol'], ['Multiplier', factor]);
    }
    return report('Empirical formula result', rows, ['Ratios are reduced to the smallest whole-number subscripts.']);
  };

  operations['chemical-equation-balancer'] = function (values) {
    const balanced = balanceEquation(values.equation);
    return report('Balanced equation', [
      ['Equation', balanced.text],
      ['Coefficient check', 'Atoms' + (balanced.includeCharge ? ' and charge' : '') + ' balanced'],
      ['Reactant terms', balanced.reactants.length],
      ['Product terms', balanced.products.length]
    ], ['This balances the written species; it does not predict reaction products or conditions.']);
  };

  operations['stoichiometry-calculator'] = function (values) {
    const reaction = balanceEquation(values.equation);
    if (!reaction.inputBalanced) fail('Balance the equation first. Suggested equation: ' + reaction.text);
    const amount = requiredNumber(values.knownAmount, 'known amount', { positive: true });
    const unit = values.knownUnit;
    if (unit !== 'g' && unit !== 'mol') fail('Choose grams or moles for the known amount.');
    const target = parseFormula(values.targetFormula);
    const targetKey = formulaFromCounts(target.counts);
    const known = reaction.reactants[0];
    const productCoefficient = reaction.products.filter((term) => (
      formulaFromCounts(term.parsed.counts) === targetKey && term.parsed.charge === target.charge
    )).reduce((sum, term) => sum + term.coefficient, 0);
    if (!productCoefficient) fail('The target formula was not found on the product side.');
    const knownMoles = unit === 'g' ? amount / known.parsed.molarMass : amount;
    const productMoles = knownMoles * productCoefficient / known.coefficient;
    return report('Stoichiometry result', [
      ['Balanced equation', reaction.text],
      ['Known substance', known.formula + ' (first reactant)'],
      ['Known amount', fmt(amount) + ' ' + unit],
      ['Known moles', fmt(knownMoles) + ' mol'],
      ['Mole ratio', productCoefficient + ' mol ' + targetKey + ' / ' + known.coefficient + ' mol ' + known.formula],
      ['Product amount', fmt(productMoles) + ' mol'],
      ['Product mass', fmt(productMoles * target.molarMass) + ' g']
    ], ['Assumes complete reaction and 100% yield.', 'The known amount applies to the first reactant; other reactants are assumed to be in excess.']);
  };

  operations['limiting-reagent-calculator'] = function (values) {
    const reaction = balanceEquation(values.equation);
    if (!reaction.inputBalanced) fail('Balance the equation first. Suggested equation: ' + reaction.text);
    const rawAmounts = requiredText(values.reactantAmounts, 'reactant amounts').split(/[,;\s]+/).filter(Boolean);
    if (rawAmounts.length !== reaction.reactants.length) fail('Enter one amount for each of the ' + reaction.reactants.length + ' reactants.');
    const unit = values.unit;
    if (unit !== 'g' && unit !== 'mol') fail('Choose grams or moles.');
    const reactants = reaction.reactants.map((term, index) => {
      const amount = requiredNumber(rawAmounts[index], 'reactant amount ' + (index + 1), { positive: true });
      return { ...term, amount, moles: unit === 'g' ? amount / term.parsed.molarMass : amount, extent: 0 };
    });
    reactants.forEach((reactant) => { reactant.extent = reactant.moles / reactant.coefficient; });
    const limitingExtent = Math.min(...reactants.map((reactant) => reactant.extent));
    const limiting = reactants.filter((reactant) => (
      Math.abs(reactant.extent - limitingExtent) <= 1e-9 * limitingExtent
    ));
    const rows = [
      ['Balanced equation', reaction.text],
      ['Limiting reactant', limiting.map((reactant) => reactant.formula).join(' + ') + (limiting.length > 1 ? ' (co-limiting)' : '')],
      ['Reaction extent', fmt(limitingExtent) + ' mol']
    ];
    reactants.forEach((reactant) => {
      const used = limitingExtent * reactant.coefficient;
      const remaining = Math.max(0, reactant.moles - used);
      rows.push([reactant.formula, fmt(reactant.moles) + ' mol available; ' + fmt(remaining) + ' mol remaining' + (unit === 'g' ? ' (' + fixed(remaining * reactant.parsed.molarMass, 4) + ' g)' : '')]);
    });
    reaction.products.forEach((product) => {
      const moles = limitingExtent * product.coefficient;
      rows.push(['Product ' + product.formula, fmt(moles) + ' mol (' + fixed(moles * product.parsed.molarMass, 4) + ' g)']);
    });
    return report('Limiting reagent result', rows, ['Assumes complete reaction and no side reactions.']);
  };

  operations['percent-yield-calculator'] = function (values) {
    const theoretical = requiredNumber(values.theoreticalYield, 'theoretical yield', { positive: true });
    const actual = requiredNumber(values.actualYield, 'actual yield', { nonNegative: true });
    const unit = values.unit;
    const percent = actual / theoretical * 100;
    const notes = ['Percent yield = actual yield ÷ theoretical yield × 100.'];
    if (percent > 100) notes.push('Warning: a yield above 100% usually indicates measurement error, impurity or incomplete drying.');
    return report('Percent yield result', [
      ['Theoretical yield', fmt(theoretical) + ' ' + unit],
      ['Actual yield', fmt(actual) + ' ' + unit],
      ['Percent yield', fixed(percent, 4) + '%'],
      ['Product loss', fmt(theoretical - actual) + ' ' + unit]
    ], notes);
  };

  operations['molarity-calculator'] = function (values) {
    const amount = requiredNumber(values.amount, 'solute amount', { positive: true });
    const volume = requiredNumber(values.volume, 'solution volume', { positive: true });
    const volumeLitres = values.volumeUnit === 'mL' ? volume / 1000 : volume;
    if (values.volumeUnit !== 'mL' && values.volumeUnit !== 'L') fail('Choose millilitres or litres.');
    let moles;
    if (values.inputMode === 'moles') moles = amount;
    else {
      const molarMass = requiredNumber(values.molarMass, 'molar mass', { positive: true });
      if (values.inputMode !== 'mass') fail('Choose mass or moles.');
      moles = amount / molarMass;
    }
    return report('Molarity result', [
      ['Solute amount', fmt(amount) + (values.inputMode === 'mass' ? ' g' : ' mol')],
      ['Moles of solute', fmt(moles) + ' mol'],
      ['Solution volume', fmt(volumeLitres) + ' L'],
      ['Molarity', fmt(moles / volumeLitres) + ' mol/L']
    ], ['Use the final solution volume after dissolving the solute.']);
  };

  operations['dilution-calculator'] = function (values) {
    const solveFor = values.solveFor;
    const valid = ['c1', 'v1', 'c2', 'v2'];
    if (!valid.includes(solveFor)) fail('Choose a value to solve for.');
    const data = {};
    valid.forEach((key) => {
      if (key === solveFor) return;
      data[key] = requiredNumber(values[key], key.toUpperCase(), { positive: true });
    });
    if (solveFor === 'c1') data.c1 = data.c2 * data.v2 / data.v1;
    if (solveFor === 'v1') data.v1 = data.c2 * data.v2 / data.c1;
    if (solveFor === 'c2') data.c2 = data.c1 * data.v1 / data.v2;
    if (solveFor === 'v2') data.v2 = data.c1 * data.v1 / data.c2;
    return report('Dilution result', [
      ['Equation', 'C1V1 = C2V2'],
      ['C1', fmt(data.c1) + ' ' + values.concentrationUnit],
      ['V1', fmt(data.v1) + ' ' + values.volumeUnit],
      ['C2', fmt(data.c2) + ' ' + values.concentrationUnit],
      ['V2', fmt(data.v2) + ' ' + values.volumeUnit],
      ['Dilution factor', fmt(data.c1 / data.c2) + '×']
    ], ['Concentration units must match each other, and volume units must match each other.']);
  };

  operations['solution-preparation-calculator'] = function (values) {
    const concentration = requiredNumber(values.concentration, 'target concentration', { positive: true });
    const volume = requiredNumber(values.volume, 'final volume', { positive: true });
    const volumeLitres = values.volumeUnit === 'mL' ? volume / 1000 : volume;
    if (values.volumeUnit !== 'mL' && values.volumeUnit !== 'L') fail('Choose millilitres or litres.');
    const moles = concentration * volumeLitres;
    if (values.mode === 'solid') {
      const molarMass = requiredNumber(values.molarMass, 'molar mass', { positive: true });
      return report('Solution preparation recipe', [
        ['Target concentration', fmt(concentration) + ' mol/L'],
        ['Final volume', fmt(volume) + ' ' + values.volumeUnit],
        ['Required moles', fmt(moles) + ' mol'],
        ['Solute mass', fmt(moles * molarMass) + ' g']
      ], ['Dissolve the solute in less than the final volume, then make up to the final volume.']);
    }
    if (values.mode === 'stock') {
      const stock = requiredNumber(values.stockConcentration, 'stock concentration', { positive: true });
      if (stock < concentration) fail('The stock concentration must be at least the target concentration.');
      const stockVolume = concentration / stock * volume;
      return report('Solution preparation recipe', [
        ['Target concentration', fmt(concentration) + ' mol/L'],
        ['Final volume', fmt(volume) + ' ' + values.volumeUnit],
        ['Stock concentration', fmt(stock) + ' mol/L'],
        ['Stock volume required', fmt(stockVolume) + ' ' + values.volumeUnit],
        ['Diluent volume', fmt(volume - stockVolume) + ' ' + values.volumeUnit]
      ], ['Add diluent to the stock solution and mix before making up to the final volume.']);
    }
    fail('Choose solid or stock solution preparation.');
  };

  const molarUnits = { 'mol/L': 1, 'mmol/L': 0.001, 'umol/L': 0.000001 };
  const massUnits = { 'g/L': 1, 'mg/L': 0.001, 'ug/L': 0.000001 };
  const fractionUnits = { '%': 0.01, ppm: 0.000001, ppb: 0.000000001 };

  operations['concentration-converter'] = function (values) {
    const value = requiredNumber(values.value, 'concentration', { nonNegative: true });
    const from = values.fromUnit;
    const to = values.toUnit;
    const known = Object.keys(molarUnits).concat(Object.keys(massUnits), Object.keys(fractionUnits));
    if (!known.includes(from) || !known.includes(to)) fail('Choose supported concentration units.');
    if (from === '%' && value > 100) fail('Mass percent cannot exceed 100%.');
    const fromMolar = molarUnits[from] != null;
    const toMolar = molarUnits[to] != null;
    const fromFraction = fractionUnits[from] != null;
    const toFraction = fractionUnits[to] != null;
    const needsMolarMass = fromMolar !== toMolar;
    const needsDensity = fromFraction !== toFraction;
    const molarMass = needsMolarMass ? requiredNumber(values.molarMass, 'molar mass', { positive: true }) : null;
    const density = needsDensity ? requiredNumber(values.density, 'solution density', { positive: true }) : null;
    let result;
    if (fromMolar && toMolar) result = value * molarUnits[from] / molarUnits[to];
    else if (massUnits[from] != null && massUnits[to] != null) result = value * massUnits[from] / massUnits[to];
    else if (fromFraction && toFraction) result = value * fractionUnits[from] / fractionUnits[to];
    else {
      let gramsPerLitre;
      if (fromMolar) gramsPerLitre = value * molarUnits[from] * molarMass;
      else if (massUnits[from] != null) gramsPerLitre = value * massUnits[from];
      else gramsPerLitre = value * fractionUnits[from] * density * 1000;
      if (toMolar) result = gramsPerLitre / molarMass / molarUnits[to];
      else if (massUnits[to] != null) result = gramsPerLitre / massUnits[to];
      else result = gramsPerLitre / (density * 1000) / fractionUnits[to];
    }
    if (!Number.isFinite(result)) fail('The conversion needs a valid density or molar mass.');
    if (to === '%' && result > 100) fail('The converted mass percent exceeds 100%; check the density and inputs.');
    const notes = [];
    if (needsDensity) notes.push('Conversions between mass fraction and mass or molar concentration use the entered solution density.');
    if (needsMolarMass) notes.push('Conversions between molar and non-molar concentration use the entered molar mass.');
    if (fromFraction && toFraction) notes.push('Density cancels when converting directly between mass-percent, ppm and ppb.');
    notes.push('For very dilute aqueous solutions, ppm is approximately mg/L.');
    return report('Concentration conversion', [
      ['Input', fmt(value) + ' ' + from],
      ['Output', fmt(result) + ' ' + to],
      ['Molar mass', molarMass ? fmt(molarMass) + ' g/mol' : 'not required'],
      ['Solution density', density ? fmt(density) + ' g/mL' : 'not required']
    ], notes);
  };

  function strongElectrolyteIon(concentration) {
    return 0.5 * concentration + 0.5 * Math.hypot(concentration, 2 * Math.sqrt(KW));
  }

  function weakElectrolyteIon(concentration, equilibrium) {
    const water = Math.sqrt(KW);
    const upper = strongElectrolyteIon(concentration);
    if (upper <= water) return water;
    let low = water;
    let high = upper;
    for (let iteration = 0; iteration < 100; iteration += 1) {
      const middle = (low + high) / 2;
      const ion = middle - KW / middle;
      const remaining = concentration - ion;
      if (remaining <= 0 || middle * ion / remaining > equilibrium) high = middle;
      else low = middle;
    }
    return (low + high) / 2;
  }

  operations['ph-calculator'] = function (values) {
    const concentration = requiredNumber(values.concentration, 'formal concentration', { positive: true });
    const mode = values.mode;
    let hydrogen;
    if (mode === 'strong-acid') hydrogen = strongElectrolyteIon(concentration);
    else if (mode === 'strong-base') hydrogen = KW / strongElectrolyteIon(concentration);
    else if (mode === 'weak-acid' || mode === 'weak-base') {
      const equilibrium = requiredNumber(values.ka, mode === 'weak-acid' ? 'Ka' : 'Kb', { positive: true });
      const ion = weakElectrolyteIon(concentration, equilibrium);
      hydrogen = mode === 'weak-acid' ? ion : KW / ion;
    } else fail('Choose a supported solution type.');
    if (!(hydrogen > 0) || !Number.isFinite(hydrogen)) fail('The hydrogen ion concentration is outside the supported range.');
    const ph = -Math.log10(hydrogen);
    return report('pH result', [
      ['Solution type', mode.replace('-', ' ')],
      ['Formal concentration', fmt(concentration) + ' mol/L'],
      ['Hydrogen ion concentration', fmt(hydrogen) + ' mol/L'],
      ['pOH', fmt(14 - ph)],
      ['pH', fixed(ph, 4)]
    ], ['Ideal behaviour is assumed; activity coefficients are ignored.', 'Water autoionization is included through charge balance.', 'Kw is fixed at 1×10^-14, so the entered temperature is contextual rather than a correction.']);
  };

  operations['buffer-ph-calculator'] = function (values) {
    const pka = requiredNumber(values.pka, 'pKa');
    const acid = requiredNumber(values.acidConcentration, 'weak acid concentration', { positive: true });
    const base = requiredNumber(values.baseConcentration, 'conjugate base concentration', { positive: true });
    const ratio = base / acid;
    const ph = pka + Math.log10(ratio);
    const capacity = ratio >= 0.1 && ratio <= 10 ? 'useful buffer range' : 'outside the usual 0.1–10 acid/base ratio range';
    return report('Buffer pH result', [
      ['pKa', fmt(pka)],
      ['Acid concentration', fmt(acid) + ' mol/L'],
      ['Base concentration', fmt(base) + ' mol/L'],
      ['Base/acid ratio', fmt(ratio)],
      ['pH', fixed(ph, 4)],
      ['Acid/base ratio note', capacity]
    ], ['Uses the Henderson–Hasselbalch equation with equilibrium concentrations.', 'The ratio alone does not measure buffer capacity; very dilute buffers may have little practical capacity.', 'Use a pKa measured at the same temperature as the solution.']);
  };

  const pressureToKpa = { Pa: 0.001, kPa: 1, atm: 101.325, bar: 100, mmHg: 0.133322387415 };
  const volumeToLitre = { L: 1, mL: 0.001, m3: 1000 };

  function temperatureKelvin(value, unit) {
    if (unit === 'C') return value + 273.15;
    if (unit === 'K') return value;
    fail('Choose Celsius or kelvin.');
  }

  operations['ideal-gas-calculator'] = function (values) {
    const solveFor = values.solveFor;
    if (!['n', 'p', 'v', 't'].includes(solveFor)) fail('Choose a value to solve for.');
    const data = {};
    if (solveFor !== 'n') data.n = requiredNumber(values.n, 'moles', { positive: true });
    if (solveFor !== 'p') {
      data.p = requiredNumber(values.p, 'pressure', { positive: true }) * pressureToKpa[values.pUnit];
      if (!Number.isFinite(data.p)) fail('Choose a supported pressure unit.');
    }
    if (solveFor !== 'v') {
      data.v = requiredNumber(values.v, 'volume', { positive: true }) * volumeToLitre[values.vUnit];
      if (!Number.isFinite(data.v)) fail('Choose a supported volume unit.');
    }
    if (solveFor !== 't') data.t = temperatureKelvin(requiredNumber(values.t, 'temperature'), values.tUnit);
    if (data.t != null && data.t <= 0) fail('Absolute temperature must be greater than 0 K.');
    if (solveFor === 'n') data.n = data.p * data.v / (R * data.t);
    if (solveFor === 'p') data.p = data.n * R * data.t / data.v;
    if (solveFor === 'v') data.v = data.n * R * data.t / data.p;
    if (solveFor === 't') data.t = data.p * data.v / (data.n * R);
    return report('Ideal gas result', [
      ['Solved value', solveFor],
      ['Pressure', fmt(data.p) + ' kPa'],
      ['Volume', fmt(data.v) + ' L'],
      ['Temperature', fmt(data.t) + ' K (' + fixed(data.t - 273.15, 4) + ' C)'],
      ['Moles', fmt(data.n) + ' mol'],
      ['Gas constant', R + ' L kPa mol^-1 K^-1']
    ], ['PV = nRT. The ideal gas model is approximate at high pressure or low temperature.']);
  };

  operations['gas-law-converter'] = function (values) {
    const law = values.law;
    if (!['combined', 'boyle', 'charles', 'gay-lussac'].includes(law)) fail('Choose a supported gas law.');
    const usesPressure = law === 'combined' || law === 'boyle' || law === 'gay-lussac';
    const usesVolume = law === 'combined' || law === 'boyle' || law === 'charles';
    const usesTemperature = law !== 'boyle';
    let p1 = null;
    let p2 = null;
    let v1 = null;
    let v2 = null;
    let t1 = null;
    let t2 = null;
    if (usesPressure) {
      p1 = requiredNumber(values.p1, 'initial pressure', { positive: true }) * pressureToKpa[values.pUnit1];
      const rawP2 = optionalNumber(values.p2, 'final pressure', { positive: true });
      p2 = rawP2 == null ? null : rawP2 * pressureToKpa[values.pUnit2];
      if (!Number.isFinite(p1) || (p2 != null && !Number.isFinite(p2))) fail('Choose supported pressure units.');
    }
    if (usesVolume) {
      v1 = requiredNumber(values.v1, 'initial volume', { positive: true }) * volumeToLitre[values.vUnit1];
      const rawV2 = optionalNumber(values.v2, 'final volume', { positive: true });
      v2 = rawV2 == null ? null : rawV2 * volumeToLitre[values.vUnit2];
      if (!Number.isFinite(v1) || (v2 != null && !Number.isFinite(v2))) fail('Choose supported volume units.');
    }
    if (usesTemperature) {
      t1 = temperatureKelvin(requiredNumber(values.t1, 'initial temperature'), values.tUnit1);
      const rawT2 = optionalNumber(values.t2, 'final temperature');
      t2 = rawT2 == null ? null : temperatureKelvin(rawT2, values.tUnit2);
      if (t1 <= 0 || (t2 != null && t2 <= 0)) fail('Absolute temperature must be greater than 0 K.');
    }
    const relevantKeys = law === 'combined' ? ['p2', 'v2', 't2'] : law === 'boyle' ? ['p2', 'v2'] : law === 'charles' ? ['v2', 't2'] : ['p2', 't2'];
    const missing = relevantKeys.filter((key) => values[key] == null || String(values[key]).trim() === '');
    if (missing.length > 1) fail('Leave exactly one relevant final value blank, or fill every relevant value.');
    let solved = 'Final state checked';
    let stateCheck;
    if (missing.length === 1) {
      const key = missing[0];
      if (key === 'p2') {
        p2 = law === 'boyle' ? p1 * v1 / v2 : law === 'gay-lussac' ? p1 * t2 / t1 : p1 * v1 * t2 / (v2 * t1);
      }
      if (key === 'v2') {
        v2 = law === 'boyle' ? p1 * v1 / p2 : law === 'charles' ? v1 * t2 / t1 : p1 * v1 * t2 / (p2 * t1);
      }
      if (key === 't2') {
        t2 = law === 'charles' ? t1 * v2 / v1 : law === 'gay-lussac' ? t1 * p2 / p1 : p2 * v2 * t1 / (p1 * v1);
      }
      solved = key.toUpperCase();
    } else {
      const initialInvariant = law === 'combined' ? p1 * v1 / t1 : law === 'boyle' ? p1 * v1 : law === 'charles' ? v1 / t1 : p1 / t1;
      const finalInvariant = law === 'combined' ? p2 * v2 / t2 : law === 'boyle' ? p2 * v2 : law === 'charles' ? v2 / t2 : p2 / t2;
      const relativeDifference = Math.abs(initialInvariant - finalInvariant) / Math.max(Math.abs(initialInvariant), Math.abs(finalInvariant), 1e-12);
      if (relativeDifference > 1e-6) fail('The entered gas states are inconsistent for the selected law (relative difference ' + fixed(relativeDifference * 100, 6) + '%).');
      stateCheck = 'consistent (' + fixed(relativeDifference * 100, 6) + '% relative difference)';
    }
    const rows = [['Law', law]];
    if (usesPressure) rows.push(['P1', fmt(p1) + ' kPa'], ['P2', fmt(p2) + ' kPa']);
    if (usesVolume) rows.push(['V1', fmt(v1) + ' L'], ['V2', fmt(v2) + ' L']);
    if (usesTemperature) rows.push(['T1', fmt(t1) + ' K'], ['T2', fmt(t2) + ' K']);
    rows.push(['Solved value', solved]);
    if (stateCheck) rows.push(['State check', stateCheck]);
    return report('Gas law conversion', rows, ['Temperature is measured in kelvin and the amount of gas is constant.', 'Irrelevant fields are ignored for the selected law.']);
  };

  const unitGroups = {
    mass: { g: 1, mg: 0.001, ug: 0.000001, kg: 1000 },
    amount: { mol: 1, mmol: 0.001, umol: 0.000001 },
    length: { m: 1, cm: 0.01, mm: 0.001, um: 0.000001, nm: 0.000000001, A: 0.0000000001 },
    pressure: { Pa: 1, kPa: 1000, bar: 100000, atm: 101325, mmHg: 133.322387415, torr: 133.322387415 },
    energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, eV: 1.602176634e-19 },
    volume: { L: 1, mL: 0.001, uL: 0.000001, m3: 1000 },
    temperature: { C: true, K: true, F: true }
  };

  function unitGroup(unit) {
    return Object.keys(unitGroups).find((group) => Object.prototype.hasOwnProperty.call(unitGroups[group], unit));
  }

  operations['chemistry-unit-converter'] = function (values) {
    const value = requiredNumber(values.value, 'value');
    const from = values.fromUnit;
    const to = values.toUnit;
    const group = unitGroup(from);
    if (!group || unitGroup(to) !== group) fail('Choose units from the same measurement category.');
    if (['mass', 'amount', 'length', 'pressure', 'volume'].includes(group) && value < 0) fail('This measurement cannot be negative.');
    let result;
    if (group === 'temperature') {
      let celsius;
      if (from === 'C') celsius = value;
      else if (from === 'K') celsius = value - 273.15;
      else celsius = (value - 32) * 5 / 9;
      if (celsius < -273.15) fail('Temperature cannot be below absolute zero.');
      if (to === 'C') result = celsius;
      else if (to === 'K') result = celsius + 273.15;
      else result = celsius * 9 / 5 + 32;
    } else result = value * unitGroups[group][from] / unitGroups[group][to];
    return report('Chemistry unit conversion', [
      ['Category', group],
      ['Input', fmt(value) + ' ' + from],
      ['Output', fmt(result) + ' ' + to],
      ['Conversion detail', group === 'temperature' ? 'Celsius/kelvin/Fahrenheit offsets' : 'multiply by ' + fmt(unitGroups[group][from] / unitGroups[group][to])]
    ], ['Temperature uses exact offsets; other categories use recognised unit factors.']);
  };

  operations['titration-calculator'] = function (values) {
    const titrantConcentration = requiredNumber(values.titrantConcentration, 'titrant concentration', { positive: true });
    const ratio = requiredNumber(values.protonRatio, 'equivalence ratio', { positive: true });
    const analyteVolume = requiredNumber(values.analyteVolume, 'analyte volume', { positive: true });
    if (values.volumeUnit !== 'mL' && values.volumeUnit !== 'L') fail('Choose millilitres or litres.');
    if (values.mode === 'find-analyte') {
      const titrantVolume = requiredNumber(values.titrantVolume, 'titrant volume', { positive: true });
      const concentration = titrantConcentration * titrantVolume * ratio / analyteVolume;
      return report('Titration result', [
        ['Analyte concentration', fmt(concentration) + ' mol/L'],
        ['Titrant concentration', fmt(titrantConcentration) + ' mol/L'],
        ['Titrant volume', fmt(titrantVolume) + ' ' + values.volumeUnit],
        ['Analyte volume', fmt(analyteVolume) + ' ' + values.volumeUnit],
        ['Equivalence ratio', fmt(ratio)]
      ], ['Assumes complete reaction at the equivalence point.']);
    }
    if (values.mode === 'find-titrant') {
      const analyteConcentration = requiredNumber(values.analyteConcentration, 'analyte concentration', { positive: true });
      const titrantVolume = analyteConcentration * analyteVolume / (titrantConcentration * ratio);
      return report('Titration result', [
        ['Required titrant volume', fmt(titrantVolume) + ' ' + values.volumeUnit],
        ['Analyte concentration', fmt(analyteConcentration) + ' mol/L'],
        ['Analyte volume', fmt(analyteVolume) + ' ' + values.volumeUnit],
        ['Titrant concentration', fmt(titrantConcentration) + ' mol/L'],
        ['Equivalence ratio', fmt(ratio)]
      ], ['Assumes complete reaction at the equivalence point.']);
    }
    fail('Choose a titration calculation.');
  };

  operations['half-life-calculator'] = function (values) {
    const solveFor = values.solveFor;
    if (!['remaining', 'elapsed', 'halfLife', 'initial'].includes(solveFor)) fail('Choose a value to solve for.');
    const data = {};
    if (solveFor !== 'halfLife') data.halfLife = requiredNumber(values.halfLife, 'half-life', { positive: true });
    if (solveFor !== 'elapsed') data.time = requiredNumber(values.time, 'elapsed time', { nonNegative: true });
    if (solveFor !== 'initial') data.initial = requiredNumber(values.initialAmount, 'initial amount', { positive: true });
    if (solveFor !== 'remaining') data.remaining = requiredNumber(values.remainingAmount, 'remaining amount', { nonNegative: true });
    if (data.remaining != null && data.initial != null && data.remaining > data.initial) fail('Remaining amount cannot exceed initial amount.');
    if (solveFor === 'remaining') data.remaining = data.initial * Math.pow(0.5, data.time / data.halfLife);
    if (solveFor === 'elapsed') {
      if (data.remaining <= 0) fail('Elapsed time is unbounded when the remaining amount is zero.');
      data.time = data.halfLife * Math.log2(data.initial / data.remaining);
    }
    if (solveFor === 'halfLife') {
      if (data.time <= 0 || data.remaining <= 0) fail('Half-life needs positive elapsed time and remaining amount.');
      data.halfLife = data.time / Math.log2(data.initial / data.remaining);
    }
    if (solveFor === 'initial') {
      if (data.remaining <= 0) fail('Initial amount cannot be recovered from a zero remaining amount.');
      data.initial = data.remaining * Math.pow(2, data.time / data.halfLife);
    }
    return report('Half-life result', [
      ['Half-life', fmt(data.halfLife) + ' ' + values.timeUnit + (data.halfLife === 1 ? '' : 's')],
      ['Elapsed time', fmt(data.time) + ' ' + values.timeUnit],
      ['Initial amount', fmt(data.initial)],
      ['Remaining amount', fmt(data.remaining)],
      ['Remaining fraction', fmt(data.remaining / data.initial)],
      ['Decay constant', fmt(Math.LN2 / data.halfLife) + ' ' + values.timeUnit + '^-1']
    ], ['Uses first-order exponential decay.']);
  };

  const solvents = {
    water: { name: 'Water', boiling: 100, freezing: 0, kb: 0.512, kf: 1.86 },
    benzene: { name: 'Benzene', boiling: 80.1, freezing: 5.5, kb: 2.53, kf: 5.12 },
    ethanol: { name: 'Ethanol', boiling: 78.37, freezing: -114.1, kb: 1.22, kf: 1.99 }
  };

  operations['boiling-freezing-point-calculator'] = function (values) {
    const soluteMass = requiredNumber(values.soluteMass, 'solute mass', { positive: true });
    const solventMass = requiredNumber(values.solventMass, 'solvent mass', { positive: true });
    const molarMass = requiredNumber(values.soluteMolarMass, 'solute molar mass', { positive: true });
    const vanthoff = requiredNumber(values.vanthoff, 'van t Hoff factor', { positive: true });
    const boiling = values.mode === 'boiling';
    if (!boiling && values.mode !== 'freezing') fail('Choose boiling-point elevation or freezing-point depression.');
    const preset = solvents[values.solvent];
    const purePoint = preset ? preset[boiling ? 'boiling' : 'freezing'] : requiredNumber(values.purePoint, 'pure solvent point', { min: -273.15 });
    const constant = preset ? preset[boiling ? 'kb' : 'kf'] : requiredNumber(values.constantValue, boiling ? 'Kb' : 'Kf', { positive: true });
    const moles = soluteMass / molarMass;
    const molality = moles / solventMass;
    const change = vanthoff * constant * molality;
    const result = boiling ? purePoint + change : purePoint - change;
    if (result < -273.15) fail('The calculated temperature is below absolute zero; check the inputs.');
    return report('Colligative property result', [
      ['Solvent', preset ? preset.name : 'Custom'],
      ['Solute moles', fmt(moles) + ' mol'],
      ['Molality', fmt(molality) + ' mol/kg'],
      ['Van t Hoff factor', fmt(vanthoff)],
      [boiling ? 'Kb' : 'Kf', fmt(constant) + ' C kg/mol'],
      [boiling ? 'Boiling-point elevation' : 'Freezing-point depression', fixed(change, 5) + ' C'],
      [boiling ? 'New boiling point' : 'New freezing point', fixed(result, 5) + ' C']
    ], ['Assumes a non-volatile solute and ideal dilute-solution behaviour.']);
  };

  operations['arrhenius-equation-calculator'] = function (values) {
    const mode = values.mode;
    if (!['find-k2', 'find-ea', 'find-t2'].includes(mode)) fail('Choose an Arrhenius calculation.');
    const t1 = temperatureKelvin(requiredNumber(values.t1, 'initial temperature'), values.tempUnit);
    let t2 = mode === 'find-t2' ? null : temperatureKelvin(requiredNumber(values.t2, 'final temperature'), values.tempUnit);
    const k1 = requiredNumber(values.k1, 'initial rate constant', { positive: true });
    let k2;
    let energy;
    let solved;
    if (mode === 'find-k2') {
      energy = requiredNumber(values.activationEnergy, 'activation energy', { positive: true });
      k2 = k1 * Math.exp(energy / R * (1 / t1 - 1 / t2));
      solved = 'k2';
    } else if (mode === 'find-ea') {
      k2 = requiredNumber(values.k2, 'final rate constant', { positive: true });
      if (Math.abs(1 / t1 - 1 / t2) < 1e-12) fail('Use two different temperatures to calculate activation energy.');
      energy = R * Math.log(k2 / k1) / (1 / t1 - 1 / t2);
      solved = 'Ea';
    } else {
      k2 = requiredNumber(values.k2, 'final rate constant', { positive: true });
      energy = requiredNumber(values.activationEnergy, 'activation energy', { positive: true });
      const inverse = 1 / t1 - R * Math.log(k2 / k1) / energy;
      if (inverse <= 0) fail('The entered values do not produce a positive absolute temperature.');
      t2 = 1 / inverse;
      solved = 'T2';
    }
    if (t1 <= 0 || t2 <= 0 || !Number.isFinite(k2) || !Number.isFinite(energy)) fail('The calculation produced invalid physical values.');
    return report('Arrhenius result', [
      ['Solved value', solved],
      ['k1', fmt(k1)],
      ['T1', fmt(t1) + ' K'],
      ['k2', fmt(k2)],
      ['T2', fmt(t2) + ' K'],
      ['Activation energy', fmt(energy) + ' J/mol'],
      ['Rate ratio k2/k1', fmt(k2 / k1)]
    ], ['ln(k2/k1) = -Ea/R × (1/T2 - 1/T1).', 'The pre-exponential factor is assumed constant.']);
  };

  operations['reaction-enthalpy-calculator'] = function (values) {
    if (values.mode === 'bonds') {
      const broken = requiredNumber(values.bondsBroken, 'bond energy broken', { nonNegative: true });
      const formed = requiredNumber(values.bondsFormed, 'bond energy formed', { nonNegative: true });
      const enthalpy = broken - formed;
      return report('Reaction enthalpy estimate', [
        ['Bonds broken', fmt(broken) + ' kJ/mol'],
        ['Bonds formed', fmt(formed) + ' kJ/mol'],
        ['Delta H', fmt(enthalpy) + ' kJ/mol'],
        ['Reaction type', enthalpy < 0 ? 'exothermic' : enthalpy > 0 ? 'endothermic' : 'zero estimate']
      ], ['Enter positive bond-energy magnitudes.', 'Bond energies are averages, so this result is an estimate.']);
    }
    if (values.mode !== 'formation') fail('Choose formation enthalpies or bond energies.');
    const reaction = balanceEquation(values.equation);
    const rawValues = requiredText(values.formationValues, 'formation enthalpies').split(/[,;\s]+/).filter(Boolean);
    if (rawValues.length !== reaction.terms.length) fail('Enter one formation enthalpy for each of the ' + reaction.terms.length + ' terms, from left to right.');
    const valuesList = rawValues.map((value, index) => requiredNumber(value, 'formation enthalpy ' + (index + 1)));
    let products = 0;
    let reactants = 0;
    reaction.terms.forEach((term, index) => {
      if (term.side === 'product') products += term.coefficient * valuesList[index];
      else reactants += term.coefficient * valuesList[index];
    });
    const enthalpy = products - reactants;
    return report('Reaction enthalpy result', [
      ['Balanced equation', reaction.text],
      ['Products sum', fmt(products) + ' kJ/mol'],
      ['Reactants sum', fmt(reactants) + ' kJ/mol'],
      ['Delta H', fmt(enthalpy) + ' kJ/mol'],
      ['Reaction type', enthalpy < 0 ? 'exothermic' : enthalpy > 0 ? 'endothermic' : 'zero']
    ], ['Formation values must use the same standard state and units.', 'Elements in their standard states have zero standard formation enthalpy.']);
  };

  operations['radioactive-decay-calculator'] = function (values) {
    const isotope = values.isotope;
    const preset = isotopes[isotope];
    const elapsed = requiredNumber(values.time, 'elapsed time', { nonNegative: true });
    const initial = requiredNumber(values.initialValue, 'initial amount or activity', { positive: true });
    const factor = timeSeconds[values.timeUnit];
    if (!factor) fail('Choose a supported time unit.');
    const halfLifeSeconds = preset ? preset.halfLife : requiredNumber(values.halfLife, 'custom half-life', { positive: true }) * factor;
    const halfLife = halfLifeSeconds / factor;
    const fraction = Math.pow(0.5, elapsed / halfLife);
    const remaining = initial * fraction;
    return report('Radioactive decay result', [
      ['Isotope', preset ? preset.name : 'Custom'],
      ['Half-life', fmt(halfLife) + ' ' + values.timeUnit],
      ['Elapsed time', fmt(elapsed) + ' ' + values.timeUnit],
      ['Elapsed half-lives', fmt(elapsed / halfLife)],
      ['Initial value', fmt(initial) + ' ' + values.valueUnit],
      ['Remaining value', fmt(remaining) + ' ' + values.valueUnit],
      ['Remaining percent', fixed(fraction * 100, 5) + '%'],
      ['Decay constant', fmt(Math.LN2 / halfLife) + ' ' + values.timeUnit + '^-1']
    ], ['Preset half-lives are rounded reference values.', 'If the input is activity in Bq, the remaining value is also activity in Bq.']);
  };

  root.CT_CHEMISTRY_OPERATIONS = operations;
  root.CT_CHEMISTRY_INTERNAL = { parseFormula, balanceEquation, atomicWeights, formulaFromCounts };

  if (typeof document === 'undefined') return;

  function initialise() {
    const configElement = document.getElementById('chemistryConfig');
    if (!configElement) return;
    let config;
    try {
      config = JSON.parse(configElement.textContent);
    } catch (error) {
      return;
    }
    const operation = operations[config.operation];
    if (!operation) return;
    const runButton = document.getElementById('chemistryRun');
    const resetButton = document.getElementById('chemistryReset');
    const downloadButton = document.getElementById('chemistryDownload');
    const copyButton = document.getElementById('chemistryCopy');
    const textElement = document.getElementById('chemistryText');
    const emptyElement = document.getElementById('chemistryEmpty');
    const statusElement = document.getElementById('chemistryStatus');
    let currentText = '';
    if (statusElement) {
      statusElement.setAttribute('role', 'status');
      statusElement.setAttribute('aria-live', 'polite');
    }

    function collect() {
      const values = {};
      config.fields.forEach((field) => {
        const element = document.getElementById(field.id);
        if (!element) return;
        if (field.type === 'checkbox') values[field.id] = element.checked;
        else if (field.type === 'number' || field.type === 'range') values[field.id] = element.value === '' ? '' : Number(element.value);
        else values[field.id] = element.value;
      });
      return values;
    }

    function showError(error) {
      currentText = '';
      textElement.textContent = 'Error: ' + error.message;
      emptyElement.hidden = true;
      statusElement.textContent = 'Check inputs';
      downloadButton.disabled = true;
      copyButton.disabled = true;
    }

    function run() {
      try {
        currentText = operation(collect());
        textElement.textContent = currentText;
        emptyElement.hidden = true;
        statusElement.textContent = 'Calculated';
        downloadButton.disabled = false;
        copyButton.disabled = false;
      } catch (error) {
        showError(error);
      }
    }

    function reset() {
      config.fields.forEach((field) => {
        const element = document.getElementById(field.id);
        if (!element) return;
        if (field.type === 'checkbox') element.checked = !!field.value;
        else element.value = field.value == null ? '' : field.value;
      });
      if (config.autoRun) run();
      else {
        currentText = '';
        textElement.textContent = config.placeholder || 'Enter the problem values to see a step-by-step result.';
        emptyElement.hidden = false;
        statusElement.textContent = 'Ready';
        downloadButton.disabled = true;
        copyButton.disabled = true;
      }
    }

    runButton.addEventListener('click', function () {
      run();
      if (currentText && root.CT && root.CT.toast) root.CT.toast('Calculation complete.');
    });
    resetButton.addEventListener('click', reset);
    downloadButton.addEventListener('click', function () {
      if (!currentText) return;
      root.CT.downloadBlob(new Blob([currentText], { type: 'text/plain;charset=utf-8' }), config.operation + '.txt');
    });
    copyButton.addEventListener('click', function () {
      if (!currentText) return;
      Promise.resolve(root.CT.copy(currentText)).then(function (success) {
        if (root.CT && root.CT.toast) root.CT.toast(success === false ? 'Copy was blocked by the browser.' : 'Result copied.', success === false ? 'error' : '');
      });
    });

    if (config.autoRun) {
      let timer;
      config.fields.forEach((field) => {
        const element = document.getElementById(field.id);
        if (!element) return;
        const schedule = function () {
          clearTimeout(timer);
          timer = setTimeout(run, 180);
        };
        element.addEventListener('input', schedule);
        element.addEventListener('change', schedule);
      });
      run();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialise);
  else initialise();
})(typeof window !== 'undefined' ? window : globalThis);
