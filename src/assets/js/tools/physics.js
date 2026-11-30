(function (root) {
  'use strict';

  const operations = {};
  const constants = Object.freeze({
    STANDARD_GRAVITY: 9.80665,
    ABSOLUTE_ZERO_C: -273.15,
    ATMOSPHERE_PA: 101325,
    INCH_M: 0.0254,
    FOOT_M: 0.3048,
    YARD_M: 0.9144,
    MILE_M: 1609.344,
    NAUTICAL_MILE_M: 1852,
    POUND_KG: 0.45359237,
    THERMOCHEMICAL_CALORIE_J: 4.184,
    ELECTRONVOLT_J: 1.602176634e-19,
    BTU_IT_J: 1055.05585262,
    YEAR_SECONDS: 31557600,
    INHG_PA: 3386.389,
    MMHG_PA: 133.322387415
  });
  const lbfN = constants.POUND_KG * constants.STANDARD_GRAVITY;
  const slugKg = lbfN / constants.FOOT_M;
  const horsepowerW = 550 * constants.FOOT_M * lbfN;
  const torrPa = constants.ATMOSPHERE_PA / 760;

  const unitFactors = {
    length: {
      m: 1,
      km: 1000,
      cm: 0.01,
      mm: 0.001,
      um: 0.000001,
      in: constants.INCH_M,
      ft: constants.FOOT_M,
      yd: constants.YARD_M,
      mi: constants.MILE_M,
      nmi: constants.NAUTICAL_MILE_M
    },
    mass: {
      kg: 1,
      g: 0.001,
      mg: 0.000001,
      t: 1000,
      lb: constants.POUND_KG,
      oz: constants.POUND_KG / 16,
      slug: slugKg
    },
    force: {
      N: 1,
      kN: 1000,
      mN: 0.001,
      dyn: 0.00001,
      lbf: lbfN,
      kgf: constants.STANDARD_GRAVITY
    },
    area: {
      m2: 1,
      km2: 1000000,
      cm2: 0.0001,
      mm2: 0.000001,
      in2: constants.INCH_M * constants.INCH_M,
      ft2: constants.FOOT_M * constants.FOOT_M,
      yd2: constants.YARD_M * constants.YARD_M,
      mi2: constants.MILE_M * constants.MILE_M,
      ha: 10000,
      acre: 43560 * constants.FOOT_M * constants.FOOT_M
    },
    volume: {
      m3: 1,
      cm3: 0.000001,
      mm3: 0.000000001,
      L: 0.001,
      mL: 0.000001,
      in3: constants.INCH_M * constants.INCH_M * constants.INCH_M,
      ft3: constants.FOOT_M * constants.FOOT_M * constants.FOOT_M,
      usGal: 231 * constants.INCH_M * constants.INCH_M * constants.INCH_M,
      usQt: 231 * constants.INCH_M * constants.INCH_M * constants.INCH_M / 4,
      usPt: 231 * constants.INCH_M * constants.INCH_M * constants.INCH_M / 8,
      usFlOz: 231 * constants.INCH_M * constants.INCH_M * constants.INCH_M / 128,
      impGal: 0.00454609
    },
    time: {
      ns: 0.000000001,
      us: 0.000001,
      ms: 0.001,
      s: 1,
      min: 60,
      h: 3600,
      day: 86400,
      week: 604800,
      year: constants.YEAR_SECONDS
    },
    speed: {
      mps: 1,
      kmph: 1000 / 3600,
      mph: constants.MILE_M / 3600,
      fps: constants.FOOT_M,
      knot: constants.NAUTICAL_MILE_M / 3600,
      cmps: 0.01
    },
    acceleration: {
      mps2: 1,
      cmps2: 0.01,
      fps2: constants.FOOT_M,
      g: constants.STANDARD_GRAVITY
    },
    pressure: {
      Pa: 1,
      kPa: 1000,
      MPa: 1000000,
      bar: 100000,
      mbar: 100,
      atm: constants.ATMOSPHERE_PA,
      mmHg: constants.MMHG_PA,
      Torr: torrPa,
      psi: lbfN / (constants.INCH_M * constants.INCH_M),
      inHg: constants.INHG_PA
    },
    energy: {
      J: 1,
      kJ: 1000,
      MJ: 1000000,
      cal: constants.THERMOCHEMICAL_CALORIE_J,
      kcal: constants.THERMOCHEMICAL_CALORIE_J * 1000,
      eV: constants.ELECTRONVOLT_J,
      Wh: 3600,
      kWh: 3600000,
      BTU: constants.BTU_IT_J,
      erg: 0.0000001
    },
    power: {
      W: 1,
      kW: 1000,
      MW: 1000000,
      hp: horsepowerW,
      btuPerH: constants.BTU_IT_J / 3600,
      calPerS: constants.THERMOCHEMICAL_CALORIE_J
    },
    density: {
      kgm3: 1,
      gcm3: 1000,
      kgL: 1000,
      lbmft3: constants.POUND_KG / (constants.FOOT_M * constants.FOOT_M * constants.FOOT_M),
      lbin3: constants.POUND_KG / (constants.INCH_M * constants.INCH_M * constants.INCH_M)
    },
    torque: {
      Nm: 1,
      kNm: 1000,
      Ncm: 0.01,
      mNm: 0.001,
      lbfFt: lbfN * constants.FOOT_M,
      lbfIn: lbfN * constants.INCH_M,
      kgfm: constants.STANDARD_GRAVITY
    },
    frequency: {
      Hz: 1,
      kHz: 1000,
      MHz: 1000000,
      rpm: 1 / 60,
      radps: 1 / (2 * Math.PI),
      degps: 1 / 360
    }
  };
  Object.keys(unitFactors).forEach(function (key) {
    Object.freeze(unitFactors[key]);
  });
  Object.freeze(unitFactors);

  const motionDistanceFactors = Object.freeze({
    m: unitFactors.length.m,
    km: unitFactors.length.km,
    mi: unitFactors.length.mi,
    ft: unitFactors.length.ft
  });
  const motionTimeFactors = Object.freeze({ s: 1, min: 60, h: 3600 });
  const velocityFactors = Object.freeze({
    mps: unitFactors.speed.mps,
    kmph: unitFactors.speed.kmph,
    mph: unitFactors.speed.mph,
    fps: unitFactors.speed.fps
  });
  const resistanceFactors = Object.freeze({ ohm: 1, kohm: 1000, mohm: 1000000 });
  const massWeightUnits = Object.freeze(Object.assign({}, unitFactors.mass, {
    N: unitFactors.force.N,
    kN: unitFactors.force.kN,
    mN: unitFactors.force.mN,
    dyn: unitFactors.force.dyn,
    lbf: unitFactors.force.lbf,
    kgf: unitFactors.force.kgf
  }));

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

  function scaledRatio(numerators, denominators, label) {
    let mantissa = 1;
    let exponent = 0;
    let sign = 1;
    let zero = false;

    function apply(value, invert) {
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
    if (zero) return 0;
    return finiteResult(sign * mantissa * Math.pow(2, exponent), label);
  }

  function scaledProduct(values, label) {
    return scaledRatio(values, [], label);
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

  function optionalNumber(value, label, options) {
    if (value === '' || value == null || String(value).trim() === '') return null;
    return requiredNumber(value, label, options);
  }

  function requiredChoice(value, label, choices) {
    const choice = requiredText(value, label);
    if (!choices.includes(choice)) fail('Choose a supported ' + label + '.');
    return choice;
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

  function unitFactor(unit, table, label) {
    const choice = requiredChoice(unit, label, Object.keys(table));
    return table[choice];
  }

  function convertLinear(value, fromUnit, toUnit, table) {
    const fromFactor = unitFactor(fromUnit, table, 'from unit');
    const toFactor = unitFactor(toUnit, table, 'to unit');
    return finiteResult(value * (fromFactor / toFactor), 'converted value');
  }

  function linearConverter(title, table, settings) {
    const config = settings || {};
    return function (values) {
      const value = requiredNumber(values.value, 'value', { nonNegative: !!config.nonNegative });
      const from = requiredChoice(values.fromUnit, 'from unit', Object.keys(table));
      const to = requiredChoice(values.toUnit, 'to unit', Object.keys(table));
      const result = convertLinear(value, from, to, table);
      return report(title, [
        ['Input', fmt(value) + ' ' + from],
        ['Output', fmt(result) + ' ' + to],
        ['Conversion factor', fmt(table[from] / table[to])]
      ], [
        'Formula: output = input x (source-unit factor / target-unit factor).',
        config.assumption || 'Assumption: standard exact unit definitions are used.'
      ].concat(config.notes || []));
    };
  }

  function temperatureToKelvin(value, unit) {
    const number = requiredNumber(value, 'temperature');
    let kelvin;
    if (unit === 'C') kelvin = number - constants.ABSOLUTE_ZERO_C;
    else if (unit === 'F') kelvin = (number + 459.67) / 9 * 5;
    else if (unit === 'K') kelvin = number;
    else if (unit === 'R') kelvin = number / 9 * 5;
    else fail('Choose a supported temperature unit.');
    finiteResult(kelvin, 'temperature in kelvin');
    if (kelvin < 0) fail('Temperature cannot be below absolute zero.');
    return kelvin;
  }

  function temperatureFromKelvin(kelvin, unit) {
    const number = requiredNumber(kelvin, 'temperature in kelvin', { nonNegative: true });
    let result;
    if (unit === 'C') result = number + constants.ABSOLUTE_ZERO_C;
    else if (unit === 'F') result = number / 5 * 9 - 459.67;
    else if (unit === 'K') result = number;
    else if (unit === 'R') result = number / 5 * 9;
    else fail('Choose a supported temperature unit.');
    return finiteResult(result, 'converted temperature');
  }

  function convertTemperature(value, fromUnit, toUnit) {
    const number = requiredNumber(value, 'temperature');
    const from = requiredChoice(fromUnit, 'from unit', ['C', 'F', 'K', 'R']);
    const to = requiredChoice(toUnit, 'to unit', ['C', 'F', 'K', 'R']);
    if ((from === 'C' && number < constants.ABSOLUTE_ZERO_C) ||
        (from === 'F' && number < -459.67) ||
        ((from === 'K' || from === 'R') && number < 0)) {
      fail('Temperature cannot be below absolute zero.');
    }
    if (from === to) return number;
    let result;
    if (to === 'C') {
      if (from === 'F') result = (number - 32) / 9 * 5;
      else if (from === 'K') result = number + constants.ABSOLUTE_ZERO_C;
      else result = number / 9 * 5 + constants.ABSOLUTE_ZERO_C;
    } else if (to === 'F') {
      if (from === 'C') result = number / 5 * 9 + 32;
      else if (from === 'K') result = number / 5 * 9 - 459.67;
      else result = number - 459.67;
    } else if (to === 'K') {
      if (from === 'C') result = number - constants.ABSOLUTE_ZERO_C;
      else if (from === 'F') result = (number + 459.67) / 9 * 5;
      else result = number / 9 * 5;
    } else {
      if (from === 'C') result = (number - constants.ABSOLUTE_ZERO_C) / 5 * 9;
      else if (from === 'F') result = number + 459.67;
      else result = number / 5 * 9;
    }
    return finiteResult(result, 'converted temperature');
  }

  function seriesResistance(resistors) {
    if (!Array.isArray(resistors) || !resistors.length) fail('Enter at least one resistor.');
    let total = 0;
    resistors.forEach(function (resistor) {
      total += requiredNumber(resistor, 'resistor', { positive: true });
    });
    return finiteResult(total, 'equivalent resistance');
  }

  function parallelResistance(resistors) {
    if (!Array.isArray(resistors) || !resistors.length) fail('Enter at least one resistor.');
    let smallest = Infinity;
    resistors.forEach(function (resistor) {
      smallest = Math.min(smallest, requiredNumber(resistor, 'resistor', { positive: true }));
    });
    const scaledConductance = resistors.reduce(function (sum, resistor) {
      return sum + smallest / requiredNumber(resistor, 'resistor', { positive: true });
    }, 0);
    finiteResult(scaledConductance, 'scaled conductance');
    if (scaledConductance <= 0) fail('Parallel conductance must be greater than zero.');
    return finiteResult(smallest / scaledConductance, 'equivalent resistance');
  }

  function parseResistors(value) {
    const text = requiredText(value, 'resistor list');
    const parts = text.split(',');
    if (parts.length > 100) fail('Use no more than 100 resistors.');
    if (parts.some(function (part) { return !part.trim(); })) fail('Resistor entries cannot be empty.');
    return parts.map(function (part) {
      return requiredNumber(part.trim(), 'resistor', { positive: true });
    });
  }

  function solveFreeFallTime(height, gravity, initialVelocity) {
    const distance = requiredNumber(height, 'height', { nonNegative: true });
    const g = requiredNumber(gravity, 'gravity', { positive: true });
    const v0 = requiredNumber(initialVelocity, 'initial velocity');
    const root = finiteResult(Math.hypot(v0, Math.sqrt(2) * Math.sqrt(g) * Math.sqrt(distance)), 'free-fall discriminant root');
    let time;
    if (v0 >= 0) {
      if (distance === 0) time = 0;
      else {
        const scale = Math.max(v0, root);
        time = scaledRatio([2, distance], [scale, v0 / scale + root / scale], 'free-fall time');
      }
    } else {
      const scale = Math.max(root, -v0);
      time = scaledRatio([scale, root / scale + (-v0) / scale], [g], 'free-fall time');
    }
    finiteResult(time, 'free-fall time');
    if (time < 0) fail('The entered values have no nonnegative free-fall time.');
    return time;
  }

  register('length-distance-converter', linearConverter('Length conversion', unitFactors.length, {
    nonNegative: true,
    assumption: 'Assumption: the international inch, foot, yard, mile and nautical mile are exact definitions.'
  }));

  register('mass-weight-converter', function (values) {
    const value = requiredNumber(values.value, 'value', { nonNegative: true });
    const choices = Object.keys(massWeightUnits);
    const from = requiredChoice(values.fromUnit, 'from unit', choices);
    const to = requiredChoice(values.toUnit, 'to unit', choices);
    const fromIsMass = Object.prototype.hasOwnProperty.call(unitFactors.mass, from);
    const toIsMass = Object.prototype.hasOwnProperty.call(unitFactors.mass, to);
    let gravity = null;
    let result;
    if (fromIsMass === toIsMass) {
      result = convertLinear(value, from, to, massWeightUnits);
    } else {
      const suppliedGravity = optionalNumber(values.gravity, 'gravity', { positive: true });
      gravity = suppliedGravity == null ? constants.STANDARD_GRAVITY : suppliedGravity;
      if (fromIsMass) result = scaledRatio([value, unitFactors.mass[from], gravity], [unitFactors.force[to]], 'converted value');
      else result = scaledRatio([value, unitFactors.force[from]], [unitFactors.mass[to], gravity], 'converted value');
      finiteResult(result, 'converted value');
    }
    return report('Mass and weight conversion', [
      ['Input', fmt(value) + ' ' + from],
      ['Output', fmt(result) + ' ' + to],
      ['Gravity', gravity == null ? 'not required' : fmt(gravity) + ' m/s2']
    ], [
      'Formula: same-family conversion uses unit factors; cross-conversion uses W = mg or m = W/g.',
      'Assumption: blank gravity defaults to standard Earth gravity, 9.80665 m/s2.'
    ]);
  });

  register('area-converter', linearConverter('Area conversion', unitFactors.area, {
    nonNegative: true,
    assumption: 'Assumption: square units use the square of the corresponding exact length definition; one acre is 43560 ft2.'
  }));

  register('volume-capacity-converter', linearConverter('Volume conversion', unitFactors.volume, {
    nonNegative: true,
    assumption: 'Assumption: US liquid units derive from 231 in3 per gallon; the imperial gallon is exactly 4.54609 L.'
  }));

  register('time-duration-converter', linearConverter('Time conversion', unitFactors.time, {
    nonNegative: true,
    assumption: 'Assumption: one year is a Julian year of exactly 365.25 days (31557600 s).'
  }));

  register('speed-velocity-converter', linearConverter('Speed conversion', unitFactors.speed, {
    nonNegative: true,
    assumption: 'Assumption: this converts speed magnitude; direction is not represented.'
  }));

  register('acceleration-converter', linearConverter('Acceleration conversion', unitFactors.acceleration, {
    assumption: 'Assumption: signed acceleration is allowed and one standard gravity is exactly 9.80665 m/s2.'
  }));

  register('temperature-converter', function (values) {
    const from = requiredChoice(values.fromUnit, 'from unit', ['C', 'F', 'K', 'R']);
    const to = requiredChoice(values.toUnit, 'to unit', ['C', 'F', 'K', 'R']);
    const value = requiredNumber(values.value, 'value');
    const kelvin = temperatureToKelvin(value, from);
    const result = convertTemperature(value, from, to);
    return report('Temperature conversion', [
      ['Input', fmt(value) + ' ' + from],
      ['Output', fmt(result) + ' ' + to],
      ['Absolute temperature', fmt(kelvin) + ' K']
    ], [
      'Formula: K = C + 273.15; K = (F + 459.67) x 5/9; K = R x 5/9.',
      'Assumption: temperatures below absolute zero are rejected.'
    ]);
  });

  register('pressure-converter', linearConverter('Pressure conversion', unitFactors.pressure, {
    nonNegative: true,
    assumption: 'Assumption: one atmosphere is exactly 101325 Pa; conventional mmHg, Torr and inHg definitions are used.'
  }));

  register('force-converter', linearConverter('Force conversion', unitFactors.force, {
    nonNegative: true,
    assumption: 'Assumption: force magnitude is nonnegative; lbf and kgf use standard Earth gravity.'
  }));

  register('energy-work-heat-converter', linearConverter('Energy conversion', unitFactors.energy, {
    nonNegative: true,
    assumption: 'Assumption: energy amount is nonnegative.',
    notes: ['Convention: cal and kcal are thermochemical (1 cal = 4.184 J); 1 eV = 1.602176634e-19 J exactly; BTU is the International Table definition (1055.05585262 J); 1 Wh = 3600 J.']
  }));

  register('power-converter', linearConverter('Power conversion', unitFactors.power, {
    nonNegative: true,
    assumption: 'Assumption: power magnitude is nonnegative; mechanical horsepower is exactly 550 ft lbf/s.',
    notes: ['Convention: BTU/hour uses the International Table BTU; calorie/second uses the thermochemical calorie.']
  }));

  register('density-specific-gravity-converter', function (values) {
    const value = requiredNumber(values.value, 'value', { nonNegative: true });
    const from = requiredChoice(values.fromUnit, 'from unit', Object.keys(unitFactors.density).concat('SG'));
    const to = requiredChoice(values.toUnit, 'to unit', Object.keys(unitFactors.density).concat('SG'));
    const fromIsSG = from === 'SG';
    const toIsSG = to === 'SG';
    let referenceDensity = null;
    let result;
    if (fromIsSG === toIsSG) {
      result = fromIsSG ? value : convertLinear(value, from, to, unitFactors.density);
    } else {
      const suppliedReference = optionalNumber(values.referenceDensity, 'reference density', { positive: true });
      referenceDensity = suppliedReference == null ? 1000 : suppliedReference;
      if (fromIsSG) result = scaledRatio([value, referenceDensity], [unitFactors.density[to]], 'converted value');
      else result = scaledRatio([value, unitFactors.density[from]], [referenceDensity], 'converted value');
      finiteResult(result, 'converted value');
    }
    return report('Density and specific gravity conversion', [
      ['Input', fmt(value) + ' ' + from],
      ['Output', fmt(result) + ' ' + to],
      ['Reference density', referenceDensity == null ? 'not required' : fmt(referenceDensity) + ' kg/m3']
    ], [
      'Formula: density = SG x reference density; SG = density / reference density.',
      'Assumption: blank reference density defaults to 1000 kg/m3; SG is dimensionless.'
    ]);
  });

  register('torque-converter', linearConverter('Torque conversion', unitFactors.torque, {
    assumption: 'Assumption: signed torque is allowed; kgf m uses standard Earth gravity.'
  }));

  register('frequency-angular-velocity-converter', linearConverter('Frequency and angular velocity conversion', unitFactors.frequency, {
    nonNegative: true,
    assumption: 'Assumption: rotational rate magnitude is nonnegative; one revolution is 2 pi radians or 360 degrees.'
  }));

  register('speed-distance-time-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['speed', 'distance', 'time']);
    const distanceUnit = requiredChoice(values.distanceUnit, 'distance unit', Object.keys(motionDistanceFactors));
    const timeUnit = requiredChoice(values.timeUnit, 'time unit', Object.keys(motionTimeFactors));
    const speedUnit = requiredChoice(values.speedUnit, 'speed unit', Object.keys(velocityFactors));
    const distanceFactor = motionDistanceFactors[distanceUnit];
    const timeFactor = motionTimeFactors[timeUnit];
    const speedFactor = velocityFactors[speedUnit];
    const data = {};
    if (solveFor !== 'distance') data.distance = requiredNumber(values.distance, 'distance', { nonNegative: true }) * distanceFactor;
    if (solveFor !== 'time') data.time = requiredNumber(values.time, 'time', { positive: true }) * timeFactor;
    if (solveFor !== 'speed') data.speed = requiredNumber(values.speed, 'speed', { nonNegative: true }) * speedFactor;
    if (solveFor === 'speed') data.speed = finiteResult(data.distance / data.time, 'speed');
    if (solveFor === 'distance') data.distance = finiteResult(data.speed * data.time, 'distance');
    if (solveFor === 'time') {
      if (data.speed === 0) fail('Speed must be greater than zero to solve for time.');
      data.time = finiteResult(data.distance / data.speed, 'time');
      if (data.time <= 0) fail('The entered values do not produce a positive time.');
    }
    return report('Speed, distance and time result', [
      ['Speed', fmt(data.speed / speedFactor) + ' ' + speedUnit],
      ['Distance', fmt(data.distance / distanceFactor) + ' ' + distanceUnit],
      ['Time', fmt(data.time / timeFactor) + ' ' + timeUnit],
      ['Solved value', solveFor]
    ], [
      'Formula: speed = distance / time.',
      'Assumption: distance and speed are nonnegative magnitudes, time is positive, and speed is constant.'
    ]);
  });

  register('acceleration-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['acceleration', 'initialVelocity', 'finalVelocity', 'time']);
    const velocityUnit = requiredChoice(values.velocityUnit, 'velocity unit', Object.keys(velocityFactors));
    const accelerationUnit = requiredChoice(values.accelerationUnit, 'acceleration unit', Object.keys(unitFactors.acceleration));
    const velocityFactor = velocityFactors[velocityUnit];
    const accelerationFactor = unitFactors.acceleration[accelerationUnit];
    const data = {};
    if (solveFor !== 'initialVelocity') data.initialVelocity = requiredNumber(values.initialVelocity, 'initial velocity') * velocityFactor;
    if (solveFor !== 'finalVelocity') data.finalVelocity = requiredNumber(values.finalVelocity, 'final velocity') * velocityFactor;
    if (solveFor !== 'acceleration') data.acceleration = requiredNumber(values.acceleration, 'acceleration') * accelerationFactor;
    if (solveFor !== 'time') data.time = requiredNumber(values.time, 'time', { positive: true });
    if (solveFor === 'acceleration') data.acceleration = finiteResult((data.finalVelocity - data.initialVelocity) / data.time, 'acceleration');
    if (solveFor === 'initialVelocity') data.initialVelocity = finiteResult(data.finalVelocity - data.acceleration * data.time, 'initial velocity');
    if (solveFor === 'finalVelocity') data.finalVelocity = finiteResult(data.initialVelocity + data.acceleration * data.time, 'final velocity');
    if (solveFor === 'time') {
      if (data.acceleration === 0) fail('Acceleration must be nonzero to solve for time.');
      data.time = finiteResult((data.finalVelocity - data.initialVelocity) / data.acceleration, 'time');
      if (data.time <= 0) fail('The entered values do not produce a positive time.');
    }
    return report('Acceleration result', [
      ['Initial velocity', fmt(data.initialVelocity / velocityFactor) + ' ' + velocityUnit],
      ['Final velocity', fmt(data.finalVelocity / velocityFactor) + ' ' + velocityUnit],
      ['Acceleration', fmt(data.acceleration / accelerationFactor) + ' ' + accelerationUnit],
      ['Time', fmt(data.time) + ' s'],
      ['Solved value', solveFor]
    ], [
      'Formula: acceleration = (final velocity - initial velocity) / time.',
      'Assumption: acceleration is constant; signed velocities and accelerations are allowed.'
    ]);
  });

  register('force-weight-calculator', function (values) {
    const mode = requiredChoice(values.mode, 'calculation mode', ['force', 'weight']);
    const choices = mode === 'force' ? ['force', 'mass', 'acceleration'] : ['weight', 'mass', 'gravity'];
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', choices);
    const data = {};
    if (solveFor !== 'mass') data.mass = requiredNumber(values.mass, 'mass', { positive: true });
    if (mode === 'force') {
      if (solveFor !== 'force') data.force = requiredNumber(values.force, 'force', { nonNegative: true });
      if (solveFor !== 'acceleration') data.acceleration = requiredNumber(values.acceleration, 'acceleration', { nonNegative: true });
      if (solveFor === 'force') data.force = finiteResult(data.mass * data.acceleration, 'force');
      if (solveFor === 'mass') {
        if (data.acceleration <= 0) fail('Acceleration must be greater than zero to solve for mass.');
        data.mass = finiteResult(data.force / data.acceleration, 'mass');
        if (data.mass <= 0) fail('The entered values do not produce a positive mass.');
      }
      if (solveFor === 'acceleration') data.acceleration = finiteResult(data.force / data.mass, 'acceleration');
    } else {
      if (solveFor !== 'weight') data.weight = requiredNumber(values.weight, 'weight', { nonNegative: true });
      if (solveFor !== 'gravity') data.gravity = requiredNumber(values.gravity, 'gravity', { positive: true });
      if (solveFor === 'weight') data.weight = finiteResult(data.mass * data.gravity, 'weight');
      if (solveFor === 'mass') {
        data.mass = finiteResult(data.weight / data.gravity, 'mass');
        if (data.mass <= 0) fail('The entered values do not produce a positive mass.');
      }
      if (solveFor === 'gravity') {
        data.gravity = finiteResult(data.weight / data.mass, 'gravity');
        if (data.gravity <= 0) fail('The entered values do not produce a positive gravity.');
      }
    }
    const rows = [
      ['Mode', mode],
      ['Mass', fmt(data.mass) + ' kg'],
      ['Solved value', solveFor]
    ];
    if (mode === 'force') {
      rows.splice(2, 0, ['Force', fmt(data.force) + ' N'], ['Acceleration', fmt(data.acceleration) + ' m/s2']);
    } else {
      rows.splice(2, 0, ['Weight', fmt(data.weight) + ' N'], ['Gravity', fmt(data.gravity) + ' m/s2']);
    }
    return report('Force and weight result', rows, [
      mode === 'force' ? 'Formula: force = mass x acceleration.' : 'Formula: weight = mass x gravity.',
      'Assumption: mass and gravity are positive; force, weight and acceleration magnitudes are nonnegative.'
    ]);
  });

  register('work-power-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['work', 'power', 'time']);
    const data = {};
    if (solveFor === 'work') {
      data.force = requiredNumber(values.force, 'force');
      data.distance = requiredNumber(values.distance, 'distance', { positive: true });
      data.work = finiteResult(data.force * data.distance, 'work');
    } else if (solveFor === 'power') {
      data.work = requiredNumber(values.work, 'work');
      data.time = requiredNumber(values.time, 'time', { positive: true });
      data.power = finiteResult(data.work / data.time, 'power');
    } else {
      data.work = requiredNumber(values.work, 'work');
      data.power = requiredNumber(values.power, 'power');
      if (data.power === 0) fail('Power must be nonzero to solve for time.');
      data.time = finiteResult(data.work / data.power, 'time');
      if (data.time <= 0) fail('The entered values do not produce a positive time.');
    }
    const rows = [['Solved value', solveFor]];
    if (data.force != null) rows.push(['Force', fmt(data.force) + ' N']);
    if (data.distance != null) rows.push(['Distance', fmt(data.distance) + ' m']);
    if (data.work != null) rows.push(['Work', fmt(data.work) + ' J']);
    if (data.power != null) rows.push(['Power', fmt(data.power) + ' W']);
    if (data.time != null) rows.push(['Time', fmt(data.time) + ' s']);
    return report('Work and power result', rows, [
      'Formula: work = force x distance; power = work / time.',
      'Assumption: distance and time are positive; signed force, work and power follow the chosen direction.'
    ]);
  });

  register('momentum-impulse-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['momentum', 'impulse']);
    const data = {};
    const rows = [['Solved value', solveFor]];
    if (solveFor === 'momentum') {
      data.mass = requiredNumber(values.mass, 'mass', { positive: true });
      data.velocity = requiredNumber(values.velocity, 'velocity');
      data.momentum = finiteResult(data.mass * data.velocity, 'momentum');
      rows.push(['Mass', fmt(data.mass) + ' kg'], ['Velocity', fmt(data.velocity) + ' m/s'], ['Momentum', fmt(data.momentum) + ' kg m/s']);
    } else {
      const method = requiredChoice(values.impulseMethod, 'impulse method', ['force', 'momentumChange']);
      rows.push(['Impulse method', method]);
      if (method === 'force') {
        data.force = requiredNumber(values.force, 'force');
        data.time = requiredNumber(values.time, 'time', { positive: true });
        data.impulse = finiteResult(data.force * data.time, 'impulse');
        rows.push(['Force', fmt(data.force) + ' N'], ['Time', fmt(data.time) + ' s']);
      } else {
        data.mass = requiredNumber(values.mass, 'mass', { positive: true });
        data.initialVelocity = requiredNumber(values.initialVelocity, 'initial velocity');
        data.finalVelocity = requiredNumber(values.finalVelocity, 'final velocity');
        data.impulse = finiteResult(data.mass * (data.finalVelocity - data.initialVelocity), 'impulse');
        rows.push(['Mass', fmt(data.mass) + ' kg'], ['Initial velocity', fmt(data.initialVelocity) + ' m/s'], ['Final velocity', fmt(data.finalVelocity) + ' m/s']);
      }
      rows.push(['Impulse', fmt(data.impulse) + ' N s']);
    }
    return report('Momentum and impulse result', rows, [
      'Formula: momentum = mass x velocity; impulse = force x time = mass x change in velocity.',
      'Assumption: mass and elapsed time are positive; signed velocity and force directions are allowed.'
    ]);
  });

  register('kinetic-potential-energy-calculator', function (values) {
    const mode = requiredChoice(values.mode, 'energy mode', ['kinetic', 'gravitational', 'elastic']);
    const rows = [['Energy type', mode]];
    let energy;
    if (mode === 'kinetic') {
      const mass = requiredNumber(values.mass, 'mass', { positive: true });
      const velocity = requiredNumber(values.velocity, 'velocity');
      energy = finiteResult(scaledProduct([0.5, mass, velocity, velocity], 'kinetic energy'), 'kinetic energy');
      rows.push(['Mass', fmt(mass) + ' kg'], ['Velocity', fmt(velocity) + ' m/s'], ['Kinetic energy', fmt(energy) + ' J']);
    } else if (mode === 'gravitational') {
      const mass = requiredNumber(values.mass, 'mass', { positive: true });
      const gravity = requiredNumber(values.gravity, 'gravity', { positive: true });
      const height = requiredNumber(values.height, 'height');
      const referenceHeight = requiredNumber(values.referenceHeight, 'reference height');
      const heightChange = finiteResult(height - referenceHeight, 'height change');
      energy = scaledProduct([mass, gravity, heightChange], 'gravitational potential energy');
      rows.push(['Mass', fmt(mass) + ' kg'], ['Gravity', fmt(gravity) + ' m/s2'], ['Height change', fmt(heightChange) + ' m'], ['Gravitational potential energy', fmt(energy) + ' J']);
    } else {
      const springConstant = requiredNumber(values.springConstant, 'spring constant', { positive: true });
      const displacement = requiredNumber(values.displacement, 'displacement');
      energy = scaledProduct([0.5, springConstant, displacement, displacement], 'elastic potential energy');
      rows.push(['Spring constant', fmt(springConstant) + ' N/m'], ['Displacement', fmt(displacement) + ' m'], ['Elastic potential energy', fmt(energy) + ' J']);
    }
    rows.push(['Energy', fmt(energy) + ' J']);
    return report('Mechanical energy result', rows, [
      mode === 'kinetic' ? 'Formula: kinetic energy = 0.5 x mass x velocity^2.' : (mode === 'gravitational' ? 'Formula: gravitational potential energy = mass x gravity x (height - reference height).' : 'Formula: elastic potential energy = 0.5 x spring constant x displacement^2.'),
      'Assumption: relevant masses, gravity and spring constants are positive; signed displacement and height change are allowed.'
    ]);
  });

  register('free-fall-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['time', 'velocity', 'distance']);
    const gravity = requiredNumber(values.gravity, 'gravity', { positive: true });
    const initialVelocity = requiredNumber(values.initialVelocity, 'initial velocity');
    const data = { gravity: gravity, initialVelocity: initialVelocity };
    if (solveFor === 'time') {
      data.distance = requiredNumber(values.height, 'height', { nonNegative: true });
      data.time = solveFreeFallTime(data.distance, gravity, initialVelocity);
    } else {
      data.time = requiredNumber(values.time, 'time', { positive: true });
      if (solveFor === 'velocity') data.velocity = finiteResult(initialVelocity + gravity * data.time, 'velocity');
      else data.distance = finiteResult(scaledProduct([initialVelocity, data.time], 'distance') + scaledProduct([0.5, gravity, data.time, data.time], 'distance'), 'distance');
    }
    const rows = [
      ['Gravity', fmt(gravity) + ' m/s2'],
      ['Initial velocity', fmt(initialVelocity) + ' m/s'],
      ['Solved value', solveFor]
    ];
    if (data.distance != null) rows.push(['Distance', fmt(data.distance) + ' m']);
    if (data.velocity != null) rows.push(['Velocity', fmt(data.velocity) + ' m/s']);
    if (data.time != null) rows.push(['Time', fmt(data.time) + ' s']);
    return report('Free-fall result', rows, [
      'Formula: distance = initial velocity x time + 0.5 x gravity x time^2; velocity = initial velocity + gravity x time.',
      'Assumption: downward is positive, gravity is positive, air resistance is ignored, and a negative initial velocity means upward motion.'
    ]);
  });

  register('centripetal-force-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['force', 'radius', 'speed', 'mass']);
    const data = {};
    if (solveFor !== 'mass') data.mass = requiredNumber(values.mass, 'mass', { positive: true });
    if (solveFor !== 'speed') data.speed = requiredNumber(values.speed, 'speed', { nonNegative: true });
    if (solveFor !== 'radius') data.radius = requiredNumber(values.radius, 'radius', { positive: true });
    if (solveFor !== 'force') data.force = requiredNumber(values.force, 'force', { nonNegative: true });
    if (solveFor === 'force') data.force = scaledRatio([data.mass, data.speed, data.speed], [data.radius], 'centripetal force');
    if (solveFor === 'radius') {
      if (data.speed <= 0 || data.force <= 0) fail('Positive speed and force are required to solve for radius.');
      data.radius = scaledRatio([data.mass, data.speed, data.speed], [data.force], 'radius');
    }
    if (solveFor === 'speed') data.speed = finiteResult(Math.sqrt(data.force) * Math.sqrt(data.radius) / Math.sqrt(data.mass), 'speed');
    if (solveFor === 'mass') {
      if (data.speed <= 0 || data.force <= 0) fail('Positive speed and force are required to solve for mass.');
      data.mass = scaledRatio([data.force, data.radius], [data.speed, data.speed], 'mass');
    }
    return report('Centripetal force result', [
      ['Force', fmt(data.force) + ' N'],
      ['Mass', fmt(data.mass) + ' kg'],
      ['Speed', fmt(data.speed) + ' m/s'],
      ['Radius', fmt(data.radius) + ' m'],
      ['Solved value', solveFor]
    ], [
      'Formula: centripetal force = mass x speed^2 / radius.',
      'Assumption: motion is circular; mass and radius are positive, speed is nonnegative, and force is nonnegative.'
    ]);
  });

  register('pendulum-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['period', 'length', 'gravity']);
    const data = {};
    if (solveFor !== 'length') data.length = requiredNumber(values.length, 'length', { positive: true });
    if (solveFor !== 'gravity') data.gravity = requiredNumber(values.gravity, 'gravity', { positive: true });
    if (solveFor !== 'period') data.period = requiredNumber(values.period, 'period', { positive: true });
    if (solveFor === 'period') data.period = finiteResult(2 * Math.PI * Math.sqrt(data.length) / Math.sqrt(data.gravity), 'period');
    if (solveFor === 'length') data.length = scaledRatio([data.gravity, data.period, data.period], [4 * Math.PI * Math.PI], 'length');
    if (solveFor === 'gravity') data.gravity = scaledRatio([4 * Math.PI * Math.PI, data.length], [data.period, data.period], 'gravity');
    return report('Simple pendulum result', [
      ['Period', fmt(data.period) + ' s'],
      ['Length', fmt(data.length) + ' m'],
      ['Gravity', fmt(data.gravity) + ' m/s2'],
      ['Solved value', solveFor]
    ], [
      'Formula: period = 2 pi x square root of (length / gravity).',
      'Assumption: a simple small-angle pendulum with negligible air resistance; length, gravity and period are positive.'
    ]);
  });

  register('mechanical-advantage-calculator', function (values) {
    const mode = requiredChoice(values.mode, 'machine mode', ['general', 'lever', 'inclinedPlane', 'pulley']);
    const rows = [['Machine mode', mode]];
    let advantage;
    if (mode === 'general') {
      const effort = requiredNumber(values.effort, 'effort', { positive: true });
      const load = requiredNumber(values.load, 'load', { positive: true });
      advantage = finiteResult(load / effort, 'mechanical advantage');
      rows.push(['Effort', fmt(effort) + ' N'], ['Load', fmt(load) + ' N']);
    } else if (mode === 'lever') {
      const effortArm = requiredNumber(values.effortArm, 'effort arm', { positive: true });
      const loadArm = requiredNumber(values.loadArm, 'load arm', { positive: true });
      advantage = finiteResult(effortArm / loadArm, 'mechanical advantage');
      rows.push(['Effort arm', fmt(effortArm) + ' m'], ['Load arm', fmt(loadArm) + ' m']);
    } else if (mode === 'inclinedPlane') {
      const slopeLength = requiredNumber(values.slopeLength, 'slope length', { positive: true });
      const height = requiredNumber(values.height, 'height', { positive: true });
      if (height > slopeLength) fail('Height cannot be greater than slope length.');
      advantage = finiteResult(slopeLength / height, 'mechanical advantage');
      rows.push(['Slope length', fmt(slopeLength) + ' m'], ['Height', fmt(height) + ' m']);
    } else {
      const supportingStrands = requiredNumber(values.supportingStrands, 'supporting strands', { positive: true });
      if (!Number.isInteger(supportingStrands)) fail('Supporting strands must be a positive whole number.');
      advantage = supportingStrands;
      rows.push(['Supporting strands', fmt(supportingStrands)]);
    }
    rows.push(['Mechanical advantage', fmt(advantage)]);
    return report('Mechanical advantage result', rows, [
      mode === 'general' ? 'Formula: mechanical advantage = load / effort.' : (mode === 'lever' ? 'Formula: mechanical advantage = effort arm / load arm.' : (mode === 'inclinedPlane' ? 'Formula: ideal mechanical advantage = slope length / height.' : 'Formula: ideal mechanical advantage = number of supporting rope strands.')),
      'Assumption: an ideal frictionless machine; all required physical values are positive.'
    ]);
  });

  register('density-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['density', 'mass', 'volume']);
    const data = {};
    if (solveFor !== 'mass') data.mass = requiredNumber(values.mass, 'mass', { nonNegative: true });
    if (solveFor !== 'volume') data.volume = requiredNumber(values.volume, 'volume', { positive: true });
    if (solveFor !== 'density') data.density = requiredNumber(values.density, 'density', { positive: true });
    if (solveFor === 'density') {
      data.density = finiteResult(data.mass / data.volume, 'density');
      if (data.density <= 0) fail('The entered values do not produce a positive density.');
    }
    if (solveFor === 'mass') data.mass = finiteResult(data.density * data.volume, 'mass');
    if (solveFor === 'volume') {
      data.volume = finiteResult(data.mass / data.density, 'volume');
      if (data.volume <= 0) fail('The entered values do not produce a positive volume.');
    }
    return report('Density result', [
      ['Density', fmt(data.density) + ' kg/m3'],
      ['Mass', fmt(data.mass) + ' kg'],
      ['Volume', fmt(data.volume) + ' m3'],
      ['Solved value', solveFor]
    ], [
      'Formula: density = mass / volume.',
      'Assumption: mass is nonnegative; volume and density are positive.'
    ]);
  });

  register('hydrostatic-pressure-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['pressure', 'depth', 'density', 'gravity']);
    const data = {};
    if (solveFor !== 'pressure') data.pressure = requiredNumber(values.pressure, 'pressure', { nonNegative: true });
    if (solveFor !== 'depth') data.depth = requiredNumber(values.depth, 'depth', { positive: true });
    if (solveFor !== 'density') data.density = requiredNumber(values.density, 'density', { positive: true });
    if (solveFor !== 'gravity') data.gravity = requiredNumber(values.gravity, 'gravity', { positive: true });
    if (solveFor === 'pressure') data.pressure = scaledProduct([data.density, data.gravity, data.depth], 'pressure');
    if (solveFor === 'depth') {
      data.depth = scaledRatio([data.pressure], [data.density, data.gravity], 'depth');
      if (data.depth <= 0) fail('The entered values do not produce a positive depth.');
    }
    if (solveFor === 'density') {
      data.density = scaledRatio([data.pressure], [data.gravity, data.depth], 'density');
      if (data.density <= 0) fail('The entered values do not produce a positive density.');
    }
    if (solveFor === 'gravity') {
      data.gravity = scaledRatio([data.pressure], [data.density, data.depth], 'gravity');
      if (data.gravity <= 0) fail('The entered values do not produce a positive gravity.');
    }
    return report('Hydrostatic pressure result', [
      ['Pressure', fmt(data.pressure) + ' Pa'],
      ['Depth', fmt(data.depth) + ' m'],
      ['Density', fmt(data.density) + ' kg/m3'],
      ['Gravity', fmt(data.gravity) + ' m/s2'],
      ['Solved value', solveFor]
    ], [
      'Formula: gauge pressure = density x gravity x depth.',
      'Assumption: a static fluid of constant density; pressure is nonnegative and depth, density and gravity are positive.'
    ]);
  });

  register('buoyancy-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['force', 'volume', 'density']);
    const data = {};
    if (solveFor !== 'force') data.force = requiredNumber(values.force, 'buoyant force', { nonNegative: true });
    if (solveFor !== 'volume') data.volume = requiredNumber(values.volume, 'volume', { positive: true });
    if (solveFor !== 'density') data.density = requiredNumber(values.density, 'density', { positive: true });
    data.gravity = requiredNumber(values.gravity, 'gravity', { positive: true });
    if (solveFor === 'force') data.force = scaledProduct([data.density, data.gravity, data.volume], 'buoyant force');
    if (solveFor === 'volume') {
      data.volume = scaledRatio([data.force], [data.density, data.gravity], 'volume');
      if (data.volume <= 0) fail('The entered values do not produce a positive volume.');
    }
    if (solveFor === 'density') {
      data.density = scaledRatio([data.force], [data.gravity, data.volume], 'density');
      if (data.density <= 0) fail('The entered values do not produce a positive density.');
    }
    return report('Buoyancy result', [
      ['Buoyant force', fmt(data.force) + ' N'],
      ['Volume', fmt(data.volume) + ' m3'],
      ['Density', fmt(data.density) + ' kg/m3'],
      ['Gravity', fmt(data.gravity) + ' m/s2'],
      ['Solved value', solveFor]
    ], [
      'Formula: buoyant force = fluid density x gravity x displaced volume.',
      'Assumption: the object is fully submerged in a static fluid; force is nonnegative and volume, density and gravity are positive.'
    ]);
  });

  register('ohms-law-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['voltage', 'current', 'resistance', 'power']);
    const data = {};
    if (solveFor !== 'voltage') data.voltage = requiredNumber(values.voltage, 'voltage', { nonNegative: true });
    if (solveFor !== 'current') data.current = requiredNumber(values.current, 'current', { nonNegative: true });
    if (solveFor === 'voltage' || solveFor === 'current') data.resistance = requiredNumber(values.resistance, 'resistance', { positive: true });
    if (solveFor === 'voltage') data.voltage = finiteResult(data.current * data.resistance, 'voltage');
    if (solveFor === 'current') data.current = finiteResult(data.voltage / data.resistance, 'current');
    if (solveFor === 'resistance') {
      if (data.current <= 0) fail('Current must be greater than zero to solve for resistance.');
      data.resistance = finiteResult(data.voltage / data.current, 'resistance');
      if (data.resistance <= 0) fail('The entered values do not produce a positive resistance.');
    }
    data.power = finiteResult(data.voltage * data.current, 'power');
    return report('Ohm law result', [
      ['Voltage', fmt(data.voltage) + ' V'],
      ['Current', fmt(data.current) + ' A'],
      ['Resistance', data.resistance == null ? 'not required' : fmt(data.resistance) + ' ohm'],
      ['Power', fmt(data.power) + ' W'],
      ['Solved value', solveFor]
    ], [
      'Formula: voltage = current x resistance; power = voltage x current.',
      'Assumption: a DC resistive circuit; resistance is positive and voltage, current and power are nonnegative.'
    ]);
  });

  register('series-parallel-resistance-calculator', function (values) {
    const solveFor = requiredChoice(values.solveFor, 'value to solve for', ['equivalent', 'missing']);
    const mode = requiredChoice(values.mode, 'resistor mode', ['series', 'parallel']);
    const unit = requiredChoice(values.unit, 'resistance unit', Object.keys(resistanceFactors));
    const known = parseResistors(values.resistors);
    if (solveFor === 'missing' && known.length >= 100) fail('Use no more than 100 resistors in total, including the missing resistor.');
    const factor = resistanceFactors[unit];
    const knownOhms = known.map(function (resistor) {
      return finiteResult(resistor * factor, 'resistance in ohms');
    });
    const knownEquivalent = mode === 'series' ? seriesResistance(knownOhms) : parallelResistance(knownOhms);
    const rows = [
      ['Mode', mode],
      ['Known resistors', known.map(fmt).join(', ') + ' ' + unit],
      ['Known equivalent', fmt(knownEquivalent / factor) + ' ' + unit]
    ];
    if (solveFor === 'equivalent') {
      rows.push(['Equivalent resistance', fmt(knownEquivalent / factor) + ' ' + unit]);
    } else {
      const target = requiredNumber(values.target, 'target equivalent resistance', { positive: true });
      const targetOhms = finiteResult(target * factor, 'target resistance in ohms');
      let missing;
      if (mode === 'series') {
        missing = finiteResult(targetOhms - knownEquivalent, 'missing resistance');
        if (missing <= 0) fail('Series target resistance must be greater than the known resistor sum.');
      } else {
        const difference = finiteResult(knownEquivalent - targetOhms, 'parallel resistance difference');
        if (difference <= 0) fail('Parallel target resistance must be less than the known equivalent resistance.');
        missing = scaledRatio([targetOhms, knownEquivalent], [difference], 'missing resistance');
      }
      rows.push(['Target equivalent', fmt(target) + ' ' + unit], ['Missing resistance', fmt(missing / factor) + ' ' + unit], ['Total resistors', String(known.length + 1)]);
    }
    rows.push(['Solved value', solveFor]);
    return report('Series and parallel resistance result', rows, [
      mode === 'series' ? 'Formula: series resistance = sum of resistors; missing series resistance = target - known sum.' : 'Formula: parallel conductance = sum of 1/R; equivalent resistance = 1 / conductance; missing conductance = 1/target - known conductance.',
      'Assumption: ideal resistors; every resistance is positive and the list contains at most 100 resistors.'
    ]);
  });

  root.CT_PHYSICS_OPERATIONS = operations;
  root.CT_PHYSICS_INTERNAL = {
    fmt: fmt,
    requiredNumber: requiredNumber,
    optionalNumber: optionalNumber,
    requiredChoice: requiredChoice,
    convertLinear: convertLinear,
    temperatureToKelvin: temperatureToKelvin,
    temperatureFromKelvin: temperatureFromKelvin,
    convertTemperature: convertTemperature,
    seriesResistance: seriesResistance,
    parallelResistance: parallelResistance,
    parseResistors: parseResistors,
    solveFreeFallTime: solveFreeFallTime,
    constants: Object.assign({}, constants, { LBF_N: lbfN, SLUG_KG: slugKg, HORSEPOWER_W: horsepowerW }),
    unitFactors: unitFactors,
    resistanceFactors: resistanceFactors
  };

  if (typeof document === 'undefined') return;

  function initialise() {
    const configElement = document.getElementById('physicsConfig');
    if (!configElement) return;
    let config;
    try {
      config = JSON.parse(configElement.textContent);
    } catch (error) {
      return;
    }
    const operation = operations[config.operation];
    if (!operation) return;
    const runButton = document.getElementById('physicsRun');
    const resetButton = document.getElementById('physicsReset');
    const downloadButton = document.getElementById('physicsDownload');
    const copyButton = document.getElementById('physicsCopy');
    const textElement = document.getElementById('physicsText');
    const emptyElement = document.getElementById('physicsEmpty');
    const statusElement = document.getElementById('physicsStatus');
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

    function syncDependentOptions() {
      (config.fields || []).forEach(function (field) {
        if (!field.optionsBy) return;
        const selectElement = document.getElementById(field.id);
        const sourceElement = document.getElementById(field.optionsBy.field);
        if (!selectElement || !sourceElement) return;
        const options = field.optionsBy.values[sourceElement.value] || field.options || [];
        const current = selectElement.value;
        selectElement.replaceChildren(...options.map(function (option) {
          const element = document.createElement('option');
          element.value = option.value;
          element.textContent = option.label;
          return element;
        }));
        const values = options.map(function (option) { return option.value; });
        selectElement.value = values.includes(current) ? current : (values.includes(field.value) ? field.value : values[0]);
      });
    }

    function collect() {
      const values = {};
      (config.fields || []).forEach(function (field) {
        const element = document.getElementById(field.id);
        if (!element) return;
        if (field.type === 'checkbox') values[field.id] = element.checked;
        else if (field.type === 'number' || field.type === 'range') values[field.id] = element.value === '' ? '' : Number(element.value);
        else values[field.id] = element.value;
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
      syncDependentOptions();
      setResult('');
      if (textElement) textElement.textContent = config.placeholder || 'Enter the problem values to see a result.';
      setStatus('Ready', false);
    }

    (config.fields || []).forEach(function (field) {
      if (!field.optionsBy) return;
      const sourceElement = document.getElementById(field.optionsBy.field);
      if (sourceElement) sourceElement.addEventListener('change', syncDependentOptions);
    });
    syncDependentOptions();

    if (runButton) runButton.addEventListener('click', run);
    if (resetButton) resetButton.addEventListener('click', reset);
    if (downloadButton) {
      downloadButton.addEventListener('click', function () {
        if (currentText && root.CT && root.CT.downloadBlob) root.CT.downloadBlob(new Blob([currentText], { type: 'text/plain;charset=utf-8' }), config.operation + '.txt');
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
