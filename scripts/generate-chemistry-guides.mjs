import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(fs.readFileSync(path.join(siteRoot, 'src/_data/tools.json'), 'utf8')).tools;
const chemistry = registry.filter((tool) => tool.category === 'Chemistry');
const bySlug = new Map(chemistry.map((tool) => [tool.slug, tool]));
const pageDir = path.join(siteRoot, 'src/_data/toolpages');
const toolpages = Object.fromEntries(chemistry.map((tool) => [
  tool.slug,
  JSON.parse(fs.readFileSync(path.join(pageDir, tool.slug + '.json'), 'utf8'))
]));

const content = {
  'molar-mass-calculator': {
    angle: 'atomic weights, formulas and unit-aware molar mass',
    intro: [
      'A formula is compact, but every symbol and subscript carries quantitative meaning. The Molar Mass Calculator expands that notation into element counts, a total atom count and a molar mass in grams per mole. It is useful for homework checks, reagent planning and catching transcription errors before a larger calculation begins.',
      'The result is more than a single number. Seeing each element contribution makes it easier to spot a missing bracket, an incorrect hydrate multiplier or a formula that does not match the compound you intended.'
    ],
    purpose: [
      'Use this calculator when you need the mass of one mole of a substance from its chemical formula. Enter ordinary formulas such as C6H12O6, bracketed groups such as Ca(OH)2, or hydrates written with a middle dot, such as CuSO4·5H2O. The parser also accepts Unicode subscript digits.',
      'It is especially helpful before preparing solutions, converting grams to moles or calculating percent composition. A verified molar mass becomes an input to those later steps, so an error here can propagate through an entire worksheet or laboratory plan.'
    ],
    controls: [
      'The Chemical formula field starts with C6H12O6. Type the formula without a separate unit because the output is always reported in g/mol. Spaces are ignored, while parentheses and square brackets group atoms that share a following multiplier.',
      'Calculate molar mass runs the operation explicitly. Reset restores the glucose example. There is no rounding control; the report uses compact significant-digit formatting so very small and very large molar masses remain readable.'
    ],
    example: {
      code: 'Formula: C6H12O6\nMolar mass: 180.156 g/mol\nTotal atoms: 24',
      paragraphs: [
        'With the default glucose formula, six carbon atoms contribute 72.066 g/mol, twelve hydrogen atoms contribute 12.096 g/mol and six oxygen atoms contribute 95.994 g/mol. Their sum is 180.156 g/mol. The atom count is 24 because it includes every atom represented by the subscripts.',
        'Try Ca(OH)2 next. The brackets double both oxygen and hydrogen, giving one calcium, two oxygen and two hydrogen atoms. The reported molar mass is about 74.092 g/mol, not the value obtained by multiplying only the final hydrogen subscript.'
      ]
    },
    output: [
      'The report lists molar mass first, followed by total atoms, one contribution line per element and net charge. Each element line shows the atom count and the standard atomic weight used. Net charge is zero for a neutral formula and positive or negative for common ion notation.',
      'Copy preserves the whole text report, while Download saves a .txt file named after the tool. The status confirms a successful calculation. If the formula contains an unknown symbol or malformed bracket, the pane shows a specific error instead of a partial mass.'
    ],
    limits: [
      'Atomic weights are standard reference values, not isotope-specific masses for a specially enriched sample. The parser does not infer a compound from a name, resolve ambiguous hydration or predict which oxidation state a metal should have. It calculates from the formula exactly as written.',
      'Very large subscripts and unusual synthetic species are accepted only when their element symbols exist in the built-in periodic table. Physical states, reaction arrows and solution concentrations belong in other tools.'
    ],
    mistakes: [
      'Do not place a coefficient such as 2H2O in a formula when you mean one water molecule. The parser treats a leading number as a multiplier, so the result describes two formula units. Coefficients belong in an equation, not in the formula used to calculate one substance.',
      'Check brackets before comparing your answer with a reference. Ca(OH)2 and CaOH2 are different atom counts even though their text looks similar. Also keep molar mass in g/mol separate from molecular mass expressed in atomic mass units.'
    ],
    workflow: [
      'Start from the exact formula on the bottle, worksheet or procedure. Enter it, inspect the element-count lines and compare the total atoms with your own reading of the brackets. Then carry the molar mass into the next calculation with its unit attached.',
      'For a hydrated salt, confirm whether the dot represents water of crystallisation and whether the leading number belongs to the water portion. Save the report when a calculation needs an audit trail.'
    ],
    privacy: 'A formula is usually low-sensitivity, but proprietary compound identifiers and unpublished research can still be confidential. Reset the page before handing over a shared device and review copied reports before placing them in a shared document.',
    takeaways: [
      'The default glucose formula returns a molar mass of 180.156 g/mol and 24 total atoms.',
      'Nested parentheses, square brackets, hydrates and Unicode subscripts are supported.',
      'Each element contribution and the standard atomic weight appear in the report.',
      'Common charge notation is parsed and reported separately from molar mass.',
      'Unknown symbols and malformed groups produce explicit errors.'
    ],
    faq: [
      ['Is molar mass the same as molecular mass?', 'They are numerically related but use different units. This tool reports molar mass in g/mol. Molecular mass is often expressed in atomic mass units for one molecule.'],
      ['Can I enter a hydrate such as CuSO4·5H2O?', 'Yes. Use a middle dot, centered dot or period between the main formula and the water multiplier. The report includes all atoms in the hydrate.'],
      ['Does it use isotope-specific atomic weights?', 'No. It uses standard reference atomic weights for each element. Isotope-enriched samples may need a mass based on their actual isotopic composition.'],
      ['Why does a leading number change the result?', 'A leading whole number is treated as a formula multiplier. Use one formula unit when you want the molar mass of the substance itself.']
    ],
    coverAlt: 'Glucose formula expanded into carbon, hydrogen and oxygen contributions beside its molar mass',
    coverCaption: 'Element counts turn a compact chemical formula into a checkable molar mass calculation.'
  },
  'chemical-formula-parser': {
    angle: 'element counts, bracketed groups, hydrates and ionic charge',
    intro: [
      'Chemical formulas compress several facts into a short string. The Chemical Formula Parser makes those facts visible: which elements are present, how many atoms each contributes, the total atom count, the molar mass and the net ionic charge. It is a useful first step when a formula must be checked before another calculation.',
      'This page focuses on reading notation rather than identifying a substance from its name. A parsed result is only as meaningful as the formula you enter, so the element-count report is designed to make transcription mistakes easy to notice.'
    ],
    purpose: [
      'Use the parser to inspect formulas copied from worksheets, safety documents or laboratory notes. It handles ordinary element symbols, nested groups, hydrate multipliers and common charge forms such as Ca2+, NH4+ or SO4^2-. Unicode subscripts and superscript charges are converted automatically.',
      'The parser also provides a quick molar-mass estimate. That is convenient when you only need to verify a formula, but the dedicated Molar Mass Calculator is clearer when the mass calculation itself is the main task.'
    ],
    controls: [
      'The Chemical formula field begins with Ca(OH)2. Enter one formula at a time without an arrow or physical-state label. Spaces are removed, so formatting from copied text usually does not interfere with the parse.',
      'Parse formula runs the operation and Reset restores the default. There are no mode switches or precision settings. The same rules apply to simple molecules, bracketed groups and charged species.'
    ],
    example: {
      code: 'Formula: Ca(OH)2\nElement counts: Ca=1, H=2, O=2\nTotal atoms: 5\nNet charge: 0',
      paragraphs: [
        'Calcium hydroxide contains one calcium atom and a hydroxide group that appears twice. The group contributes two oxygen atoms and two hydrogen atoms, giving five atoms in total. The report confirms that the closing bracket was read correctly.',
        'For CuSO4·5H2O, the hydrate portion contributes ten hydrogen atoms and five oxygen atoms. Combined with the main formula, the parser reports H=10 and O=9. This makes hydration errors visible before a molar-mass or percent-composition calculation.'
      ]
    },
    output: [
      'The parsed-formula report shows the normalized input, a comma-separated element-count list, total atoms, molar mass and net charge. The normalized input removes spaces and converts subscript characters, helping you compare what was entered with what the parser used.',
      'Copy and Download preserve the report as plain text. Errors name the problem, such as an unknown element symbol or a missing closing bracket, instead of silently ignoring the troublesome part.'
    ],
    limits: [
      'The parser does not translate names into formulas, balance reactions or decide whether a written ion is chemically plausible. It also does not model isotopes, bonding geometry, crystal structure or concentration. Brackets describe counting only.',
      'Hydrates need a clear separator between formula parts. Use a dot for CuSO4·5H2O. A dot inside unrelated text or an unmarked decimal-like separator can make the intended structure ambiguous.'
    ],
    mistakes: [
      'Do not mix a reaction coefficient into the formula field. Entering 2H2O asks the parser to count two water units; it does not create a balanced equation. Keep coefficients in the Equation Balancer.',
      'Charge notation is not an element count. In Ca2+, the 2 describes charge, not two calcium atoms. Likewise, SO4^2- contains four oxygen atoms but carries a charge of minus two.'
    ],
    workflow: [
      'Paste or type one formula, then compare the element-count line with the original notation. Pay special attention to brackets, hydrate dots and any trailing charge. If the counts differ from your expectation, correct the formula before using its molar mass elsewhere.',
      'When documenting a calculation, copy the parsed report alongside the formula. That gives another reader the exact interpretation used, including whether hydration or ionic charge was included.'
    ],
    privacy: 'Parsing happens locally and no formula library or calculation history is uploaded. If the formula belongs to confidential research, avoid syncing the copied text through a shared clipboard and reset the form before leaving the page.',
    takeaways: [
      'The default Ca(OH)2 formula parses to one calcium, two oxygen and two hydrogen atoms.',
      'Nested brackets, hydrate multipliers and Unicode subscripts are supported.',
      'Molar mass and net ionic charge are included in the same report.',
      'Unknown symbols and malformed groups stop the calculation with a clear message.',
      'The parser reads notation but does not identify compounds from names.'
    ],
    faq: [
      ['Can the parser read chemical names?', 'No. Enter a formula using element symbols. It does not convert a name such as calcium hydroxide into Ca(OH)2.'],
      ['How should I enter a hydrate?', 'Use a dot between the main formula and water portion, for example CuSO4·5H2O. The multiplier applies to the following formula part.'],
      ['Does it separate charge from atom counts?', 'Yes. Ca2+ has one calcium atom and a net charge of +2. The charge is not added to the atom count.'],
      ['Can I parse a complete reaction?', 'No. Parse one species at a time. Use the Chemical Equation Balancer for a complete reactant-to-product equation.']
    ],
    coverAlt: 'Calcium hydroxide formula separated into calcium, oxygen and hydrogen counts with brackets highlighted',
    coverCaption: 'A parsed report exposes the atom-counting hidden inside brackets, hydrates and charge notation.'
  },
  'percent-composition-calculator': {
    angle: 'mass fractions by element with controlled decimal places',
    intro: [
      'Percent composition answers a simple question: what fraction of a compound’s mass comes from each element? The Percent Composition Calculator uses a chemical formula and standard atomic weights to calculate those mass percentages. It is useful for checking empirical-data work and understanding why atom counts do not equal mass shares.',
      'The report includes both percentage and element mass per mole. That extra context helps you verify the calculation manually instead of treating the percentages as unexplained numbers.'
    ],
    purpose: [
      'Use this calculator when a formula is known but its elemental mass distribution is needed. Enter compounds such as H2O, NaCl or C6H12O6 and compare the output with experimental composition data or a textbook table.',
      'It also helps diagnose unit and formula mistakes. A compound with many hydrogen atoms may still have a modest hydrogen mass percentage because hydrogen is much lighter than most other elements.'
    ],
    controls: [
      'The Chemical formula field starts with H2O. Decimal places starts at 4 and accepts whole numbers from 0 to 8. Choose the precision that matches the source data rather than copying every displayed digit into a lab report.',
      'Calculate composition runs the tool explicitly. Reset restores water and four decimal places. The formula parser supports the same brackets, hydrates and charge notation used by the other formula tools.'
    ],
    example: {
      code: 'H: 11.1907% (2.016 g/mol)\nO: 88.8093% (15.999 g/mol)\nMolar mass: 18.015 g/mol',
      paragraphs: [
        'Water has two hydrogen atoms and one oxygen atom, but oxygen contributes most of the mass. Dividing 2.016 g/mol by 18.015 g/mol gives about 11.19 percent hydrogen; the remaining 88.81 percent is oxygen.',
        'Set Decimal places to 2 for a compact classroom result. The two percentages may sum to 100.00 in this example, but other compounds can show a small rounding difference. That difference is not an atom-count error.'
      ]
    },
    output: [
      'Each element line contains the mass percentage and the element’s contribution in g/mol. The final note gives the compound molar mass and explains that rounded percentages may not total exactly 100 percent.',
      'Copy and Download save the complete report. The status changes to Calculated after a successful run. Invalid formulas, missing precision or unsupported decimal ranges produce an error in the result pane.'
    ],
    limits: [
      'The calculation assumes the formula represents the sample and uses standard atomic weights. It does not correct for impurities, solvates that were omitted from the formula or isotopic enrichment. Experimental percentages may therefore differ slightly from ideal calculated values.',
      'Decimal places controls display rounding, not the precision of the underlying chemistry. Reporting eight decimal places does not make a textbook formula or approximate atomic weight more accurate.'
    ],
    mistakes: [
      'Do not calculate percentages from atom counts alone. Oxygen has a larger atomic mass than hydrogen, so one oxygen atom can outweigh two hydrogen atoms. Use each element’s mass contribution divided by the total molar mass.',
      'Check the formula before adjusting precision to force a total of 100 percent. A missing bracket or hydrate multiplier changes the chemistry; rounding is only a presentation issue.'
    ],
    workflow: [
      'Enter the verified formula and choose a sensible decimal-place setting. Compare each element’s g/mol contribution with the total, then check whether the percentages align with the expected trend for that compound.',
      'For experimental work, record the formula, atomic-weight basis and displayed precision alongside the result. If the measured composition differs materially, investigate sample purity before changing the formula to fit the data.'
    ],
    privacy: 'The formula and calculated report stay in the browser. Routine educational formulas are low-sensitivity, but unpublished compound data should not be copied into shared documents without checking the intended audience.',
    takeaways: [
      'Water returns about 11.19 percent hydrogen and 88.81 percent oxygen.',
      'Decimal places can be set from 0 to 8 without changing the underlying formula.',
      'Each element line includes both mass percent and g/mol contribution.',
      'Rounded percentages may not add to exactly 100 percent.',
      'The result assumes the written formula and standard atomic weights.'
    ],
    faq: [
      ['Why do the percentages sometimes miss 100 percent?', 'Each element is rounded independently for display. Choose fewer decimal places or sum the unrounded mass fractions when an exact total is needed.'],
      ['Are atom percentages the same as mass percentages?', 'No. Mass percent weights each element by its atomic mass. A larger atom count does not necessarily mean a larger mass share.'],
      ['Can I use a hydrated formula?', 'Yes. Include the water of crystallisation in the formula so its hydrogen and oxygen are counted in the total.'],
      ['Does higher decimal precision improve accuracy?', 'It only changes displayed rounding. Accuracy still depends on the formula, atomic weights and sample composition.']
    ],
    coverAlt: 'Water molecule split into hydrogen and oxygen mass percentage bars with atomic contributions',
    coverCaption: 'Mass percent uses atomic weights, so atom counts and mass shares are not interchangeable.'
  },
  'empirical-formula-calculator': {
    angle: 'simplest whole-number ratios and optional molecular formula',
    intro: [
      'The Empirical Formula Calculator converts element percentages into the simplest whole-number atom ratio. Add a molar mass and it can also suggest the molecular formula. This is a common chemistry workflow: experimental composition supplies the ratio, while molar mass tells you how many empirical units make one molecule.',
      'The calculator exposes the reduced ratios and empirical formula mass so you can check the logic. It does not simply return a formula string with no explanation.'
    ],
    purpose: [
      'Use it for compounds whose percentages are known but whose full formula is unknown. Enter pairs such as C=40.00, H=6.71, O=53.29. The tool converts each percentage to relative moles, divides by the smallest value and reduces the result to whole-number subscripts.',
      'The optional molar mass field is useful when the molecular formula is required. Leave it blank to report only the empirical formula, or enter a measured molar mass to test a whole-number multiplier.'
    ],
    controls: [
      'Element percentages accepts comma, semicolon or newline separated symbol=percentage pairs. The default is C=40.00, H=6.71, O=53.29. Percent signs are optional, and percentages should total approximately 100 percent.',
      'Molar mass is optional and starts blank. Find empirical formula runs the calculation; Reset restores the original percentage example.'
    ],
    example: {
      code: 'Empirical formula: CH2O\nEmpirical formula mass: 30.026 g/mol\nMolecular formula: C6H12O6\nMultiplier: 6',
      paragraphs: [
        'For the default percentages, carbon, hydrogen and oxygen give a 1:2:1 mole ratio after normalisation. The simplest formula is CH2O, with an empirical formula mass of about 30.026 g/mol.',
        'Entering a molar mass of 180.156 g/mol gives a multiplier of six. The molecular formula becomes C6H12O6 and the calculated molecular mass matches the entered value within the allowed tolerance.'
      ]
    },
    output: [
      'The report starts with total percentage, empirical formula and empirical formula mass. It then shows the reduced ratio for each element. When a molar mass is supplied, molecular formula, molecular mass and multiplier are appended.',
      'Copy and Download preserve the report. If the percentages are far from 100 percent or the molar mass is not a reasonable whole-number multiple, the tool returns a targeted error instead of forcing a formula.'
    ],
    limits: [
      'Real percentage data contains measurement error. The calculator allows totals near 100 percent and approximates simple ratios, but noisy data can still produce an uncertain formula. A sensible empirical formula should be checked against the original experiment.',
      'The optional molecular formula requires a meaningful molar mass and a multiplier close to a whole number. It cannot distinguish constitutional isomers or determine structure, bonding or functional groups from percentages alone.'
    ],
    mistakes: [
      'Do not treat the empirical formula as the molecular formula automatically. CH2O is the empirical formula for both formaldehyde and glucose, even though their molecular formulas differ. The molar-mass step is what separates those cases.',
      'Keep percentages in the correct order and use valid element symbols. Duplicate symbols are rejected because merging them silently could hide a data-entry problem. Also avoid adding a percent sign to the optional molar-mass field.'
    ],
    workflow: [
      'Enter every reported element once, check the total and run the calculation. Compare the displayed ratios with a hand calculation using percentage divided by atomic mass. If the ratio is close to a simple fraction, confirm that the reduced formula makes chemical sense.',
      'Only add molar mass when you need the molecular formula. Review the multiplier and calculated molecular mass, then retain both the empirical and molecular results in your notes so the reasoning remains clear.'
    ],
    privacy: 'Percentages and molar-mass values are processed locally. Research composition data may be sensitive even when it contains no names, so review downloaded reports before sharing them outside the intended project.',
    takeaways: [
      'The default carbon, hydrogen and oxygen data reduces to empirical formula CH2O.',
      'An optional molar mass of 180.156 g/mol returns molecular formula C6H12O6.',
      'Percentages should total approximately 100 percent and each element should appear once.',
      'Ratios, empirical mass and multiplier are shown for manual verification.',
      'The result does not determine molecular structure or isomers.'
    ],
    faq: [
      ['What is an empirical formula?', 'It is the simplest whole-number ratio of atoms in a compound. It may or may not be the same as the molecular formula.'],
      ['Why is molar mass optional?', 'Without it, the calculator can determine only the empirical formula. A molar mass is needed to find the molecular formula multiplier.'],
      ['How close must the percentages total be to 100?', 'The accepted range is 95 to 105 percent to allow modest experimental error. Larger discrepancies should be investigated before trusting the ratio.'],
      ['Can this identify a compound uniquely?', 'No. Different compounds can share an empirical formula, and percentages do not reveal structure or functional groups.']
    ],
    coverAlt: 'Carbon, hydrogen and oxygen percentages reducing to a CH2O ratio and then a glucose molecular formula',
    coverCaption: 'Empirical formula gives the simplest atom ratio; molar mass supplies the molecular multiplier.'
  },
  'chemical-equation-balancer': {
    angle: 'atom and charge conservation with smallest whole-number coefficients',
    intro: [
      'The Chemical Equation Balancer finds coefficients that conserve atoms and, when charged species are present, net charge. It uses a linear-system calculation and returns the smallest whole-number ratio it can identify. The result is a mathematical balance of the written species, not a prediction that the reaction will occur.',
      'This distinction matters. A balancer cannot choose products, supply missing conditions or prove a mechanism. It helps you check a reaction you have already written correctly.'
    ],
    purpose: [
      'Use it for textbook equations, reaction worksheets and quick stoichiometry preparation. Enter reactants on the left, products on the right and an arrow between them. The parser supports formulas with brackets, hydrates, ionic charge and common physical-state labels.',
      'Balancing is also a useful error check. If the result is unusually large or the equation has more than one independent coefficient ratio, the written species or formulas may need review.'
    ],
    controls: [
      'The Unbalanced equation field starts with H2 + O2 -> H2O. Separate terms with a plus sign, normally written with spaces around it, and use ->, = or a Unicode arrow between sides. Coefficients may be integers, decimals or simple fractions.',
      'Balance equation runs the operation explicitly. Reset restores the water example. There is no product-suggestion mode and no database of known reactions.'
    ],
    example: {
      code: '2H2 + O2 -> 2H2O\nCoefficient check: Atoms balanced',
      paragraphs: [
        'The default equation needs two hydrogen molecules and one oxygen molecule to produce two water molecules. The output confirms that the atom totals match on both sides and uses the smallest whole-number coefficients.',
        'A more complex check is KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2. The balancer returns 2KMnO4 + 16HCl -> 2KCl + 2MnCl2 + 8H2O + 5Cl2, showing that several species may need adjustment.'
      ]
    },
    output: [
      'The report contains the balanced equation, a coefficient-check line, reactant-term count and product-term count. If any charged species are present, the check explicitly says that atoms and charge are balanced.',
      'Copy and Download save the equation as plain text. Errors explain structural problems such as a missing arrow, an unknown element or an equation that does not have one unique coefficient ratio.'
    ],
    limits: [
      'The solver balances only the species you provide. It does not predict whether a reaction is spontaneous, safe, complete or correctly written. Conditions such as heat, catalysts, solvents and concentration are not modeled.',
      'Some equations are mathematically underdetermined or require species that were omitted. The tool rejects cases without one unique positive coefficient ratio rather than choosing an arbitrary answer.'
    ],
    mistakes: [
      'Never change a chemical subscript to balance an equation. Subscripts define the substance; coefficients define how many formula units participate. Changing H2O to H2O2 creates a different compound.',
      'Do not treat a balanced equation as proof of a real reaction. Also review ionic equations for spectator ions and ensure that charge, not only atoms, is conserved when ions are involved.'
    ],
    workflow: [
      'Write the correct formulas first, then add an arrow and balance the equation. Inspect the returned coefficients and recount one or two elements manually before using the equation in a stoichiometry calculation.',
      'If the solver reports a non-unique ratio, check for duplicate species, missing products or an equation that represents a mixture of independent reactions. Copy the final equation into your notes only after that review.'
    ],
    privacy: 'Equation text is processed locally and is not uploaded. Avoid entering confidential process chemistry into a shared browser session, and remember that a copied balanced equation can reveal details of unpublished experimental work.',
    takeaways: [
      'H2 + O2 -> H2O balances to 2H2 + O2 -> 2H2O.',
      'The solver uses atom counts and charge when ions are present.',
      'Brackets, hydrates, physical-state labels and fractional coefficients are supported.',
      'The output uses whole-number coefficients where a unique ratio exists.',
      'The tool balances written species but does not predict products or reaction conditions.'
    ],
    faq: [
      ['Can it predict the products of a reaction?', 'No. You must write the reactants and products. It only finds coefficients that conserve the written atoms and charge.'],
      ['Why does it reject some equations?', 'An equation may be missing species, contain an invalid formula or have more than one independent coefficient ratio. The tool avoids guessing in those cases.'],
      ['Can I include charges?', 'Yes. Use notation such as H+ or SO4^2-. Charge is included as a conservation row whenever charged species are present.'],
      ['Does a balanced equation mean the reaction will happen?', 'No. Balance is a bookkeeping requirement. Actual reaction behaviour also depends on thermodynamics, kinetics, conditions and safety.']
    ],
    coverAlt: 'Unbalanced hydrogen and oxygen equation transforming into balanced coefficients with atom totals',
    coverCaption: 'Coefficients conserve atoms and charge; subscripts define the substances and must remain unchanged.'
  },
  'stoichiometry-calculator': {
    angle: 'balanced-equation mole ratios and theoretical product mass',
    intro: [
      'The Stoichiometry Calculator turns a known reactant amount into product moles and mass using a balanced equation. It assumes the known amount belongs to the first reactant and the target formula appears on the product side. Those assumptions are stated in the report so the calculation can be audited.',
      'Use it after an equation has been balanced. The calculator will reject an unbalanced input and show a suggested balanced equation instead of silently converting an invalid ratio.'
    ],
    purpose: [
      'Stoichiometry connects the amount of one substance to the amount of another through reaction coefficients. This is useful for theoretical-yield problems, reagent planning and checking whether a proposed product mass is plausible.',
      'The known amount can be entered in grams or moles. When grams are used, the tool converts through the first reactant’s molar mass before applying the product-to-reactant coefficient ratio.'
    ],
    controls: [
      'Balanced equation starts with 2H2 + O2 -> 2H2O. Known amount starts at 4, and Known unit starts at grams. Target product formula starts at H2O and must match a product species by atom count.',
      'Calculate product amount is the main action, but automatic running is enabled. Reset restores all defaults. The equation must already be balanced; the tool does not use the balancer to alter the coefficients you supplied.'
    ],
    example: {
      code: 'Known moles: 1.984127 mol\nProduct amount: 1.984127 mol\nProduct mass: 35.744048 g',
      paragraphs: [
        'Four grams of H2 is about 1.984 moles because hydrogen’s molar mass is about 2.016 g/mol. The equation gives a 2:2 product-to-known-reactant ratio, so the same number of moles of water is expected.',
        'Multiplying by water’s molar mass gives about 35.744 grams. This is a theoretical amount assuming complete conversion of the first reactant; it does not account for side reactions, losses or experimental yield.'
      ]
    },
    output: [
      'The report shows the balanced equation, known substance, known amount, known moles, mole ratio, product amount and product mass. The known-substance line explicitly says first reactant, preventing confusion about which side the amount belongs to.',
      'Copy and Download save the full calculation. Errors identify an unbalanced equation, a missing target product or an invalid amount. Automatic updates make it easy to compare nearby values without pressing the action button each time.'
    ],
    limits: [
      'The calculator assumes complete reaction of the first reactant and 100 percent yield. In a system with several reactants, the first reactant may not actually be limiting; use the Limiting Reagent Calculator for that case.',
      'Target matching uses elemental composition, not structural identity. Isomers with the same formula will match, so confirm that the equation represents the intended product. Gas volumes, solution concentrations and non-stoichiometric compounds need additional context.'
    ],
    mistakes: [
      'Do not use an unbalanced equation or apply a mole ratio directly to grams. Convert the known amount to moles first, apply the coefficient ratio and only then convert to product mass.',
      'Keep the target formula on the product side. Also remember that the known amount always refers to the first reactant in this tool, not whichever reactant happens to be limiting in the real experiment.'
    ],
    workflow: [
      'Balance the equation separately and identify the first reactant. Enter its amount with the correct unit, then choose the target product formula. Compare the displayed mole ratio with the coefficients before accepting the mass.',
      'If more than one reactant is present, run the limiting-reagent check before treating the result as the maximum possible yield. Save the report with the balanced equation and units attached.'
    ],
    privacy: 'All stoichiometry arithmetic stays in the browser. Reaction equations and quantities can be confidential research data, so reset the form and review copied or downloaded reports before sharing them.',
    takeaways: [
      'The known amount always applies to the first reactant in the equation.',
      'Grams are converted to moles before the coefficient ratio is applied.',
      'The default 4 g H2 example produces about 35.744 g H2O.',
      'Unbalanced equations are rejected with a suggested balanced form.',
      'Results assume complete reaction and do not determine the limiting reagent.'
    ],
    faq: [
      ['Which reactant does the known amount describe?', 'The first reactant on the left side of the balanced equation. Reorder the equation deliberately if you need a different known reactant.'],
      ['Can I enter grams?', 'Yes. The tool converts the first reactant’s mass to moles using its formula molar mass, then applies the stoichiometric ratio.'],
      ['Why must the equation already be balanced?', 'The coefficient ratio is only meaningful for a balanced equation. The tool rejects unbalanced input rather than changing your intended reaction.'],
      ['Does this calculate actual laboratory yield?', 'No. It calculates a theoretical amount. Use measured actual yield in the Percent Yield Calculator for efficiency.']
    ],
    coverAlt: 'Balanced hydrogen reaction flowing from known grams through moles to theoretical water mass',
    coverCaption: 'A stoichiometry result is only as reliable as its balanced equation and clearly identified known reactant.'
  },
  'limiting-reagent-calculator': {
    angle: 'reaction extent, excess reactant and theoretical products',
    intro: [
      'The Limiting Reagent Calculator compares the available amount of each reactant in a balanced equation. It divides moles by each coefficient, identifies the smallest reaction extent and calculates how much of every reactant and product remains or forms. This is the practical bridge between a balanced equation and a realistic yield estimate.',
      'The report keeps all reactants visible. That makes it possible to see not only which substance runs out first, but also how much excess material remains.'
    ],
    purpose: [
      'Use this calculator when a reaction has two or more reactants and you need the maximum theoretical product. Enter one amount per reactant in equation order, using either grams or moles for all entries.',
      'It is useful for checking laboratory plans and theoretical-yield worksheets. A reactant with the largest mass is not automatically limiting because molar mass and coefficients both affect the available reaction extent.'
    ],
    controls: [
      'Balanced equation starts with 2H2 + O2 -> 2H2O. Reactant amounts starts with 4, 32, and Amount unit starts at grams. Separate amounts with commas, semicolons or spaces.',
      'Find limiting reactant runs the operation explicitly. Reset restores the default balanced equation and amounts. The equation must already be balanced, and the number of amounts must match the number of reactant terms.'
    ],
    example: {
      code: 'Limiting reactant: H2\nReaction extent: 0.992063 mol\nProduct H2O: 1.984127 mol (35.744048 g)',
      paragraphs: [
        'Four grams of H2 provides about 1.984 moles, which is 0.992 moles of reaction extent because H2 has coefficient 2. Thirty-two grams of O2 provides about 1.000 mole, giving an extent of 1.000.',
        'Hydrogen therefore limits the reaction. About 1.984 moles of water can form, with a small amount of oxygen left over. The report shows both the remaining moles and the remaining grams when the input unit is grams.'
      ]
    },
    output: [
      'The limiting-reagent report includes the balanced equation, limiting formula, reaction extent, a line for each reactant’s available and remaining amount, and a line for each product’s moles and mass.',
      'Copy and Download preserve the complete comparison. Validation catches unbalanced equations, mismatched amount counts and non-positive amounts. Product formulas must be readable chemical formulas so their molar masses can be calculated.'
    ],
    limits: [
      'The tool assumes complete reaction, no side reactions and exact stoichiometric proportions. Real systems may have reversible reactions, incomplete mixing, impurities or competing pathways that reduce the observed yield.',
      'A balanced equation with the same species on both sides can be ambiguous. Review the intended reaction direction and make sure the reactant list represents the starting materials you actually want to compare.'
    ],
    mistakes: [
      'Do not compare raw grams and declare the smaller value limiting. Convert every reactant to moles, divide by its coefficient and compare the resulting extents. The calculator performs those steps, but understanding them helps you check the report.',
      'Avoid entering amounts in mixed units. The single Amount unit applies to every reactant. Also keep the amount order aligned with the equation; a swapped list can make the diagnostic lines misleading.'
    ],
    workflow: [
      'Start with a balanced equation and list the actual starting amount of each reactant. Enter the values in the same order, then check which coefficient-normalised extent is smallest.',
      'Read the excess-reactant lines before planning cleanup or storage. Use the theoretical product amount as the starting point for a percent-yield calculation, not as a promise of isolated product.'
    ],
    privacy: 'Reactant quantities and reaction equations are processed locally. For proprietary process work, avoid leaving the page open on a shared screen and review any exported report before sending it outside the project.',
    takeaways: [
      'Each reactant is converted to moles and divided by its balanced coefficient.',
      'The default 4 g H2 and 32 g O2 example identifies H2 as limiting.',
      'The report shows remaining excess reactant and theoretical product mass.',
      'All amounts must use the same unit and follow equation order.',
      'The calculation assumes complete reaction with no side reactions.'
    ],
    faq: [
      ['Is the reactant with the smallest mass always limiting?', 'No. Molar mass and the balanced coefficient both matter. Compare moles divided by coefficient, not raw mass.'],
      ['Can I use moles instead of grams?', 'Yes. Choose moles in Amount unit and enter every reactant in moles.'],
      ['Why must the equation be balanced first?', 'The coefficients define the reaction extent. Unbalanced coefficients produce an invalid limiting-reactant comparison.'],
      ['Does this predict actual isolated product?', 'No. It gives theoretical product under complete-reaction assumptions. Experimental losses and side reactions reduce actual yield.']
    ],
    coverAlt: 'Hydrogen and oxygen reactant amounts compared by reaction extent with excess oxygen shown',
    coverCaption: 'Limiting reagent is decided by coefficient-normalised moles, not by the largest or smallest starting mass.'
  },
  'percent-yield-calculator': {
    angle: 'actual versus theoretical yield with over-100 warnings',
    intro: [
      'The Percent Yield Calculator compares the amount actually obtained with the theoretical amount from a balanced reaction. It reports percent yield, the numerical product loss and a warning when the actual yield exceeds the theoretical value. The calculation is simple, but interpreting the result requires consistent units and an understanding of experimental loss.',
      'This page is designed for quick checks after a reaction, separation or purification step. It does not calculate the theoretical yield itself; bring that value from a stoichiometry or limiting-reagent calculation.'
    ],
    purpose: [
      'Use it to evaluate reaction efficiency, compare experimental procedures or check a worksheet answer. Enter the theoretical yield and the actual isolated yield in the same unit, then read the percentage.',
      'A result above 100 percent is reported rather than blocked. That is useful for diagnosing wet product, impurities, balance error, incomplete drying or a theoretical amount that was calculated incorrectly.'
    ],
    controls: [
      'Theoretical yield starts at 18, Actual yield starts at 15 and Yield unit starts at grams. The unit menu also includes moles and milligrams. Both quantities must use the selected unit.',
      'Calculate percent yield is the main action, and automatic running is enabled. Reset restores 18, 15 and grams. Theoretical yield must be positive; actual yield may be zero.'
    ],
    example: {
      code: 'Theoretical yield: 18 g\nActual yield: 15 g\nPercent yield: 83.3333%\nProduct loss: 3 g',
      paragraphs: [
        'Divide 15 by 18 and multiply by 100. The result is 83.3333 percent, and the difference between theoretical and actual yield is 3 grams. That difference may reflect transfer loss, side reactions, incomplete conversion or purification losses.',
        'Enter an actual yield of 20 with the same theoretical value and the tool reports 111.1111 percent plus a warning. Investigate the measurement and sample purity before treating that number as exceptional reaction performance.'
      ]
    },
    output: [
      'The yield report lists theoretical yield, actual yield, percent yield and product loss with the chosen unit. When percent yield is above 100, an additional warning explains the most common causes.',
      'Copy and Download save the report as text. Automatic updates recalculate after a short pause. A zero theoretical yield or missing actual value produces an explicit error instead of an infinite percentage.'
    ],
    limits: [
      'Percent yield is only meaningful when theoretical and actual amounts refer to the same pure product and use compatible units. Wet product, residual solvent, salts or unreacted starting material can inflate the measured mass.',
      'A low yield does not identify its own cause. The calculator cannot separate conversion, selectivity, recovery and measurement error. Those require additional experimental observations.'
    ],
    mistakes: [
      'Do not compare grams of crude product with moles of pure theoretical product. Convert both quantities to the same basis before calculating. Also do not use a theoretical yield from an unbalanced equation.',
      'Avoid rounding the theoretical value too early. Keep guard digits through the division and round the final percentage to the precision supported by the measurements.'
    ],
    workflow: [
      'Confirm the theoretical amount from a balanced-equation calculation, then measure the isolated product on a consistent basis. Enter both values with the same unit and review any warning that appears.',
      'Record whether the actual yield is dry or wet and whether it has been purity-corrected. Copy the report into the experiment notes together with those conditions so the percentage can be interpreted later.'
    ],
    privacy: 'Yield values are calculated locally. Experimental quantities can reveal process performance or proprietary formulations, so take care when downloading or copying results into shared lab records.',
    takeaways: [
      'The default 15 g actual and 18 g theoretical values give 83.3333 percent yield.',
      'The report also shows product loss in the selected unit.',
      'Actual yield above 100 percent triggers a measurement and purity warning.',
      'Theoretical and actual quantities must use the same unit and product basis.',
      'The tool evaluates yield but does not diagnose its experimental cause.'
    ],
    faq: [
      ['What if my yield is above 100 percent?', 'Check for moisture, impurities, incomplete drying, balance error and an incorrect theoretical amount. The tool reports the value with a warning.'],
      ['Can I use moles?', 'Yes. Choose moles and make sure both theoretical and actual amounts are expressed in moles of the same product.'],
      ['Why is theoretical yield required?', 'Percent yield is a comparison with the maximum amount predicted by stoichiometry. The calculator does not derive that maximum from an equation.'],
      ['Does product loss equal the reason for low yield?', 'No. It is only the numerical difference. Experimental investigation is needed to identify conversion, recovery or measurement causes.']
    ],
    coverAlt: 'Actual and theoretical product bars comparing an 83.33 percent yield with a product loss value',
    coverCaption: 'Percent yield compares like-for-like product amounts and needs an explicit purity and moisture basis.'
  },
  'molarity-calculator': {
    angle: 'solute amount, final solution volume and molarity',
    intro: [
      'The Molarity Calculator finds concentration from solute amount and final solution volume. You can enter the solute as mass or moles, choose millilitres or litres, and receive a report that shows the intermediate mole calculation. That transparency helps prevent a common error: using solvent volume instead of final solution volume.',
      'Molarity is one of the most common solution units in chemistry. A quick local calculator is useful for classroom exercises, dilution planning and checking preparation recipes before measuring reagents.'
    ],
    purpose: [
      'Use it when you know how much solute went into a solution and how much solution was finally prepared. Mass input requires molar mass; mole input does not. The result is reported in mol/L.',
      'It also helps sanity-check concentration values. If the same solute amount is dissolved in a larger final volume, the molarity should fall proportionally.'
    ],
    controls: [
      'Solute input starts at Mass. Solute mass or moles starts at 10, molar mass starts at 40 g/mol and solution volume starts at 500 mL. Volume unit can be millilitres or litres.',
      'Calculate molarity is the main action, with automatic running enabled. Reset restores the default example. When Solute input is Moles, the molar-mass field is ignored.'
    ],
    example: {
      code: 'Moles of solute: 0.25 mol\nSolution volume: 0.5 L\nMolarity: 0.5 mol/L',
      paragraphs: [
        'Ten grams of a solute with molar mass 40 g/mol is 0.25 mole. A final volume of 500 mL is 0.5 L. Dividing 0.25 by 0.5 gives a molarity of 0.5 mol/L.',
        'Switch Solute input to Moles and enter 0.25 directly. The result stays the same, showing that the mass and mole routes are internally consistent when the molar mass is correct.'
      ]
    },
    output: [
      'The concentration report lists solute amount, moles of solute, solution volume in litres and molarity. The note reminds you that volume means the final solution volume after dissolving the solute.',
      'Copy and Download save the report. Automatic running updates after field changes, while Reset restores all defaults. Missing or non-positive values produce clear validation messages.'
    ],
    limits: [
      'The calculator assumes the stated solute amount fully dissolves and the final volume is measured accurately. It does not model volume contraction, solubility limits, temperature effects or partial dissociation into ions.',
      'Molarity changes with temperature because solution volume can change. For high-precision work, record the preparation temperature and use the concentration convention required by the procedure.'
    ],
    mistakes: [
      'Do not divide by the mass of solvent or by the volume of water added before the solute. Use the final solution volume after everything is mixed and made up to the mark.',
      'Check the unit conversion. Five hundred millilitres is 0.5 litres, not 500 litres. Also confirm that the entered molar mass belongs to the actual solute form, including any hydrate.'
    ],
    workflow: [
      'Identify the solute amount and convert mass to moles if needed. Enter the final solution volume with its unit, then compare the result with the target concentration on the procedure.',
      'For preparation work, use the Solution Preparation Calculator to find the required mass or stock volume, then return here to verify the intended molarity.'
    ],
    privacy: 'Solution values are processed entirely in the browser. Routine classroom calculations are low-sensitivity, but formulation data should be reviewed before exporting or copying it into a shared document.',
    takeaways: [
      'The default 10 g, 40 g/mol and 500 mL example gives 0.5 mol/L.',
      'Mass input is converted to moles; mole input skips molar mass.',
      'Volume can be entered in millilitres or litres.',
      'The report uses final solution volume, not solvent volume.',
      'Temperature, solubility and dissociation effects are not modeled.'
    ],
    faq: [
      ['Should I enter solvent volume or solution volume?', 'Enter the final solution volume after the solute has dissolved and the solution has been made up to its final mark.'],
      ['Does molar mass matter when I enter moles?', 'No. The molar-mass field is ignored in Moles mode because the amount is already expressed in mol.'],
      ['Can I use microlitres?', 'This calculator offers millilitres and litres. Convert microlitres to millilitres before entering the value.'],
      ['Why can real molarity differ slightly from the calculation?', 'Dissolution, temperature-related volume changes, incomplete mixing or measurement uncertainty can affect the prepared concentration.']
    ],
    coverAlt: 'Solute mass and final solution volume flowing through moles to a molarity result',
    coverCaption: 'Molarity uses moles of solute divided by final solution volume in litres.'
  },
  'dilution-calculator': {
    angle: 'C1V1 equals C2V2 with a selectable unknown',
    intro: [
      'The Dilution Calculator solves C1V1 = C2V2 for one missing value. Choose whether you need the initial concentration, initial volume, final concentration or final volume, then fill the other three fields. It also reports the dilution factor so the relationship between stock and final solution stays visible.',
      'Dilution arithmetic is widely used, but a correct number can still be wrong if the concentration or volume units are mixed. This page keeps each unit choice explicit and validates the values used in the equation.'
    ],
    purpose: [
      'Use it to prepare a lower-concentration solution from a stock, find the volume of stock needed for a target, or work backwards to an unknown concentration. The same equation applies as long as both concentration values use one unit and both volume values use one unit.',
      'It is useful for checking serial dilution plans and laboratory recipes. The dilution factor provides a quick reasonableness check: a larger factor should produce a lower final concentration.'
    ],
    controls: [
      'Solve for starts at Final volume V2. C1 starts at 2, C2 at 0.5 and V1 at 100 mL, while V2 is blank. Concentration unit starts at mol/L and volume unit at millilitres.',
      'Solve dilution is the main action, with automatic running enabled. Reset restores the default unknown-volume setup. The field selected in Solve for is ignored as an input and calculated from the others.'
    ],
    example: {
      code: 'C1V1 = C2V2\nV2: 400 mL\nDilution factor: 4×',
      paragraphs: [
        'With C1 equal to 2, V1 equal to 100 mL and C2 equal to 0.5, rearrange the equation to V2 = C1V1/C2. The result is 400 mL, and the dilution factor is 4.',
        'That means the final solution is four times more dilute than the stock. In practice, place the 100 mL stock in a suitable vessel and add diluent to a final volume of 400 mL rather than adding 400 mL of diluent.'
      ]
    },
    output: [
      'The dilution report shows the governing equation, all four values with their selected units and the dilution factor C1/C2. This makes it easy to spot a reversed ratio or a volume entered in the wrong unit.',
      'Copy and Download save the report. Automatic running refreshes the result after edits. If a required value is blank or non-positive, the tool names the missing field.'
    ],
    limits: [
      'The calculator assumes volumes are additive only through the final-volume convention and does not model contraction, mixing heat or non-ideal behavior. Always make up to the final volume rather than relying on a guessed solvent volume.',
      'The selected concentration unit is a label shared by C1 and C2. It does not convert between mol/L and g/L. Convert the concentration basis first if your stock and target use different units.'
    ],
    mistakes: [
      'Do not solve with mismatched units. If V1 is in millilitres, V2 must also be in millilitres. If the stock is in mol/L and the target is in g/L, use a concentration converter before applying C1V1 = C2V2.',
      'Avoid confusing dilution factor with added diluent volume. A fourfold dilution of 100 mL gives 400 mL final solution, which requires about 300 mL of diluent under ideal volume assumptions.'
    ],
    workflow: [
      'Choose the unknown first, enter the three known values and confirm both unit selectors. Read the dilution factor as a quick check before measuring anything.',
      'Translate the result into a preparation instruction that says final volume explicitly. For work with hazardous or concentrated stocks, follow the laboratory procedure and safety controls rather than relying on the calculator alone.'
    ],
    privacy: 'Dilution inputs stay local and are not uploaded. Stock formulations and process concentrations may be sensitive, so review copied results and reset the page before using a shared device.',
    takeaways: [
      'The calculator solves for C1, V1, C2 or V2 from C1V1 = C2V2.',
      'The default stock example gives V2 = 400 mL and a fourfold dilution.',
      'Both concentrations must share one unit, and both volumes must share one unit.',
      'Dilution factor is C1 divided by C2.',
      'Preparation should use final solution volume, not an assumed solvent volume.'
    ],
    faq: [
      ['Which field should be blank?', 'Leave the field selected in Solve for blank. Enter the other three values; the calculator ignores the selected field as an input.'],
      ['Can concentration units differ between C1 and C2?', 'Not in this tool. Convert both to the same concentration unit before using the dilution equation.'],
      ['Does V2 include the stock volume?', 'Yes. V2 is the final total solution volume, including the stock and added diluent.'],
      ['Why does the dilution factor help?', 'It is C1/C2. A factor of 4 means the final concentration should be one quarter of the stock concentration.']
    ],
    coverAlt: 'Stock solution C1 and V1 flowing through the dilution equation to a larger final volume',
    coverCaption: 'C1V1 equals C2V2 only when concentration units and volume units are consistent.'
  },
  'solution-preparation-calculator': {
    angle: 'solid mass and stock-volume preparation recipes',
    intro: [
      'The Solution Preparation Calculator converts a target molarity and final volume into the amount of material needed. Choose a solid to calculate solute mass, or choose a stock solution to calculate stock volume and diluent volume. The report is written as a practical recipe rather than only returning a concentration.',
      'This makes it useful before opening reagents. You can check the scale of the preparation, confirm that the stock is concentrated enough and see the final-volume instruction alongside the calculated amount.'
    ],
    purpose: [
      'Use the solid mode when the solute has a known molar mass. Use stock mode when a more concentrated solution is already available. Both modes begin with target concentration and final solution volume.',
      'The calculator is also a useful cross-check for dilution work. Its stock-volume result should agree with C1V1 = C2V2 when the same values are entered.'
    ],
    controls: [
      'Preparation method starts at Dissolve a solid. Target concentration starts at 0.1 mol/L, final volume at 250 mL, solute molar mass at 40 g/mol and stock concentration at 1 mol/L.',
      'Calculate preparation amounts runs the operation, with automatic running enabled. Reset restores the solid example. Fields that do not apply to the selected method are ignored.'
    ],
    example: {
      code: 'Solid method\nRequired moles: 0.025 mol\nSolute mass: 1 g\n\nStock method\nStock volume required: 25 mL\nDiluent volume: 225 mL',
      paragraphs: [
        'For 250 mL of 0.1 mol/L solution, the required amount is 0.025 mole. With a molar mass of 40 g/mol, that is 1 gram of solid. Dissolve it in less than 250 mL, then make up to the final volume.',
        'Using a 1 mol/L stock instead requires 25 mL of stock. Add diluent and mix to a final volume of 250 mL, corresponding to 225 mL of diluent under the calculator’s volume bookkeeping.'
      ]
    },
    output: [
      'Solid mode reports target concentration, final volume, required moles and solute mass. Stock mode reports target concentration, final volume, stock concentration, stock volume and diluent volume.',
      'Copy and Download save the recipe. The notes explain how to reach the final volume safely in conceptual terms. Validation rejects a stock concentration below the target because dilution cannot increase concentration.'
    ],
    limits: [
      'The calculator does not choose safe glassware, account for dissolution heat or specify mixing order for a particular chemical. Follow the reagent’s safety data sheet and the laboratory procedure for those details.',
      'It assumes complete dissolution, accurate molar mass and ideal volume bookkeeping. Hydrates, impurities, temperature effects and volume contraction may require an adjusted recipe or empirical verification.'
    ],
    mistakes: [
      'Do not add the calculated solvent volume to the solid and assume the result is the target volume. Always make up to the final solution volume after dissolution.',
      'Check whether the stock is more concentrated than the target. A stock equal to the target requires no diluent, while a weaker stock cannot produce the desired concentration by dilution.'
    ],
    workflow: [
      'Select the preparation method and enter the target concentration and final volume. In solid mode, confirm the molar mass; in stock mode, confirm the actual stock concentration.',
      'Read the entire recipe before measuring. Prepare the solution according to the relevant safety procedure, mix thoroughly and label it with concentration, preparation date and any storage requirements.'
    ],
    privacy: 'Preparation values are processed locally. Formulation recipes can be commercially sensitive, so avoid exporting them to shared locations without checking the intended audience and permissions.',
    takeaways: [
      'The default solid recipe requires 1 g of a 40 g/mol solute for 250 mL of 0.1 mol/L solution.',
      'Stock mode reports both stock volume and diluent volume.',
      'The final volume includes solute or stock plus added diluent.',
      'A stock weaker than the target is rejected.',
      'Chemical-specific safety and dissolution steps remain outside the calculator.'
    ],
    faq: [
      ['Should I dissolve the solid in the full final volume?', 'Usually dissolve it in less than the final volume, then add diluent to reach the final volume after dissolution is complete. Follow the chemical-specific procedure.'],
      ['How is stock volume calculated?', 'It uses C1V1 = C2V2, with the stock concentration as C1 and the target concentration as C2.'],
      ['What if the stock concentration equals the target?', 'The required stock volume equals the final volume and the diluent volume is zero. No dilution is needed.'],
      ['Does the tool account for hydration or purity?', 'No. Adjust the molar mass or purity basis yourself before relying on the calculated mass.']
    ],
    coverAlt: 'Target solution recipe branching into a solid mass calculation and a stock dilution calculation',
    coverCaption: 'A preparation recipe must end at a measured final volume, not an assumed amount of solvent.'
  },
  'concentration-converter': {
    angle: 'molarity, mass concentration, mass percent, ppm and ppb',
    intro: [
      'The Concentration Converter moves between molarity, mass concentration, mass percent, ppm and ppb. Some conversions need only a unit factor; others need solute molar mass or solution density. The tool asks for both and states which values were used, making the assumptions visible.',
      'This is useful because concentration labels are easy to confuse. One milligram per litre, one part per million and one micromole per litre are not automatically interchangeable, especially when density or molar mass changes.'
    ],
    purpose: [
      'Use it to translate a concentration from a specification, worksheet or laboratory report into the unit needed for another calculation. Molar-to-mass conversion requires molar mass. Conversion between mass-fraction units and mass or molar concentration uses solution density, while direct ppm-to-ppb conversion does not need density.',
      'It is also useful for checking the common dilute-water approximation. For water-like density, 1 ppm is approximately 1 mg/L, but the exact relationship still depends on density.'
    ],
    controls: [
      'Value starts at 1, From unit at mol/L and To unit at mmol/L. Molar mass starts at 40 g/mol and solution density at 1 g/mL. The menus include molar, mass-concentration and mass-fraction units.',
      'Convert concentration is the main action, with automatic running enabled. Reset restores the default molar-to-millimolar example. Required auxiliary values are validated only when the selected conversion needs them.'
    ],
    example: {
      code: '1 mol/L = 1000 mmol/L\n1 ppm = 1000 ppb without density\n1 ppm at density 1 g/mL = 0.001 g/L\n10 g/L at density 1 g/mL = 1%',
      paragraphs: [
        'One mole per litre contains 1000 millimoles per litre, so the default conversion returns 1000 mmol/L. This is a direct molar-unit factor and does not depend on density or molar mass.',
        'Direct mass-fraction conversion also needs no density: one ppm equals 1000 ppb because the same density factor would appear on both sides and cancel. Density matters when converting a mass fraction to mass or molar concentration. At 1 g/mL, one ppm corresponds to 0.001 g/L, and ten grams per litre corresponds to one mass percent.'
      ]
    },
    output: [
      'The conversion report lists the input, output, molar mass and density, marking auxiliary values as not required when they are unnecessary. The notes explain when density or molar mass enters the conversion and when a direct unit factor is enough.',
      'Copy and Download save the report. Errors identify missing molar mass or density and reject unsupported or mismatched unit choices. Automatic updates make comparisons between units quick.'
    ],
    limits: [
      'Mass-percent and ppm results use the density you enter. Density can vary with temperature and composition, so use a measured or appropriately sourced value when precision matters.',
      'The converter treats the stated units literally and does not infer whether a percentage means w/w, w/v or v/v. The menu uses mass percent. Molarity also does not describe dissociation into multiple ions.'
    ],
    mistakes: [
      'Do not convert molarity to g/L without the correct molar mass, and do not treat ppm as mg/L for every solution. The approximation is convenient for dilute water but is not universal.',
      'Check which quantity the percentage describes. A mass-percent value is a mass fraction, whereas a w/v percentage is mass per volume. Mixing those conventions produces a large error.'
    ],
    workflow: [
      'Identify the source and target unit families first. Enter molar mass for conversions between molar and non-molar concentration, and density for conversions between mass fraction and mass or molar concentration. Review the auxiliary-value lines before accepting the output.',
      'Carry the exact target unit into the next calculation. If the destination is a dilution or preparation problem, make sure its concentration input uses that same basis.'
    ],
    privacy: 'Concentration values stay in the browser. Product specifications and formulation data may be sensitive, so review exported reports before sharing them outside the intended team.',
    takeaways: [
      'The default 1 mol/L to mmol/L conversion returns 1000 mmol/L.',
      'Molar-to-mass conversion requires the correct solute molar mass.',
      'Mass-fraction conversions use density only when crossing to mass or molar concentration.',
      'At density 1 g/mL, 1 ppm is exactly treated as 0.001 g/L by the mass-fraction relation.',
      'The percentage menu means mass percent, not w/v or v/v.'
    ],
    faq: [
      ['When do I need density?', 'Density is required when converting between mass percent, ppm or ppb and mass or molar concentration. Direct conversion within the mass-fraction family does not need it.'],
      ['When do I need molar mass?', 'Molar mass is required when converting between molar concentration and mass concentration.'],
      ['Is one ppm always one mg/L?', 'It is approximately true for dilute water-like density, but the exact conversion uses solution density. The tool makes that assumption explicit.'],
      ['Does the tool handle w/v percentages?', 'No. The percent option is mass percent. Convert w/v values to g/L or another supported basis first.']
    ],
    coverAlt: 'Concentration units connected by molar mass and density with ppm and mass percent examples',
    coverCaption: 'Concentration conversion depends on the unit family and the explicit molar-mass or density assumption.'
  },
  'ph-calculator': {
    angle: 'strong and weak acid or base pH with equilibrium assumptions',
    intro: [
      'The pH Calculator handles strong acids, strong bases, weak acids and weak bases. It calculates hydrogen ion concentration and then pH, using Ka or Kb for weak electrolytes. The report also shows pOH and states the assumptions behind the result.',
      'pH problems often look simpler than they are because activity, water autoionisation and weak-electrolyte equilibrium can matter. This tool is intended for common ideal-solution calculations, with its limits stated alongside the answer.'
    ],
    purpose: [
      'Use it for standard concentration-based pH exercises and quick checks of strong or weak electrolyte solutions. Select the solution type, enter formal concentration and provide Ka or Kb when the weak mode requires it.',
      'It is useful for comparing acid and base solutions of equal concentration. A strong acid and a weak acid at the same formal concentration generally do not produce the same hydrogen ion concentration or pH.'
    ],
    controls: [
      'Solution type starts at Strong acid. Formal concentration starts at 0.1 mol/L, Ka or Kb at 0.000018 and temperature at 25 C. The weak modes require the equilibrium constant field.',
      'Calculate pH is the main action, with automatic running enabled. Reset restores the strong-acid example. Temperature is contextual; the calculation uses a fixed water ion-product value.'
    ],
    example: {
      code: 'Strong acid, 0.1 mol/L\nHydrogen ion concentration: 0.1 mol/L\npOH: 13\npH: 1',
      paragraphs: [
        'For a strong acid at 0.1 mol/L under the ideal complete-dissociation assumption, hydrogen ion concentration is 0.1 mol/L. The negative base-ten logarithm gives pH 1, and pOH is 13.',
        'For a weak acid, the calculator solves the concentration, charge-balance and equilibrium relationships instead of setting hydrogen ion concentration equal to formal concentration. Water autoionization is included, which keeps extremely dilute solutions from producing impossible acidic or basic pH values.'
      ]
    },
    output: [
      'The pH report includes solution type, formal concentration, hydrogen ion concentration, pOH and pH. The notes say that activity coefficients are ignored, water autoionization is included through charge balance and the water ion product is fixed at 1×10^-14.',
      'Copy and Download save the report. Invalid modes, missing equilibrium constants or impossible concentrations produce explicit errors. Automatic updates recalculate as the selected solution type changes.'
    ],
    limits: [
      'The calculation uses ideal behaviour and does not correct for ionic strength, activity coefficients or temperature-dependent Kw. Very concentrated solutions and high-precision work require a more complete equilibrium model.',
      'Weak-acid and weak-base modes solve a simple one-equilibrium system. Mixtures, polyprotic acids, amphoteric substances and buffers need additional treatment.'
    ],
    mistakes: [
      'Do not use Ka for a weak base or Kb for a weak acid. The field label changes meaning with Solution type, so verify the selected mode before entering the equilibrium constant.',
      'Remember that pH is logarithmic. A tenfold change in hydrogen ion concentration changes pH by one unit, not by a factor of ten in the pH number itself.'
    ],
    workflow: [
      'Choose the correct electrolyte category, enter formal concentration and add the equilibrium constant for a weak mode. Read the hydrogen ion line before the final pH so you can check the direction of the result.',
      'For buffer or titration work, use the dedicated calculators. For high-accuracy measurements, compare the calculated pH with a calibrated meter and account for temperature and activity.'
    ],
    privacy: 'Solution inputs are processed locally. Routine pH values are low-sensitivity, but process-monitoring data can be confidential; review exported results before sharing them.',
    takeaways: [
      'The default 0.1 mol/L strong-acid example returns pH 1.',
      'Weak modes use Ka or Kb with concentration, charge balance and water autoionization.',
      'The report includes hydrogen ion concentration and pOH as well as pH.',
      'Activity coefficients are ignored and Kw is fixed at 1×10^-14.',
      'Temperature is contextual rather than a correction in this tool.'
    ],
    faq: [
      ['Does temperature change the calculated pH?', 'Not in this version. The entered temperature is contextual, while Kw is fixed at 1×10^-14. Use temperature-specific data for precise work.'],
      ['What is the difference between strong and weak modes?', 'Strong modes assume complete dissociation. Weak modes use Ka or Kb to solve the equilibrium concentration.'],
      ['Can this calculate buffer pH?', 'Use the Buffer pH Calculator for a weak acid and conjugate base mixture. This tool is for single strong or weak electrolyte modes.'],
      ['Why are activity effects ignored?', 'The calculator uses concentrations directly. Concentrated or high-ionic-strength solutions may need activity-based equilibrium calculations.']
    ],
    coverAlt: 'Strong and weak acid concentration flowing through hydrogen ion concentration to a pH scale',
    coverCaption: 'A pH result depends on electrolyte strength, equilibrium constants and the assumptions used for activity.'
  },
  'buffer-ph-calculator': {
    angle: 'Henderson-Hasselbalch pH and buffer ratio',
    intro: [
      'The Buffer pH Calculator applies the Henderson–Hasselbalch equation to a weak acid and its conjugate base. It reports pH, the base-to-acid ratio and a qualitative note about whether that ratio falls within the usual useful buffer range. This makes the arithmetic and the capacity context visible together.',
      'Buffer calculations are sensitive to the pKa value and the actual equilibrium concentrations. The tool asks for both concentrations explicitly rather than inferring them from a recipe.'
    ],
    purpose: [
      'Use it when you know the weak acid’s pKa and the concentrations of acid and conjugate base in a buffer. Equal concentrations give pH equal to pKa; unequal concentrations shift pH in the direction expected from the ratio.',
      'It is useful for preparing acetate, phosphate or other common buffer systems and for checking whether a proposed ratio is likely to provide useful capacity.'
    ],
    controls: [
      'Acid pKa starts at 4.76, weak acid concentration at 0.1 mol/L and conjugate base concentration at 0.1 mol/L. Temperature starts at 25 C and is contextual.',
      'Calculate buffer pH is the main action, with automatic running enabled. Reset restores the equal-concentration acetate-like example. Both concentrations must be positive.'
    ],
    example: {
      code: 'pKa: 4.76\nBase/acid ratio: 1\npH: 4.76\nCapacity note: useful buffer range',
      paragraphs: [
        'With equal acid and base concentrations, the logarithm of the ratio is zero. The Henderson–Hasselbalch equation therefore gives pH 4.76, exactly equal to the entered pKa.',
        'Double the conjugate base concentration while leaving acid unchanged and the ratio becomes 2. The pH rises by about 0.301 units, showing why small ratio changes can matter in buffer preparation.'
      ]
    },
    output: [
      'The buffer report shows pKa, both concentrations, the base-to-acid ratio, pH and a capacity note. The notes explain that the equation uses equilibrium concentrations and that pKa should match the experiment temperature.',
      'Copy and Download save the report. Automatic updates recalculate after edits. Missing or non-positive values are rejected, and the status confirms a successful calculation.'
    ],
    limits: [
      'The Henderson–Hasselbalch equation is an approximation that becomes less reliable at very low buffer concentrations or extreme ratios. Activity effects, additional equilibria and pKa temperature dependence are not modeled.',
      'The tool does not calculate buffer capacity in mol/L or account for the amount of acid or base that will be added. It reports only whether the ratio lies inside a commonly useful range.'
    ],
    mistakes: [
      'Do not swap acid and conjugate base in the ratio. The equation uses base divided by acid. Reversing them moves the calculated pH in the wrong direction.',
      'Use a pKa appropriate to the buffer system and temperature. A pKa copied from a different compound or measurement condition can produce a precise-looking but incorrect pH.'
    ],
    workflow: [
      'Confirm the buffer pair and enter a temperature-appropriate pKa. Calculate the required acid-to-base ratio from the target pH, then use the concentrations that match your preparation method.',
      'Check the capacity note and the total concentration before relying on the buffer. Verify the prepared pH experimentally when the application is sensitive.'
    ],
    privacy: 'Buffer inputs are calculated locally. Formulation details may be proprietary, so review downloaded reports and avoid leaving sensitive buffer recipes open on a shared screen.',
    takeaways: [
      'Equal acid and base concentrations give pH equal to pKa.',
      'The default pKa 4.76 example returns pH 4.76.',
      'The report shows the base-to-acid ratio and a qualitative capacity note.',
      'The entered pKa should match the experiment temperature.',
      'Activity effects and quantitative buffer capacity are not modeled.'
    ],
    faq: [
      ['Why does equal acid and base give pH equal to pKa?', 'The base-to-acid ratio is 1, and log10(1) is zero, so the Henderson–Hasselbalch equation reduces to pH = pKa.'],
      ['What ratio is considered a useful buffer range?', 'The tool uses a base-to-acid ratio from 0.1 to 10 as a common practical range. Total concentration and application also matter.'],
      ['Does temperature change the result directly?', 'No direct correction is applied. Temperature matters because the appropriate pKa can change, so use a pKa measured at the working temperature.'],
      ['Can this calculate buffer capacity?', 'No. It reports pH and a qualitative ratio note, not the amount of acid or base the buffer can absorb.']
    ],
    coverAlt: 'Weak acid and conjugate base ratio entering the Henderson-Hasselbalch equation and a pH scale',
    coverCaption: 'Buffer pH depends on pKa and the base-to-acid ratio; useful capacity also depends on total concentration.'
  },
  'ideal-gas-calculator': {
    angle: 'PV equals nRT with pressure, volume and temperature units',
    intro: [
      'The Ideal Gas Calculator solves PV = nRT for pressure, volume, temperature or moles. It converts the selected pressure, volume and temperature units before calculating, then reports the complete gas state in kPa, litres, kelvin and moles. This reduces unit errors and lets you inspect all four variables together.',
      'The ideal gas law is an approximation, not a universal description of real gases. The result is most reliable when pressure is moderate and temperature is well above the gas’s condensation range.'
    ],
    purpose: [
      'Use it for standard gas-law problems, quick stoichiometric gas-volume checks and consistency tests. Choose the unknown, leave its input unused and provide the other three quantities with their units.',
      'Reporting the entire state is helpful when a result will be reused. You can copy pressure in kPa, volume in litres, temperature in kelvin and amount in moles without rebuilding the conversions manually.'
    ],
    controls: [
      'Solve for starts at Moles n. The default state uses n = 1, P = 101.325 kPa, V = 24.465 L and T = 25 C. Pressure units include kPa, Pa, atm, bar and mmHg; volume units include L, mL and m3.',
      'Solve ideal gas law is the main action, with automatic running enabled. Reset restores the default state. Temperature can be entered in Celsius or kelvin and is always converted to absolute temperature.'
    ],
    example: {
      code: 'P = 101.325 kPa\nV = 24.465 L\nT = 298.15 K\nn ≈ 1 mol',
      paragraphs: [
        'At one atmosphere, 25 C and a volume of about 24.465 litres, one mole of ideal gas is internally consistent. The calculator returns approximately one mole because the constants and rounded volume agree closely.',
        'Change Solve for to Volume while keeping the other values. The calculated volume remains close to the default, demonstrating that the four values satisfy the same equation from different directions.'
      ]
    },
    output: [
      'The ideal-gas report lists the solved variable, pressure in kPa, volume in litres, temperature in kelvin and Celsius, moles and the gas constant used. This complete-state format makes unit review straightforward.',
      'Copy and Download save the report. Automatic updates recalculate after edits. Invalid units, missing values or absolute temperatures at or below zero produce clear errors.'
    ],
    limits: [
      'Real gases deviate from ideal behaviour at high pressure, low temperature and near condensation. Intermolecular forces and finite molecular volume are not included. Use a real-gas model when accuracy matters.',
      'The calculator assumes a closed, pure gas amount and does not model gas mixtures by partial pressure, reactions that change moles or leakage. It also does not convert gas volume to liquid volume.'
    ],
    mistakes: [
      'Never enter Celsius directly into PV = nRT. Convert to kelvin first; the tool does this automatically. A temperature of zero Celsius is 273.15 K, not zero K.',
      'Keep pressure and volume units consistent with the gas constant. The tool converts to kPa and litres, so mixing atmospheres with cubic metres without conversion will give a wrong manual answer.'
    ],
    workflow: [
      'Choose the quantity you need, enter the other three values and confirm each unit selector. Review the full gas state before copying the solved value into another problem.',
      'Check whether the ideal approximation is reasonable for the gas and conditions. If not, use measured compressibility data or an appropriate real-gas equation rather than adjusting the result by intuition.'
    ],
    privacy: 'Gas-state inputs are processed locally. Process conditions can be sensitive operational data, so take care when copying or downloading reports from a shared workstation.',
    takeaways: [
      'The calculator solves for pressure, volume, temperature or moles.',
      'The default 25 C, 101.325 kPa and 24.465 L state returns about one mole.',
      'Pressure, volume and temperature units are converted before calculation.',
      'The report shows the complete state in kPa, litres and kelvin.',
      'The ideal model is approximate at high pressure or low temperature.'
    ],
    faq: [
      ['Can I enter temperature in Celsius?', 'Yes. The tool converts Celsius to kelvin before using PV = nRT.'],
      ['Which gas constant is used?', 'The calculation uses R = 8.314462618 L kPa mol^-1 K^-1 after converting pressure and volume.'],
      ['Does it work for gas mixtures?', 'It treats the entered amount as one ideal gas. Mixture problems may require partial pressures and component mole amounts.'],
      ['When is the ideal gas law inaccurate?', 'At high pressure, low temperature or near condensation. Real-gas behaviour then requires additional equations or data.']
    ],
    coverAlt: 'Pressure, volume, temperature and moles arranged around the ideal gas equation with unit conversions',
    coverCaption: 'PV equals nRT becomes reliable only after absolute temperature and compatible units are used.'
  },
  'gas-law-converter': {
    angle: 'Boyle, Charles, Gay-Lussac and combined gas states',
    intro: [
      'The Gas Law Converter handles Boyle, Charles, Gay-Lussac and the combined gas law. It uses the selected law to decide which final values matter, then either solves one missing value or checks a fully supplied final state. Irrelevant fields are ignored so each mode stays understandable.',
      'All temperatures are converted to kelvin. Pressure and volume are also normalized internally, which makes it easier to compare gas states without manually converting every unit.'
    ],
    purpose: [
      'Use it when the amount of gas is constant and two states are related by pressure, volume or temperature. Leave exactly one relevant final value blank to solve for it, or fill every relevant value to check the final state.',
      'The combined law is the most flexible option. Boyle focuses on pressure and volume, Charles on volume and temperature, and Gay-Lussac on pressure and temperature.'
    ],
    controls: [
      'Gas law starts at Combined gas law. The default initial state is 100 kPa, 10 L and 25 C; the final pressure is 120 kPa, final temperature is 50 C and final volume is blank.',
      'Convert gas state is the main action, with automatic running enabled. Reset restores the combined-law example. Each initial and final quantity has its own pressure, volume or temperature unit selector.'
    ],
    example: {
      code: 'Combined gas law\nP1 = 100 kPa, V1 = 10 L, T1 = 298.15 K\nP2 = 120 kPa, T2 = 323.15 K\nV2 ≈ 9.03 L',
      paragraphs: [
        'Using P1V1/T1 = P2V2/T2, the higher final pressure tends to reduce volume while the higher final temperature tends to increase it. The calculated final volume is about 9.03 litres.',
        'Switch to Boyle law to ignore temperature and solve a pressure-volume state. Switch to Charles law for volume-temperature or Gay-Lussac for pressure-temperature relationships.'
      ]
    },
    output: [
      'The gas-law report shows the selected law and only the relevant initial and final quantities, normalized to kPa, litres and kelvin. The Solved value line identifies the calculated variable or says that the final state was checked.',
      'Copy and Download save the report. If more than one relevant final value is blank, the tool asks you to leave exactly one blank or fill them all. Invalid units and non-positive absolute temperatures are rejected.'
    ],
    limits: [
      'All four gas laws assume a fixed amount of ideal gas. They do not model leakage, addition or removal of gas, phase change or reaction. The combined law is still an ideal-gas relationship.',
      'Leaving unrelated fields blank is allowed and expected. Leaving two relevant final fields blank creates an underdetermined problem, so the calculator does not guess which value you intended.'
    ],
    mistakes: [
      'Do not use Celsius in the ratios. A change from 25 C to 50 C is a change from 298.15 K to 323.15 K, not a doubling of absolute temperature.',
      'Select the correct law before interpreting the result. Boyle ignores temperature, Charles ignores pressure and Gay-Lussac ignores volume. Filling irrelevant fields does not change the calculation.'
    ],
    workflow: [
      'Choose the law, enter the initial state and identify the single relevant final unknown. Leave that field blank and review the normalized report. For a consistency check, fill every relevant final value instead.',
      'Verify that gas amount is constant and that neither state involves condensation or a reaction. Copy the final state with its normalized units into your notes.'
    ],
    privacy: 'Gas-state calculations stay in the browser. Operational pressure, volume and temperature data may be sensitive, so review copied reports and reset the form before leaving a shared workstation.',
    takeaways: [
      'The combined-law default gives a final volume of about 9.03 L.',
      'Boyle, Charles and Gay-Lussac ignore fields irrelevant to their law.',
      'Leave one relevant final value blank to solve, or fill all to check the state.',
      'Temperature is always converted to kelvin before ratios are calculated.',
      'The amount of gas is assumed constant and ideal.'
    ],
    faq: [
      ['Which field should I leave blank?', 'Leave one final value that the selected law can solve for. The combined law can solve for P2, V2 or T2 when the other two final values are known.'],
      ['Why are some fields ignored?', 'Each law uses a specific subset of variables. Boyle ignores temperature, Charles ignores pressure and Gay-Lussac ignores volume.'],
      ['Can I use different units for the two states?', 'Yes. Each state has its own unit selectors, and the tool normalizes pressure, volume and temperature internally.'],
      ['Does this apply to real gases?', 'It uses ideal-gas relationships. Accuracy decreases at high pressure, low temperature or near condensation.']
    ],
    coverAlt: 'Initial and final gas states connected by Boyle, Charles and combined gas-law ratios',
    coverCaption: 'Gas-law ratios require absolute temperature, consistent state definitions and a constant amount of gas.'
  },
  'chemistry-unit-converter': {
    angle: 'mass, amount, length, pressure, energy, temperature and volume',
    intro: [
      'The Chemistry Unit Converter handles the unit families that appear repeatedly in chemistry work: mass, amount of substance, length, pressure, energy, temperature and volume. Select a source and target from the same family, enter a number and receive a conversion with the recognised factor or offset stated.',
      'Temperature is treated separately because Celsius, kelvin and Fahrenheit require offsets rather than a single multiplier. The report makes that distinction visible.'
    ],
    purpose: [
      'Use it when a problem, procedure or specification mixes units. Common examples include grams to milligrams, moles to millimoles, atmospheres to kilopascals, joules to kilojoules and Celsius to kelvin.',
      'It is also useful for checking scale before entering a value into another calculator. A microlitre-to-litre error or a joule-to-kilojoule mistake can completely change a chemistry result.'
    ],
    controls: [
      'Value starts at 1, From unit at metre and To unit at centimetre. The menus group units by category with labels such as Mass, Pressure and Energy. Source and target must belong to the same group.',
      'Convert units is the main action, with automatic running enabled. Reset restores the metre-to-centimetre example. Temperature conversion uses exact offsets.'
    ],
    example: {
      code: '1 m = 100 cm\n32 F = 0 C\n1 atm = 101325 Pa',
      paragraphs: [
        'One metre contains 100 centimetres, so the default result is 100 cm. This is a direct length factor and needs no chemistry-specific context.',
        'Thirty-two degrees Fahrenheit equals zero degrees Celsius. The converter applies the offset formula rather than multiplying by a temperature ratio. The same principle is used for Celsius-to-kelvin conversion.'
      ]
    },
    output: [
      'The unit-conversion report includes category, input, output and a conversion detail. For non-temperature categories it states the multiplier; for temperature it states that offsets are used.',
      'Copy and Download save the report. Selecting units from different categories produces an error. Automatic updates recalculate after either menu changes, and negative values are allowed where physically meaningful.'
    ],
    limits: [
      'The converter knows only the units listed in its menus. It does not parse unit strings, convert compound units such as mol/L or handle context-dependent units. Use the Concentration Converter for concentration units.',
      'Physical validity is not enforced for every category. A negative absolute temperature or pressure can be converted arithmetically, so review whether the result makes sense for the intended measurement.'
    ],
    mistakes: [
      'Do not treat temperature like length. Celsius and Fahrenheit are offset scales, so multiplying by a fixed ratio without the offset gives the wrong answer.',
      'Keep prefixes straight. A micromole is 10^-6 mole, while a millimole is 10^-3 mole. Similarly, a kilojoule is larger than a joule, not smaller.'
    ],
    workflow: [
      'Identify the measurement category before choosing units. Enter the bare number, select source and target, then read both the output and conversion detail as a scale check.',
      'Carry the converted value and its unit into the next calculation. If the unit is compound or concentration-based, move to a dedicated converter rather than forcing it into a single-factor category.'
    ],
    privacy: 'Unit values are processed locally. Measurements can be operationally sensitive, so review exported conversions before placing them in shared documents or messages.',
    takeaways: [
      'The default 1 m to cm conversion returns 100 cm.',
      'Seven categories are supported, including temperature and amount of substance.',
      'Temperature uses exact offsets rather than a simple multiplier.',
      'Source and target units must belong to the same category.',
      'The report states the factor or offset used.'
    ],
    faq: [
      ['Can I convert concentration units here?', 'No. Use the Concentration Converter for mol/L, g/L, mass percent, ppm and related units.'],
      ['Are temperature conversions multiplicative?', 'No. Celsius, kelvin and Fahrenheit require offsets and, for Fahrenheit, a scale ratio.'],
      ['Can I enter a value with its unit attached?', 'No. Enter the number only and choose the source unit from the menu.'],
      ['Does the tool reject physically impossible values?', 'It performs arithmetic validation but does not enforce physical plausibility for every category. Review the meaning of the result.']
    ],
    coverAlt: 'Chemistry measurement families connected by unit factors with Celsius, Fahrenheit and kelvin offsets',
    coverCaption: 'Unit conversion is reliable only when the measurement category and temperature offsets are handled correctly.'
  },
  'titration-calculator': {
    angle: 'equivalence-point concentration and required titrant volume',
    intro: [
      'The Titration Calculator works at the equivalence point. It can find an unknown analyte concentration from titrant concentration and volume, or calculate the titrant volume required for a known analyte. An acid-to-base equivalence ratio handles reactions that are not one-to-one.',
      'The report keeps the ratio explicit. That is important for diprotic acids and other systems where assuming a 1:1 reaction would produce a factor-of-two error.'
    ],
    purpose: [
      'Use it for standard acid-base titration calculations and for planning a titrant volume from a known sample. Enter both volumes in the same unit and provide the stoichiometric equivalence ratio.',
      'It is useful for checking laboratory worksheets and confirming that a proposed titre is plausible before an experiment. The calculation assumes complete reaction at equivalence.'
    ],
    controls: [
      'Calculation starts at Find analyte concentration. Titrant concentration is 0.1 mol/L, titrant volume is 25 mL, analyte volume is 50 mL and the equivalence ratio is 1.',
      'Calculate titration is the main action, with automatic running enabled. Reset restores the default forward calculation. In reverse mode, the analyte concentration field is required and titrant volume is calculated.'
    ],
    example: {
      code: 'Analyte concentration: 0.05 mol/L\nTitrant: 0.1 mol/L, 25 mL\nAnalyte volume: 50 mL\nEquivalence ratio: 1',
      paragraphs: [
        'At a 1:1 equivalence ratio, 25 mL of 0.1 mol/L titrant contains 0.0025 mole. Dividing by the 50 mL analyte volume gives an analyte concentration of 0.05 mol/L.',
        'For H2SO4 titrated with NaOH, use a ratio of 2 because two moles of hydroxide react per mole of sulfuric acid under the stated complete-equivalence assumption. That doubles the calculated analyte concentration for the same titre.'
      ]
    },
    output: [
      'Forward mode reports analyte concentration and the titration inputs. Reverse mode reports required titrant volume and the same supporting values. Both modes show the equivalence ratio explicitly.',
      'Copy and Download save the report. Automatic updates recalculate after edits. Missing values, non-positive concentrations or volumes and unsupported volume units produce clear errors.'
    ],
    limits: [
      'The tool assumes the equivalence point, complete reaction and the entered stoichiometric ratio. It does not model indicator choice, endpoint error, weak-electrolyte equilibria or activity effects.',
      'The acid-to-base ratio must match the specific reaction. Polyprotic acids, bases with multiple reactive sites and redox titrations may need a different interpretation of the ratio.'
    ],
    mistakes: [
      'Do not use 1 for every acid-base pair. Check the balanced neutralisation equation and determine the analyte-to-titrant equivalence ratio before entering it.',
      'Keep titrant and analyte volumes in the same unit. Mixing millilitres and litres without conversion introduces a factor-of-1000 error even when the concentrations are correct.'
    ],
    workflow: [
      'Choose forward or reverse mode, confirm the equivalence ratio and enter volumes in one unit. Read the concentration or titre result together with the inputs before accepting it.',
      'For experimental work, use the calculated equivalence volume as a theoretical value and compare it with the observed endpoint. Investigate indicator and technique differences separately.'
    ],
    privacy: 'Titration data is processed locally. Analytical results may be quality-control or research records, so review downloaded reports and control access before sharing them.',
    takeaways: [
      'The default titration gives an analyte concentration of 0.05 mol/L.',
      'Forward mode finds analyte concentration; reverse mode finds titrant volume.',
      'The acid-to-base equivalence ratio is explicit and configurable.',
      'Both volumes must use the same unit.',
      'The calculation assumes complete reaction at the equivalence point.'
    ],
    faq: [
      ['When should I use a ratio of 2?', 'Use 2 for an acid-to-base reaction such as H2SO4 with NaOH when two moles of base neutralize one mole of acid. Check the balanced equation.'],
      ['Does this calculate pH at the endpoint?', 'No. It calculates concentration or required titrant volume at equivalence, not endpoint pH.'],
      ['Can I enter litres and millilitres together?', 'No. Both volume fields share one Volume unit selector, so convert them to the same unit before entry.'],
      ['Is the equivalence point always the indicator endpoint?', 'No. Indicator color change can differ slightly from the theoretical equivalence point, which is one source of titration error.']
    ],
    coverAlt: 'Titrant volume and concentration flowing through an equivalence ratio to an analyte concentration',
    coverCaption: 'Titration calculations need a balanced stoichiometric ratio, consistent volume units and an explicit endpoint assumption.'
  },
  'half-life-calculator': {
    angle: 'first-order decay with four selectable unknowns',
    intro: [
      'The Half-Life Calculator solves common first-order decay problems for remaining amount, elapsed time, half-life or initial amount. It uses N = N0 × (1/2)^(t/t½) and reports the remaining fraction and decay constant alongside the requested result.',
      'The time unit applies to both half-life and elapsed time. Keeping those values in one unit avoids a frequent source of error in radioactive-decay and kinetic exercises.'
    ],
    purpose: [
      'Use it when a substance decreases by half at regular intervals. That pattern appears in radioactive decay, first-order reactions and some simplified pharmacokinetic models.',
      'It is useful for checking how many half-lives have passed, recovering an initial amount from a later measurement or estimating a half-life from two observed amounts.'
    ],
    controls: [
      'Solve for starts at Remaining amount. Half-life is 10, elapsed time is 20 and time unit is days. Initial amount is 100 and remaining amount is blank.',
      'Solve decay is the main action, with automatic running enabled. Reset restores the default two-half-life example. The selected unknown field is ignored as an input.'
    ],
    example: {
      code: 'Half-life: 10 day\nElapsed time: 20 day\nInitial amount: 100\nRemaining amount: 25\nRemaining fraction: 0.25',
      paragraphs: [
        'Twenty days is two half-lives when each half-life is ten days. The remaining fraction is one half squared, or 0.25. Starting from 100 leaves 25.',
        'Switch Solve for to Elapsed time and enter a remaining amount of 25. The calculator recovers 20 days, showing that the forward and reverse calculations use the same exponential relationship.'
      ]
    },
    output: [
      'The decay report shows half-life, elapsed time, initial amount, remaining amount, remaining fraction and decay constant. The decay constant is reported in the inverse of the selected time unit.',
      'Copy and Download save the report. Errors explain impossible relationships such as remaining amount greater than initial amount or an attempt to recover elapsed time from a zero remaining amount.'
    ],
    limits: [
      'The model assumes a constant half-life and first-order behaviour. It does not account for changing conditions, multiple decay pathways, equilibrium, measurement uncertainty or detection limits.',
      'A very large elapsed-time ratio can produce a remaining value below practical detection. The arithmetic may continue, but the physical measurement should be interpreted with the method’s limits.'
    ],
    mistakes: [
      'Do not treat half-life as the time for all material to disappear. After one half-life, half remains; after two, one quarter remains. The decrease is exponential rather than linear.',
      'Keep the time units consistent. If half-life is in days and elapsed time is in hours, convert one value before entering it. The tool does not convert between different time-unit fields.'
    ],
    workflow: [
      'Choose the unknown and enter the other quantities in one time unit. Check the remaining fraction or elapsed half-lives as a quick reasonableness test.',
      'For radioactive work, confirm the isotope and half-life from a reliable source. For kinetic work, verify that the process actually follows first-order behaviour over the period of interest.'
    ],
    privacy: 'Decay inputs are calculated locally. Sample identities and measurements may be sensitive research data, so review exported reports and reset the form before using a shared device.',
    takeaways: [
      'The default 10-day half-life and 20-day elapsed time leave 25 percent.',
      'The calculator can solve for remaining amount, elapsed time, half-life or initial amount.',
      'The selected time unit applies to both half-life and elapsed time.',
      'The report includes remaining fraction and inverse-time decay constant.',
      'The model assumes constant first-order decay.'
    ],
    faq: [
      ['Does the substance disappear after one half-life?', 'No. Half remains after one half-life, one quarter after two, and so on. The process is exponential.'],
      ['Can I calculate elapsed time from two amounts?', 'Yes. Choose Elapsed time and provide initial amount, remaining amount and half-life in the same time unit.'],
      ['What if remaining amount is zero?', 'Forward decay can approach zero, but elapsed time or half-life cannot be recovered from an exact zero remaining amount.'],
      ['Is this only for radioactive decay?', 'No. The same first-order mathematics applies to some chemical reactions and other exponential-decay models.']
    ],
    coverAlt: 'Initial amount halving over two equal time intervals to a remaining quarter with a decay curve',
    coverCaption: 'Half-life describes an exponential decrease, not a fixed amount lost per unit time.'
  },
  'boiling-freezing-point-calculator': {
    angle: 'molality, van t Hoff factor and colligative point changes',
    intro: [
      'The Boiling & Freezing Point Calculator estimates boiling-point elevation or freezing-point depression for a dilute solution. It uses molality, the van t Hoff factor and a solvent constant, then reports the point change and the new solution point.',
      'Water, benzene and ethanol have built-in reference constants. A custom solvent mode lets you enter the pure point and Kb or Kf when another solvent is needed.'
    ],
    purpose: [
      'Use it for colligative-property exercises and quick solution checks. Enter solute mass, solvent mass in kilograms and solute molar mass. The calculator converts the quantities to molality before applying the relevant equation.',
      'It is useful for comparing electrolytes and non-electrolytes. A larger van t Hoff factor produces a larger colligative effect at the same molality.'
    ],
    controls: [
      'Effect starts at Boiling-point elevation and Solvent at Water. Solute mass is 10 g, solvent mass is 0.5 kg, van t Hoff factor is 1 and solute molar mass is 58.44 g/mol.',
      'Calculate solution point is the main action, with automatic running enabled. Reset restores the water example. Custom solvent mode requires the pure point and Kb or Kf fields.'
    ],
    example: {
      code: 'Solute moles: 0.17111567 mol\nMolality: 0.34223135 mol/kg\nBoiling-point elevation: 0.17522 C\nNew boiling point: 100.17522 C',
      paragraphs: [
        'Ten grams of a 58.44 g/mol solute is about 0.171 mole. In 0.5 kg of water, the molality is about 0.342 mol/kg. With water’s Kb of 0.512 C kg/mol and i = 1, the boiling point rises by about 0.175 C.',
        'Switch to freezing-point depression. Water’s Kf is 1.86 C kg/mol, so the same solution freezes at about -0.636 C under the ideal model.'
      ]
    },
    output: [
      'The colligative-property report includes solvent, solute moles, molality, van t Hoff factor, the selected Kb or Kf, the point change and the new boiling or freezing point.',
      'Copy and Download save the report. Built-in solvents use their stored constants and ignore the custom fields. Errors catch missing custom values and non-positive masses or constants.'
    ],
    limits: [
      'The equations assume a non-volatile solute and ideal dilute-solution behaviour. They do not model association, incomplete dissociation, activity effects, solute volatility or non-ideal concentrated solutions.',
      'The van t Hoff factor is entered rather than calculated. Real electrolytes may deviate from the ideal integer because of ion pairing and concentration effects.'
    ],
    mistakes: [
      'Do not enter solvent mass in grams. Molality uses kilograms of solvent, so 500 g must be entered as 0.5 kg. Confusing mass with volume is another common error.',
      'Check whether the solvent preset or custom fields are active. Built-in water uses its own Kb and Kf; editing the custom constant does not override a selected preset.'
    ],
    workflow: [
      'Select the effect and solvent, then enter solute mass, solvent mass and molar mass. Review molality before the final point so the unit conversion can be checked.',
      'Use an appropriate van t Hoff factor and confirm that the solution is dilute enough for the colligative model. For precise measurements, compare the estimate with experimental data.'
    ],
    privacy: 'Solution quantities are processed locally. Formulation data may be sensitive, so review exported reports before sharing them and reset the page on a shared device.',
    takeaways: [
      'The default 58.44 g/mol solute example with i = 1 raises boiling point by about 0.175 C.',
      'Molality uses moles of solute per kilogram of solvent.',
      'Water, benzene and ethanol presets provide point and constant values.',
      'Custom solvent mode accepts pure point and Kb or Kf.',
      'The model assumes a non-volatile solute and ideal dilute behaviour.'
    ],
    faq: [
      ['Why is solvent mass entered in kilograms?', 'Molality is defined as moles of solute per kilogram of solvent. Entering grams would make the result 1000 times too small.'],
      ['Does the tool calculate the van t Hoff factor?', 'No. Enter the appropriate factor for the solute and conditions; real electrolytes may deviate from ideal values.'],
      ['Can I use a custom solvent?', 'Yes. Choose Custom solvent and enter the pure boiling or freezing point plus the relevant Kb or Kf.'],
      ['Does this apply to volatile solutes?', 'The model assumes a non-volatile solute. Volatile solutes and concentrated solutions need a different treatment.']
    ],
    coverAlt: 'Solvent molecules and solute particles showing boiling-point elevation and freezing-point depression',
    coverCaption: 'Colligative point changes depend on molality and particle count, with ideal dilute behaviour assumed.'
  },
  'arrhenius-equation-calculator': {
    angle: 'rate constants, activation energy and temperature',
    intro: [
      'The Arrhenius Equation Calculator relates rate constants at two temperatures to activation energy. It can solve for the final rate constant, activation energy or final temperature. The report shows the full set of values so the direction of the temperature effect can be checked.',
      'Activation energy must be entered in joules per mole, and temperatures are converted to kelvin. Those two requirements prevent common unit errors in chemical kinetics.'
    ],
    purpose: [
      'Use it to estimate how a rate constant changes with temperature, recover an apparent activation energy from two rate measurements or solve for a temperature that gives a target rate constant.',
      'It is useful for comparing kinetic data and checking the assumption that the pre-exponential factor remains constant over the temperature range.'
    ],
    controls: [
      'Solve for starts at Find final rate constant k2. k1 is 0.01, T1 is 298 K, T2 is 308 K and activation energy is 50000 J/mol. k2 starts blank.',
      'Solve Arrhenius equation is the main action, with automatic running enabled. Reset restores the default. Temperature unit can be kelvin or Celsius and is converted before calculation.'
    ],
    example: {
      code: 'k1 = 0.01 at 298 K\nEa = 50000 J/mol\nk2 ≈ 0.019255 at 308 K\nRate ratio k2/k1 ≈ 1.9255',
      paragraphs: [
        'Raising the temperature from 298 K to 308 K with an activation energy of 50000 J/mol increases the rate constant by a factor of about 1.93. The final value is approximately 0.019255.',
        'Switch to Find activation energy and enter k2 as 0.019255129. The reverse calculation returns approximately 50000 J/mol, confirming that the forward and inverse forms agree.'
      ]
    },
    output: [
      'The Arrhenius report lists the solved variable, k1, T1, k2, T2, activation energy and the rate ratio k2/k1. The equation is printed below the values for reference.',
      'Copy and Download save the report. Automatic updates recalculate after edits. Errors identify missing inputs, identical temperatures in activation-energy mode or values that do not produce a positive final temperature.'
    ],
    limits: [
      'The calculation assumes a single Arrhenius relationship with a constant pre-exponential factor. Real reactions may show curvature, change mechanism or require more complex temperature models.',
      'It does not use reaction orders, concentrations or catalysts directly. Rate constants must be expressed on a consistent basis, and activation energy is an apparent value when the mechanism is not simple.'
    ],
    mistakes: [
      'Do not enter activation energy in kJ/mol while expecting J/mol units. Convert 50 kJ/mol to 50000 J/mol before entry. Also do not use Celsius directly in the reciprocal-temperature terms.',
      'Keep k1 and k2 in compatible units. The ratio is dimensionless, but the displayed rate constants should refer to the same reaction definition and measurement basis.'
    ],
    workflow: [
      'Choose the desired unknown and enter the other kinetic values. Confirm temperature units and activation-energy units before reading the result. Check the rate ratio for a plausible direction.',
      'When comparing experimental data, plot or otherwise verify that a single Arrhenius line is appropriate. Treat the calculated activation energy as model-dependent.'
    ],
    privacy: 'Kinetic data is calculated locally and is not uploaded. Reaction rates and process conditions can be commercially sensitive, so review copied or downloaded reports before sharing them.',
    takeaways: [
      'The default 298 K to 308 K example gives k2 of about 0.019255.',
      'The tool solves for k2, activation energy or final temperature.',
      'Activation energy must be in J/mol and temperature is converted to kelvin.',
      'The report includes the rate ratio k2/k1.',
      'The model assumes a constant pre-exponential factor.'
    ],
    faq: [
      ['Can I enter activation energy in kJ/mol?', 'No. Convert it to J/mol first. For example, 50 kJ/mol is 50000 J/mol.'],
      ['Why must temperatures be different in activation-energy mode?', 'The calculation uses the difference between reciprocal temperatures. Identical temperatures provide no basis for solving activation energy.'],
      ['What does the rate ratio mean?', 'It is k2 divided by k1 and shows how many times faster the rate constant becomes at the final temperature under the model.'],
      ['Does this predict reaction rate?', 'It predicts the rate constant. Actual rate also depends on reaction order and reactant concentrations.']
    ],
    coverAlt: 'Arrhenius rate constants at two temperatures connected by activation energy and reciprocal temperature',
    coverCaption: 'Arrhenius calculations require absolute temperature, J/mol activation energy and a consistent rate-constant basis.'
  },
  'reaction-enthalpy-calculator': {
    angle: 'standard formation enthalpies and bond-energy estimates',
    intro: [
      'The Reaction Enthalpy Calculator estimates reaction enthalpy using either standard formation enthalpies or total bond energies. Formation mode balances the equation and applies products minus reactants. Bond mode subtracts energy released when bonds form from energy required to break bonds.',
      'The two methods have different precision. Formation values are substance-specific reference data, while bond energies are averages and usually provide a rougher estimate.'
    ],
    purpose: [
      'Use formation mode when you have standard enthalpies of formation for every species in a balanced equation. Enter values in term order from left to right, including zero for elements in their standard states.',
      'Use bond mode for a quick estimate when total bond energies broken and formed are already known. Enter both as positive energy magnitudes; the result indicates whether the reaction is estimated to be exothermic or endothermic.'
    ],
    controls: [
      'Method starts at Standard formation enthalpies. The default equation is 2H2 + O2 -> 2H2O with formation values 0, 0, -285.83. Bond-energy fields start blank.',
      'Calculate reaction enthalpy runs the operation explicitly. Reset restores the default formation example. Formation mode balances the equation before applying the coefficients.'
    ],
    example: {
      code: 'Products sum: -571.66 kJ/mol\nReactants sum: 0 kJ/mol\nDelta H: -571.66 kJ/mol\nReaction type: exothermic',
      paragraphs: [
        'For two moles of water, the product contribution is 2 × -285.83 kJ/mol. Hydrogen and oxygen in their standard states contribute zero, so the reaction enthalpy is -571.66 kJ/mol for the equation as written.',
        'In bond mode, entering 700 kJ/mol broken and 500 kJ/mol formed gives an estimated enthalpy of +200 kJ/mol, indicating an endothermic estimate.'
      ]
    },
    output: [
      'Formation mode reports the balanced equation, product sum, reactant sum, delta H and reaction type. Bond mode reports energy broken, energy formed, delta H and reaction type.',
      'Copy and Download save the report. Errors catch a mismatch between term count and formation values, invalid equations, missing bond-energy totals or negative bond-energy magnitudes. Reaction type is based on the sign of delta H.'
    ],
    limits: [
      'Formation values must refer to the same standard state and temperature and use the same units as the equation coefficients. Phase changes can significantly alter enthalpy.',
      'Bond energies are average values that depend on molecular environment. Bond-mode results should be treated as estimates, not substitutes for measured thermochemical data.'
    ],
    mistakes: [
      'Do not reverse products minus reactants. Formation enthalpy uses the sum for products minus the sum for reactants. Bond enthalpy uses energy broken minus energy formed.',
      'Keep coefficient scaling consistent. A value entered per mole of species must be multiplied by the balanced coefficient for that reaction as written.'
    ],
    workflow: [
      'Choose the method and confirm the phase and standard-state basis of every value. In formation mode, enter one value per term in left-to-right order and check the balanced equation shown in the report.',
      'Interpret the sign together with the reaction scale. A value in kJ/mol of reaction refers to the stoichiometric amounts in the written equation, not automatically to one mole of every product.'
    ],
    privacy: 'Thermochemical inputs are processed locally. Proprietary process chemistry and reaction data may be confidential, so review exported reports and reset the form on shared devices.',
    takeaways: [
      'The default water formation example returns delta H of -571.66 kJ/mol.',
      'Formation mode balances the equation and applies products minus reactants.',
      'Bond mode applies energy broken minus energy formed.',
      'Formation values must match term order, standard state and units.',
      'Bond-energy results are estimates because average bond energies vary by environment.'
    ],
    faq: [
      ['What order should formation values follow?', 'Enter one value for every term from left to right in the equation, including reactants first and products afterward.'],
      ['Why are elemental standard states entered as zero?', 'By definition, the standard enthalpy of formation of an element in its standard state is zero.'],
      ['Is bond-energy mode exact?', 'No. Bond energies are averages, so the result is an estimate that can differ from measured reaction enthalpy.'],
      ['Does delta H refer to one mole of product?', 'It refers to the reaction as written with its balanced coefficients. Divide or scale deliberately if another reaction amount is needed.']
    ],
    coverAlt: 'Formation enthalpy equation showing products minus reactants and a bond-energy estimate comparison',
    coverCaption: 'Reaction enthalpy depends on the written equation scale, phase conventions and the thermochemical method used.'
  },
  'radioactive-decay-calculator': {
    angle: 'isotope presets, custom half-life and remaining activity',
    intro: [
      'The Radioactive Decay Calculator applies first-order decay to a selected isotope or a custom half-life. It reports the remaining value, remaining percent, elapsed half-lives and decay constant. The value can represent mass, number of atoms or activity because the same exponential fraction applies to each.',
      'Built-in isotope presets make common examples quick, while custom mode supports measured or problem-specific half-lives. Preset values are rounded references rather than high-precision nuclear data.'
    ],
    purpose: [
      'Use it for radioactive-decay exercises, activity estimates and checks of isotope half-life problems. Enter elapsed time, initial amount or activity and the appropriate time unit.',
      'It is useful for understanding decay over multiple half-lives. The remaining percentage provides a quick scale check before the result is used in a larger calculation.'
    ],
    controls: [
      'Isotope starts at Carbon-14. Elapsed time is 5730 years, initial value is 100 and value unit is grams. Custom half-life starts blank and is required only in custom mode.',
      'Calculate radioactive decay is the main action, with automatic running enabled. Reset restores the carbon-14 example. Time unit applies to both the preset conversion and custom half-life.'
    ],
    example: {
      code: 'Isotope: Carbon-14\nHalf-life: 5730 year\nElapsed time: 5730 year\nRemaining percent: 50%\nRemaining value: 50 g',
      paragraphs: [
        'One carbon-14 half-life is approximately 5730 years. After that time, half of the initial value remains. Starting from 100 grams gives 50 grams under the model.',
        'Double the elapsed time to 11460 years and the remaining fraction becomes 0.25. The report then shows 25 percent and 25 grams.'
      ]
    },
    output: [
      'The radioactive-decay report includes isotope, half-life, elapsed time, elapsed half-lives, initial value, remaining value, remaining percent and decay constant. If the input is Bq, the remaining value is also activity in Bq.',
      'Copy and Download save the report. Automatic updates recalculate after edits. Custom mode without a positive half-life produces an explicit error.'
    ],
    limits: [
      'The model assumes a single isotope with a constant half-life and no parent-daughter ingrowth, chemical loss or measurement background. Decay chains and secular equilibrium need a different model.',
      'Preset half-lives are rounded for general use. High-precision dating, dosimetry or regulatory work should use evaluated nuclear data and the appropriate methodology.'
    ],
    mistakes: [
      'Do not mix time units. A custom half-life entered in days is interpreted in the selected time unit, so elapsed time must use that same unit. Preset isotopes are converted automatically.',
      'Remember that activity decreases with the same fraction as the number of undecayed atoms. A 50 percent remaining fraction means 50 percent of the initial activity only when no other factors change.'
    ],
    workflow: [
      'Choose the isotope or custom mode and enter the elapsed time with its unit. Review the half-life and elapsed half-lives before accepting the remaining percentage.',
      'For safety or regulatory decisions, use authoritative nuclear data and qualified procedures. This calculator is an educational and planning aid, not a radiation-protection assessment.'
    ],
    privacy: 'Decay calculations stay in the browser. Sample identifiers, activities and research dates may be sensitive, so review exported reports and avoid entering confidential data on a shared device.',
    takeaways: [
      'The default carbon-14 example leaves 50 percent after 5730 years.',
      'Six isotope presets and a custom half-life mode are available.',
      'The report includes remaining percent, elapsed half-lives and decay constant.',
      'Custom half-life and elapsed time share the selected time unit.',
      'Decay chains, ingrowth and radiation-safety assessment are outside the model.'
    ],
    faq: [
      ['Can the value represent activity instead of mass?', 'Yes. Choose Bq, kBq or MBq. The remaining value uses the same decay fraction and stays in the selected activity unit.'],
      ['Are preset half-lives exact?', 'They are rounded reference values for general calculations. Use evaluated nuclear data for high-precision work.'],
      ['Does this model a decay chain?', 'No. It models one isotope independently and does not calculate daughter-product ingrowth.'],
      ['Can I use a custom half-life?', 'Yes. Choose Custom isotope and enter a positive half-life in the selected time unit.']
    ],
    coverAlt: 'Carbon-14 sample halving over one and two half-lives with remaining percentage and activity',
    coverCaption: 'Radioactive decay follows a constant-fraction pattern; real decay chains require more than one isotope model.'
  }
};

