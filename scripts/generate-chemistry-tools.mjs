import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const taxonomy = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/taxonomy.json'), 'utf8'));
if (!taxonomy.toolCategories.some((category) => category.name === 'Chemistry')) {
  throw new Error('Chemistry category is missing from taxonomy.json');
}

const text = (id, label, value = '', extra = {}) => ({ id, label, type: 'text', value, ...extra });
const area = (id, label, value = '', extra = {}) => ({ id, label, type: 'textarea', value, rows: 4, ...extra });
const num = (id, label, value, min = 0, max = 1000000000, step = 'any', extra = {}) => ({ id, label, type: 'number', value, min, max, step, ...extra });
const select = (id, label, value, options, extra = {}) => ({
  id,
  label,
  type: 'select',
  value,
  options: options.map(([optionValue, optionLabel]) => ({ value: optionValue, label: optionLabel || optionValue })),
  ...extra
});

const tools = [
  {
    slug: 'molar-mass-calculator',
    name: 'Molar Mass Calculator',
    metaTitle: 'Molar Mass Calculator | ReelFlow Toolkit',
    desc: 'Calculate the molar mass of a chemical formula with element counts, total atoms and units.',
    primaryKeyword: 'Molar Mass Calculator',
    relatedTerms: ['molecular weight', 'chemical formula', 'atomic mass'],
    relatedSlugs: ['chemical-formula-parser', 'percent-composition-calculator', 'empirical-formula-calculator'],
    fields: [text('formula', 'Chemical formula', 'C6H12O6', { placeholder: 'C6H12O6 or Ca(OH)2', spellcheck: false })],
    actionLabel: 'Calculate molar mass',
    outputTitle: 'Molar mass report',
    outputNote: 'Uses standard atomic weights. Hydrates and bracketed groups are supported.',
    autoRun: false
  },
  {
    slug: 'chemical-formula-parser',
    name: 'Chemical Formula Parser',
    metaTitle: 'Chemical Formula Parser | ReelFlow Toolkit',
    desc: 'Parse a chemical formula into element counts, total atoms, molar mass and net ionic charge.',
    primaryKeyword: 'Chemical Formula Parser',
    relatedTerms: ['element counts', 'molecular formula', 'hydrate formula'],
    relatedSlugs: ['molar-mass-calculator', 'percent-composition-calculator', 'empirical-formula-calculator'],
    fields: [text('formula', 'Chemical formula', 'Ca(OH)2', { placeholder: 'Al2(SO4)3 or CuSO4·5H2O', spellcheck: false })],
    actionLabel: 'Parse formula',
    outputTitle: 'Parsed formula',
    outputNote: 'Supports brackets, parentheses, hydrate dots and common charge notation.',
    autoRun: false
  },
  {
    slug: 'percent-composition-calculator',
    name: 'Percent Composition Calculator',
    metaTitle: 'Percent Composition Calculator | ReelFlow',
    desc: 'Find the mass percent of each element in a compound from its chemical formula.',
    primaryKeyword: 'Percent Composition Calculator',
    relatedTerms: ['mass percent', 'element mass', 'molecular formula'],
    relatedSlugs: ['molar-mass-calculator', 'empirical-formula-calculator', 'chemical-formula-parser'],
    fields: [text('formula', 'Chemical formula', 'H2O', { spellcheck: false }), num('precision', 'Decimal places', 4, 0, 8, 1)],
    actionLabel: 'Calculate composition',
    outputTitle: 'Mass percentages',
    outputNote: 'Percentages may differ slightly from 100% because of atomic-weight precision and rounding.',
    autoRun: false
  },
  {
    slug: 'empirical-formula-calculator',
    name: 'Empirical Formula Calculator',
    metaTitle: 'Empirical Formula Calculator | ReelFlow',
    desc: 'Convert element percentages into an empirical formula and optional molecular formula.',
    primaryKeyword: 'Empirical Formula Calculator',
    relatedTerms: ['simplest ratio', 'molecular formula', 'mass percent'],
    relatedSlugs: ['percent-composition-calculator', 'molar-mass-calculator', 'chemical-formula-parser'],
    fields: [
      area('percentages', 'Element percentages', 'C=40.00, H=6.71, O=53.29', { rows: 3, placeholder: 'C=40.00, H=6.71, O=53.29', spellcheck: false }),
      num('molarMass', 'Molar mass (optional, g/mol)', '', 0.001, 1000000, 'any', { placeholder: 'Leave blank for empirical formula only' })
    ],
    actionLabel: 'Find empirical formula',
    outputTitle: 'Formula report',
    outputNote: 'Enter symbol=percentage pairs. Percentages should total approximately 100%.',
    autoRun: false
  },
  {
    slug: 'chemical-equation-balancer',
    name: 'Chemical Equation Balancer',
    metaTitle: 'Chemical Equation Balancer | ReelFlow',
    desc: 'Balance a chemical equation with the smallest whole-number coefficients and check atom totals.',
    primaryKeyword: 'Chemical Equation Balancer',
    relatedTerms: ['reaction coefficients', 'stoichiometry', 'balanced equation'],
    relatedSlugs: ['stoichiometry-calculator', 'limiting-reagent-calculator', 'reaction-enthalpy-calculator'],
    fields: [area('equation', 'Unbalanced equation', 'H2 + O2 -> H2O', { rows: 3, placeholder: 'H2 + O2 -> H2O', spellcheck: false })],
    actionLabel: 'Balance equation',
    outputTitle: 'Balanced equation',
    outputNote: 'Balances atom counts and ionic charge when charged species are present. It does not predict whether a reaction occurs or identify products.',
    autoRun: false
  },
  {
    slug: 'stoichiometry-calculator',
    name: 'Stoichiometry Calculator',
    metaTitle: 'Stoichiometry Calculator | ReelFlow Toolkit',
    desc: 'Use a balanced equation to convert a known reactant amount into product moles and mass.',
    primaryKeyword: 'Stoichiometry Calculator',
    relatedTerms: ['mole ratio', 'theoretical yield', 'balanced equation'],
    relatedSlugs: ['chemical-equation-balancer', 'limiting-reagent-calculator', 'percent-yield-calculator'],
    fields: [
      area('equation', 'Balanced equation', '2H2 + O2 -> 2H2O', { rows: 3, spellcheck: false }),
      num('knownAmount', 'Known amount', 4, 0.000000001, 1000000000, 'any'),
      select('knownUnit', 'Known unit', 'g', [['g', 'grams'], ['mol', 'moles']]),
      text('targetFormula', 'Target product formula', 'H2O', { placeholder: 'H2O', spellcheck: false })
    ],
    actionLabel: 'Calculate product amount',
    outputTitle: 'Stoichiometry result',
    outputNote: 'The equation must already be balanced. The known amount applies to the first reactant; the target formula must appear on the product side.',
    autoRun: true
  },
  {
    slug: 'limiting-reagent-calculator',
    name: 'Limiting Reagent Calculator',
    metaTitle: 'Limiting Reagent Calculator | ReelFlow',
    desc: 'Identify the limiting reactant, excess reactant and theoretical products from a balanced equation.',
    primaryKeyword: 'Limiting Reagent Calculator',
    relatedTerms: ['excess reactant', 'mole ratio', 'theoretical yield'],
    relatedSlugs: ['stoichiometry-calculator', 'chemical-equation-balancer', 'percent-yield-calculator'],
    fields: [
      area('equation', 'Balanced equation', '2H2 + O2 -> 2H2O', { rows: 3, spellcheck: false }),
      text('reactantAmounts', 'Reactant amounts in equation order', '4, 32', { placeholder: '4, 32', spellcheck: false }),
      select('unit', 'Amount unit', 'g', [['g', 'grams'], ['mol', 'moles']])
    ],
    actionLabel: 'Find limiting reactant',
    outputTitle: 'Limiting reagent report',
    outputNote: 'The equation must already be balanced. Enter one amount per reactant, in equation order, separated by commas.',
    autoRun: false
  },
  {
    slug: 'percent-yield-calculator',
    name: 'Percent Yield Calculator',
    metaTitle: 'Percent Yield Calculator | ReelFlow Toolkit',
    desc: 'Calculate reaction percent yield, product loss and the difference between actual and theoretical yield.',
    primaryKeyword: 'Percent Yield Calculator',
    relatedTerms: ['actual yield', 'theoretical yield', 'reaction efficiency'],
    relatedSlugs: ['stoichiometry-calculator', 'limiting-reagent-calculator', 'reaction-enthalpy-calculator'],
    fields: [num('theoreticalYield', 'Theoretical yield', 18, 0.000000001, 1000000000, 'any'), num('actualYield', 'Actual yield', 15, 0, 1000000000, 'any'), select('unit', 'Yield unit', 'g', [['g', 'grams'], ['mol', 'moles'], ['mg', 'milligrams']])],
    actionLabel: 'Calculate percent yield',
    outputTitle: 'Yield report',
    outputNote: 'Actual yield above 100% is reported with a warning because it usually indicates measurement or purity error.',
    autoRun: true
  },
  {
    slug: 'molarity-calculator',
    name: 'Molarity Calculator',
    metaTitle: 'Molarity Calculator | ReelFlow Toolkit',
    desc: 'Calculate solution molarity from solute mass or moles and a chosen solution volume.',
    primaryKeyword: 'Molarity Calculator',
    relatedTerms: ['solution volume', 'moles of solute', 'concentration'],
    relatedSlugs: ['dilution-calculator', 'solution-preparation-calculator', 'concentration-converter'],
    fields: [
      select('inputMode', 'Solute input', 'mass', [['mass', 'Mass'], ['moles', 'Moles']]),
      num('amount', 'Solute mass (g) or moles', 10, 0.000000001, 1000000000, 'any'),
      num('molarMass', 'Molar mass (g/mol)', 40, 0.000000001, 1000000, 'any'),
      num('volume', 'Solution volume', 500, 0.000000001, 1000000000, 'any'),
      select('volumeUnit', 'Volume unit', 'mL', [['mL', 'millilitres'], ['L', 'litres']])
    ],
    actionLabel: 'Calculate molarity',
    outputTitle: 'Concentration result',
    outputNote: 'Solution volume is the final volume after the solute dissolves, not the solvent volume.',
    autoRun: true
  },
  {
    slug: 'dilution-calculator',
    name: 'Dilution Calculator',
    metaTitle: 'Dilution Calculator | ReelFlow Toolkit',
    desc: 'Solve a dilution problem with C1V1 equals C2V2 and show the dilution factor.',
    primaryKeyword: 'Dilution Calculator',
    relatedTerms: ['stock solution', 'final concentration', 'dilution factor'],
    relatedSlugs: ['molarity-calculator', 'solution-preparation-calculator', 'concentration-converter'],
    fields: [
      select('solveFor', 'Solve for', 'v2', [['c1', 'Initial concentration C1'], ['v1', 'Initial volume V1'], ['c2', 'Final concentration C2'], ['v2', 'Final volume V2']]),
      num('c1', 'Initial concentration C1', 2, 0.000000001, 1000000000, 'any'),
      num('c2', 'Final concentration C2', 0.5, 0.000000001, 1000000000, 'any'),
      num('v1', 'Initial volume V1', 100, 0.000000001, 1000000000, 'any'),
      num('v2', 'Final volume V2', '', 0.000000001, 1000000000, 'any'),
      select('concentrationUnit', 'Concentration unit', 'mol/L', [['mol/L', 'mol/L'], ['mmol/L', 'mmol/L'], ['g/L', 'g/L'], ['%', '% w/v']]),
      select('volumeUnit', 'Volume unit', 'mL', [['mL', 'millilitres'], ['L', 'litres'], ['uL', 'microlitres']])
    ],
    actionLabel: 'Solve dilution',
    outputTitle: 'Dilution result',
    outputNote: 'Both concentration values must use the same unit. Both volume values must use the same unit.',
    autoRun: true
  },
  {
    slug: 'solution-preparation-calculator',
    name: 'Solution Preparation Calculator',
    metaTitle: 'Solution Preparation Calculator | ReelFlow',
    desc: 'Calculate the solid mass or stock-solution volume needed to prepare a target solution.',
    primaryKeyword: 'Solution Preparation Calculator',
    relatedTerms: ['solute mass', 'stock solution', 'molarity'],
    relatedSlugs: ['molarity-calculator', 'dilution-calculator', 'concentration-converter'],
    fields: [
      select('mode', 'Preparation method', 'solid', [['solid', 'Dissolve a solid'], ['stock', 'Dilute a stock solution']]),
      num('concentration', 'Target concentration (mol/L)', 0.1, 0.000000001, 1000000000, 'any'),
      num('volume', 'Final solution volume', 250, 0.000000001, 1000000000, 'any'),
      select('volumeUnit', 'Volume unit', 'mL', [['mL', 'millilitres'], ['L', 'litres']]),
      num('molarMass', 'Solute molar mass (g/mol)', 40, 0.000000001, 1000000, 'any'),
      num('stockConcentration', 'Stock concentration (mol/L)', 1, 0.000000001, 1000000000, 'any')
    ],
    actionLabel: 'Calculate preparation amounts',
    outputTitle: 'Preparation recipe',
    outputNote: 'For a solid, dissolve the calculated mass and then make up to the final volume.',
    autoRun: true
  },
  {
    slug: 'concentration-converter',
    name: 'Concentration Converter',
    metaTitle: 'Concentration Converter | ReelFlow',
    desc: 'Convert molarity, mass concentration, mass percent, ppm and ppb with explicit assumptions.',
    primaryKeyword: 'Concentration Converter',
    relatedTerms: ['mass percent', 'parts per million', 'solution density'],
    relatedSlugs: ['molarity-calculator', 'solution-preparation-calculator', 'chemistry-unit-converter'],
    fields: [
      num('value', 'Concentration value', 1, 0, 1000000000000, 'any'),
      select('fromUnit', 'From unit', 'mol/L', [
        ['mol/L', 'mol/L (molarity)'], ['mmol/L', 'mmol/L'], ['umol/L', 'umol/L'], ['g/L', 'g/L'], ['mg/L', 'mg/L'], ['ug/L', 'ug/L'], ['%', 'mass percent'], ['ppm', 'ppm'], ['ppb', 'ppb']
      ]),
      select('toUnit', 'To unit', 'mmol/L', [
        ['mol/L', 'mol/L (molarity)'], ['mmol/L', 'mmol/L'], ['umol/L', 'umol/L'], ['g/L', 'g/L'], ['mg/L', 'mg/L'], ['ug/L', 'ug/L'], ['%', 'mass percent'], ['ppm', 'ppm'], ['ppb', 'ppb']
      ]),
      num('molarMass', 'Molar mass (g/mol)', 40, 0.000000001, 1000000, 'any'),
      num('density', 'Solution density (g/mL)', 1, 0.000000001, 100, 'any')
    ],
    actionLabel: 'Convert concentration',
    outputTitle: 'Converted concentration',
    outputNote: 'Conversions between mass fraction and mass or molar concentration use density. Fraction-to-fraction conversions do not need density.',
    autoRun: true
  },
  {
    slug: 'ph-calculator',
    name: 'pH Calculator',
    metaTitle: 'Chemistry pH Calculator | ReelFlow Toolkit',
    desc: 'Calculate pH for strong acids, strong bases, weak acids and weak bases with stated assumptions.',
    primaryKeyword: 'pH Calculator',
    relatedTerms: ['hydrogen ion concentration', 'weak acid', 'pKa'],
    relatedSlugs: ['buffer-ph-calculator', 'concentration-converter', 'molarity-calculator'],
    fields: [
      select('mode', 'Solution type', 'strong-acid', [['strong-acid', 'Strong acid'], ['strong-base', 'Strong base'], ['weak-acid', 'Weak acid'], ['weak-base', 'Weak base']]),
      num('concentration', 'Formal concentration (mol/L)', 0.1, 0.000000001, 1000000, 'any'),
      num('ka', 'Ka or Kb', 0.000018, 0.000000000000000000000000001, 1000000, 'any', { placeholder: 'Required for weak acid or base' }),
      num('temperatureC', 'Temperature (C)', 25, -50, 200, 'any')
    ],
    actionLabel: 'Calculate pH',
    outputTitle: 'pH report',
    outputNote: 'Ignores activity coefficients. Strong and weak electrolyte calculations include water autoionization through charge balance.',
    autoRun: true
  },
  {
    slug: 'buffer-ph-calculator',
    name: 'Buffer pH Calculator',
    metaTitle: 'Buffer pH Calculator | ReelFlow Toolkit',
    desc: 'Calculate buffer pH with the Henderson-Hasselbalch equation and review the acid-to-base ratio.',
    primaryKeyword: 'Buffer pH Calculator',
    relatedTerms: ['conjugate base', 'pKa', 'buffer capacity'],
    relatedSlugs: ['ph-calculator', 'concentration-converter', 'titration-calculator'],
    fields: [
      num('pka', 'Acid pKa', 4.76, -20, 30, 'any'),
      num('acidConcentration', 'Weak acid concentration (mol/L)', 0.1, 0.000000001, 1000000, 'any'),
      num('baseConcentration', 'Conjugate base concentration (mol/L)', 0.1, 0.000000001, 1000000, 'any'),
      num('temperatureC', 'Temperature (C)', 25, -50, 200, 'any')
    ],
    actionLabel: 'Calculate buffer pH',
    outputTitle: 'Buffer report',
    outputNote: 'Uses equilibrium concentrations. Temperature changes can shift pKa, so the entered pKa must match the experiment.',
    autoRun: true
  },
  {
    slug: 'ideal-gas-calculator',
    name: 'Ideal Gas Calculator',
    metaTitle: 'Ideal Gas Calculator | ReelFlow Toolkit',
    desc: 'Solve for pressure, volume, temperature or moles with the ideal gas law PV equals nRT.',
    primaryKeyword: 'Ideal Gas Calculator',
    relatedTerms: ['gas constant', 'absolute temperature', 'pressure volume'],
    relatedSlugs: ['gas-law-converter', 'chemistry-unit-converter', 'arrhenius-equation-calculator'],
    fields: [
      select('solveFor', 'Solve for', 'n', [['n', 'Moles n'], ['p', 'Pressure P'], ['v', 'Volume V'], ['t', 'Temperature T']]),
      num('n', 'Moles n', 1, 0.000000001, 1000000000, 'any'),
      num('p', 'Pressure P', 101.325, 0.000000001, 1000000000000, 'any'),
      select('pUnit', 'Pressure unit', 'kPa', [['kPa', 'kPa'], ['Pa', 'Pa'], ['atm', 'atm'], ['bar', 'bar'], ['mmHg', 'mmHg']]),
      num('v', 'Volume V', 24.465, 0.000000001, 1000000000000, 'any'),
      select('vUnit', 'Volume unit', 'L', [['L', 'litres'], ['mL', 'millilitres'], ['m3', 'cubic metres']]),
      num('t', 'Temperature T', 25, -273.149, 100000, 'any'),
      select('tUnit', 'Temperature unit', 'C', [['C', 'degrees Celsius'], ['K', 'kelvin']])
    ],
    actionLabel: 'Solve ideal gas law',
    outputTitle: 'Ideal gas result',
    outputNote: 'Temperature is converted to kelvin. The ideal gas model is approximate at high pressure or low temperature.',
    autoRun: true
  },
  {
    slug: 'gas-law-converter',
    name: 'Gas Law Converter',
    metaTitle: 'Gas Law Converter | ReelFlow Toolkit',
    desc: 'Convert gas states with Boyle, Charles, Gay-Lussac or the combined gas law.',
    primaryKeyword: 'Gas Law Converter',
    relatedTerms: ['Boyle law', 'Charles law', 'combined gas law'],
    relatedSlugs: ['ideal-gas-calculator', 'chemistry-unit-converter', 'concentration-converter'],
    fields: [
      select('law', 'Gas law', 'combined', [['combined', 'Combined gas law'], ['boyle', 'Boyle law'], ['charles', 'Charles law'], ['gay-lussac', 'Gay-Lussac law']]),
      num('p1', 'Initial pressure P1', 100, 0.000000001, 1000000000000, 'any'),
      select('pUnit1', 'Initial pressure unit', 'kPa', [['kPa', 'kPa'], ['Pa', 'Pa'], ['atm', 'atm'], ['bar', 'bar'], ['mmHg', 'mmHg']]),
      num('v1', 'Initial volume V1', 10, 0.000000001, 1000000000000, 'any'),
      select('vUnit1', 'Initial volume unit', 'L', [['L', 'litres'], ['mL', 'millilitres'], ['m3', 'cubic metres']]),
      num('t1', 'Initial temperature T1', 25, -273.149, 100000, 'any'),
      select('tUnit1', 'Initial temperature unit', 'C', [['C', 'degrees Celsius'], ['K', 'kelvin']]),
      num('p2', 'Final pressure P2', 120, 0.000000001, 1000000000000, 'any'),
      select('pUnit2', 'Final pressure unit', 'kPa', [['kPa', 'kPa'], ['Pa', 'Pa'], ['atm', 'atm'], ['bar', 'bar'], ['mmHg', 'mmHg']]),
      num('v2', 'Final volume V2', '', 0.000000001, 1000000000000, 'any'),
      select('vUnit2', 'Final volume unit', 'L', [['L', 'litres'], ['mL', 'millilitres'], ['m3', 'cubic metres']]),
      num('t2', 'Final temperature T2', 50, -273.149, 100000, 'any'),
      select('tUnit2', 'Final temperature unit', 'C', [['C', 'degrees Celsius'], ['K', 'kelvin']])
    ],
    actionLabel: 'Convert gas state',
    outputTitle: 'Converted gas state',
    outputNote: 'Leave one relevant final value blank to solve for it, or fill every relevant value to check the state. Temperature uses kelvin.',
    autoRun: true
  },
  {
    slug: 'chemistry-unit-converter',
    name: 'Chemistry Unit Converter',
    metaTitle: 'Chemistry Unit Converter | ReelFlow Toolkit',
    desc: 'Convert mass, amount, length, pressure, energy, temperature and volume units used in chemistry.',
    primaryKeyword: 'Chemistry Unit Converter',
    relatedTerms: ['pressure conversion', 'energy conversion', 'amount of substance'],
    relatedSlugs: ['concentration-converter', 'ideal-gas-calculator', 'reaction-enthalpy-calculator'],
    fields: [
      num('value', 'Value to convert', 1, -1000000000000, 1000000000000, 'any'),
      select('fromUnit', 'From unit', 'm', [
        ['g', 'Mass: gram'], ['mg', 'Mass: milligram'], ['ug', 'Mass: microgram'], ['kg', 'Mass: kilogram'],
        ['mol', 'Amount: mole'], ['mmol', 'Amount: millimole'], ['umol', 'Amount: micromole'],
        ['m', 'Length: metre'], ['cm', 'Length: centimetre'], ['mm', 'Length: millimetre'], ['um', 'Length: micrometre'], ['nm', 'Length: nanometre'], ['A', 'Length: angstrom'],
        ['Pa', 'Pressure: pascal'], ['kPa', 'Pressure: kilopascal'], ['bar', 'Pressure: bar'], ['atm', 'Pressure: atmosphere'], ['mmHg', 'Pressure: millimetre mercury'], ['torr', 'Pressure: torr'],
        ['J', 'Energy: joule'], ['kJ', 'Energy: kilojoule'], ['cal', 'Energy: calorie'], ['kcal', 'Energy: kilocalorie'], ['eV', 'Energy: electronvolt'],
        ['C', 'Temperature: Celsius'], ['K', 'Temperature: kelvin'], ['F', 'Temperature: Fahrenheit'],
        ['L', 'Volume: litre'], ['mL', 'Volume: millilitre'], ['uL', 'Volume: microlitre'], ['m3', 'Volume: cubic metre']
      ]),
      select('toUnit', 'To unit', 'cm', [
        ['g', 'Mass: gram'], ['mg', 'Mass: milligram'], ['ug', 'Mass: microgram'], ['kg', 'Mass: kilogram'],
        ['mol', 'Amount: mole'], ['mmol', 'Amount: millimole'], ['umol', 'Amount: micromole'],
        ['m', 'Length: metre'], ['cm', 'Length: centimetre'], ['mm', 'Length: millimetre'], ['um', 'Length: micrometre'], ['nm', 'Length: nanometre'], ['A', 'Length: angstrom'],
        ['Pa', 'Pressure: pascal'], ['kPa', 'Pressure: kilopascal'], ['bar', 'Pressure: bar'], ['atm', 'Pressure: atmosphere'], ['mmHg', 'Pressure: millimetre mercury'], ['torr', 'Pressure: torr'],
        ['J', 'Energy: joule'], ['kJ', 'Energy: kilojoule'], ['cal', 'Energy: calorie'], ['kcal', 'Energy: kilocalorie'], ['eV', 'Energy: electronvolt'],
        ['C', 'Temperature: Celsius'], ['K', 'Temperature: kelvin'], ['F', 'Temperature: Fahrenheit'],
        ['L', 'Volume: litre'], ['mL', 'Volume: millilitre'], ['uL', 'Volume: microlitre'], ['m3', 'Volume: cubic metre']
      ])
    ],
    actionLabel: 'Convert units',
    outputTitle: 'Unit conversion',
    outputNote: 'Conversions use recognised unit factors and exact Celsius, Kelvin and Fahrenheit offsets.',
    autoRun: true
  },
  {
    slug: 'titration-calculator',
    name: 'Titration Calculator',
    metaTitle: 'Titration Calculator | ReelFlow Toolkit',
    desc: 'Find an unknown analyte concentration or the titrant volume required at the equivalence point.',
    primaryKeyword: 'Titration Calculator',
    relatedTerms: ['equivalence point', 'analyte concentration', 'titrant volume'],
    relatedSlugs: ['molarity-calculator', 'buffer-ph-calculator', 'concentration-converter'],
    fields: [
      select('mode', 'Calculation', 'find-analyte', [['find-analyte', 'Find analyte concentration'], ['find-titrant', 'Find required titrant volume']]),
      num('titrantConcentration', 'Titrant concentration (mol/L)', 0.1, 0.000000001, 1000000, 'any'),
      num('titrantVolume', 'Titrant volume used', 25, 0.000000001, 1000000000, 'any'),
      select('volumeUnit', 'Volume unit', 'mL', [['mL', 'millilitres'], ['L', 'litres']]),
      num('analyteVolume', 'Analyte solution volume', 50, 0.000000001, 1000000000, 'any'),
      num('analyteConcentration', 'Analyte concentration (mol/L)', '', 0.000000001, 1000000, 'any'),
      num('protonRatio', 'Acid-to-base equivalence ratio', 1, 0.000000001, 1000, 'any', { help: 'Use 2 for H2SO4 titrated with NaOH and 1 for a monoprotic acid.' })
    ],
    actionLabel: 'Calculate titration',
    outputTitle: 'Titration result',
    outputNote: 'Assumes the equivalence point, complete reaction and the entered stoichiometric ratio.',
    autoRun: true
  },
  {
    slug: 'half-life-calculator',
    name: 'Half-Life Calculator',
    metaTitle: 'Half-Life Calculator | ReelFlow Toolkit',
    desc: 'Solve half-life, elapsed time, initial amount or remaining amount for first-order decay.',
    primaryKeyword: 'Half-Life Calculator',
    relatedTerms: ['decay constant', 'elapsed time', 'remaining amount'],
    relatedSlugs: ['radioactive-decay-calculator', 'arrhenius-equation-calculator', 'chemistry-unit-converter'],
    fields: [
      select('solveFor', 'Solve for', 'remaining', [['remaining', 'Remaining amount'], ['elapsed', 'Elapsed time'], ['halfLife', 'Half-life'], ['initial', 'Initial amount']]),
      num('halfLife', 'Half-life', 10, 0.000000001, 1000000000000, 'any'),
      num('time', 'Elapsed time', 20, 0, 1000000000000, 'any'),
      select('timeUnit', 'Time unit', 'day', [['second', 'seconds'], ['minute', 'minutes'], ['hour', 'hours'], ['day', 'days'], ['year', 'years']]),
      num('initialAmount', 'Initial amount', 100, 0.000000001, 1000000000000, 'any'),
      num('remainingAmount', 'Remaining amount', '', 0, 1000000000000, 'any')
    ],
    actionLabel: 'Solve decay',
    outputTitle: 'Decay result',
    outputNote: 'Uses first-order exponential decay. The time unit applies to both half-life and elapsed time.',
    autoRun: true
  },
  {
    slug: 'boiling-freezing-point-calculator',
    name: 'Boiling & Freezing Point Calculator',
    metaTitle: 'Boiling & Freezing Point Calculator | ReelFlow',
    desc: 'Calculate boiling-point elevation or freezing-point depression for an ideal dilute solution.',
    primaryKeyword: 'Boiling & Freezing Point Calculator',
    relatedTerms: ['colligative properties', 'van t Hoff factor', 'solution molality'],
    relatedSlugs: ['molarity-calculator', 'concentration-converter', 'solution-preparation-calculator'],
    fields: [
      select('mode', 'Effect', 'boiling', [['boiling', 'Boiling-point elevation'], ['freezing', 'Freezing-point depression']]),
      select('solvent', 'Solvent', 'water', [['water', 'Water'], ['benzene', 'Benzene'], ['ethanol', 'Ethanol'], ['custom', 'Custom solvent']]),
      num('soluteMass', 'Solute mass (g)', 10, 0.000000001, 1000000000, 'any'),
      num('solventMass', 'Solvent mass (kg)', 0.5, 0.000000001, 1000000000, 'any'),
      num('vanthoff', 'Van t Hoff factor i', 1, 0.000000001, 100, 'any'),
      num('purePoint', 'Pure solvent point (C)', 100, -273.149, 100000, 'any'),
      num('constantValue', 'Kb or Kf (C kg/mol)', 0.512, 0.000000001, 100000, 'any'),
      num('soluteMolarMass', 'Solute molar mass (g/mol)', 58.44, 0.000000001, 1000000, 'any')
    ],
    actionLabel: 'Calculate solution point',
    outputTitle: 'Colligative result',
    outputNote: 'Uses the entered solute molar mass. Ideal dilute behaviour is assumed.',
    autoRun: true
  },
  {
    slug: 'arrhenius-equation-calculator',
    name: 'Arrhenius Equation Calculator',
    metaTitle: 'Arrhenius Equation Calculator | ReelFlow',
    desc: 'Calculate a rate constant, activation energy or temperature with the Arrhenius equation.',
    primaryKeyword: 'Arrhenius Equation Calculator',
    relatedTerms: ['activation energy', 'rate constant', 'temperature dependence'],
    relatedSlugs: ['reaction-enthalpy-calculator', 'half-life-calculator', 'chemistry-unit-converter'],
    fields: [
      select('mode', 'Solve for', 'find-k2', [['find-k2', 'Find final rate constant k2'], ['find-ea', 'Find activation energy Ea'], ['find-t2', 'Find final temperature T2']]),
      num('k1', 'Initial rate constant k1', 0.01, 0.000000000000000000001, 1000000000000, 'any'),
      num('t1', 'Initial temperature T1', 298, 0.001, 100000, 'any'),
      num('k2', 'Final rate constant k2', '', 0.000000000000000000001, 1000000000000, 'any'),
      num('t2', 'Final temperature T2', 308, 0.001, 100000, 'any'),
      num('activationEnergy', 'Activation energy Ea (J/mol)', 50000, 0.001, 1000000000, 'any'),
      select('tempUnit', 'Temperature unit', 'K', [['K', 'kelvin'], ['C', 'degrees Celsius']])
    ],
    actionLabel: 'Solve Arrhenius equation',
    outputTitle: 'Arrhenius result',
    outputNote: 'Activation energy must be in J/mol. Temperatures are converted to kelvin before calculation.',
    autoRun: true
  },
  {
    slug: 'reaction-enthalpy-calculator',
    name: 'Reaction Enthalpy Calculator',
    metaTitle: 'Reaction Enthalpy Calculator | ReelFlow',
    desc: 'Estimate reaction enthalpy from formation enthalpies or from bonds broken and formed.',
    primaryKeyword: 'Reaction Enthalpy Calculator',
    relatedTerms: ['formation enthalpy', 'bond energy', 'thermochemistry'],
    relatedSlugs: ['chemical-equation-balancer', 'stoichiometry-calculator', 'arrhenius-equation-calculator'],
    fields: [
      select('mode', 'Method', 'formation', [['formation', 'Standard formation enthalpies'], ['bonds', 'Bond energies']]),
      area('equation', 'Reaction equation', '2H2 + O2 -> 2H2O', { rows: 3, spellcheck: false }),
      text('formationValues', 'Formation enthalpies in term order', '0, 0, -285.83', { placeholder: '0, 0, -285.83', spellcheck: false }),
      num('bondsBroken', 'Total energy of bonds broken (kJ/mol)', '', 0, 1000000000, 'any'),
      num('bondsFormed', 'Total energy of bonds formed (kJ/mol)', '', 0, 1000000000, 'any')
    ],
    actionLabel: 'Calculate reaction enthalpy',
    outputTitle: 'Enthalpy result',
    outputNote: 'Formation values must match every term from left to right. Bond energies are positive magnitudes and results are estimates.',
    autoRun: false
  },
  {
    slug: 'radioactive-decay-calculator',
    name: 'Radioactive Decay Calculator',
    metaTitle: 'Radioactive Decay Calculator | ReelFlow',
    desc: 'Calculate the remaining amount, fraction and activity of a radioactive isotope after elapsed time.',
    primaryKeyword: 'Radioactive Decay Calculator',
    relatedTerms: ['isotope half-life', 'remaining activity', 'decay constant'],
    relatedSlugs: ['half-life-calculator', 'chemistry-unit-converter', 'arrhenius-equation-calculator'],
    fields: [
      select('isotope', 'Isotope', 'carbon-14', [['carbon-14', 'Carbon-14'], ['potassium-40', 'Potassium-40'], ['uranium-238', 'Uranium-238'], ['iodine-131', 'Iodine-131'], ['cobalt-60', 'Cobalt-60'], ['tritium', 'Tritium'], ['custom', 'Custom isotope']]),
      num('halfLife', 'Custom half-life', '', 0.000000001, 1000000000000, 'any'),
      num('time', 'Elapsed time', 5730, 0, 1000000000000, 'any'),
      select('timeUnit', 'Time unit', 'year', [['second', 'seconds'], ['minute', 'minutes'], ['hour', 'hours'], ['day', 'days'], ['year', 'years']]),
      num('initialValue', 'Initial amount or activity', 100, 0.000000001, 1000000000000, 'any'),
      select('valueUnit', 'Value unit', 'g', [['g', 'grams'], ['Bq', 'becquerels'], ['kBq', 'kilobecquerels'], ['MBq', 'megabecquerels'], ['atoms', 'atoms']])
    ],
    actionLabel: 'Calculate radioactive decay',
    outputTitle: 'Decay report',
    outputNote: 'Preset half-lives are rounded reference values. Use a measured half-life for precise laboratory work.',
    autoRun: true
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
if (unknown.length) throw new Error('Unknown chemistry tool(s): ' + unknown.join(', '));

const toolsData = readJson('src/_data/tools.json', { tools: [] });
const previousCount = toolsData.tools.length;
const chemistryConfig = readJson('src/_data/chemistryTools.json', {});
let cms = fs.readFileSync(path.join(root, '.pages.yml'), 'utf8');
const tones = ['', 'mint', 'amber', 'rose'];
const bySlug = new Map(tools.map((tool) => [tool.slug, tool]));

const cmsBlock = (tool) => `\n  - name: page-${tool.slug}\n    label: "Tool page: ${tool.name.replace(/"/g, '\\"')}"\n    type: file\n    path: src/_data/toolpages/${tool.slug}.json\n    fields:\n      - name: metaTitle\n        label: SEO title (maximum 60 characters)\n        type: string\n        required: true\n        options:\n          maxlength: 60\n      - name: description\n        label: SEO description (40-160 characters)\n        type: text\n        required: true\n        options:\n          maxlength: 160\n      - name: primaryKeyword\n        label: Primary keyword\n        type: string\n        required: true\n      - name: relatedTerms\n        label: Related terms (2-4)\n        type: string\n        list: true\n        required: true\n      - name: ogTitle\n        label: Social share title\n        type: string\n      - name: ogDescription\n        label: Social share description\n        type: text\n      - name: ldDescription\n        label: Structured data description\n        type: text\n      - name: breadcrumb\n        label: Breadcrumb label\n        type: string\n      - name: kicker\n        label: Kicker\n        type: string\n      - name: h1\n        label: Page heading\n        type: string\n      - name: lede\n        label: Intro paragraph\n        type: text\n      - name: faq\n        label: FAQ items\n        type: object\n        list: true\n        fields:\n          - name: q\n            label: Question\n            type: string\n          - name: a\n            label: Answer\n            type: text\n      - name: related\n        label: Next tools\n        type: object\n        list: true\n        fields:\n          - name: slug\n            label: Tool slug\n            type: string\n          - name: letter\n            label: Letter tile\n            type: string\n          - name: tone\n            label: Tile colour\n            type: select\n            options:\n              values:\n                - name: ""\n                  label: Blue (default)\n                - name: mint\n                  label: Mint\n                - name: amber\n                  label: Amber\n                - name: rose\n                  label: Rose\n          - name: note\n            label: Note\n            type: string\n`;

for (const tool of selected) {
  const index = tools.findIndex((entry) => entry.slug === tool.slug);
  chemistryConfig[tool.slug] = {
    engine: 'chemistry',
    operation: tool.slug,
    autoRun: !!tool.autoRun,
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

  const pageSource = `---\nlayout: layouts/base.njk\ncontentKey: ${tool.slug}\nldType: tool\ncontentType: tool\npermalink: /${tool.slug}/\nsitemap: true\nmainClass: wrap\npageScript: tools/chemistry.js\n---\n{% include "partials/chemistry-tool.njk" %}\n`;
  fs.writeFileSync(path.join(root, 'src', tool.slug + '.njk'), pageSource);

  const contentPath = 'src/_data/toolpages/' + tool.slug + '.json';
  if (!fs.existsSync(path.join(root, contentPath))) {
    const related = tool.relatedSlugs.map((slug, relatedIndex) => ({
      slug,
      letter: bySlug.get(slug).name.charAt(0).toUpperCase(),
      tone: tones[relatedIndex % tones.length],
      note: 'Related chemistry calculator'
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
      kicker: 'Chemistry calculator',
      h1: tool.name,
      lede: tool.desc,
      faq: [
        { q: 'Is ' + tool.name + ' free?', a: 'Yes. It runs entirely in your browser with no account or upload.' },
        { q: 'Are my values uploaded?', a: 'No. The calculation happens locally on your device using JavaScript.' },
        { q: 'Can I use the result for homework or lab work?', a: 'Use it to check calculations, but verify units, assumptions and significant figures before reporting a result.' }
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
    icon: 'flask',
    tone: tones[index % tones.length],
    category: 'Chemistry'
  };
  if (existingIndex === -1) toolsData.tools.push(entry);
  else Object.assign(toolsData.tools[existingIndex], entry);

  if (!cms.includes('path: src/_data/toolpages/' + tool.slug + '.json')) cms += cmsBlock(tool);
}

writeJson('src/_data/chemistryTools.json', chemistryConfig);
writeJson('src/_data/tools.json', toolsData);
fs.writeFileSync(path.join(root, '.pages.yml'), cms);

const count = toolsData.tools.length;
const site = readJson('src/_data/site.json', {});
site.badges = site.badges || {};
site.badges.tools = count + ' free tools';
site.tagline = 'Free, browser-based tools for creators, students and everyday work. Processing stays on your device. No signup.';
site.description = 'Free browser-based creator, chemistry and everyday utility tools.';
site.lastUpdated = '2026-11-29';
writeJson('src/_data/site.json', site);

const home = readJson('src/_data/home.json', {});
for (const field of ['metaTitle', 'description', 'ogDescription', 'toolsTitle']) {
  if (typeof home[field] === 'string') home[field] = home[field].replace(new RegExp('\\b' + previousCount + '\\b', 'g'), String(count));
}
home.description = home.description.replace('PDF and developer work', 'PDF, chemistry and developer work');
home.ogDescription = home.ogDescription.replace('audio and PDF', 'audio, PDF and chemistry calculators');
home.heroLead = home.heroLead.replace('PDF, QR codes and everyday utilities', 'PDF, QR codes, chemistry calculators and everyday utilities');
home.toolsNote = 'Each tool has its own page and runs locally in your browser.';
writeJson('src/_data/home.json', home);

console.log('Generated ' + selected.length + ' chemistry tool(s): ' + selected.map((tool) => tool.slug).join(', '));
console.log('Toolkit total: ' + count);
