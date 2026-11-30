import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const taxonomyPath = path.join(root, 'src/_data/taxonomy.json');
const taxonomy = JSON.parse(fs.readFileSync(taxonomyPath, 'utf8'));
if (!taxonomy.toolCategories.some((category) => category.name === 'Physics')) {
  const chemistryIndex = taxonomy.toolCategories.findIndex((category) => category.name === 'Chemistry');
  taxonomy.toolCategories.splice(chemistryIndex + 1, 0, {
    name: 'Physics',
    heading: 'Physics calculators',
    slug: 'physics-tools',
    icon: 'atom',
    description: 'Convert physical units and solve mechanics, fluids and electricity problems locally in your browser.'
  });
  fs.writeFileSync(taxonomyPath, JSON.stringify(taxonomy, null, 2) + '\n');
}

const text = (id, label, value = '', extra = {}) => ({ id, label, type: 'text', value, ...extra });
const num = (id, label, value, min = 0, max = 1e15, step = 'any', extra = {}) => ({ id, label, type: 'number', value, min, max, step, ...extra });
const optionList = (options) => options.map(([optionValue, optionLabel]) => ({ value: optionValue, label: optionLabel || optionValue }));
const select = (id, label, value, options, extra = {}) => ({
  id,
  label,
  type: 'select',
  value,
  options: optionList(options),
  ...extra
});
const converterFields = (value, fromUnit, toUnit, fromOptions, toOptions = fromOptions, extra = []) => [
  num('value', 'Value', value, -1e15, 1e15, 'any'),
  select('fromUnit', 'From unit', fromUnit, fromOptions),
  select('toUnit', 'To unit', toUnit, toOptions),
  ...extra
];

const lengthUnits = [['m', 'Metre (m)'], ['km', 'Kilometre (km)'], ['cm', 'Centimetre (cm)'], ['mm', 'Millimetre (mm)'], ['um', 'Micrometre (um)'], ['in', 'Inch (in)'], ['ft', 'Foot (ft)'], ['yd', 'Yard (yd)'], ['mi', 'Mile (mi)'], ['nmi', 'Nautical mile (nmi)']];
const massUnits = [['kg', 'Kilogram (kg)'], ['g', 'Gram (g)'], ['mg', 'Milligram (mg)'], ['t', 'Tonne (t)'], ['lb', 'Pound (lb)'], ['oz', 'Ounce (oz)'], ['slug', 'Slug']];
const weightUnits = [['N', 'Newton (N)'], ['kN', 'Kilonewton (kN)'], ['mN', 'Millinewton (mN)'], ['dyn', 'Dyne (dyn)'], ['lbf', 'Pound-force (lbf)'], ['kgf', 'Kilogram-force (kgf)']];
const areaUnits = [['m2', 'Square metre (m2)'], ['km2', 'Square kilometre (km2)'], ['cm2', 'Square centimetre (cm2)'], ['mm2', 'Square millimetre (mm2)'], ['in2', 'Square inch (in2)'], ['ft2', 'Square foot (ft2)'], ['yd2', 'Square yard (yd2)'], ['mi2', 'Square mile (mi2)'], ['ha', 'Hectare (ha)'], ['acre', 'Acre']];
const volumeUnits = [['m3', 'Cubic metre (m3)'], ['cm3', 'Cubic centimetre (cm3)'], ['mm3', 'Cubic millimetre (mm3)'], ['L', 'Litre (L)'], ['mL', 'Millilitre (mL)'], ['in3', 'Cubic inch (in3)'], ['ft3', 'Cubic foot (ft3)'], ['usGal', 'US gallon'], ['usQt', 'US quart'], ['usPt', 'US pint'], ['usFlOz', 'US fluid ounce'], ['impGal', 'Imperial gallon']];
const timeUnits = [['ns', 'Nanosecond (ns)'], ['us', 'Microsecond (us)'], ['ms', 'Millisecond (ms)'], ['s', 'Second (s)'], ['min', 'Minute (min)'], ['h', 'Hour (h)'], ['day', 'Day'], ['week', 'Week'], ['year', 'Julian year (365.25 days)']];
const speedUnits = [['mps', 'Metre/second (m/s)'], ['kmph', 'Kilometre/hour (km/h)'], ['mph', 'Mile/hour (mph)'], ['fps', 'Foot/second (ft/s)'], ['knot', 'Knot'], ['cmps', 'Centimetre/second (cm/s)']];
const accelerationUnits = [['mps2', 'Metre/second squared (m/s2)'], ['cmps2', 'Centimetre/second squared (cm/s2)'], ['fps2', 'Foot/second squared (ft/s2)'], ['g', 'Standard gravity (g)']];
const temperatureUnits = [['C', 'Celsius (C)'], ['F', 'Fahrenheit (F)'], ['K', 'Kelvin (K)'], ['R', 'Rankine (R)']];
const pressureUnits = [['Pa', 'Pascal (Pa)'], ['kPa', 'Kilopascal (kPa)'], ['MPa', 'Megapascal (MPa)'], ['bar', 'Bar'], ['mbar', 'Millibar (mbar)'], ['atm', 'Standard atmosphere (atm)'], ['mmHg', 'Millimetre of mercury (mmHg)'], ['Torr', 'Torr'], ['psi', 'Pound/square inch (psi)'], ['inHg', 'Inch of mercury (inHg)']];
const forceUnits = [['N', 'Newton (N)'], ['kN', 'Kilonewton (kN)'], ['mN', 'Millinewton (mN)'], ['dyn', 'Dyne (dyn)'], ['lbf', 'Pound-force (lbf)'], ['kgf', 'Kilogram-force (kgf)']];
const energyUnits = [['J', 'Joule (J)'], ['kJ', 'Kilojoule (kJ)'], ['MJ', 'Megajoule (MJ)'], ['cal', 'Calorie (cal)'], ['kcal', 'Kilocalorie (kcal)'], ['eV', 'Electronvolt (eV)'], ['Wh', 'Watt-hour (Wh)'], ['kWh', 'Kilowatt-hour (kWh)'], ['BTU', 'British thermal unit (BTU)'], ['erg', 'Erg']];
const powerUnits = [['W', 'Watt (W)'], ['kW', 'Kilowatt (kW)'], ['MW', 'Megawatt (MW)'], ['hp', 'Mechanical horsepower (hp)'], ['btuPerH', 'BTU/hour'], ['calPerS', 'Calorie/second (cal/s)']];
const densityUnits = [['kgm3', 'Kilogram/cubic metre (kg/m3)'], ['gcm3', 'Gram/cubic centimetre (g/cm3)'], ['kgL', 'Kilogram/litre (kg/L)'], ['lbmft3', 'Pound/cubic foot (lb/ft3)'], ['lbin3', 'Pound/cubic inch (lb/in3)'], ['SG', 'Specific gravity (dimensionless)']];
const torqueUnits = [['Nm', 'Newton metre (N m)'], ['kNm', 'Kilonewton metre (kN m)'], ['Ncm', 'Newton centimetre (N cm)'], ['mNm', 'Millinewton metre (mN m)'], ['lbfFt', 'Pound-force foot (lbf ft)'], ['lbfIn', 'Pound-force inch (lbf in)'], ['kgfm', 'Kilogram-force metre (kgf m)']];
const frequencyUnits = [['Hz', 'Hertz (Hz)'], ['kHz', 'Kilohertz (kHz)'], ['MHz', 'Megahertz (MHz)'], ['rpm', 'Revolutions/minute (rpm)'], ['radps', 'Radian/second (rad/s)'], ['degps', 'Degree/second (deg/s)']];
const velocityUnits = [['mps', 'm/s'], ['kmph', 'km/h'], ['mph', 'mph'], ['fps', 'ft/s']];
const distanceUnits = [['m', 'm'], ['km', 'km'], ['mi', 'mi'], ['ft', 'ft']];
const durationUnits = [['s', 's'], ['min', 'min'], ['h', 'h']];