const contentSlugs = Object.keys(content).sort();
const registrySlugs = chemistry.map((tool) => tool.slug).sort();
if (JSON.stringify(contentSlugs) !== JSON.stringify(registrySlugs)) {
  throw new Error('Chemistry guide content and registry slugs do not match.');
}

function yamlString(value) {
  return JSON.stringify(String(value));
}

function buildGuide(slug) {
  const tool = bySlug.get(slug);
  const page = toolpages[slug];
  const data = content[slug];
  if (!tool || !page || !data) throw new Error('Missing chemistry guide content for ' + slug);
  const guideName = tool.name === 'pH Calculator' ? 'pH calculator' : tool.name.charAt(0).toLowerCase() + tool.name.slice(1);
  const guideMetaTitle = (tool.name.startsWith('Chemical ') || tool.name.startsWith('Chemistry ') ? '' : 'Chemistry ') + tool.name + ' Guide';
  const guideMetaDescription = 'A worked ' + guideName.replace(/&/g, 'and') + ' guide with ' + data.angle + ', assumptions and a checklist.';
  if (guideMetaTitle.length > 60 || guideMetaDescription.length > 160) {
    throw new Error('Guide metadata is too long for ' + slug + '.');
  }
  const takeaways = data.takeaways.map((item) => '  - ' + yamlString(item)).join('\n');
  const faq = data.faq.map(([q, a]) => '  - q: ' + yamlString(q) + '\n    a: ' + yamlString(a)).join('\n');
  const paragraphs = (items) => items.join('\n\n');
  const introParagraphs = [...data.intro];
  introParagraphs[0] = introParagraphs[0].replace(tool.name, '[' + tool.name + '](/' + slug + '/)');
  const checklist = [
    'Confirm that the problem is about ' + data.angle + '.',
    'Check every formula, equation or value against the original source.',
    'Keep units consistent and use absolute temperature where required.',
    'Review the assumptions and limits listed with the result.',
    'Compare the answer with a rough manual estimate.',
    'Save the report with its units and relevant preparation conditions.'
  ];
  const frontmatter = `---
title: ${yamlString(tool.name + ': ' + data.angle)}
metaTitle: ${yamlString(guideMetaTitle)}
metaDescription: ${yamlString(guideMetaDescription)}
primaryKeyword: ${yamlString(page.primaryKeyword)}
relatedTerms:
${page.relatedTerms.map((term) => '  - ' + yamlString(term)).join('\n')}
description: ${yamlString(page.description)}
date: 2026-11-29
categories:
  - "Chemistry"
cover: assets/img/blog/${slug}/hero.svg
coverAlt: ${yamlString(data.coverAlt)}
coverCaption: ${yamlString(data.coverCaption)}
takeaways:
${takeaways}
faq:
${faq}
draft: false
---`;
  const body = `${paragraphs(introParagraphs)}

## What this tool is for

${paragraphs(data.purpose)}

Related concepts in this guide include ${page.relatedTerms.join(', ')}. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic.

## Inputs and defaults

${paragraphs(data.controls)}

The page uses the same local calculator layout as the rest of the toolkit: inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. The exact labels and defaults are described above so the example can be reproduced without guessing.

Before entering a value, identify what is given and what the question asks for. Write down the expected unit beside the answer, then compare it with the report label. This small pause catches swapped quantities and unit mismatches before they become part of a longer calculation.

## Worked example

\`\`\`text
${data.example.code}
\`\`\`

${paragraphs(data.example.paragraphs)}

<figure>
  <img src="/assets/img/blog/${slug}/example.svg" alt="Worked example for the ${tool.name.replace(/"/g, '&quot;')}, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>${data.coverCaption}</figcaption>
</figure>

## Reading the result

${paragraphs(data.output)}

The report is plain text by design. That keeps units, labels and notes together when the result is copied into a worksheet or saved for later review.

After a successful run, read the report from top to bottom rather than looking only at the final number. Check that each supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning.

## Assumptions and limits

${paragraphs(data.limits)}

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If two calculators give different answers, first check that they represent the same substance, state, temperature and unit basis. That comparison usually explains the difference without changing the model.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

${paragraphs(data.mistakes)}

When an answer surprises you, verify the input unit and the written formula or state before changing any setting. A second manual calculation is often the fastest way to locate the real problem.

## Browser use and privacy

The [${tool.name}](/${slug}/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

${data.privacy}

## A practical workflow

${paragraphs(data.workflow)}

Keep a short record of the inputs and assumptions beside the result. If the calculation is repeated later, that record will explain whether any difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/${slug}/workflow.svg" alt="Workflow for using the ${tool.name.replace(/"/g, '&quot;')} with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

${checklist.map((item) => '- ' + item).join('\n')}`;
  const wordCount = (body.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
  return { markdown: frontmatter + '\n\n' + body + '\n', wordCount };
}

const postDir = path.join(siteRoot, 'src/blog/posts');
fs.mkdirSync(postDir, { recursive: true });
let shortest = Infinity;
let longest = 0;
const invalid = [];
const counts = [];
for (const slug of Object.keys(content)) {
  const result = buildGuide(slug);
  fs.writeFileSync(path.join(postDir, slug + '.md'), result.markdown);
  counts.push(slug + '=' + result.wordCount);
  if (result.wordCount < 1000 || result.wordCount > 1300) invalid.push(slug + ' has ' + result.wordCount + ' body words');
  shortest = Math.min(shortest, result.wordCount);
  longest = Math.max(longest, result.wordCount);
}
console.log('Generated ' + Object.keys(content).length + ' chemistry guides.');
console.log('Body word range: ' + shortest + '-' + longest + '.');
console.log(counts.join(', '));
if (invalid.length) throw new Error(invalid.join('; ') + '. Expected 1000-1300.');
