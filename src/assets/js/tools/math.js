(function (root) {
  'use strict';

  const operations = {};

  function fail(message) {
    throw new Error(message);
  }

  function fmt(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) fail('The calculation produced a non-finite result.');
    if (number === 0) return '0';
    return Number(number.toPrecision(8)).toString();
  }

  function finiteResult(value, label) {
    if (!Number.isFinite(value)) fail('The calculation produced a non-finite ' + label + '.');
    return value;
  }

  function scaledRatioParts(numerators, denominators, label) {
    let mantissa = 1;
    let exponent = 0;
    let sign = 1;
    let zero = false;

    function apply(value, invert) {
      if (!Number.isFinite(value)) fail('The calculation produced a non-finite ' + label + '.');
      if (invert && value === 0) fail('The calculation produced a non-finite ' + label + '.');
      if (value === 0) {
        zero = true;
        return;
      }
      if (value < 0) sign = -sign;
      const magnitude = Math.abs(value);
      let power = Math.floor(Math.log2(magnitude));
      if (power > 1023) power = 1023;
      if (power < -1074) power = -1074;
      const part = magnitude / Math.pow(2, power);
      mantissa = invert ? mantissa / part : mantissa * part;
      exponent += invert ? -power : power;
      while (mantissa >= 1) {
        mantissa *= 0.5;
        exponent += 1;
      }
      while (mantissa < 0.5) {
        mantissa *= 2;
        exponent -= 1;
      }
    }

    numerators.forEach(function (value) { apply(value, false); });
    denominators.forEach(function (value) { apply(value, true); });
    return { mantissa: mantissa, exponent: exponent, sign: sign, zero: zero };
  }

  function scaledPartsNumber(parts) {
    if (parts.zero) return 0;
    let value;
    if (parts.exponent > 1023) value = parts.mantissa * Math.pow(2, parts.exponent - 1) * 2;
    else if (parts.exponent < -1022) value = parts.mantissa * Math.pow(2, parts.exponent + 1022) * Math.pow(2, -1022);
    else value = parts.mantissa * Math.pow(2, parts.exponent);
    return parts.sign * value;
  }

  function scaledPartsScientific(parts) {
    if (parts.zero) return '0';
    const decimalLog = Math.log10(parts.mantissa) + parts.exponent * Math.log10(2);
    let decimalExponent = Math.floor(decimalLog);
    let coefficient = Math.pow(10, decimalLog - decimalExponent);
    if (coefficient >= 9.999999995) {
      coefficient = 1;
      decimalExponent += 1;
    }
    const rounded = Number(coefficient.toPrecision(8));
    const carry = rounded === 10;
    const finalExponent = decimalExponent + (carry ? 1 : 0);
    return (parts.sign < 0 ? '-' : '') + (carry ? '1' : String(rounded)) + 'e' + (finalExponent >= 0 ? '+' : '') + finalExponent;
  }

  function scaledRatioValue(parts, label) {
    return finiteResult(scaledPartsNumber(parts), label);
  }

  function scaledRatioText(parts, label) {
    if (parts.zero) return '0';
    const value = scaledPartsNumber(parts);
    if (value !== 0 && Number.isFinite(value)) return fmt(value);
    return scaledPartsScientific(parts);
  }

  function scaledRatio(numerators, denominators, label) {
    return scaledRatioValue(scaledRatioParts(numerators, denominators, label), label);
  }

  function scaledLogValue(sign, logMagnitude, label) {
    if (logMagnitude === -Infinity) return 0;
    if (!Number.isFinite(logMagnitude)) fail('The calculation produced a non-finite ' + label + '.');
    const exponent = Math.floor(logMagnitude / Math.LN2);
    let mantissa = Math.exp(logMagnitude - exponent * Math.LN2);
    let normalizedExponent = exponent;
    while (mantissa >= 1) {
      mantissa *= 0.5;
      normalizedExponent += 1;
    }
    while (mantissa < 0.5) {
      mantissa *= 2;
      normalizedExponent -= 1;
    }
    return scaledRatioValue({ mantissa: mantissa, exponent: normalizedExponent, sign: sign, zero: false }, label);
  }

  function scaledSqrtParts(parts) {
    if (parts.zero) return { mantissa: 0, exponent: 0, sign: 1, zero: true };
    let mantissa = parts.mantissa;
    let exponent = parts.exponent;
    if (exponent % 2 !== 0) {
      mantissa *= 2;
      exponent -= 1;
    }
    mantissa = Math.sqrt(mantissa);
    exponent /= 2;
    while (mantissa >= 1) {
      mantissa *= 0.5;
      exponent += 1;
    }
    while (mantissa < 0.5) {
      mantissa *= 2;
      exponent -= 1;
    }
    return { mantissa: mantissa, exponent: exponent, sign: 1, zero: false };
  }

  function compensatedSum(values) {
    let sum = 0;
    let compensation = 0;
    values.forEach(function (value) {
      const next = sum + value;
      if (Math.abs(sum) >= Math.abs(value)) compensation += (sum - next) + value;
      else compensation += (value - next) + sum;
      sum = next;
    });
    return sum + compensation;
  }

  function scaledPowerProduct(first, base, exponent, label) {
    const power = Math.pow(base, exponent);
    const direct = first * power;
    if (Number.isFinite(direct) && direct !== 0) return direct;
    if (first === 0 || power === 0 && base === 0) return 0;
    if (power === 0 && base !== 0) {
      return scaledLogValue(Math.sign(first) * (base < 0 && exponent % 2 !== 0 ? -1 : 1), Math.log(Math.abs(first)) + exponent * Math.log(Math.abs(base)), label);
    }
    if (Number.isFinite(power) && direct === 0 && first !== 0 && power !== 0) {
      return scaledLogValue(Math.sign(first), Math.log(Math.abs(first)) + Math.log(Math.abs(power)), label);
    }
    if (!Number.isFinite(power)) {
      const sign = Math.sign(first) * (base < 0 && exponent % 2 !== 0 ? -1 : 1);
      return scaledLogValue(sign, Math.log(Math.abs(first)) + exponent * Math.log(Math.abs(base)), label);
    }
    return finiteResult(direct, label);
  }

  function geometricSum(first, ratio, terms) {
    if (first === 0) return 0;
    if (ratio === 1) return finiteResult(first * terms, 'sequence sum');
    let numerator;
    if (ratio > 0) numerator = Math.expm1(terms * Math.log(ratio));
    else numerator = Math.pow(ratio, terms) - 1;
    if (Number.isFinite(numerator)) return scaledRatio([first, numerator], [ratio - 1], 'sequence sum');
    const sign = Math.sign(first) * (ratio < 0 && terms % 2 !== 0 ? -1 : 1) * Math.sign(ratio - 1);
    return scaledLogValue(sign, Math.log(Math.abs(first)) + terms * Math.log(Math.abs(ratio)) - Math.log(Math.abs(ratio - 1)), 'sequence sum');
  }

  function requiredText(value, label) {
    const text = String(value == null ? '' : value).trim();
    if (!text) fail('Enter ' + label + '.');
    return text;
  }

  function requiredNumber(value, label, options) {
    const settings = options || {};
    if (value === '' || value == null || String(value).trim() === '') fail('Enter ' + label + '.');
    if (typeof value !== 'number' && typeof value !== 'string') fail(label + ' must be a finite number.');
    const number = Number(value);
    if (!Number.isFinite(number)) fail(label + ' must be a finite number.');
    if (settings.positive && number <= 0) fail(label + ' must be greater than zero.');
    if (settings.nonNegative && number < 0) fail(label + ' cannot be negative.');
    return number;
  }

  function requiredChoice(value, label, choices) {
    const choice = requiredText(value, label);
    if (!choices.includes(choice)) fail('Choose a supported ' + label + '.');
    return choice;
  }

  function integerText(value, label, options) {
    const settings = options || {};
    const text = requiredText(value, label);
    if (!/^[+-]?\d+$/.test(text)) fail(label + ' must be a whole number.');
    if (text.replace(/^[+-]/, '').length > 1000) fail(label + ' is too long.');
    const number = BigInt(text);
    if (settings.nonNegative && number < 0n) fail(label + ' cannot be negative.');
    if (settings.positive && number <= 0n) fail(label + ' must be greater than zero.');
    if (settings.min != null && number < BigInt(settings.min)) fail(label + ' must be at least ' + settings.min + '.');
    if (settings.max != null && number > BigInt(settings.max)) fail(label + ' must be at most ' + settings.max + '.');
    return number;
  }

  function integerNumber(value, label, options) {
    const settings = options || {};
    const number = integerText(value, label, settings);
    if (number > BigInt(Number.MAX_SAFE_INTEGER)) fail(label + ' is too large for this calculator.');
    return Number(number);
  }

  function parseNumberList(value, label, options) {
    const settings = options || {};
    const text = requiredText(value, label);
    const parts = text.split(/[\s,;]+/).filter(Boolean);
    if (!parts.length) fail('Enter at least one ' + label + '.');
    if (parts.length > 1000) fail('Use no more than 1000 ' + label + 's.');
    return parts.map(function (part) { return requiredNumber(part, label, settings); });
  }

  function parseIntegerList(value, label, options) {
    const settings = options || {};
    const text = requiredText(value, label);
    const parts = text.split(/[\s,;]+/).filter(Boolean);
    if (!parts.length) fail('Enter at least one ' + label + '.');
    if (parts.length > 100) fail('Use no more than 100 ' + label + 's.');
    return parts.map(function (part) { return integerText(part, label, settings); });
  }

  function gcdBig(a, b) {
    let left = a < 0n ? -a : a;
    let right = b < 0n ? -b : b;
    while (right !== 0n) {
      const remainder = left % right;
      left = right;
      right = remainder;
    }
    return left;
  }

  function normaliseFraction(numerator, denominator) {
    if (denominator === 0n) fail('Denominator cannot be zero.');
    let top = numerator;
    let bottom = denominator;
    if (bottom < 0n) {
      top = -top;
      bottom = -bottom;
    }
    const divisor = gcdBig(top, bottom);
    if (divisor !== 0n) {
      top /= divisor;
      bottom /= divisor;
    }
    return { numerator: top, denominator: bottom };
  }

  function fractionString(numerator, denominator) {
    const fraction = normaliseFraction(numerator, denominator);
    if (fraction.denominator === 1n) return fraction.numerator.toString();
    return fraction.numerator.toString() + '/' + fraction.denominator.toString();
  }

  function mixedString(numerator, denominator) {
    const fraction = normaliseFraction(numerator, denominator);
    const negative = fraction.numerator < 0n;
    const absolute = negative ? -fraction.numerator : fraction.numerator;
    const whole = absolute / fraction.denominator;
    const remainder = absolute % fraction.denominator;
    const sign = negative ? '-' : '';
    if (whole === 0n) return sign + remainder.toString() + '/' + fraction.denominator.toString();
    if (remainder === 0n) return sign + whole.toString();
    return sign + whole.toString() + ' ' + remainder.toString() + '/' + fraction.denominator.toString();
  }

  function decimalString(numerator, denominator, places) {
    const fraction = normaliseFraction(numerator, denominator);
    const precision = integerNumber(places, 'decimal places', { min: 0, max: 12 });
    const scale = 10n ** BigInt(precision);
    const negative = fraction.numerator < 0n;
    const absolute = negative ? -fraction.numerator : fraction.numerator;
    const rounded = (2n * absolute * scale + fraction.denominator) / (2n * fraction.denominator);
    if (rounded === 0n) return '0';
    const whole = rounded / scale;
    const remainder = rounded % scale;
    let result = whole.toString();
    if (precision > 0 && remainder !== 0n) {
      result += '.' + remainder.toString().padStart(precision, '0').replace(/0+$/, '');
    }
    return (negative ? '-' : '') + result;
  }

  function parseDecimal(value, label) {
    const text = requiredText(value, label);
    if (text.length > 2100) fail(label + ' is too long.');
    const match = text.match(/^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/);
    if (!match) fail(label + ' must be a valid decimal or scientific-notation number.');
    const sign = match[1] === '-' ? -1n : 1n;
    const integerPart = match[2] || '0';
    const fractionalPart = match[3] != null ? match[3] : (match[4] || '');
    const exponentText = match[5] || '0';
    if (!/^[+-]?\d+$/.test(exponentText) || exponentText.replace(/^[+-]/, '').length > 5) fail(label + ' has an invalid exponent.');
    const exponent = Number(exponentText);
    if (Math.abs(exponent) > 1000) fail(label + ' exponent must be between -1000 and 1000.');
    const rawDigits = integerPart + fractionalPart;
    if (rawDigits.length > 1000) fail(label + ' is too long.');
    const digits = rawDigits.replace(/^0+(?=\d)/, '') || '0';
    let numerator = sign * BigInt(digits);
    let denominator = 1n;
    const scale = fractionalPart.length - exponent;
    if (scale >= 0) denominator = 10n ** BigInt(scale);
    else numerator *= 10n ** BigInt(-scale);
    return normaliseFraction(numerator, denominator);
  }

  function pow10(exponent) {
    return 10n ** BigInt(exponent);
  }

  function exactDecimalString(numerator, denominator) {
    const fraction = normaliseFraction(numerator, denominator);
    let bottom = fraction.denominator;
    let twos = 0;
    let fives = 0;
    while (bottom % 2n === 0n) {
      bottom /= 2n;
      twos += 1;
    }
    while (bottom % 5n === 0n) {
      bottom /= 5n;
      fives += 1;
    }
    if (bottom !== 1n) fail('The fraction does not have a terminating decimal.');
    const scale = Math.max(twos, fives);
    let scaled = fraction.numerator * (2n ** BigInt(scale - twos)) * (5n ** BigInt(scale - fives));
    const negative = scaled < 0n;
    if (negative) scaled = -scaled;
    let digits = scaled.toString();
    if (scale > 0) digits = digits.padStart(scale + 1, '0');
    const point = digits.length - scale;
    let result = scale > 0 ? digits.slice(0, point) + '.' + digits.slice(point) : digits;
    result = result.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
    return (negative ? '-' : '') + result;
  }

  function scientificString(numerator, denominator) {
    const fraction = normaliseFraction(numerator, denominator);
    if (fraction.numerator === 0n) return '0';
    const negative = fraction.numerator < 0n;
    const absolute = negative ? -fraction.numerator : fraction.numerator;
    let exponent = absolute.toString().length - fraction.denominator.toString().length;
    if (exponent >= 0) {
      if (absolute < fraction.denominator * pow10(exponent)) exponent -= 1;
    } else if (absolute * pow10(-exponent) < fraction.denominator) {
      exponent -= 1;
    }
    let coefficientNumerator = absolute;
    let coefficientDenominator = fraction.denominator;
    if (exponent >= 0) coefficientDenominator *= pow10(exponent);
    else coefficientNumerator *= pow10(-exponent);
    let coefficient = decimalString(coefficientNumerator, coefficientDenominator, 8);
    if (coefficient === '10') {
      coefficient = '1';
      exponent += 1;
    }
    return (negative ? '-' : '') + coefficient + 'e' + (exponent >= 0 ? '+' : '') + exponent;
  }

  function bigIntScientific(value) {
    if (value === 0n) return '0';
    const negative = value < 0n;
    const digits = (negative ? -value : value).toString();
    const exponent = digits.length - 1;
    let coefficient = digits[0];
    if (digits.length > 1) coefficient += '.' + digits.slice(1, 8).replace(/0+$/, '');
    return (negative ? '-' : '') + coefficient + 'e+' + exponent;
  }

  function modPow(base, exponent, modulus) {
    let result = 1n % modulus;
    let factor = base % modulus;
    let power = exponent;
    while (power > 0n) {
      if (power & 1n) result = (result * factor) % modulus;
      factor = (factor * factor) % modulus;
      power >>= 1n;
    }
    return result;
  }

  function isPrimeBig(value) {
    if (value < 2n) return false;
    const smallPrimes = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
    for (const prime of smallPrimes) {
      if (value === prime) return true;
      if (value % prime === 0n) return false;
    }
    let odd = value - 1n;
    let twos = 0;
    while (odd % 2n === 0n) {
      odd /= 2n;
      twos += 1;
    }
    const bases = [2n, 325n, 9375n, 28178n, 450775n, 9780504n, 1795265022n];
    for (const base of bases) {
      if (base % value === 0n) continue;
      let residue = modPow(base, odd, value);
      if (residue === 1n || residue === value - 1n) continue;
      let witness = true;
      for (let index = 1; index < twos; index += 1) {
        residue = (residue * residue) % value;
        if (residue === value - 1n) {
          witness = false;
          break;
        }
      }
      if (witness) return false;
    }
    return true;
  }

  function report(title, rows, notes) {
    return [title]
      .concat(rows.map(function (row) { return row[0] + ': ' + row[1]; }))
      .concat(notes || [])
      .join('\n');
  }

  function register(slug, handler) {
    operations[slug] = function (values) {
      if (!values || typeof values !== 'object' || Array.isArray(values)) fail('Values must be a plain object.');
      return handler(values);
    };
  }

  register('percentage-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['percentage', 'part', 'whole']);
    let percentage;
    let part;
    let whole;
    if (solveFor !== 'percentage') percentage = requiredNumber(values.percentage, 'percentage');
    if (solveFor !== 'part') part = requiredNumber(values.part, 'part');
    if (solveFor !== 'whole') whole = requiredNumber(values.whole, 'whole');
    if (solveFor === 'percentage') {
      if (whole === 0) fail('Whole cannot be zero when solving for percentage.');
      percentage = scaledRatio([100, part], [whole], 'percentage');
    }
    if (solveFor === 'part') part = scaledRatio([percentage, whole], [100], 'part');
    if (solveFor === 'whole') {
      if (percentage === 0) fail('Percentage cannot be zero when solving for whole.');
      whole = scaledRatio([100, part], [percentage], 'whole');
    }
    return report('Percentage result', [
      ['Percentage', fmt(percentage) + '%'],
      ['Part', fmt(part)],
      ['Whole', fmt(whole)],
      ['Solved value', solveFor]
    ], [
      'Formula: part = percentage x whole / 100.',
      'Assumption: percentage, part and whole may be signed; a zero denominator is rejected.'
    ]);
  });

  register('percentage-change-calculator', function (values) {
    const original = requiredNumber(values.original, 'original value');
    const final = requiredNumber(values.final, 'final value');
    if (original === 0) fail('Original value cannot be zero when calculating percentage change.');
    const change = finiteResult(final - original, 'change');
    const percentage = scaledRatio([100, change], [original], 'percentage change');
    return report('Percentage change result', [
      ['Original value', fmt(original)],
      ['Final value', fmt(final)],
      ['Absolute change', fmt(change)],
      ['Percentage change', fmt(percentage) + '%'],
      ['Direction', change > 0 ? 'increase' : (change < 0 ? 'decrease' : 'no change')]
    ], [
      'Formula: percentage change = (final - original) / original x 100.',
      'Assumption: the original value is nonzero; positive results indicate an increase and negative results a decrease.'
    ]);
  });

  register('reverse-percentage-calculator', function (values) {
    const finalValue = requiredNumber(values.finalValue, 'final value');
    const percentage = requiredNumber(values.percentage, 'percentage', { nonNegative: true });
    const direction = requiredChoice(values.direction, 'change direction', ['increase', 'decrease']);
    if (percentage === 0) fail('Percentage cannot be zero.');
    if (direction === 'decrease' && percentage >= 100) fail('A decrease must be less than 100 percent.');
    const factor = direction === 'increase' ? 100 + percentage : 100 - percentage;
    const original = scaledRatio([100, finalValue], [factor], 'original value');
    return report('Reverse percentage result', [
      ['Final value', fmt(finalValue)],
      ['Change', fmt(percentage) + '% ' + direction],
      ['Original value', fmt(original)]
    ], [
      direction === 'increase' ? 'Formula: original value = final value x 100 / (100 + percentage).' : 'Formula: original value = final value x 100 / (100 - percentage).',
      'Assumption: the final value is after one stated percentage increase or decrease of the original.'
    ]);
  });

  register('discount-calculator', function (values) {
    const originalPrice = requiredNumber(values.originalPrice, 'original price', { nonNegative: true });
    const discountPercent = requiredNumber(values.discountPercent, 'discount percentage', { nonNegative: true });
    if (discountPercent > 100) fail('Discount percentage cannot be greater than 100.');
    const savings = scaledRatio([originalPrice, discountPercent], [100], 'discount amount');
    const salePrice = finiteResult(originalPrice - savings, 'sale price');
    return report('Discount result', [
      ['Original price', fmt(originalPrice)],
      ['Discount', fmt(discountPercent) + '%'],
      ['Savings', fmt(savings)],
      ['Sale price', fmt(salePrice)]
    ], [
      'Formula: savings = original price x discount / 100; sale price = original price - savings.',
      'Assumption: one discount is applied to a nonnegative price; tax and shipping are excluded.'
    ]);
  });

  register('tip-calculator', function (values) {
    const bill = requiredNumber(values.bill, 'bill amount', { nonNegative: true });
    const tipPercent = requiredNumber(values.tipPercent, 'tip percentage', { nonNegative: true });
    if (tipPercent > 100) fail('Tip percentage cannot be greater than 100.');
    const people = integerNumber(values.people, 'number of people', { min: 1, max: 1000 });
    const tip = scaledRatio([bill, tipPercent], [100], 'tip amount');
    const total = finiteResult(bill + tip, 'total amount');
    const each = finiteResult(total / people, 'amount per person');
    return report('Tip result', [
      ['Bill amount', fmt(bill)],
      ['Tip', fmt(tipPercent) + '%'],
      ['Tip amount', fmt(tip)],
      ['Total amount', fmt(total)],
      ['People', String(people)],
      ['Amount per person', fmt(each)]
    ], [
      'Formula: tip = bill x tip percentage / 100; total = bill + tip; each share = total / people.',
      'Assumption: the bill is nonnegative, the tip is nonnegative, and the total is split equally.'
    ]);
  });

  register('average-calculator', function (values) {
    const numbers = parseNumberList(values.numbers, 'number');
    const count = numbers.length;
    const maximum = numbers.reduce(function (largest, value) { return Math.max(largest, Math.abs(value)); }, 0);
    const scaledSum = compensatedSum(numbers.map(function (value) { return maximum === 0 ? 0 : value / maximum; }));
    const sumParts = scaledRatioParts([maximum, scaledSum], [], 'sum');
    const mean = scaledRatio([maximum, scaledSum], [count], 'average');
    return report('Average result', [
      ['Count', String(count)],
      ['Sum', scaledRatioText(sumParts, 'sum')],
      ['Average', fmt(mean)]
    ], [
      'Formula: average = sum of values / count.',
      'Assumption: entered values are finite numbers and the arithmetic mean is unweighted.'
    ]);
  });

  register('weighted-average-calculator', function (values) {
    const valuesList = parseNumberList(values.values, 'value');
    const weights = parseNumberList(values.weights, 'weight', { nonNegative: true });
    if (valuesList.length !== weights.length) fail('Values and weights must contain the same number of entries.');
    const maximumWeight = weights.reduce(function (largest, value) { return Math.max(largest, value); }, 0);
    if (maximumWeight <= 0) fail('At least one weight must be greater than zero.');
    const maximumValue = valuesList.reduce(function (largest, value) { return Math.max(largest, Math.abs(value)); }, 0);
    const scaledWeights = weights.map(function (weight) { return weight / maximumWeight; });
    const scaledWeightTotal = compensatedSum(scaledWeights);
    const weightedScaledSum = compensatedSum(valuesList.map(function (value, index) {
      const scaledValue = maximumValue === 0 ? 0 : value / maximumValue;
      return scaledValue * scaledWeights[index];
    }));
    const totalWeightParts = scaledRatioParts([maximumWeight, scaledWeightTotal], [], 'total weight');
    const average = finiteResult(maximumValue * (weightedScaledSum / scaledWeightTotal), 'weighted average');
    return report('Weighted average result', [
      ['Count', String(valuesList.length)],
      ['Total weight', scaledRatioText(totalWeightParts, 'total weight')],
      ['Weighted average', fmt(average)]
    ], [
      'Formula: weighted average = sum(value x weight) / sum(weight).',
      'Assumption: values and weights have matching positions, weights are nonnegative, and total weight is positive.'
    ]);
  });

  register('ratio-calculator', function (values) {
    const first = requiredNumber(values.first, 'first value', { positive: true });
    const second = requiredNumber(values.second, 'second value', { positive: true });
    const quotient = finiteResult(first / second, 'ratio quotient');
    let ratio = fmt(first) + ':' + fmt(second);
    if (Number.isSafeInteger(first) && Number.isSafeInteger(second)) {
      const divisor = gcdBig(BigInt(first), BigInt(second));
      ratio = (BigInt(first) / divisor).toString() + ':' + (BigInt(second) / divisor).toString();
    }
    return report('Ratio result', [
      ['Ratio', ratio],
      ['First / second', fmt(quotient)],
      ['Second / first', fmt(1 / quotient)]
    ], [
      'Formula: ratio = first : second; quotient = first / second.',
      'Assumption: both values are positive; whole-number ratios are reduced by their greatest common divisor.'
    ]);
  });

  register('proportion-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['first', 'second', 'third', 'fourth']);
    let first;
    let second;
    let third;
    let fourth;
    if (solveFor !== 'first') first = requiredNumber(values.first, 'first value');
    if (solveFor !== 'second') second = requiredNumber(values.second, 'second value');
    if (solveFor !== 'third') third = requiredNumber(values.third, 'third value');
    if (solveFor !== 'fourth') fourth = requiredNumber(values.fourth, 'fourth value');
    if (solveFor === 'first') {
      if (fourth === 0) fail('Fourth value cannot be zero when solving for the first value.');
      first = scaledRatio([second, third], [fourth], 'first value');
    }
    if (solveFor === 'second') {
      if (third === 0) fail('Third value cannot be zero when solving for the second value.');
      second = scaledRatio([first, fourth], [third], 'second value');
    }
    if (solveFor === 'third') {
      if (second === 0) fail('Second value cannot be zero when solving for the third value.');
      third = scaledRatio([first, fourth], [second], 'third value');
    }
    if (solveFor === 'fourth') {
      if (first === 0) fail('First value cannot be zero when solving for the fourth value.');
      fourth = scaledRatio([second, third], [first], 'fourth value');
    }
    return report('Proportion result', [
      ['First', fmt(first)],
      ['Second', fmt(second)],
      ['Third', fmt(third)],
      ['Fourth', fmt(fourth)],
      ['Solved value', solveFor]
    ], [
      'Formula: first / second = third / fourth, so first x fourth = second x third.',
      'Assumption: the proportion is linear and every required divisor is nonzero.'
    ]);
  });

  register('fraction-calculator', function (values) {
    const operation = requiredChoice(values.operation, 'fraction operation', ['add', 'subtract', 'multiply', 'divide']);
    const numeratorA = integerText(values.numeratorA, 'first numerator');
    const denominatorA = integerText(values.denominatorA, 'first denominator', { min: 1 });
    const numeratorB = integerText(values.numeratorB, 'second numerator');
    const denominatorB = integerText(values.denominatorB, 'second denominator', { min: 1 });
    let numerator;
    let denominator;
    if (operation === 'add' || operation === 'subtract') {
      numerator = numeratorA * denominatorB + (operation === 'add' ? numeratorB * denominatorA : -numeratorB * denominatorA);
      denominator = denominatorA * denominatorB;
    } else if (operation === 'multiply') {
      numerator = numeratorA * numeratorB;
      denominator = denominatorA * denominatorB;
    } else {
      if (numeratorB === 0n) fail('Cannot divide by a fraction with a zero numerator.');
      numerator = numeratorA * denominatorB;
      denominator = denominatorA * numeratorB;
    }
    const result = normaliseFraction(numerator, denominator);
    const words = { add: 'addition', subtract: 'subtraction', multiply: 'multiplication', divide: 'division' };
    return report('Fraction result', [
      ['Operation', words[operation]],
      ['Result fraction', fractionString(result.numerator, result.denominator)],
      ['Mixed number', mixedString(result.numerator, result.denominator)],
      ['Decimal', decimalString(result.numerator, result.denominator, 12)]
    ], [
      'Formula: apply ' + operation + ' to the two fractions, then reduce by the greatest common divisor.',
      'Assumption: integer numerators and positive denominators are entered exactly; division by zero is rejected.'
    ]);
  });

  register('fraction-to-decimal-converter', function (values) {
    const numerator = integerText(values.numerator, 'numerator');
    const denominator = integerText(values.denominator, 'denominator', { min: 1 });
    const places = integerNumber(values.decimalPlaces, 'decimal places', { min: 0, max: 12 });
    const fraction = normaliseFraction(numerator, denominator);
    return report('Fraction to decimal result', [
      ['Fraction', fractionString(fraction.numerator, fraction.denominator)],
      ['Decimal', decimalString(fraction.numerator, fraction.denominator, places)],
      ['Decimal places', String(places)]
    ], [
      'Formula: decimal = numerator / denominator, rounded to the requested number of decimal places.',
      'Assumption: the denominator is positive; rounding uses nearest value with halves rounded away from zero.'
    ]);
  });

  register('decimal-to-fraction-converter', function (values) {
    const decimal = parseDecimal(values.decimal, 'decimal');
    return report('Decimal to fraction result', [
      ['Entered decimal', requiredText(values.decimal, 'decimal')],
      ['Fraction', fractionString(decimal.numerator, decimal.denominator)],
      ['Mixed number', mixedString(decimal.numerator, decimal.denominator)],
      ['Standard decimal', exactDecimalString(decimal.numerator, decimal.denominator)]
    ], [
      'Formula: write the entered decimal as an integer divided by its power of ten, then reduce.',
      'Assumption: the entered decimal is converted exactly; repeating decimals use only the digits entered.'
    ]);
  });

  register('mixed-number-converter', function (values) {
    const mode = requiredChoice(values.mode, 'conversion mode', ['toImproper', 'toMixed']);
    const denominator = integerText(values.denominator, 'denominator', { min: 1 });
    let numerator;
    let mixed;
    if (mode === 'toImproper') {
      const whole = integerText(values.whole, 'whole number');
      const fractionalNumerator = integerText(values.numerator, 'numerator', { nonNegative: true });
      numerator = whole * denominator + (whole < 0n ? -fractionalNumerator : fractionalNumerator);
      mixed = mixedString(numerator, denominator);
    } else {
      numerator = integerText(values.numerator, 'numerator');
      mixed = mixedString(numerator, denominator);
    }
    const fraction = normaliseFraction(numerator, denominator);
    return report('Mixed number result', [
      ['Conversion', mode === 'toImproper' ? 'mixed to improper' : 'improper to mixed'],
      ['Improper fraction', fractionString(fraction.numerator, fraction.denominator)],
      ['Mixed number', mixed],
      ['Decimal', decimalString(fraction.numerator, fraction.denominator, 12)]
    ], [
      mode === 'toImproper' ? 'Formula: improper numerator = whole number x denominator + numerator for nonnegative whole parts, or minus numerator for negative whole parts.' : 'Formula: divide the numerator by the denominator and retain the remainder.',
      'Assumption: the denominator is positive and the whole-number sign applies to the entire mixed number.'
    ]);
  });

  register('scientific-notation-calculator', function (values) {
    const mode = requiredChoice(values.mode, 'conversion mode', ['toScientific', 'toStandard']);
    let fraction;
    if (mode === 'toScientific') fraction = parseDecimal(values.decimal, 'decimal');
    else {
      const coefficient = parseDecimal(values.coefficient, 'coefficient');
      const exponent = integerNumber(values.exponent, 'exponent', { min: -1000, max: 1000 });
      fraction = exponent >= 0
        ? normaliseFraction(coefficient.numerator * pow10(exponent), coefficient.denominator)
        : normaliseFraction(coefficient.numerator, coefficient.denominator * pow10(-exponent));
    }
    return report('Scientific notation result', [
      ['Scientific notation', scientificString(fraction.numerator, fraction.denominator)],
      ['Standard decimal', exactDecimalString(fraction.numerator, fraction.denominator)]
    ], [
      'Formula: scientific notation = coefficient x 10^exponent with one nonzero digit before the decimal point.',
      'Assumption: decimal and coefficient inputs are exact and the exponent is between -1000 and 1000.'
    ]);
  });

  register('exponent-calculator', function (values) {
    const base = requiredNumber(values.base, 'base');
    const exponent = requiredNumber(values.exponent, 'exponent');
    if (base < 0 && !Number.isInteger(exponent)) fail('A negative base requires a whole-number exponent.');
    if (base === 0 && exponent < 0) fail('Zero cannot be raised to a negative exponent.');
    const power = finiteResult(Math.pow(base, exponent), 'power');
    return report('Exponent result', [
      ['Base', fmt(base)],
      ['Exponent', fmt(exponent)],
      ['Power', fmt(power)]
    ], [
      'Formula: power = base^exponent.',
      'Assumption: finite base and exponent values are used; negative bases require integer exponents.'
    ]);
  });

  register('square-root-calculator', function (values) {
    const number = requiredNumber(values.number, 'number', { nonNegative: true });
    const root = finiteResult(Math.sqrt(number), 'square root');
    return report('Square root result', [
      ['Number', fmt(number)],
      ['Square root', fmt(root)]
    ], [
      'Formula: square root = nonnegative value whose square equals the number.',
      'Assumption: the input is a nonnegative real number.'
    ]);
  });

  register('lcm-calculator', function (values) {
    const numbers = parseIntegerList(values.numbers, 'number', { nonNegative: true });
    let result = 1n;
    numbers.forEach(function (number) {
      if (number === 0n) result = 0n;
      else if (result !== 0n) result = (result / gcdBig(result, number)) * number;
    });
    return report('LCM result', [
      ['Count', String(numbers.length)],
      ['LCM', result.toString()]
    ], [
      'Formula: LCM(a, b) = a x b / GCD(a, b), extended across all entered numbers.',
      'Assumption: entered values are nonnegative whole numbers; if any value is zero, the LCM is zero.'
    ]);
  });

  register('gcd-hcf-calculator', function (values) {
    const numbers = parseIntegerList(values.numbers, 'number');
    let result = 0n;
    numbers.forEach(function (number) { result = gcdBig(result, number); });
    if (result === 0n) fail('GCD is undefined when every entered number is zero.');
    return report('GCD/HCF result', [
      ['Count', String(numbers.length)],
      ['GCD/HCF', result.toString()]
    ], [
      'Formula: GCD is the greatest positive whole number that divides every entered number.',
      'Assumption: entered values are whole numbers; signs are ignored and at least one value must be nonzero.'
    ]);
  });

  register('prime-factorization-calculator', function (values) {
    const number = integerNumber(values.number, 'number', { min: 2, max: 1000000000000 });
    let remaining = number;
    const factors = [];
    while (remaining % 2 === 0) {
      factors.push(2);
      remaining /= 2;
    }
    for (let divisor = 3; divisor * divisor <= remaining; divisor += 2) {
      while (remaining % divisor === 0) {
        factors.push(divisor);
        remaining /= divisor;
      }
    }
    if (remaining > 1) factors.push(remaining);
    const counts = new Map();
    factors.forEach(function (factor) { counts.set(factor, (counts.get(factor) || 0) + 1); });
    const powered = Array.from(counts.entries()).map(function (entry) {
      return entry[1] === 1 ? String(entry[0]) : entry[0] + '^' + entry[1];
    }).join(' x ');
    return report('Prime factorization result', [
      ['Number', String(number)],
      ['Prime factors', factors.join(' x ')],
      ['Factorization', powered],
      ['Factor count', String(factors.length)],
      ['Largest prime factor', String(factors[factors.length - 1])]
    ], [
      'Formula: repeatedly divide by prime factors until the remaining quotient is one.',
      'Assumption: the input is a whole number from 2 through 1,000,000,000,000.'
    ]);
  });

  register('prime-number-checker', function (values) {
    const number = integerText(values.number, 'number', { min: 2, max: '18446744073709551615' });
    const prime = isPrimeBig(number);
    return report('Prime number result', [
      ['Number', number.toString()],
      ['Classification', prime ? 'Prime' : 'Composite']
    ], [
      'Formula: deterministic Miller-Rabin primality test for unsigned 64-bit integers.',
      'Assumption: the input is a whole number from 2 through 18,446,744,073,709,551,615.'
    ]);
  });

  register('factorial-calculator', function (values) {
    const number = integerNumber(values.number, 'number', { min: 0, max: 1000 });
    let result = 1n;
    for (let value = 2; value <= number; value += 1) result *= BigInt(value);
    return report('Factorial result', [
      ['Number', String(number)],
      ['Factorial', result.toString()],
      ['Digits', String(result.toString().length)],
      ['Scientific approximation', bigIntScientific(result)]
    ], [
      'Formula: n! = 1 x 2 x 3 x ... x n, with 0! = 1.',
      'Assumption: the input is a whole number from 0 through 1000 and the exact result uses integer arithmetic.'
    ]);
  });

  register('arithmetic-sequence-calculator', function (values) {
    const first = requiredNumber(values.firstTerm, 'first term');
    const difference = requiredNumber(values.commonDifference, 'common difference');
    const terms = integerNumber(values.terms, 'number of terms', { min: 1, max: 1000000 });
    const nth = finiteResult(first + (terms - 1) * difference, 'nth term');
    const sum = finiteResult((terms / 2) * (2 * first + (terms - 1) * difference), 'sequence sum');
    return report('Arithmetic sequence result', [
      ['First term', fmt(first)],
      ['Common difference', fmt(difference)],
      ['Terms', String(terms)],
      ['Nth term', fmt(nth)],
      ['Sum', fmt(sum)]
    ], [
      'Formula: nth term = first + (n - 1) x difference; sum = n x (first + nth) / 2.',
      'Assumption: the common difference is constant and the number of terms is a positive whole number.'
    ]);
  });

  register('geometric-sequence-calculator', function (values) {
    const first = requiredNumber(values.firstTerm, 'first term');
    const ratio = requiredNumber(values.ratio, 'common ratio');
    const terms = integerNumber(values.terms, 'number of terms', { min: 1, max: 1000000 });
    const nth = scaledPowerProduct(first, ratio, terms - 1, 'nth term');
    const sum = geometricSum(first, ratio, terms);
    return report('Geometric sequence result', [
      ['First term', fmt(first)],
      ['Common ratio', fmt(ratio)],
      ['Terms', String(terms)],
      ['Nth term', fmt(nth)],
      ['Sum', fmt(sum)]
    ], [
      'Formula: nth term = first x ratio^(n - 1); sum = first x (ratio^n - 1) / (ratio - 1), or n x first when ratio = 1.',
      'Assumption: the common ratio is constant and the number of terms is a positive whole number.'
    ]);
  });

  register('mean-median-mode-calculator', function (values) {
    const numbers = parseNumberList(values.numbers, 'number');
    const sorted = numbers.slice().sort(function (a, b) { return a - b; });
    const count = sorted.length;
    const maximum = sorted.reduce(function (largest, value) { return Math.max(largest, Math.abs(value)); }, 0);
    const scaledSum = compensatedSum(sorted.map(function (value) { return maximum === 0 ? 0 : value / maximum; }));
    const sumParts = scaledRatioParts([maximum, scaledSum], [], 'sum');
    const mean = scaledRatio([maximum, scaledSum], [count], 'mean');
    const middle = Math.floor(count / 2);
    const median = count % 2 === 1 ? sorted[middle] : finiteResult((sorted[middle - 1] / 2 + sorted[middle] / 2), 'median');
    const frequencies = new Map();
    sorted.forEach(function (value) { frequencies.set(value, (frequencies.get(value) || 0) + 1); });
    let highestFrequency = 0;
    frequencies.forEach(function (frequency) { highestFrequency = Math.max(highestFrequency, frequency); });
    const modes = highestFrequency > 1
      ? Array.from(frequencies.entries()).filter(function (entry) { return entry[1] === highestFrequency; }).map(function (entry) { return fmt(entry[0]); }).join(', ')
      : 'none';
    return report('Mean, median and mode result', [
      ['Count', String(count)],
      ['Sum', scaledRatioText(sumParts, 'sum')],
      ['Mean', fmt(mean)],
      ['Median', fmt(median)],
      ['Mode', modes]
    ], [
      'Formula: mean = sum / count; median is the middle ordered value or mean of the two middle values; mode is the most frequent value.',
      'Assumption: entered values are finite numbers; if no value repeats, the mode is reported as none.'
    ]);
  });

  register('standard-deviation-calculator', function (values) {
    const mode = requiredChoice(values.mode, 'deviation mode', ['population', 'sample']);
    const numbers = parseNumberList(values.numbers, 'number');
    if (mode === 'sample' && numbers.length < 2) fail('At least two values are required for sample standard deviation.');
    const maximum = numbers.reduce(function (largest, value) { return Math.max(largest, Math.abs(value)); }, 0);
    const scaledNumbers = numbers.map(function (value) { return maximum === 0 ? 0 : value / maximum; });
    const scaledMean = compensatedSum(scaledNumbers) / numbers.length;
    const scaledSquaredDeviations = compensatedSum(scaledNumbers.map(function (value) {
      const difference = value - scaledMean;
      return difference * difference;
    }));
    const divisor = mode === 'sample' ? numbers.length - 1 : numbers.length;
    const mean = scaledRatio([maximum, scaledMean], [], 'mean');
    const varianceParts = scaledRatioParts([scaledSquaredDeviations, maximum, maximum], [divisor], 'variance');
    const deviationParts = scaledSqrtParts(varianceParts);
    const deviation = scaledRatioValue(deviationParts, 'standard deviation');
    return report('Standard deviation result', [
      ['Mode', mode],
      ['Count', String(numbers.length)],
      ['Mean', fmt(mean)],
      ['Variance', scaledRatioText(varianceParts, 'variance')],
      ['Standard deviation', fmt(deviation)]
    ], [
      mode === 'sample' ? 'Formula: sample variance = sum((x - mean)^2) / (n - 1); standard deviation = square root of variance.' : 'Formula: population variance = sum((x - mean)^2) / n; standard deviation = square root of variance.',
      'Assumption: entered values form the selected population or a sample; sample mode requires at least two values.'
    ]);
  });

  register('combination-calculator', function (values) {
    const n = integerNumber(values.n, 'n', { min: 0, max: 1000 });
    const r = integerNumber(values.r, 'r', { min: 0, max: n });
    const radius = Math.min(r, n - r);
    let result = 1n;
    for (let index = 1; index <= radius; index += 1) result = result * BigInt(n - radius + index) / BigInt(index);
    return report('Combination result', [
      ['n', String(n)],
      ['r', String(r)],
      ['Combination', result.toString()]
    ], [
      'Formula: nCr = n! / (r! x (n - r)!).',
      'Assumption: order does not matter; n is from 0 through 1000 and r is between 0 and n.'
    ]);
  });

  register('permutation-calculator', function (values) {
    const n = integerNumber(values.n, 'n', { min: 0, max: 1000 });
    const r = integerNumber(values.r, 'r', { min: 0, max: n });
    let result = 1n;
    for (let index = 0; index < r; index += 1) result *= BigInt(n - index);
    return report('Permutation result', [
      ['n', String(n)],
      ['r', String(r)],
      ['Permutation', result.toString()]
    ], [
      'Formula: nPr = n! / (n - r)!.',
      'Assumption: order matters; n is from 0 through 1000 and r is between 0 and n.'
    ]);
  });

  register('probability-calculator', function (values) {
    const favorable = integerNumber(values.favorable, 'favorable outcomes', { min: 0 });
    const total = integerNumber(values.total, 'total outcomes', { min: 1 });
    if (favorable > total) fail('Favorable outcomes cannot exceed total outcomes.');
    const probability = finiteResult(favorable / total, 'probability');
    const unfavorable = total - favorable;
    const divisor = gcdBig(BigInt(favorable), BigInt(unfavorable));
    const odds = divisor === 0n ? '0:1' : (BigInt(favorable) / divisor).toString() + ':' + (BigInt(unfavorable) / divisor).toString();
    return report('Probability result', [
      ['Favorable outcomes', String(favorable)],
      ['Total outcomes', String(total)],
      ['Probability', fmt(probability)],
      ['Percentage', fmt(probability * 100) + '%'],
      ['Odds in favor', odds]
    ], [
      'Formula: probability = favorable outcomes / total outcomes.',
      'Assumption: all equally likely outcomes are counted once; favorable outcomes cannot exceed the total.'
    ]);
  });

  register('quadratic-equation-calculator', function (values) {
    const a = requiredNumber(values.a, 'coefficient a');
    const b = requiredNumber(values.b, 'coefficient b');
    const c = requiredNumber(values.c, 'coefficient c');
    if (a === 0) fail('Coefficient a cannot be zero for a quadratic equation.');
    const scale = Math.max(Math.abs(a), Math.abs(b), Math.abs(c));
    const scaledA = a / scale;
    const scaledB = b / scale;
    const scaledC = c / scale;
    const scaledDiscriminant = finiteResult(scaledB * scaledB - 4 * scaledA * scaledC, 'scaled discriminant');
    const discriminantParts = scaledRatioParts([scaledDiscriminant, scale, scale], [], 'discriminant');
    let root1;
    let root2;
    if (scaledDiscriminant > 0) {
      const squareRoot = Math.sqrt(scaledDiscriminant);
      const q = -0.5 * (scaledB + (scaledB >= 0 ? squareRoot : -squareRoot));
      if (q === 0) {
        root1 = (-scaledB + squareRoot) / (2 * scaledA);
        root2 = (-scaledB - squareRoot) / (2 * scaledA);
      } else {
        root1 = q / scaledA;
        root2 = scaledC / q;
      }
    } else if (scaledDiscriminant === 0) {
      root1 = -scaledB / (2 * scaledA);
      root2 = root1;
    } else {
      const real = -scaledB / (2 * scaledA);
      const imaginary = Math.sqrt(-scaledDiscriminant) / (2 * Math.abs(scaledA));
      root1 = fmt(real) + ' + ' + fmt(imaginary) + 'i';
      root2 = fmt(real) + ' - ' + fmt(imaginary) + 'i';
    }
    if (typeof root1 === 'number') {
      finiteResult(root1, 'first root');
      finiteResult(root2, 'second root');
      root1 = fmt(root1);
      root2 = fmt(root2);
    }
    const vertexX = finiteResult(-b / (2 * a), 'vertex x');
    const vertexY = finiteResult(a * vertexX * vertexX + b * vertexX + c, 'vertex y');
    return report('Quadratic equation result', [
      ['Equation', fmt(a) + 'x^2 + ' + fmt(b) + 'x + ' + fmt(c) + ' = 0'],
      ['Discriminant', scaledRatioText(discriminantParts, 'discriminant')],
      ['Root 1', root1],
      ['Root 2', root2],
      ['Vertex x', fmt(vertexX)],
      ['Vertex y', fmt(vertexY)]
    ], [
      'Formula: roots = (-b +/- square root(b^2 - 4ac)) / (2a).',
      'Assumption: a is nonzero; real roots are shown when the discriminant is nonnegative and complex roots when it is negative.'
    ]);
  });

  register('slope-calculator', function (values) {
    const x1 = requiredNumber(values.x1, 'first x');
    const y1 = requiredNumber(values.y1, 'first y');
    const x2 = requiredNumber(values.x2, 'second x');
    const y2 = requiredNumber(values.y2, 'second y');
    const dx = finiteResult(x2 - x1, 'horizontal change');
    const dy = finiteResult(y2 - y1, 'vertical change');
    if (dx === 0 && dy === 0) fail('Two identical points do not define a line.');
    let slope = 'undefined';
    let angle = '90';
    let intercept = 'not applicable';
    let equation = 'x = ' + fmt(x1);
    if (dx !== 0) {
      const gradient = finiteResult(dy / dx, 'slope');
      const yIntercept = finiteResult(y1 - gradient * x1, 'y-intercept');
      const degrees = finiteResult(Math.atan(gradient) * 180 / Math.PI, 'angle');
      slope = fmt(gradient);
      angle = fmt(degrees);
      intercept = fmt(yIntercept);
      equation = 'y = ' + fmt(gradient) + 'x' + (yIntercept >= 0 ? ' + ' : ' - ') + fmt(Math.abs(yIntercept));
    }
    return report('Slope result', [
      ['Point 1', fmt(x1) + ', ' + fmt(y1)],
      ['Point 2', fmt(x2) + ', ' + fmt(y2)],
      ['Slope', slope],
      ['Angle', angle + ' degrees'],
      ['Y-intercept', intercept],
      ['Equation', equation],
      ['Distance', fmt(Math.hypot(dx, dy))],
      ['Midpoint', fmt(x1 / 2 + x2 / 2) + ', ' + fmt(y1 / 2 + y2 / 2)]
    ], [
      'Formula: slope = (y2 - y1) / (x2 - x1); angle = arctangent(slope).',
      'Assumption: the points are distinct; a vertical line has undefined slope and an angle of 90 degrees.'
    ]);
  });

  root.CT_MATH_OPERATIONS = operations;
  root.CT_MATH_INTERNAL = {
    fmt: fmt,
    requiredNumber: requiredNumber,
    requiredChoice: requiredChoice,
    integerText: integerText,
    integerNumber: integerNumber,
    parseNumberList: parseNumberList,
    parseIntegerList: parseIntegerList,
    gcdBig: gcdBig,
    normaliseFraction: normaliseFraction,
    fractionString: fractionString,
    mixedString: mixedString,
    decimalString: decimalString,
    parseDecimal: parseDecimal,
    exactDecimalString: exactDecimalString,
    scientificString: scientificString,
    scaledRatioParts: scaledRatioParts,
    scaledRatioValue: scaledRatioValue,
    scaledRatioText: scaledRatioText,
    scaledRatio: scaledRatio,
    compensatedSum: compensatedSum,
    isPrimeBig: isPrimeBig,
    modPow: modPow
  };

  if (typeof document === 'undefined') return;

  function initialise() {
    const configElement = document.getElementById('mathConfig');
    if (!configElement) return;
    let config;
    try {
      config = JSON.parse(configElement.textContent);
    } catch (error) {
      return;
    }
    const operation = operations[config.operation];
    if (!operation) return;
    const runButton = document.getElementById('mathRun');
    const resetButton = document.getElementById('mathReset');
    const downloadButton = document.getElementById('mathDownload');
    const copyButton = document.getElementById('mathCopy');
    const textElement = document.getElementById('mathText');
    const emptyElement = document.getElementById('mathEmpty');
    const statusElement = document.getElementById('mathStatus');
    let currentText = '';

    function setStatus(message, isError) {
      if (!statusElement) return;
      statusElement.textContent = message;
      statusElement.style.color = isError ? '#b42318' : '';
    }

    function setResult(text) {
      currentText = text;
      if (textElement) textElement.textContent = text;
      if (emptyElement) emptyElement.hidden = !!text;
      if (downloadButton) downloadButton.disabled = !text;
      if (copyButton) copyButton.disabled = !text;
    }

    function collect() {
      const values = {};
      (config.fields || []).forEach(function (field) {
        const element = document.getElementById(field.id);
        if (!element) return;
        if (field.type === 'checkbox') values[field.id] = element.checked;
        else if (field.type === 'number' || field.type === 'range') {
          const number = element.value === '' ? '' : Number(element.value);
          if (typeof number === 'number' && Number.isFinite(number)) {
            if (field.min != null && number < Number(field.min)) fail((field.label || field.id) + ' must be at least ' + field.min + '.');
            if (field.max != null && number > Number(field.max)) fail((field.label || field.id) + ' must be at most ' + field.max + '.');
          }
          values[field.id] = number;
        } else values[field.id] = element.value;
      });
      return values;
    }

    function run() {
      try {
        const text = operation(collect());
        setResult(text);
        setStatus('Complete', false);
      } catch (error) {
        setResult('');
        setStatus(error.message || 'Calculation failed.', true);
      }
    }

    function reset() {
      (config.fields || []).forEach(function (field) {
        const element = document.getElementById(field.id);
        if (!element) return;
        if (field.type === 'checkbox') element.checked = !!field.value;
        else element.value = field.value == null ? '' : String(field.value);
      });
      setResult('');
      if (textElement) textElement.textContent = config.placeholder || 'Enter the values to see a result.';
      setStatus('Ready', false);
    }

    if (runButton) runButton.addEventListener('click', run);
    if (resetButton) resetButton.addEventListener('click', reset);
    if (downloadButton) {
      downloadButton.addEventListener('click', function () {
        if (!currentText || !root.CT || !root.CT.downloadBlob) return;
        const extension = String(config.downloadExt || 'txt').toLowerCase().replace(/[^a-z0-9]/g, '') || 'txt';
        root.CT.downloadBlob(new Blob([currentText], { type: 'text/plain;charset=utf-8' }), config.operation + '.' + extension);
      });
    }
    if (copyButton) {
      copyButton.addEventListener('click', function () {
        if (!currentText || !root.CT || !root.CT.copy) return;
        Promise.resolve(root.CT.copy(currentText)).then(function (success) {
          if (root.CT && root.CT.toast) root.CT.toast(success === false ? 'Copy was blocked by the browser.' : 'Result copied.', success === false ? 'error' : '');
        });
      });
    }
    if (config.autoRun) {
      let timer;
      (config.fields || []).forEach(function (field) {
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