const tools = [
  {
    slug: 'length-distance-converter',
    name: 'Length & Distance Converter',
    metaTitle: 'Length Converter - Distance Units Online',
    desc: 'Convert length and distance between metric and imperial units, from millimetres and inches to miles and nautical miles.',
    primaryKeyword: 'length converter',
    relatedTerms: ['distance conversion', 'metric to imperial', 'nautical mile'],
    fields: converterFields(1, 'mi', 'km', lengthUnits),
    actionLabel: 'Convert length',
    outputTitle: 'Converted length',
    outputNote: 'Uses exact international inch, foot, yard, mile and nautical-mile definitions.',
    relatedSlugs: ['area-converter', 'volume-capacity-converter', 'speed-velocity-converter']
  },
  {
    slug: 'mass-weight-converter',
    name: 'Mass & Weight Converter',
    metaTitle: 'Mass and Weight Converter - kg lb N lbf',
    desc: 'Convert mass or weight units, including kilograms, pounds, slugs, newtons and pound-force, with optional gravity for cross-conversion.',
    primaryKeyword: 'mass and weight converter',
    relatedTerms: ['kilograms to pounds', 'newton to pound force', 'mass conversion'],
    fields: converterFields(1, 'lb', 'kg', [...massUnits, ...weightUnits], [...massUnits, ...weightUnits], [
      num('gravity', 'Gravity for mass/weight conversion (m/s2)', 9.80665, 1e-9, 1e6, 'any', { help: 'Used only when converting between mass and weight. Standard Earth gravity is 9.80665 m/s2.' })
    ]),
    actionLabel: 'Convert mass or weight',
    outputTitle: 'Converted quantity',
    outputNote: 'Mass and weight are different quantities; cross-conversion uses the gravity you provide.',
    relatedSlugs: ['force-converter', 'density-calculator', 'force-weight-calculator']
  },
  {
    slug: 'area-converter',
    name: 'Area Converter',
    metaTitle: 'Area Converter - Square Units and Acres',
    desc: 'Convert area between square metric and imperial units, hectares, acres and square miles with exact conversion factors.',
    primaryKeyword: 'area converter',
    relatedTerms: ['square feet to square metres', 'acre conversion', 'hectare converter'],
    fields: converterFields(1, 'acre', 'm2', areaUnits),
    actionLabel: 'Convert area',
    outputTitle: 'Converted area',
    outputNote: 'Square-unit conversions use the square of the corresponding exact length conversion.',
    relatedSlugs: ['length-distance-converter', 'volume-capacity-converter', 'density-calculator']
  },
  {
    slug: 'volume-capacity-converter',
    name: 'Volume & Capacity Converter',
    metaTitle: 'Volume Converter - Litres Gallons Cubic Units',
    desc: 'Convert volume and capacity between litres, cubic units, US gallons, quarts, pints, fluid ounces and imperial gallons.',
    primaryKeyword: 'volume converter',
    relatedTerms: ['litres to gallons', 'cubic feet conversion', 'US and imperial units'],
    fields: converterFields(1, 'usGal', 'L', volumeUnits),
    actionLabel: 'Convert volume',
    outputTitle: 'Converted volume',
    outputNote: 'US and imperial gallon, quart, pint and fluid-ounce definitions are kept separate.',
    relatedSlugs: ['area-converter', 'density-calculator', 'buoyancy-calculator']
  },
  {
    slug: 'time-duration-converter',
    name: 'Time & Duration Converter',
    metaTitle: 'Time Converter - Seconds Hours Days Years',
    desc: 'Convert time durations between nanoseconds, seconds, minutes, hours, days, weeks and Julian years.',
    primaryKeyword: 'time duration converter',
    relatedTerms: ['seconds to hours', 'milliseconds conversion', 'days to years'],
    fields: converterFields(2, 'h', 'min', timeUnits),
    actionLabel: 'Convert duration',
    outputTitle: 'Converted duration',
    outputNote: 'A year is defined as a Julian year of exactly 365.25 days.',
    relatedSlugs: ['speed-distance-time-calculator', 'frequency-angular-velocity-converter', 'acceleration-calculator']
  },
  {
    slug: 'speed-velocity-converter',
    name: 'Speed & Velocity Converter',
    metaTitle: 'Speed Converter - mph km/h m/s Knots',
    desc: 'Convert speed between metres per second, kilometres per hour, miles per hour, feet per second, knots and centimetres per second.',
    primaryKeyword: 'speed converter',
    relatedTerms: ['mph to km/h', 'm/s converter', 'knots conversion'],
    fields: converterFields(60, 'mph', 'kmph', speedUnits),
    actionLabel: 'Convert speed',
    outputTitle: 'Converted speed',
    outputNote: 'Converts speed magnitude; direction is not represented.',
    relatedSlugs: ['length-distance-converter', 'speed-distance-time-calculator', 'acceleration-calculator']
  },
  {
    slug: 'acceleration-converter',
    name: 'Acceleration Converter',
    metaTitle: 'Acceleration Converter - m/s2 ft/s2 g',
    desc: 'Convert acceleration between metres per second squared, centimetres, feet and standard gravity units.',
    primaryKeyword: 'acceleration converter',
    relatedTerms: ['m/s2 converter', 'g force conversion', 'ft/s2 conversion'],
    fields: converterFields(1, 'g', 'mps2', accelerationUnits),
    actionLabel: 'Convert acceleration',
    outputTitle: 'Converted acceleration',
    outputNote: 'One standard gravity is exactly 9.80665 m/s2.',
    relatedSlugs: ['acceleration-calculator', 'free-fall-calculator', 'centripetal-force-calculator']
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    metaTitle: 'Temperature Converter - Celsius Fahrenheit Kelvin',
    desc: 'Convert temperature between Celsius, Fahrenheit, Kelvin and Rankine while rejecting values below absolute zero.',
    primaryKeyword: 'temperature converter',
    relatedTerms: ['Celsius to Fahrenheit', 'Kelvin conversion', 'absolute zero'],
    fields: converterFields(32, 'F', 'C', temperatureUnits),
    actionLabel: 'Convert temperature',
    outputTitle: 'Converted temperature',
    outputNote: 'Temperature scales use offset conversions and cannot fall below absolute zero.',
    relatedSlugs: ['pressure-converter', 'energy-work-heat-converter', 'hydrostatic-pressure-calculator']
  },
  {
    slug: 'pressure-converter',
    name: 'Pressure Converter',
    metaTitle: 'Pressure Converter - Pa bar atm psi mmHg',
    desc: 'Convert pressure between pascals, bar, atmospheres, psi, millimetres of mercury, torr and inches of mercury.',
    primaryKeyword: 'pressure converter',
    relatedTerms: ['psi to bar', 'atm to Pa', 'mmHg conversion'],
    fields: converterFields(1, 'atm', 'kPa', pressureUnits),
    actionLabel: 'Convert pressure',
    outputTitle: 'Converted pressure',
    outputNote: 'Uses standard atmospheric pressure and conventional mmHg, torr and inHg definitions.',
    relatedSlugs: ['force-converter', 'hydrostatic-pressure-calculator', 'buoyancy-calculator']
  },
  {
    slug: 'force-converter',
    name: 'Force Converter',
    metaTitle: 'Force Converter - Newton lbf kgf dyne',
    desc: 'Convert force between newtons, kilonewtons, pound-force, kilogram-force, millinewtons and dynes.',
    primaryKeyword: 'force converter',
    relatedTerms: ['newton to lbf', 'kgf conversion', 'dyne converter'],
    fields: converterFields(1, 'lbf', 'N', forceUnits),
    actionLabel: 'Convert force',
    outputTitle: 'Converted force',
    outputNote: 'Kilogram-force and pound-force use standard gravity.',
    relatedSlugs: ['mass-weight-converter', 'force-weight-calculator', 'work-power-calculator']
  },
  {
    slug: 'energy-work-heat-converter',
    name: 'Energy, Work & Heat Converter',
    metaTitle: 'Energy Converter - J kWh cal eV BTU',
    desc: 'Convert energy, work and heat between joules, calories, kilowatt-hours, electronvolts, BTU, ergs and larger metric units.',
    primaryKeyword: 'energy converter',
    relatedTerms: ['joules to kWh', 'calorie conversion', 'eV to joules'],
    fields: converterFields(1, 'kWh', 'MJ', energyUnits),
    actionLabel: 'Convert energy',
    outputTitle: 'Converted energy',
    outputNote: 'Calories use the thermochemical definition; electronvolts use the exact SI conversion.',
    relatedSlugs: ['power-converter', 'work-power-calculator', 'kinetic-potential-energy-calculator']
  },
  {
    slug: 'power-converter',
    name: 'Power Converter',
    metaTitle: 'Power Converter - W kW hp BTU per Hour',
    desc: 'Convert power between watts, kilowatts, megawatts, mechanical horsepower, BTU per hour and calories per second.',
    primaryKeyword: 'power converter',
    relatedTerms: ['kilowatts to horsepower', 'watt conversion', 'BTU per hour'],
    fields: converterFields(1, 'hp', 'W', powerUnits),
    actionLabel: 'Convert power',
    outputTitle: 'Converted power',
    outputNote: 'Horsepower means mechanical horsepower; power is energy transferred per unit time.',
    relatedSlugs: ['energy-work-heat-converter', 'work-power-calculator', 'ohms-law-calculator']
  },
  {
    slug: 'density-specific-gravity-converter',
    name: 'Density & Specific Gravity Converter',
    metaTitle: 'Density Converter - kg/m3 g/cm3 Specific Gravity',
    desc: 'Convert density between common metric and imperial units or convert specific gravity using a reference density.',
    primaryKeyword: 'density converter',
    relatedTerms: ['g/cm3 to kg/m3', 'specific gravity', 'lb/ft3 conversion'],
    fields: converterFields(1, 'gcm3', 'kgm3', densityUnits, densityUnits, [
      num('referenceDensity', 'Reference density for specific gravity (kg/m3)', 1000, 1e-12, 1e15, 'any', { help: 'Used only for specific gravity. Water at 4 C is approximately 1000 kg/m3.' })
    ]),
    actionLabel: 'Convert density',
    outputTitle: 'Converted density',
    outputNote: 'Specific gravity is dimensionless and needs a reference density when converted to or from density.',
    relatedSlugs: ['density-calculator', 'mass-weight-converter', 'buoyancy-calculator']
  },
  {
    slug: 'torque-converter',
    name: 'Torque Converter',
    metaTitle: 'Torque Converter - N m lbf ft kgf m',
    desc: 'Convert torque between newton metres, pound-force feet, pound-force inches, kilogram-force metres and metric multiples.',
    primaryKeyword: 'torque converter',
    relatedTerms: ['Nm to lbf ft', 'torque units', 'kgf m conversion'],
    fields: converterFields(1, 'lbfFt', 'Nm', torqueUnits),
    actionLabel: 'Convert torque',
    outputTitle: 'Converted torque',
    outputNote: 'Torque is force multiplied by perpendicular lever-arm distance.',
    relatedSlugs: ['force-converter', 'mechanical-advantage-calculator', 'length-distance-converter']
  },
  {
    slug: 'frequency-angular-velocity-converter',
    name: 'Frequency & Angular Velocity Converter',
    metaTitle: 'Frequency Converter - Hz rpm rad/s deg/s',
    desc: 'Convert frequency and angular velocity between hertz, kilohertz, megahertz, rpm, radians per second and degrees per second.',
    primaryKeyword: 'frequency converter',
    relatedTerms: ['Hz to rpm', 'angular velocity', 'rad/s conversion'],
    fields: converterFields(60, 'rpm', 'Hz', frequencyUnits),
    actionLabel: 'Convert frequency',
    outputTitle: 'Converted frequency',
    outputNote: 'One revolution is 2 pi radians and one hertz is one cycle per second.',
    relatedSlugs: ['time-duration-converter', 'pendulum-calculator', 'speed-velocity-converter']
  },
  {
    slug: 'speed-distance-time-calculator',
    name: 'Speed, Distance & Time Calculator',
    metaTitle: 'Speed Distance Time Calculator - v = d / t',
    desc: 'Find speed, distance or time from the other two values with metric and imperial unit selections.',
    primaryKeyword: 'speed distance time calculator',
    relatedTerms: ['distance time speed', 'average speed', 'travel time'],
    fields: [
      select('solveFor', 'Solve for', 'speed', [['speed', 'Speed'], ['distance', 'Distance'], ['time', 'Time']]),
      num('distance', 'Distance', 100),
      select('distanceUnit', 'Distance unit', 'm', distanceUnits),
      num('time', 'Time', 20, 1e-12),
      select('timeUnit', 'Time unit', 's', durationUnits),
      num('speed', 'Speed', 5),
      select('speedUnit', 'Speed unit', 'mps', velocityUnits)
    ],
    actionLabel: 'Calculate motion',
    outputTitle: 'Motion result',
    outputNote: 'Uses average speed = distance / time; only fields needed by the selected solve mode are read.',
    relatedSlugs: ['speed-velocity-converter', 'acceleration-calculator', 'free-fall-calculator']
  },
  {
    slug: 'acceleration-calculator',
    name: 'Acceleration Calculator',
    metaTitle: 'Acceleration Calculator - a = change in v / t',
    desc: 'Calculate acceleration, initial velocity, final velocity or time from the change in velocity over a time interval.',
    primaryKeyword: 'acceleration calculator',
    relatedTerms: ['change in velocity', 'kinematics', 'final velocity'],
    fields: [
      select('solveFor', 'Solve for', 'acceleration', [['acceleration', 'Acceleration'], ['initialVelocity', 'Initial velocity'], ['finalVelocity', 'Final velocity'], ['time', 'Time']]),
      num('initialVelocity', 'Initial velocity', 0, -1e15),
      num('finalVelocity', 'Final velocity', 10, -1e15),
      select('velocityUnit', 'Velocity unit', 'mps', velocityUnits),
      num('time', 'Time (s)', 2, 1e-12),
      num('acceleration', 'Acceleration', 5, -1e15),
      select('accelerationUnit', 'Acceleration unit', 'mps2', accelerationUnits)
    ],
    actionLabel: 'Calculate acceleration',
    outputTitle: 'Acceleration result',
    outputNote: 'Assumes constant acceleration; acceleration = (final velocity - initial velocity) / time.',
    relatedSlugs: ['acceleration-converter', 'speed-distance-time-calculator', 'free-fall-calculator']
  },
  {
    slug: 'force-weight-calculator',
    name: 'Force & Weight Calculator',
    metaTitle: 'Force and Weight Calculator - F = ma W = mg',
    desc: 'Calculate force from mass and acceleration or weight from mass and gravity, with alternate solve modes.',
    primaryKeyword: 'force and weight calculator',
    relatedTerms: ['force mass acceleration', 'weight calculator', 'mass acceleration force'],
    fields: [
      select('mode', 'Calculation', 'force', [['force', 'Force (F = ma)'], ['weight', 'Weight (W = mg)']]),
      select('solveFor', 'Solve for', 'force', [['force', 'Force'], ['mass', 'Mass'], ['acceleration', 'Acceleration'], ['weight', 'Weight'], ['gravity', 'Gravity']], {
        optionsBy: {
          field: 'mode',
          values: {
            force: optionList([['force', 'Force'], ['mass', 'Mass'], ['acceleration', 'Acceleration']]),
            weight: optionList([['weight', 'Weight'], ['mass', 'Mass'], ['gravity', 'Gravity']])
          }
        }
      }),
      num('mass', 'Mass (kg)', 10, 1e-12),
      num('acceleration', 'Acceleration (m/s2)', 2, -1e15),
      num('gravity', 'Gravity (m/s2)', 9.80665, 1e-12),
      num('force', 'Force (N)', 20, -1e15),
      num('weight', 'Weight (N)', 98.0665, 0)
    ],
    actionLabel: 'Calculate force or weight',
    outputTitle: 'Force result',
    outputNote: 'Force mode uses F = ma; weight mode uses W = mg. Irrelevant values from the other mode are ignored.',
    relatedSlugs: ['force-converter', 'mass-weight-converter', 'work-power-calculator']
  },
  {
    slug: 'work-power-calculator',
    name: 'Work & Power Calculator',
    metaTitle: 'Work and Power Calculator - W = Fd P = W/t',
    desc: 'Calculate mechanical work from force and distance, or power from work and time, with alternate solve modes.',
    primaryKeyword: 'work and power calculator',
    relatedTerms: ['work formula', 'power calculation', 'force distance work'],
    fields: [
      select('solveFor', 'Solve for', 'work', [['work', 'Work'], ['power', 'Power'], ['time', 'Time']]),
      num('force', 'Force (N)', 50, -1e15),
      num('distance', 'Distance (m)', 3, 1e-12),
      num('work', 'Work (J)', 150, -1e15),
      num('power', 'Power (W)', 50, -1e15),
      num('time', 'Time (s)', 3, 1e-12)
    ],
    actionLabel: 'Calculate work or power',
    outputTitle: 'Work and power result',
    outputNote: 'Uses work = force x distance and power = work / time; signs follow the chosen force direction.',
    relatedSlugs: ['energy-work-heat-converter', 'power-converter', 'kinetic-potential-energy-calculator']
  },
  {
    slug: 'momentum-impulse-calculator',
    name: 'Momentum & Impulse Calculator',
    metaTitle: 'Momentum and Impulse Calculator - p = mv J = Ft',
    desc: 'Calculate linear momentum or impulse from force and time or from a change in momentum.',
    primaryKeyword: 'momentum and impulse calculator',
    relatedTerms: ['momentum velocity change', 'impulse formula', 'change in momentum'],
    fields: [
      select('solveFor', 'Calculate', 'momentum', [['momentum', 'Momentum'], ['impulse', 'Impulse']]),
      select('impulseMethod', 'Impulse method', 'force', [['force', 'Force x time'], ['momentumChange', 'Mass x velocity change']]),
      num('mass', 'Mass (kg)', 2, 1e-12),
      num('velocity', 'Velocity (m/s)', 3, -1e15),
      num('initialVelocity', 'Initial velocity (m/s)', 0, -1e15),
      num('finalVelocity', 'Final velocity (m/s)', 6, -1e15),
      num('force', 'Force (N)', 10, -1e15),
      num('time', 'Time (s)', 2, 1e-12)
    ],
    actionLabel: 'Calculate momentum or impulse',
    outputTitle: 'Momentum result',
    outputNote: 'Momentum is mass x velocity; impulse equals force x time or the change in momentum.',
    relatedSlugs: ['kinetic-potential-energy-calculator', 'force-weight-calculator', 'acceleration-calculator']
  },
  {
    slug: 'kinetic-potential-energy-calculator',
    name: 'Kinetic & Potential Energy Calculator',
    metaTitle: 'Kinetic and Potential Energy Calculator',
    desc: 'Calculate kinetic energy, gravitational potential energy or elastic spring energy with the relevant physical inputs.',
    primaryKeyword: 'kinetic and potential energy calculator',
    relatedTerms: ['kinetic energy formula', 'gravitational potential energy', 'spring energy'],
    fields: [
      select('mode', 'Energy type', 'kinetic', [['kinetic', 'Kinetic energy'], ['gravitational', 'Gravitational potential energy'], ['elastic', 'Elastic spring energy']]),
      num('mass', 'Mass (kg)', 2, 1e-12),
      num('velocity', 'Velocity (m/s)', 3, -1e15),
      num('height', 'Height (m)', 5, -1e15),
      num('referenceHeight', 'Reference height (m)', 0, -1e15),
      num('gravity', 'Gravity (m/s2)', 9.80665, 1e-12),
      num('springConstant', 'Spring constant (N/m)', 100, 1e-12),
      num('displacement', 'Spring displacement (m)', 0.2, -1e15)
    ],
    actionLabel: 'Calculate energy',
    outputTitle: 'Energy result',
    outputNote: 'Kinetic energy is 0.5mv2, gravitational energy is mg change in height, and spring energy is 0.5kx2.',
    relatedSlugs: ['energy-work-heat-converter', 'work-power-calculator', 'momentum-impulse-calculator']
  },
  {
    slug: 'free-fall-calculator',
    name: 'Free Fall Calculator',
    metaTitle: 'Free Fall Calculator - Time Velocity Distance',
    desc: 'Calculate free-fall time, final velocity or distance from height, gravity and initial velocity without air resistance.',
    primaryKeyword: 'free fall calculator',
    relatedTerms: ['fall time calculator', 'free fall velocity', 'gravity distance'],
    fields: [
      select('solveFor', 'Solve for', 'time', [['time', 'Fall time'], ['velocity', 'Final velocity'], ['distance', 'Distance']]),
      num('height', 'Height or distance (m)', 20),
      num('time', 'Time (s)', 2.019, 0),
      num('gravity', 'Gravity (m/s2)', 9.80665, 1e-12),
      num('initialVelocity', 'Initial downward velocity (m/s)', 0, -1e15)
    ],
    actionLabel: 'Calculate free fall',
    outputTitle: 'Free-fall result',
    outputNote: 'Uses positive downward motion and ignores air resistance; a negative initial velocity means upward motion.',
    relatedSlugs: ['acceleration-calculator', 'acceleration-converter', 'kinetic-potential-energy-calculator']
  },
  {
    slug: 'centripetal-force-calculator',
    name: 'Centripetal Force Calculator',
    metaTitle: 'Centripetal Force Calculator - F = mv2 / r',
    desc: 'Calculate centripetal force, radius, speed or mass for an object moving in a circular path.',
    primaryKeyword: 'centripetal force calculator',
    relatedTerms: ['circular motion', 'centripetal acceleration', 'mv2/r'],
    fields: [
      select('solveFor', 'Solve for', 'force', [['force', 'Centripetal force'], ['radius', 'Radius'], ['speed', 'Speed'], ['mass', 'Mass']]),
      num('mass', 'Mass (kg)', 2, 1e-12),
      num('speed', 'Speed (m/s)', 10),
      num('radius', 'Radius (m)', 5, 1e-12),
      num('force', 'Force (N)', 40)
    ],
    actionLabel: 'Calculate centripetal force',
    outputTitle: 'Circular-motion result',
    outputNote: 'Uses F = mv2/r and assumes a circular path with the given speed magnitude.',
    relatedSlugs: ['acceleration-calculator', 'momentum-impulse-calculator', 'kinetic-potential-energy-calculator']
  },
  {
    slug: 'pendulum-calculator',
    name: 'Pendulum Calculator',
    metaTitle: 'Simple Pendulum Calculator - Period Length Gravity',
    desc: 'Calculate the period, length or gravity of a simple pendulum using the small-angle approximation.',
    primaryKeyword: 'pendulum calculator',
    relatedTerms: ['pendulum period', 'simple pendulum equation', 'pendulum length'],
    fields: [
      select('solveFor', 'Solve for', 'period', [['period', 'Period'], ['length', 'Length'], ['gravity', 'Gravity']]),
      num('length', 'Length (m)', 1, 1e-12),
      num('gravity', 'Gravity (m/s2)', 9.80665, 1e-12),
      num('period', 'Period (s)', 2.006, 1e-12)
    ],
    actionLabel: 'Calculate pendulum',
    outputTitle: 'Pendulum result',
    outputNote: 'Uses T = 2 pi sqrt(L/g) for a simple pendulum at small angles with negligible air resistance.',
    relatedSlugs: ['frequency-angular-velocity-converter', 'free-fall-calculator', 'kinetic-potential-energy-calculator']
  },
  {
    slug: 'mechanical-advantage-calculator',
    name: 'Mechanical Advantage Calculator',
    metaTitle: 'Mechanical Advantage Calculator - Lever Pulley Ramp',
    desc: 'Calculate ideal mechanical advantage for a general machine, lever, inclined plane or pulley system.',
    primaryKeyword: 'mechanical advantage calculator',
    relatedTerms: ['lever mechanical advantage', 'pulley MA', 'inclined plane advantage'],
    fields: [
      select('mode', 'Machine', 'lever', [['general', 'General load / effort'], ['lever', 'Lever'], ['inclinedPlane', 'Inclined plane'], ['pulley', 'Pulley system']]),
      num('effort', 'Effort force (N)', 100, 1e-12),
      num('load', 'Load force (N)', 400, 1e-12),
      num('effortArm', 'Effort arm (m)', 2, 1e-12),
      num('loadArm', 'Load arm (m)', 0.5, 1e-12),
      num('slopeLength', 'Slope length (m)', 10, 1e-12),
      num('height', 'Vertical height (m)', 2, 1e-12),
      num('supportingStrands', 'Supporting rope strands', 4, 1, 100, 1)
    ],
    actionLabel: 'Calculate advantage',
    outputTitle: 'Mechanical advantage',
    outputNote: 'Results are ideal values and ignore friction, deformation and real rope or machine losses.',
    relatedSlugs: ['torque-converter', 'force-weight-calculator', 'work-power-calculator']
  },
  {
    slug: 'density-calculator',
    name: 'Density Calculator',
    metaTitle: 'Density Calculator - Density = Mass / Volume',
    desc: 'Calculate density, mass or volume using the density equation with SI units.',
    primaryKeyword: 'density calculator',
    relatedTerms: ['mass volume density', 'density equation', 'kg/m3 calculator'],
    fields: [
      select('solveFor', 'Solve for', 'density', [['density', 'Density'], ['mass', 'Mass'], ['volume', 'Volume']]),
      num('mass', 'Mass (kg)', 10),
      num('volume', 'Volume (m3)', 2, 1e-12),
      num('density', 'Density (kg/m3)', 5, 1e-12)
    ],
    actionLabel: 'Calculate density',
    outputTitle: 'Density result',
    outputNote: 'Uses density = mass / volume; keep mass, volume and density units consistent.',
    relatedSlugs: ['density-specific-gravity-converter', 'mass-weight-converter', 'buoyancy-calculator']
  },
  {
    slug: 'hydrostatic-pressure-calculator',
    name: 'Hydrostatic Pressure Calculator',
    metaTitle: 'Hydrostatic Pressure Calculator - rho g h',
    desc: 'Calculate gauge pressure, depth, fluid density or gravity from the hydrostatic pressure equation.',
    primaryKeyword: 'hydrostatic pressure calculator',
    relatedTerms: ['water pressure by depth', 'rho g h', 'gauge pressure'],
    fields: [
      select('solveFor', 'Solve for', 'pressure', [['pressure', 'Gauge pressure'], ['depth', 'Depth'], ['density', 'Fluid density'], ['gravity', 'Gravity']]),
      num('pressure', 'Gauge pressure (Pa)', 98066.5),
      num('depth', 'Depth (m)', 10, 1e-12),
      num('density', 'Fluid density (kg/m3)', 1000, 1e-12),
      num('gravity', 'Gravity (m/s2)', 9.80665, 1e-12)
    ],
    actionLabel: 'Calculate pressure',
    outputTitle: 'Hydrostatic result',
    outputNote: 'Computes gauge pressure p = rho g h; absolute pressure also includes atmospheric pressure.',
    relatedSlugs: ['pressure-converter', 'buoyancy-calculator', 'density-calculator']
  },
  {
    slug: 'buoyancy-calculator',
    name: 'Buoyancy Calculator',
    metaTitle: 'Buoyancy Calculator - Archimedes Fb = rho g V',
    desc: 'Calculate buoyant force, displaced volume or fluid density using Archimedes principle.',
    primaryKeyword: 'buoyancy calculator',
    relatedTerms: ['Archimedes principle', 'buoyant force', 'displaced volume'],
    fields: [
      select('solveFor', 'Solve for', 'force', [['force', 'Buoyant force'], ['volume', 'Displaced volume'], ['density', 'Fluid density']]),
      num('force', 'Buoyant force (N)', 98.0665),
      num('volume', 'Displaced volume (m3)', 0.01, 1e-12),
      num('density', 'Fluid density (kg/m3)', 1000, 1e-12),
      num('gravity', 'Gravity (m/s2)', 9.80665, 1e-12)
    ],
    actionLabel: 'Calculate buoyancy',
    outputTitle: 'Buoyancy result',
    outputNote: 'Uses buoyant force = fluid density x gravity x displaced volume for a submerged object.',
    relatedSlugs: ['hydrostatic-pressure-calculator', 'density-calculator', 'volume-capacity-converter']
  },
  {
    slug: 'ohms-law-calculator',
    name: 'Ohm’s Law Calculator',
    metaTitle: 'Ohms Law Calculator - Voltage Current Resistance',
    desc: 'Calculate voltage, current, resistance or power in a DC resistive circuit using Ohm’s law.',
    primaryKeyword: 'ohms law calculator',
    relatedTerms: ['voltage current resistance', 'electrical power', 'resistance calculation'],
    fields: [
      select('solveFor', 'Solve for', 'current', [['voltage', 'Voltage'], ['current', 'Current'], ['resistance', 'Resistance'], ['power', 'Power']]),
      num('voltage', 'Voltage (V)', 12),
      num('current', 'Current (A)', 2),
      num('resistance', 'Resistance (ohm)', 6, 1e-12),
      num('power', 'Power (W)', 24)
    ],
    actionLabel: 'Calculate electrical value',
    outputTitle: 'Ohm’s law result',
    outputNote: 'For a DC resistive circuit: V = IR and P = VI. Resistance must be greater than zero.',
    relatedSlugs: ['power-converter', 'series-parallel-resistance-calculator', 'energy-work-heat-converter']
  },
  {
    slug: 'series-parallel-resistance-calculator',
    name: 'Series & Parallel Resistance Calculator',
    metaTitle: 'Series and Parallel Resistance Calculator',
    desc: 'Calculate equivalent resistance for resistors in series or parallel, or solve for one missing resistor.',
    primaryKeyword: 'series and parallel resistance calculator',
    relatedTerms: ['equivalent resistance', 'parallel resistor calculator', 'series resistance'],
    fields: [
      select('solveFor', 'Solve for', 'equivalent', [['equivalent', 'Equivalent resistance'], ['missing', 'One missing resistor']]),
      select('mode', 'Connection', 'parallel', [['series', 'Series'], ['parallel', 'Parallel']]),
      text('resistors', 'Resistor values (comma separated)', '6, 3', { help: 'Enter positive resistance values separated by commas. In missing-resistor mode, enter all known resistors.' }),
      select('unit', 'Resistance unit', 'ohm', [['ohm', 'ohm'], ['kohm', 'kilo-ohm'], ['mohm', 'mega-ohm']]),
      num('target', 'Target equivalent resistance (same unit)', 2, 1e-12)
    ],
    actionLabel: 'Calculate resistance',
    outputTitle: 'Equivalent resistance',
    outputNote: 'Series resistances add; parallel resistances use the reciprocal-sum rule. Up to 100 resistors are supported.',
    relatedSlugs: ['ohms-law-calculator', 'power-converter', 'energy-work-heat-converter']
  }
];

const readJson = (relativePath, fallback) => {
  const filePath = path.join(root, relativePath);
  return fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : fallback;
};
const writeJson = (relativePath, value) => fs.writeFileSync(path.join(root, relativePath), JSON.stringify(value, null, 2) + '\n');
const requested = process.argv.slice(2).filter((argument) => !argument.startsWith('--'));
const selected = requested.includes('--all') || requested.length === 0 ? tools : tools.filter((tool) => requested.includes(tool.slug));
const unknown = requested.filter((slug) => !tools.some((tool) => tool.slug === slug));
if (unknown.length) throw new Error('Unknown physics tool(s): ' + unknown.join(', '));

const toolsData = readJson('src/_data/tools.json', { tools: [] });
const previousCount = toolsData.tools.length;
const physicsConfig = readJson('src/_data/physicsTools.json', {});
let cms = fs.readFileSync(path.join(root, '.pages.yml'), 'utf8');
if (!cms.includes('- name: Physics\n')) {
  cms = cms.replaceAll('                - name: Chemistry\n                  label: Chemistry\n', '                - name: Chemistry\n                  label: Chemistry\n                - name: Physics\n                  label: Physics\n');
  cms = cms.replaceAll('            - name: Chemistry\n              label: Chemistry\n', '            - name: Chemistry\n              label: Chemistry\n            - name: Physics\n              label: Physics\n');
}
if (!cms.includes('- name: atom\n')) {
  cms = cms.replace('                - name: flask\n                  label: Chemistry flask\n', '                - name: flask\n                  label: Chemistry flask\n                - name: atom\n                  label: Physics atom\n');
}
const tones = ['', 'mint', 'amber', 'rose'];
const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));

const cmsBlock = (tool) => `\n  - name: page-${tool.slug}\n    label: "Tool page: ${tool.name.replace(/"/g, '\\"')}"\n    type: file\n    path: src/_data/toolpages/${tool.slug}.json\n    fields:\n      - name: metaTitle\n        label: SEO title (maximum 60 characters)\n        type: string\n        required: true\n        options:\n          maxlength: 60\n      - name: description\n        label: SEO description (40-160 characters)\n        type: text\n        required: true\n        options:\n          maxlength: 160\n      - name: primaryKeyword\n        label: Primary keyword\n        type: string\n        required: true\n      - name: relatedTerms\n        label: Related terms (2-4)\n        type: string\n        list: true\n        required: true\n      - name: ogTitle\n        label: Social share title\n        type: string\n      - name: ogDescription\n        label: Social share description\n        type: text\n      - name: ldDescription\n        label: Structured data description\n        type: text\n      - name: breadcrumb\n        label: Breadcrumb label\n        type: string\n      - name: kicker\n        label: Kicker\n        type: string\n      - name: h1\n        label: Page heading\n        type: string\n      - name: lede\n        label: Intro paragraph\n        type: text\n      - name: faq\n        label: FAQ items\n        type: object\n        list: true\n        fields:\n          - name: q\n            label: Question\n            type: string\n          - name: a\n            label: Answer\n            type: text\n      - name: related\n        label: Next tools\n        type: object\n        list: true\n        fields:\n          - name: slug\n            label: Tool slug\n            type: string\n          - name: letter\n            label: Letter tile\n            type: string\n          - name: tone\n            label: Tile colour\n            type: select\n            options:\n              values:\n                - name: ""\n                  label: Blue (default)\n                - name: mint\n                  label: Mint\n                - name: amber\n                  label: Amber\n                - name: rose\n                  label: Rose\n          - name: note\n            label: Note\n            type: string\n`;

for (const tool of selected) {
  const index = tools.findIndex((entry) => entry.slug === tool.slug);
  physicsConfig[tool.slug] = {
    engine: 'physics',
    operation: tool.slug,
    autoRun: false,
    fields: tool.fields,
    actionLabel: tool.actionLabel,
    inputTitle: 'Problem inputs',
    inputHint: 'Runs locally in your browser',
    outputTitle: tool.outputTitle,
    placeholder: 'Enter the problem values to see a step-by-step result.',
    emptyText: 'Adjust the inputs to calculate a result.',
    note: 'Use consistent units and check the assumptions shown with the result.',
    outputNote: tool.outputNote,
    downloadExt: 'txt'
  };

  const pageSource = `---\nlayout: layouts/base.njk\ncontentKey: ${tool.slug}\nldType: tool\ncontentType: tool\npermalink: /${tool.slug}/\nsitemap: true\nmainClass: wrap\npageScript: tools/physics.js\n---\n{% include "partials/physics-tool.njk" %}\n`;
  fs.writeFileSync(path.join(root, 'src', tool.slug + '.njk'), pageSource);

  const contentPath = 'src/_data/toolpages/' + tool.slug + '.json';
  if (!fs.existsSync(path.join(root, contentPath))) {
    const related = tool.relatedSlugs.map((slug, relatedIndex) => ({
      slug,
      letter: bySlug.get(slug).name.charAt(0).toUpperCase(),
      tone: tones[relatedIndex % tones.length],
      note: 'Related physics tool'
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
      kicker: 'Physics calculator',
      h1: tool.name,
      lede: tool.desc,
      faq: [
        { q: 'Is ' + tool.name + ' free?', a: 'Yes. It runs entirely in your browser with no account or upload.' },
        { q: 'Are my values uploaded?', a: 'No. The calculation happens locally on your device using JavaScript.' },
        { q: 'Can I use the result for homework or engineering estimates?', a: 'Use it to check calculations, but verify units, assumptions and input data before relying on a result.' }
      ],
      related
    });
  }

  const existingIndex = toolsData.tools.findIndex((entry) => entry.slug === tool.slug);
  const existing = existingIndex === -1 ? null : toolsData.tools[existingIndex];
  const entry = {
    slug: tool.slug,
    url: '/' + tool.slug + '/',
    name: tool.name,
    footerName: tool.name,
    desc: tool.desc,
    tags: [...tool.relatedTerms],
    primaryKeyword: tool.primaryKeyword,
    relatedTerms: [...tool.relatedTerms],
    icon: 'atom',
    tone: tones[index % tones.length],
    category: 'Physics'
  };
  if (existingIndex === -1) toolsData.tools.push(entry);
  else Object.assign(toolsData.tools[existingIndex], entry);

  if (!cms.includes('path: src/_data/toolpages/' + tool.slug + '.json')) cms += cmsBlock(tool);
}

writeJson('src/_data/physicsTools.json', physicsConfig);
writeJson('src/_data/tools.json', toolsData);
fs.writeFileSync(path.join(root, '.pages.yml'), cms);

const count = toolsData.tools.length;
const site = readJson('src/_data/site.json', {});
site.badges = site.badges || {};
site.badges.tools = count + ' free tools';
site.tagline = 'Free, browser-based tools for creators, students and everyday work. Processing stays on your device. No signup.';
site.description = 'Free browser-based creator, chemistry, physics and everyday utility tools.';
site.lastUpdated = '2026-11-29';
writeJson('src/_data/site.json', site);

const home = readJson('src/_data/home.json', {});
for (const field of ['metaTitle', 'description', 'ogDescription', 'toolsTitle']) {
  if (typeof home[field] === 'string') home[field] = home[field].replace(new RegExp('\\b' + previousCount + '\\b', 'g'), String(count));
}
home.description = count + ' free browser tools for thumbnails, images, subtitles, video, audio, PDF, chemistry, physics and developer work. Files stay on your device.';
home.ogDescription = home.ogDescription.replace('PDF and chemistry calculators', 'PDF, chemistry and physics calculators');
home.heroLead = home.heroLead.replace('chemistry calculators and everyday utilities', 'chemistry and physics calculators and everyday utilities');
home.toolsNote = 'Each tool has its own page and runs locally in your browser.';
writeJson('src/_data/home.json', home);

console.log('Generated ' + selected.length + ' physics tool(s): ' + selected.map((tool) => tool.slug).join(', '));
console.log('Toolkit total: ' + count);
