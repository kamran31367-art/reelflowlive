import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const configs = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/mathTools.json'), 'utf8'));
const mathSlugs = new Set(Object.keys(configs));
const registry = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/tools.json'), 'utf8')).tools;
const math = registry.filter((tool) => mathSlugs.has(tool.slug));
const bySlug = new Map(math.map((tool) => [tool.slug, tool]));
const toolpages = Object.fromEntries(math.map((tool) => [tool.slug, JSON.parse(fs.readFileSync(path.join(root, 'src/_data/toolpages', tool.slug + '.json'), 'utf8'))]));

const entries = [
  {
    slug: 'percentage-calculator', angle: 'finding a part, rate or whole',
    intro: 'A percentage is a fraction with an implicit denominator of 100, but everyday questions often hide which quantity is unknown. The [Percentage Calculator](/%SLUG%/) solves for the part, the percentage or the whole without asking you to rearrange the formula first. Its report shows all three values so the relationship remains visible.',
    purpose: 'Use this calculator for marks, discounts, proportions, recipe scaling and quick checks of percentage statements. It is especially helpful when a question gives two values and asks for the third. The three solve modes prevent the common mistake of multiplying when division is required.',
    example: { code: 'Solve for: part\nPercentage: 20%\nWhole: 125\nPart: 25', walkthrough: 'Convert 20 percent to 0.20, then multiply by 125. The result is 25, so the report shows 25% as the rate and 25 as the part. This is the direct part = percentage x whole / 100 relationship.', alternate: 'Choose Percentage and enter part 25 with whole 125. The calculator returns 20%, because 25 divided by 125 is 0.20. Choose Whole with part 25 and percentage 20 to recover 125.' },
    interpretation: 'Read the Solved value line first to confirm which quantity was calculated. The report also prints the percentage, part and whole, allowing you to check the relationship in one direction before reusing the answer. A percentage may be signed, so a negative result is not automatically an input error.',
    limits: 'The tool performs scalar percentage arithmetic. It does not compound repeated percentage changes, calculate percentage points or decide whether two percentages are being compared on the same base. For a change between an original and final value, use the Percentage Change Calculator instead.',
    mistakes: 'Do not enter 20 when the field expects 20 percent and then divide by 100 again in your own notes. Avoid treating a percentage of an unknown whole as a percentage of the part. When several percentages refer to different totals, calculate each with its own whole value.',
    workflow: 'Name the part, rate and whole before entering numbers. Select the missing quantity, enter the other two values and run the calculator. Check that the result has the expected size, then copy the complete report if the answer will feed another calculation.',
    takeaways: ['The calculator solves for part, percentage or whole.', 'The default 20% of 125 is 25.', 'Part = percentage x whole / 100.', 'A zero whole or zero percentage is rejected when it would be a divisor.', 'Percentage points and compounding are separate concepts.'],
    faq: [['How do I find 20% of 125?', 'Choose Part, enter 20 in Percentage and 125 in Whole. The result is 25.'], ['How do I find what percent 25 is of 125?', 'Choose Percentage, enter part 25 and whole 125. The result is 20%.'], ['Can percentages be negative?', 'Yes. Signed values are accepted, but make sure the sign matches the situation being modeled.'], ['Does it calculate compound growth?', 'No. It handles one percentage relationship. Repeated growth needs a compound calculation.']],
    coverAlt: 'A percentage bar divided into 100 equal marks with 20 marks highlighted beside a whole value of 125', coverCaption: 'Name the part, rate and whole before choosing a solve mode.'
  },
  {
    slug: 'percentage-change-calculator', angle: 'measuring increase or decrease from a base',
    intro: 'Percentage change compares a final value with the value it started from. The [Percentage Change Calculator](/%SLUG%/) reports the absolute difference, signed percentage change and direction together. Using the original value as the denominator keeps increases and decreases on the same base.',
    purpose: 'Use it for price movements, test-score comparisons, traffic changes and any before-and-after summary. It is more informative than simply subtracting two numbers because the result expresses the difference relative to the starting value. The Direction line makes a decrease unambiguous.',
    example: { code: 'Original value: 80\nFinal value: 100\nAbsolute change: 20\nPercentage change: 25%', walkthrough: 'Subtract 80 from 100 to get an absolute increase of 20. Divide 20 by the original 80 and multiply by 100 to get 25%. The report labels the direction as increase.', alternate: 'Change the original to 100 and the final to 80. The absolute change is -20 and the percentage change is -20%, so the direction is decrease. The denominator remains the original 100.' },
    interpretation: 'A positive percentage means the final value is above the original; a negative percentage means it is below. Zero change is reported as no change. The absolute change uses the original units, while the percentage change is a dimensionless rate.',
    limits: 'The original value must be nonzero. The calculator handles one change and does not infer a time period, annualize a rate or compound multiple changes. A percentage change says nothing about statistical significance or the cause of the movement.',
    mistakes: 'Do not divide by the final value when the question asks for percentage change from the original. Avoid reversing increase and decrease bases: a 20% decrease from 100 gives 80, but a 20% increase from 80 gives 96. Do not confuse percentage change with percentage-point difference.',
    workflow: 'Record which value is original and which is final, then enter them in that order. Run the calculation and compare the sign with the expected direction. If the result will be published, keep the original base and time period in the accompanying text.',
    takeaways: ['Percentage change uses the original value as its base.', '80 to 100 is a 25% increase.', '100 to 80 is a 20% decrease.', 'The original value cannot be zero.', 'The tool reports one change, not a compounded series.'],
    faq: [['What is the formula?', '(Final - original) / original x 100.'], ['Why can equal increases and decreases have different percentages?', 'They use different starting values as denominators, so the relative changes differ.'], ['What if the values are equal?', 'The result is 0% and the direction is no change.'], ['Can it compare percentage rates?', 'It compares numeric values. For two percentage rates, decide whether you need percentage-point or relative-percentage change.']],
    coverAlt: 'An original value marker and a higher final marker showing the change divided by the original base', coverCaption: 'The original value is the base for both increases and decreases.'
  },
  {
    slug: 'reverse-percentage-calculator', angle: 'recovering a value before a known change',
    intro: 'Sometimes the final price or score is known, but the value before an increase or decrease is missing. The [Reverse Percentage Calculator](/%SLUG%/) works backward using the correct base. You provide the final value, the change rate and whether the change was an increase or decrease.',
    purpose: 'Use it when a sale price is described as a percentage off, when a new value includes a markup, or when a report gives only the after-change amount. It removes the temptation to apply the same percentage in the wrong direction. The direction selector keeps the denominator explicit.',
    example: { code: 'Final value: 120\nChange: 20% increase\nOriginal value: 100', walkthrough: 'A 20% increase means the final value is 120% of the original. Divide 120 by 1.20, or multiply 120 by 100 and divide by 120. The original value is 100.', alternate: 'For a final value of 80 after a 20% decrease, the final value is 80% of the original. Dividing 80 by 0.80 also gives 100. Notice that subtracting 20 from 120 would not recover the original increase.' },
    interpretation: 'The report repeats the final value, labels the direction and gives the recovered original. The Change line is part of the explanation, not a second result. Check that the recovered value would produce the stated final value when the percentage change is reapplied.',
    limits: 'The tool handles one increase or decrease applied to one original value. A decrease must be less than 100 percent, and the percentage cannot be zero. Taxes, successive discounts and changes applied in a different order require separate steps.',
    mistakes: 'Do not subtract an increase percentage directly from the final value. For an increase, divide by 100 plus the rate; for a decrease, divide by 100 minus the rate. Avoid selecting decrease when the wording means that the final value is a percentage of the original rather than a reduction by that percentage.',
    workflow: 'Underline the final value and the exact wording of the change. Choose Increase or Decrease, enter the rate as a percent and run the calculator. Multiply the recovered original by the stated factor as a quick verification before using the result.',
    takeaways: ['Increase mode divides by 100 + percentage.', 'Decrease mode divides by 100 - percentage.', '120 after a 20% increase came from 100.', '80 after a 20% decrease also came from 100.', 'A decrease must be below 100 percent.'],
    faq: [['Why can’t I just subtract the percentage from the final value?', 'Because the percentage is relative to the unknown original, not to the final value.'], ['What does 20% increase mean?', 'The final value is 120% of the original.'], ['What does 20% decrease mean?', 'The final value is 80% of the original.'], ['Can the decrease be 100%?', 'No. That would make the original calculation undefined, so the tool rejects it.']],
    coverAlt: 'A final price connected backward through an increase or decrease factor to an original value', coverCaption: 'Reverse the change factor instead of subtracting the rate from the final value.'
  },
  {
    slug: 'discount-calculator', angle: 'sale savings and final price',
    intro: 'A discount quote gives a rate, while shoppers usually need both the amount saved and the price to pay. The [Discount Calculator](/%SLUG%/) returns those two values from the original price and discount percentage. It applies one discount and keeps tax, shipping and other charges outside the calculation.',
    purpose: 'Use it to check sale labels, compare offers and estimate a final price before checkout. Showing savings separately makes it easier to evaluate whether a promotion is worthwhile. The sale-price line is the amount after the discount but before any additional charges.',
    example: { code: 'Original price: 100\nDiscount: 25%\nSavings: 25\nSale price: 75', walkthrough: 'Multiply 100 by 25 and divide by 100 to get savings of 25. Subtract the savings from the original price to get a sale price of 75.', alternate: 'For an original price of 80 and a 25% discount, savings are 20 and the sale price is 60. A 100% discount is allowed and produces a sale price of zero.' },
    interpretation: 'Savings is the monetary amount removed from the original price, while Sale price is what remains. The report does not add sales tax, delivery fees or a second promotion. Keep those extra calculations separate so their order and basis are clear.',
    limits: 'The original price must be nonnegative and the discount must be between zero and 100 percent. Only one discount is supported. The calculator does not determine whether a listed original price is genuine, compare currencies or model buy-one-get-one offers.',
    mistakes: 'Do not treat 25% as the amount 25 unless the original price is 100. Avoid applying multiple discounts by simply adding their percentages; successive discounts use changing bases. Check whether a promotion excludes tax or applies only to selected items.',
    workflow: 'Enter the stated original price and discount rate, then calculate. Compare the savings with the final price to make sure the result matches the offer. If another discount follows, use the first sale price as the next calculation’s base.',
    takeaways: ['Savings = original price x discount / 100.', 'Sale price = original price - savings.', 'A 25% discount on 100 saves 25.', 'The discount range is 0 through 100 percent.', 'Tax, shipping and extra discounts are excluded.'],
    faq: [['Does it include tax?', 'No. The result is the discounted price before tax and other charges.'], ['Can I enter a discount above 100%?', 'No. A discount above 100% would produce a negative sale price and is rejected.'], ['How do I handle two successive discounts?', 'Calculate the first sale price, then apply the second discount to that new base.'], ['What does a 100% discount show?', 'Savings equal the original price and the sale price is zero.']],
    coverAlt: 'A original price tag transformed into savings and a lower sale price with a 25 percent discount', coverCaption: 'Keep the savings amount and the remaining sale price separate.'
  },
  {
    slug: 'tip-calculator', angle: 'gratuity, total and equal bill splitting',
    intro: 'A tip is a percentage of a bill, but a group also needs the total and an equal share for each person. The [Tip Calculator](/%SLUG%/) calculates all three in one report. It is designed for straightforward equal splitting rather than itemized bill allocation.',
    purpose: 'Use it at restaurants, salons, taxis or any service bill where the gratuity is based on the pre-tip amount. Entering the number of people makes the result useful for a group. The report keeps the bill, tip, total and per-person amount clearly separated.',
    example: { code: 'Bill amount: 80\nTip: 18%\nTip amount: 14.4\nTotal amount: 94.4\nPeople: 2\nAmount per person: 47.2', walkthrough: 'Multiply 80 by 18 percent to get a tip of 14.4. Add the tip to the bill for a total of 94.4, then divide by two people. Each share is 47.2.', alternate: 'With one person, the amount per person equals the total. With zero tip, the total remains the bill and is divided only by the number of people.' },
    interpretation: 'Tip amount is the gratuity alone, Total amount includes the bill and tip, and Amount per person divides that total equally. Currency is not converted or formatted with a specific symbol, so attach the appropriate currency label when copying the result.',
    limits: 'The bill must be nonnegative, the tip percentage must be from 0 through 100, and people must be a whole number from 1 through 1000. The calculator does not allocate individual orders, apply service charges already included in the bill or round each share to a cash denomination.',
    mistakes: 'Do not enter the number of people as a decimal. Avoid applying the tip percentage to a bill that already includes the tip unless that is the intended base. If a service charge is mandatory, decide whether it replaces or adds to the voluntary tip before calculating.',
    workflow: 'Enter the pre-tip bill, choose the gratuity rate and enter the number of people. Run the calculator and check that the per-person amount multiplied by the people count returns the total. Use Download or Copy to keep the full breakdown.',
    takeaways: ['The default 18% tip on 80 is 14.4.', 'The total is bill plus tip.', 'The total is split equally among people.', 'People must be a whole number from 1 through 1000.', 'Tip percentage is limited to 0 through 100.'],
    faq: [['Is the tip calculated before or after splitting?', 'The tip is calculated on the full bill first, then the total is split.'], ['Can I split among one person?', 'Yes. The per-person amount equals the total.'], ['Does it round to coins or notes?', 'No. It reports the arithmetic share without currency-specific rounding.'], ['Can it split different items?', 'No. It divides the total equally rather than assigning individual charges.']],
    coverAlt: 'A restaurant bill with an 18 percent tip added and the total divided between two people', coverCaption: 'Calculate the gratuity on the bill first, then split the total.'
  },
  {
    slug: 'average-calculator', angle: 'unweighted arithmetic mean of a list',
    intro: 'The arithmetic mean is the sum of a set divided by how many values it contains. The [Average Calculator](/%SLUG%/) accepts a list of numbers and reports the count, sum and average. It scales the values and uses compensated summation to reduce avoidable overflow and cancellation error.',
    purpose: 'Use it for everyday averages, score checks and the first step in many statistical summaries. The calculator treats every entered value equally. For values that carry different levels of importance, use the Weighted Average Calculator instead.',
    example: { code: 'Numbers: 4, 8, 15, 16, 23, 42\nCount: 6\nSum: 108\nAverage: 18', walkthrough: 'Add the six values to get 108. Divide 108 by 6 to obtain an average of 18. The report displays all three supporting values, not only the mean.', alternate: 'For the list -2, 0 and 2, the sum is zero and the average is zero. Negative values are valid and participate in the same unweighted formula.' },
    interpretation: 'Count confirms how many entries were parsed, Sum shows the total before division and Average is the arithmetic mean. Values can be separated by commas, spaces or semicolons. A blank field or nonnumeric entry produces a clear validation message.',
    limits: 'Up to 1000 finite values are supported. The tool does not calculate median, mode, weighted mean or standard deviation. An arithmetic mean can be pulled by extreme values, so the list should be checked when the result will support a conclusion.',
    mistakes: 'Do not average percentages that refer to different totals without deciding on the correct weighting. Avoid counting a value twice or omitting a zero. A missing value and a true zero are different, so review the original list before accepting the count.',
    workflow: 'Paste or type the list using a consistent separator, then compare the reported count with the number of values you intended. Run the calculator and review the sum as a quick arithmetic check. Copy the report with the original list if the mean will be cited.',
    takeaways: ['Average = sum / count.', 'The default six values sum to 108 and average 18.', 'Commas, spaces and semicolons separate values.', 'Up to 1000 finite numbers are accepted.', 'This is an unweighted arithmetic mean.'],
    faq: [['Can I enter negative numbers?', 'Yes. Negative and positive finite values are included in the sum and count.'], ['How many values can I enter?', 'Up to 1000 values.'], ['Does it calculate a weighted mean?', 'No. Every value has equal weight here; use the weighted-average tool for different weights.'], ['Why should I check the count?', 'A missing, duplicated or misparsed value can change the average even when the remaining numbers look correct.']],
    runtimeNote: 'Numerical handling: the calculator divides values by their largest absolute magnitude, applies compensated summation to those scaled values and reconstructs the sum in scaled form. The mean is then formed from the same scaled parts. This reduces avoidable overflow and accumulation error without changing the unweighted definition.',
    coverAlt: 'Six numbered values arranged below their sum of 108 and arithmetic mean of 18', coverCaption: 'Check the parsed count and sum before relying on the mean.'
  },
  {
    slug: 'weighted-average-calculator', angle: 'combining values with different importance',
    intro: 'A weighted average gives each value a level of importance instead of treating every entry equally. The [Weighted Average Calculator](/%SLUG%/) multiplies values by matching weights, sums those products and divides by total weight. It reports the count and total weight alongside the result.',
    purpose: 'Use it for grades, blended prices, scoring systems and any average where some observations count more than others. The two lists must have matching positions and the same length. Weights may be zero, but their sum must be positive.',
    example: { code: 'Values: 80, 90, 100\nWeights: 20, 30, 50\nTotal weight: 100\nWeighted average: 93', walkthrough: 'The products are 80 x 20, 90 x 30 and 100 x 50. Their sum is 9300. Divide by the total weight of 100 to get 93.', alternate: 'Use values 10 and 20 with weights 0 and 1. The zero-weight value does not affect the result, so the weighted average is 20. All-zero weights are rejected because no denominator exists.' },
    interpretation: 'Total weight confirms the scale of the weighting system. Multiplying every weight by the same positive constant does not change the weighted average. The result is only as meaningful as the match between each value and its weight.',
    limits: 'The calculator supports up to 1000 values and requires nonnegative weights. It does not normalize incomplete grades, infer missing weights or decide whether a weighting scheme is appropriate. Values and weights remain in the same units as entered.',
    mistakes: 'Do not pair the first value with the last weight after sorting only one list. Avoid using all-zero weights or a negative weight. Do not report the weighted sum without dividing by total weight; those are different quantities.',
    workflow: 'Write each value beside its weight in a two-column list before entering the fields. Check that both lists have the same count, run the calculator and verify the total weight. If the weights represent percentages, confirm that they follow the intended scale.',
    takeaways: ['Weighted average = sum(value x weight) / sum(weight).', 'Values and weights must have matching positions.', 'The default result is 93 with total weight 100.', 'Zero weights are allowed, but all-zero weights are rejected.', 'Weights must be nonnegative.'],
    faq: [['Do weights have to add to 100?', 'No. Any positive total works because the formula divides by that total.'], ['Can a weight be zero?', 'Yes. A zero-weight value does not affect the result, but the overall weight total must be positive.'], ['What if the lists have different lengths?', 'The calculator rejects the input so that values and weights cannot be mismatched.'], ['Why use this instead of the ordinary average?', 'Use it when values do not all deserve the same influence on the result.']],
    runtimeNote: 'Numerical handling: weights are scaled by the largest weight, values by their largest absolute magnitude, and compensated summation is applied to both the scaled weight total and the scaled products. The final division uses those scaled totals, reducing avoidable overflow while preserving each value-weight pairing.',
    coverAlt: 'Three values paired with weights of 20, 30 and 50 before combining into a weighted average of 93', coverCaption: 'Keep each value aligned with its intended weight.'
  },
  {
    slug: 'ratio-calculator', angle: 'simplifying and comparing two quantities',
    intro: 'A ratio compares two quantities by division or by separating them with a colon. The [Ratio Calculator](/%SLUG%/) reports both forms and reduces whole-number ratios by their greatest common divisor. Both inputs must be positive in this calculator.',
    purpose: 'Use it for recipes, mixing instructions, scale models and comparisons where the relative size matters more than the absolute amount. The simplified ratio is easier to reuse, while the two quotients show the comparison in each direction. Noninteger inputs remain in decimal ratio form.',
    example: { code: 'First value: 12\nSecond value: 18\nRatio: 2:3\nFirst / second: 0.66666667\nSecond / first: 1.5', walkthrough: 'The GCD of 12 and 18 is 6. Dividing both values by 6 gives the simplest whole-number ratio 2:3. Dividing 12 by 18 gives approximately 0.66666667, and the reverse quotient is 1.5.', alternate: 'For values 3 and 7, the ratio is already 3:7. For decimal values, the tool cannot reduce them as exact whole numbers and reports the colon form using the entered numbers.' },
    interpretation: 'Ratio is the simplified whole-number comparison when both inputs are safe integers. First / second and Second / first provide decimal comparisons. Keep the order of the values attached to the ratio because 2:3 and 3:2 describe different relationships.',
    limits: 'The calculator accepts positive scalar values and does not handle ratios with more than two terms. It does not add ratios, calculate a three-part recipe or determine whether a simplified ratio still uses practical units. Decimal reduction is not performed as exact fraction arithmetic.',
    mistakes: 'Do not reverse the input order and then reuse the original interpretation. Avoid adding the two terms and calling the result a ratio; their sum is meaningful only for a specific part-to-whole question. Check that both quantities use compatible units before comparing them.',
    workflow: 'Label the first and second quantities, then enter them in the order stated by the problem. Run the calculator and use the simplified ratio for scaling. If you need a missing proportional term, switch to the Proportion Calculator.',
    takeaways: ['12:18 simplifies to 2:3.', 'Both quotients are reported for checking direction.', 'Inputs must be positive.', 'Whole-number ratios are reduced by their GCD.', 'The tool compares two terms only.'],
    faq: [['What does 2:3 mean?', 'The first quantity is two parts while the second is three parts on the same scale.'], ['Can I enter zero?', 'No. Both values must be greater than zero for this ratio calculator.'], ['Does it simplify decimal ratios exactly?', 'No. Decimal inputs are shown as entered; exact whole-number inputs are reduced by their GCD.'], ['Can it handle three quantities?', 'No. Use a separate proportion or fraction calculation for a multi-term relationship.']],
    coverAlt: 'Twelve units and eighteen units grouped into a simplified ratio of two to three', coverCaption: 'Ratio order matters, and whole-number terms can be reduced together.'
  },
  {
    slug: 'proportion-calculator', angle: 'solving a missing term with cross multiplication',
    intro: 'A proportion states that two ratios are equal. The [Proportion Calculator](/%SLUG%/) solves for any one of the four terms using cross multiplication. That makes it useful when a recipe, scale drawing or rate comparison has one missing value.',
    purpose: 'Use it to preserve a known relationship while changing its scale. The calculator can solve for the first, second, third or fourth term, so you do not need to rearrange the equation manually. It reports all four terms and identifies which one was solved.',
    example: { code: 'Proportion: 3 / 4 = 9 / 12\nSolve for: fourth\nFirst: 3\nSecond: 4\nThird: 9\nFourth: 12', walkthrough: 'Cross multiply to get 3 x fourth = 4 x 9. The right side is 36, so fourth equals 36 divided by 3, which is 12. The default report therefore completes 3/4 = 9/12.', alternate: 'Choose First and supply second 4, third 9 and fourth 12. The calculator returns 3. Each solve mode uses the same equality but moves the unknown to a different position.' },
    interpretation: 'The First, Second, Third and Fourth lines let you read the completed proportion directly. Solved value names the unknown that was calculated. Verify the cross products on both sides before using the result in a larger problem.',
    limits: 'The calculator assumes a linear proportion and rejects a zero divisor for the selected mode. It does not solve nonlinear equations or decide whether a proportional model is realistic. Values may be signed, but the interpretation should match the problem.',
    mistakes: 'Do not place the known terms in the wrong ratio positions. Avoid using a rounded intermediate value when an exact result is needed. A proportional relationship does not automatically mean that changing one quantity will change the other in a real-world situation.',
    workflow: 'Write the equality with the unknown in a clear position, then map each term to the matching field. Select the unknown, enter the other three values and calculate. Check that the completed ratios produce equal cross products.',
    takeaways: ['A proportion is an equality between two ratios.', 'Cross products are equal: first x fourth = second x third.', 'Any of the four terms can be solved.', 'The default 3/4 = 9/12 gives fourth = 12.', 'A zero divisor is rejected for the selected mode.'],
    faq: [['What is cross multiplication?', 'Multiply the first term by the fourth and set it equal to the second term multiplied by the third.'], ['Can it solve the first term?', 'Yes. Choose First and provide the other three terms.'], ['Why is a zero divisor rejected?', 'Solving for a term would require division by zero, so no finite unique result exists in that setup.'], ['Does it only work with whole numbers?', 'No. Finite decimal values are accepted, but the relationship must be linear.']],
    coverAlt: 'Two equal ratios with cross multiplication connecting 3 times 12 to 4 times 9', coverCaption: 'Keep each term in the correct ratio position before solving.'
  },
  {
    slug: 'fraction-calculator', angle: 'exact arithmetic with two fractions',
    intro: 'Fraction arithmetic can introduce avoidable errors when denominators, signs or reductions are handled inconsistently. The [Fraction Calculator](/%SLUG%/) adds, subtracts, multiplies or divides two fractions using exact integer arithmetic. It returns a reduced fraction, a mixed number and a decimal.',
    purpose: 'Use it to check homework, combine recipe quantities or verify fraction operations before a longer calculation. Integer numerators preserve precision beyond the safe range of ordinary JavaScript numbers. Positive denominators keep the input convention simple and the output sign unambiguous.',
    example: { code: 'Operation: add\nFirst fraction: 1/2\nSecond fraction: 1/3\nResult fraction: 5/6', walkthrough: 'Use the common denominator 6. One half becomes 3/6 and one third becomes 2/6. Adding the numerators gives 5/6, which is already reduced.', alternate: 'Choose Divide with 1/2 and 1/3. Multiply the first fraction by the reciprocal of the second to get 3/2. The report also shows the mixed number 1 1/2 and decimal 1.5.' },
    interpretation: 'Result fraction is the exact reduced answer. Mixed number provides an alternative reading for improper fractions, and Decimal shows the value rounded to at most 12 decimal places. Operation confirms which arithmetic action was used.',
    limits: 'The calculator accepts integer numerators and positive integer denominators. It does not parse a fraction typed as a single string such as 1/2 into one field. The decimal line is rounded, while the fraction line remains exact.',
    mistakes: 'Do not add denominators when adding fractions. For division, remember to multiply by the reciprocal of the second fraction. A zero numerator in the divisor is rejected because it represents division by zero.',
    workflow: 'Enter each numerator and denominator in its own field, then select the operation. Run the calculator and inspect the exact fraction before the decimal. If the result will be reused exactly, copy the fraction rather than the rounded decimal.',
    takeaways: ['Addition, subtraction, multiplication and division are supported.', '1/2 + 1/3 = 5/6.', '1/2 divided by 1/3 = 3/2.', 'Results are reduced with exact integer arithmetic.', 'Denominators must be positive whole numbers.'],
    faq: [['Do I add denominators when adding fractions?', 'No. Rewrite the fractions over a common denominator, add the numerators and reduce.'], ['How does fraction division work?', 'Multiply the first fraction by the reciprocal of the second.'], ['Can denominators be negative?', 'This tool requires positive denominators and accepts the sign in the numerator instead.'], ['Is the decimal exact?', 'The fraction is exact. The decimal is rounded to at most 12 places, so repeating decimals are approximations.']],
    coverAlt: 'One half and one third combined over a common denominator to produce five sixths', coverCaption: 'Use exact fraction arithmetic before relying on a rounded decimal.'
  },
  {
    slug: 'fraction-to-decimal-converter', angle: 'converting fractions with controlled rounding',
    intro: 'A fraction becomes a decimal by dividing its numerator by its denominator. The [Fraction to Decimal Converter](/%SLUG%/) performs that operation with exact integer rounding and lets you choose from zero through twelve decimal places. This avoids the false impression that a repeating decimal has ended.',
    purpose: 'Use it when a worksheet, formula or data table needs a decimal representation of a fraction. The precision selector controls the displayed result without changing the exact fraction used internally. The report repeats the reduced fraction so the original relationship remains available.',
    example: { code: 'Numerator: 3\nDenominator: 8\nDecimal places: 6\nDecimal: 0.375', walkthrough: 'Divide 3 by 8 to get 0.375. The result terminates after three decimal places, so requesting six places does not add unnecessary trailing zeros.', alternate: 'Convert 1/3 with four decimal places. The exact value repeats, so the report shows 0.3333. Requesting zero places for 1/2 gives 1 because halves are rounded away from zero.' },
    interpretation: 'Fraction is the reduced exact input, Decimal is the rounded output and Decimal places records the requested precision. A result of zero can be a legitimate rounded value for a small nonzero fraction, so check the precision before assuming the fraction itself is zero.',
    limits: 'The numerator is a whole number and the denominator must be a positive whole number. Repeating decimals are rounded rather than marked with a repeating bar. The converter does not return the exact decimal expansion of a nonterminating fraction.',
    mistakes: 'Do not treat a rounded decimal as exactly equal to the original fraction. Avoid requesting too few places when the result will be multiplied later. For negative values, remember that half cases round away from zero rather than toward positive infinity.',
    workflow: 'Enter the numerator and positive denominator, then choose the precision needed by the next step. Run the converter and compare the decimal with a rough estimate. Copy the fraction and precision together if the result will be audited.',
    takeaways: ['3/8 converts exactly to 0.375.', 'Precision can be set from 0 to 12 decimal places.', '1/3 at four places becomes 0.3333.', 'Halves round away from zero.', 'The exact reduced fraction remains in the report.'],
    faq: [['How many decimal places can I choose?', 'Any whole number from 0 through 12.'], ['Why are trailing zeros removed?', 'They do not change the value, so the report keeps the decimal concise.'], ['Are repeating decimals marked?', 'No. They are rounded to the selected precision.'], ['Can the denominator be negative?', 'No. Enter a positive denominator and place any negative sign in the numerator.']],
    coverAlt: 'The fraction three eighths converted to the terminating decimal zero point three seven five', coverCaption: 'Choose enough decimal places for the calculation that follows.'
  },
  {
    slug: 'decimal-to-fraction-converter', angle: 'exact decimal and scientific input conversion',
    intro: 'A finite decimal can be written exactly as a fraction by using its place value as a power of ten. The [Decimal to Fraction Converter](/%SLUG%/) reads the entered decimal exactly, including scientific notation, and reduces the result. It also returns a mixed number and standard decimal.',
    purpose: 'Use it when a decimal measurement, score or formula needs to participate in exact fraction arithmetic. The converter avoids binary floating-point rounding by parsing the text directly. It is particularly useful for values such as 0.125 or 1.25e-3 that have simple exact fraction forms.',
    example: { code: 'Decimal value: 0.125\nFraction: 1/8\nMixed number: 1/8\nStandard decimal: 0.125', walkthrough: 'Three decimal places mean the entered value is 125/1000. Dividing numerator and denominator by their GCD of 125 gives 1/8. The standard decimal line confirms the exact entered value.', alternate: 'Enter -1.25e-3. The value is -0.00125, which equals -1/800 after reduction. Scientific notation changes how the number is written, not its exact value.' },
    interpretation: 'Entered decimal preserves the text you supplied, Fraction is the reduced exact result, Mixed number is useful for magnitudes above one and Standard decimal expands scientific notation. The decimal-to-fraction relationship is exact for the entered digits.',
    limits: 'The converter accepts finite decimal or scientific-notation text, not a ratio typed with a slash. Exponents must be between -1000 and 1000. A repeating decimal cannot be recovered exactly from a finite set of entered digits, so only the entered value is converted.',
    mistakes: 'Do not add a repeating-bar assumption to a finite decimal. Avoid entering thousands separators because they are not part of the accepted numeric syntax. Check the exponent sign when using scientific notation; a small sign error changes the result by a factor of 100.',
    workflow: 'Enter the decimal exactly as known, including an exponent if present. Run the converter and check the standard decimal against your intended magnitude. Use the reduced fraction in subsequent exact arithmetic rather than reconverting a rounded display.',
    takeaways: ['0.125 converts exactly to 1/8.', 'Scientific notation such as 1.25e-3 is supported.', 'The entered decimal is parsed exactly as text.', 'Fractions are reduced by their GCD.', 'Only the entered digits are converted, not an unseen repeating pattern.'],
    faq: [['Can I type 1/3?', 'No. Enter a decimal or scientific-notation value instead.'], ['Does 0.3333 mean exactly one third?', 'No. It converts exactly to 3333/10000, reduced to that fraction.'], ['Why parse the text instead of using a number?', 'Text parsing preserves the entered decimal exactly and avoids binary floating-point approximation.'], ['What exponent range is allowed?', 'Exponents from -1000 through 1000 are accepted.']],
    coverAlt: 'The decimal zero point one two five converted to the reduced fraction one eighth', coverCaption: 'A finite decimal can be converted exactly using its place value.'
  },
  {
    slug: 'mixed-number-converter', angle: 'moving between mixed and improper fractions',
    intro: 'Mixed numbers combine a whole-number part with a proper fraction, while improper fractions keep the entire value in one numerator. The [Mixed Number Converter](/%SLUG%/) moves in both directions and shows the reduced fraction and decimal. It applies a negative whole-number sign to the entire value.',
    purpose: 'Use it when a recipe, worksheet or measurement uses a different fraction form from the one you need. The conversion makes it easier to add, multiply or compare values later. Both modes keep the denominator positive and reduce the final fraction.',
    example: { code: 'Conversion: mixed to improper\nWhole number: 2\nNumerator: 1\nDenominator: 3\nImproper fraction: 7/3\nMixed number: 2 1/3', walkthrough: 'Multiply the whole number by the denominator: 2 x 3 = 6. Add the numerator 1 to get 7, and keep the denominator 3. The improper fraction is 7/3.', alternate: 'Choose improper to mixed and enter numerator -7 with denominator 3. The whole part is -2 and the remainder is -1/3, so the report shows -2 1/3. The sign applies to the whole mixed number.' },
    interpretation: 'Conversion names the selected direction. Improper fraction is the reduced single-fraction form, Mixed number separates the whole and fractional parts and Decimal provides a convenient approximate reading. The whole field is ignored in improper-to-mixed mode.',
    limits: 'The whole number and numerator must be whole numbers, and the denominator must be positive. The tool does not add mixed numbers directly or enforce that the fractional numerator be smaller than the denominator. An improper mixed input is normalized in the output.',
    mistakes: 'Do not write -2 1/3 as -2 + 1/3 in your interpretation; the tool treats it as -(2 + 1/3). Avoid forgetting to multiply the whole number by the denominator before adding or subtracting the fractional numerator. Check the sign before converting a negative value.',
    workflow: 'Choose the conversion direction, then enter the fields used by that mode. Run the calculator and compare the improper fraction with the mixed form. For arithmetic, carry the improper fraction forward to avoid sign and whole-part mistakes.',
    takeaways: ['Mixed to improper subtracts the fractional numerator when the whole is negative; otherwise it adds it.', '2 1/3 converts to 7/3.', 'Improper to mixed divides and retains the remainder.', 'A negative sign applies to the whole mixed number.', 'The denominator must be positive.'],
    faq: [['What is an improper fraction?', 'A fraction whose numerator is greater than or equal to its denominator.'], ['How do I convert 2 1/3 to an improper fraction?', 'Calculate 2 x 3 + 1 to get numerator 7, over denominator 3.'], ['What does -2 1/3 mean here?', 'The entire value is negative: -(2 + 1/3), equal to -7/3.'], ['Is the whole field always required?', 'It is used in mixed-to-improper mode and ignored in improper-to-mixed mode.']],
    runtimeNote: 'Sign rule: when the whole number is negative, the fractional numerator is subtracted. Thus whole -2, numerator 1 and denominator 3 produce -2 x 3 - 1 = -7, displayed as -2 1/3. The negative sign belongs to the complete mixed number, not just its whole part.',
    coverAlt: 'Two whole units and one third converted into the improper fraction seven thirds', coverCaption: 'Keep the denominator and apply the sign to the complete value.'
  },
  {
    slug: 'scientific-notation-calculator', angle: 'standard decimal and coefficient-exponent forms',
    intro: 'Scientific notation writes a number as a coefficient multiplied by a power of ten. The [Scientific Notation Calculator](/%SLUG%/) converts between standard decimal and scientific forms using exact decimal parsing. It can also expand a supplied coefficient and exponent into a standard decimal.',
    purpose: 'Use it for very large or very small measurements, scientific worksheets and data exchange where powers of ten are easier to compare. The calculator normalizes nonzero values so one nonzero digit appears before the decimal point. Zero remains zero rather than receiving an arbitrary exponent.',
    example: { code: 'Mode: decimal to scientific\nDecimal value: 0.00125\nScientific notation: 1.25e-3\nStandard decimal: 0.00125', walkthrough: 'Move the decimal point three places to the right to get 1.25. Because the original value was smaller than one, the exponent is -3. The report therefore shows 1.25e-3.', alternate: 'Choose scientific to standard and enter coefficient -1.25 with exponent -3. The standard decimal is -0.00125. The coefficient’s sign is preserved while the exponent controls the power of ten.' },
    interpretation: 'Scientific notation shows the normalized coefficient and exponent, while Standard decimal expands the same exact value. The report uses e notation, where e-3 means x 10^-3. Read the sign on the coefficient separately from the sign on the exponent.',
    limits: 'Decimal and coefficient inputs must be valid finite decimal text, and the exponent must be a whole number from -1000 through 1000. The tool converts notation but does not perform arithmetic on two scientific-notation expressions. Extremely long standard decimals may be visually unwieldy.',
    mistakes: 'Do not confuse a negative coefficient with a negative exponent. Avoid adding exponents when converting notation; conversion changes representation, not value. Check whether a source uses E, e or a multiplication sign, and enter only the accepted numeric syntax.',
    workflow: 'Choose the conversion direction and enter the value in the matching fields. Run the calculator, then compare the scientific and standard forms for magnitude. Copy both forms if the number will be read by someone using a different notation convention.',
    takeaways: ['0.00125 equals 1.25e-3.', 'Scientific to standard mode expands coefficient x 10^exponent.', 'Exponents range from -1000 through 1000.', 'Zero is displayed as zero.', 'The tool converts notation rather than calculating with two expressions.'],
    faq: [['What does e-3 mean?', 'It means multiplied by 10^-3, or divided by 1000.'], ['Can I convert a very small number?', 'Yes, within the supported exponent range of -1000 through 1000.'], ['Does it add or multiply scientific-notation values?', 'No. It converts one value between standard and scientific notation.'], ['Why can the standard decimal be very long?', 'Expanding a power of ten produces all necessary digits instead of hiding them in an exponent.']],
    coverAlt: 'A decimal point moving three places to change zero point zero zero one two five into one point two five times ten to the minus three', coverCaption: 'Scientific notation changes the representation, not the value.'
  },
  {
    slug: 'exponent-calculator', angle: 'raising a base to a real exponent',
    intro: 'Exponentiation multiplies a base by itself a specified number of times when the exponent is a whole number, and has a defined real-valued extension for many other cases. The [Exponent Calculator](/%SLUG%/) evaluates base^exponent and reports the base, exponent and power. It checks the important real-domain restrictions.',
    purpose: 'Use it for growth factors, powers, roots expressed as fractional exponents and quick checks of repeated multiplication. Whole-number exponents may be negative, zero or positive. Fractional exponents are accepted when the base and result stay within the real-number domain.',
    example: { code: 'Base: 2\nExponent: 10\nPower: 1024', walkthrough: 'Two raised to the tenth power is 2 multiplied by itself ten times, which equals 1024. The report shows the base and exponent so the direction of the operation is clear.', alternate: 'Enter base 9 and exponent 0.5. The result is 3 because 0.5 is the same as a square root. Enter base 0 and exponent 0 to see the conventional result 1.' },
    interpretation: 'Power is the evaluated result. Base and Exponent are repeated to prevent a copied report from losing its meaning. Ordinary finite results use compact significant-digit formatting, while non-finite outcomes are rejected instead of displayed.',
    limits: 'A negative base requires a whole-number exponent in this real-valued calculator. Zero cannot be raised to a negative exponent. The tool does not calculate complex powers, arbitrary-precision exponentiation or logarithms, and an overflowing result is reported as invalid.',
    mistakes: 'Do not confuse base^exponent with exponent x base. Avoid using a fractional exponent with a negative base when expecting a real result. Remember that a zero exponent gives 1 for a nonzero base, while a negative exponent represents a reciprocal.',
    workflow: 'Enter the base and exponent, then run the calculator. Check whether the sign and magnitude make sense for the operation. If the result feeds another formula, carry the exact displayed value and note any rounding from significant-digit formatting.',
    takeaways: ['2^10 equals 1024.', 'A fractional exponent can represent a root, such as 9^0.5 = 3.', 'Negative bases require whole-number exponents.', 'Zero cannot have a negative exponent.', 'Non-finite results are rejected.'],
    faq: [['What does a negative exponent mean?', 'It represents the reciprocal of the base raised to the positive exponent.'], ['What is 0^0 here?', 'The calculator uses the common computational convention that 0^0 is 1.'], ['Can I use a negative base with 0.5?', 'No. That would require a complex result, which this calculator does not provide.'], ['Does it use exact arithmetic?', 'It uses finite JavaScript numbers and compact significant-digit formatting, not arbitrary-precision arithmetic.']],
    coverAlt: 'A base of two raised to the tenth power shown as repeated multiplication and the result 1024', coverCaption: 'Keep the base and exponent attached to every power result.'
  },
  {
    slug: 'square-root-calculator', angle: 'principal root of a nonnegative number',
    intro: 'The square root of a nonnegative number is the nonnegative value whose square equals that number. The [Square Root Calculator](/%SLUG%/) returns this principal root and repeats the input in the report. It intentionally excludes negative real inputs rather than returning a complex answer.',
    purpose: 'Use it for geometry, statistics, root checks and the reverse of squaring. The calculator is useful when a formula requires a principal square root and you want a clear domain check. It returns a decimal approximation when the root is not a whole number.',
    example: { code: 'Number: 144\nSquare root: 12', walkthrough: 'Twelve multiplied by twelve equals 144, so the principal square root is 12. The result is nonnegative even though -12 also squares to 144.', alternate: 'Enter 2. The square root is approximately 1.4142136. The decimal is rounded to eight significant digits, while the report still identifies the original number.' },
    interpretation: 'Number repeats the input and Square root gives the principal nonnegative result. Exact perfect squares are easy to recognize. For other values, compare the displayed root by squaring it and checking that the result is close to the input.',
    limits: 'The input must be a nonnegative finite number. Negative square roots are outside the real-number scope of this tool, and complex roots are not returned. Very large or very small results use compact formatting rather than fixed decimal places.',
    mistakes: 'Do not report both positive and negative roots when a formula specifically asks for the principal square root. Avoid entering a negative value when you intended its magnitude. If an exact radical form is required, keep the original number rather than relying only on a rounded decimal.',
    workflow: 'Confirm that the formula calls for a principal real square root, then enter the nonnegative number. Run the calculator and square the result as a quick check. Carry the original radicand forward if an exact expression is needed later.',
    takeaways: ['The calculator returns the principal nonnegative root.', 'The square root of 144 is 12.', 'The square root of 2 is approximately 1.4142136.', 'Negative real inputs are rejected.', 'Complex roots are not provided.'],
    faq: [['Why is only the positive root shown?', 'Square root conventionally means the principal nonnegative root in this calculator.'], ['Does -12 also square to 144?', 'Yes, but -12 is not the principal square root.'], ['Can I enter a negative number?', 'No. This tool is limited to nonnegative real inputs.'], ['Is the result exact?', 'Perfect-square roots are exact; other roots are displayed with compact significant-digit rounding.']],
    runtimeNote: 'Precision check: the report rounds to eight significant digits, so squaring a displayed approximation may not reproduce a large input exactly. Keep the original number when an exact radical or further high-precision work is required.',
    coverAlt: 'A square with area 144 and side length equal to its principal square root of 12', coverCaption: 'The principal square root is the nonnegative side-length result.'
  },
  {
    slug: 'lcm-calculator', angle: 'least common multiple of whole numbers',
    intro: 'The least common multiple is the smallest nonnegative whole number divisible by every input. The [LCM Calculator](/%SLUG%/) extends the two-number LCM formula across a list using exact integer arithmetic. This makes it useful for denominators, repeating events and synchronization problems.',
    purpose: 'Use it when adding fractions, finding a shared cycle or checking whether several whole-number requirements can align. The calculator accepts up to 100 nonnegative whole numbers and preserves integers beyond ordinary Number precision. If any input is zero, the LCM is reported as zero.',
    example: { code: 'Numbers: 12, 18, 30\nLCM: 180', walkthrough: 'The prime factors are 12 = 2^2 x 3, 18 = 2 x 3^2 and 30 = 2 x 3 x 5. Taking the highest power of each prime gives 2^2 x 3^2 x 5 = 180.', alternate: 'For 4 and 6, the LCM is 12. For the list 0, 12 and 18, the report returns 0 because zero is divisible by every nonzero whole number under the calculator’s stated convention.' },
    interpretation: 'Count confirms how many values were parsed and LCM is the exact result. The operation uses integer arithmetic, so large outputs are not rounded. Review the list when the result seems unexpected, especially if a zero or a negative sign was entered.',
    limits: 'Inputs must be nonnegative whole numbers. Negative values are rejected rather than silently converted to their absolute values. The calculator does not factor the result or solve a scheduling problem with offsets, durations and start times.',
    mistakes: 'Do not multiply all the numbers and assume the product is the least common multiple. For example, 12 x 18 x 30 is much larger than 180 because shared prime factors were repeated. Avoid using decimal values where whole-number cycles are required.',
    workflow: 'List every whole-number requirement in the same units, then enter them separated by commas. Run the calculator and check whether the result is divisible by each input. Use the GCD result or prime factorization to verify a surprising answer.',
    takeaways: ['LCM(12, 18, 30) is 180.', 'The pairwise rule is a x b / GCD(a, b).', 'Up to 100 nonnegative whole numbers are accepted.', 'Any zero input makes the LCM zero.', 'Large integer results remain exact.'],
    faq: [['Is the LCM always the product of the numbers?', 'No. Shared factors make the least common multiple smaller than the full product.'], ['What happens if one number is zero?', 'The calculator reports an LCM of zero.'], ['Can I enter negative numbers?', 'No. Use nonnegative whole numbers for this tool.'], ['Why use LCM with fractions?', 'A common denominator can be the LCM of the denominators, though it need not be the smallest possible denominator after reduction.']],
    coverAlt: 'Multiples of 12, 18 and 30 aligning at the least common multiple 180', coverCaption: 'The least common multiple is the first shared nonzero multiple.'
  },
  {
    slug: 'gcd-hcf-calculator', angle: 'greatest common divisor or highest common factor',
    intro: 'The greatest common divisor, also called the highest common factor, is the largest positive whole number that divides every input. The [GCD / HCF Calculator](/%SLUG%/) applies the Euclidean algorithm across a list. It uses exact integers and ignores signs as the report assumption states.',
    purpose: 'Use it to reduce fractions, simplify ratios, organize equal groups and check divisibility. The calculator accepts up to 100 whole numbers, including zero as long as at least one value is nonzero. Its exact result is useful when the numbers are too large for safe ordinary-number arithmetic.',
    example: { code: 'Numbers: 54, 24, 90\nGCD/HCF: 6', walkthrough: 'The common divisors of 54, 24 and 90 include 1, 2, 3 and 6. No larger positive whole number divides all three, so the GCD is 6.', alternate: 'For -54, 24 and 90, the result is still 6 because signs are ignored. For 0, 12 and 18, the GCD is 6; the all-zero list is rejected because the GCD is undefined.' },
    interpretation: 'Count confirms the parsed list and GCD/HCF is the exact positive divisor. The report states that signs are ignored. A surprising small result often means the inputs share only a minor factor, while a result equal to an input may indicate that the other values are its multiples.',
    limits: 'Inputs must be whole numbers, and at least one must be nonzero. The tool does not return prime factorization, solve Diophantine equations or calculate a fractional GCD. Decimal measurements need an appropriate scaling or fraction conversion first.',
    mistakes: 'Do not choose a common factor merely because it divides the first number. Check every input. Avoid treating the all-zero list as having a GCD of zero; the calculator rejects it because every whole number divides zero and no greatest positive divisor exists.',
    workflow: 'Enter the whole numbers whose common factor you need, then run the calculator. Divide each input by the result to confirm that the quotients are whole numbers. Use the GCD when reducing a fraction or simplifying a ratio.',
    takeaways: ['GCD(54, 24, 90) is 6.', 'Signs are ignored.', 'Zero is allowed if at least one input is nonzero.', 'The all-zero list is rejected.', 'The result uses exact integer arithmetic.'],
    faq: [['What is the difference between GCD and HCF?', 'They are two names for the same greatest common divisor or highest common factor.'], ['Are negative numbers allowed?', 'Yes. Their signs are ignored for the GCD.'], ['What if all numbers are zero?', 'The GCD is undefined in that case, so the calculator rejects the list.'], ['How is this different from LCM?', 'GCD is the greatest shared divisor; LCM is the smallest shared multiple.']],
    coverAlt: 'The numbers 54, 24 and 90 grouped by their greatest common divisor of 6', coverCaption: 'A GCD must divide every input, not just one of them.'
  },
  {
    slug: 'prime-factorization-calculator', angle: 'expressing a whole number as prime factors',
    intro: 'Prime factorization breaks a whole number into the prime numbers whose product it is. The [Prime Factorization Calculator](/%SLUG%/) divides repeatedly and reports both the full factor list and exponent notation. It supports whole numbers from 2 through one trillion.',
    purpose: 'Use it to simplify radicals, find GCDs and LCMs, check divisibility or study number structure. The repeated-factor line is useful for quick verification, while exponent notation gives a compact result. The report also includes the factor count and largest prime factor.',
    example: { code: 'Number: 360\nPrime factors: 2 x 2 x 2 x 3 x 3 x 5\nFactorization: 2^3 x 3^2 x 5\nFactor count: 6', walkthrough: 'Divide 360 by 2 three times to reach 45. Then divide by 3 twice to reach 5. The remaining 5 is prime, so the complete factorization is 2^3 x 3^2 x 5.', alternate: 'For 84, the factors are 2 x 2 x 3 x 7, written as 2^2 x 3 x 7. A prime input such as 97 produces only itself as the prime factor.' },
    interpretation: 'Prime factors lists every factor in ascending order, Factorization groups repeats with exponents, Factor count includes multiplicity and Largest prime factor names the final factor. Multiply the factors to confirm that they reconstruct the original number.',
    limits: 'The input must be a whole number from 2 through 1,000,000,000,000. Values below 2 do not have the prime factorization intended by this tool. Trial division is suitable for this range but is not intended for factoring large cryptographic integers.',
    mistakes: 'Do not stop when the remaining quotient is merely odd; it may still be composite. Check that every listed factor is prime. Avoid omitting repeated factors from the factor count even when exponent notation compresses them.',
    workflow: 'Enter the whole number and run the calculator. Multiply the reported factors to verify the reconstruction, then use exponent notation for GCD, LCM or radical work. If the input is large, allow the local calculation a moment to finish.',
    takeaways: ['360 factors as 2^3 x 3^2 x 5.', 'The repeated-factor list contains six factors.', 'Inputs range from 2 through one trillion.', 'Prime inputs return themselves.', 'The tool is not intended for cryptographic-size factoring.'],
    faq: [['Does factor count include repeated factors?', 'Yes. For 360, the three 2s and two 3s each count separately.'], ['What happens for a prime number?', 'Its only prime factor is the number itself.'], ['What is the largest supported input?', '1,000,000,000,000, or one trillion.'], ['Can it factor negative numbers?', 'No. Enter a whole number of at least 2; handle the sign separately if needed.']],
    coverAlt: 'The number 360 split repeatedly into prime factors two, two, two, three, three and five', coverCaption: 'Prime factorization must reconstruct the original number exactly.'
  },
  {
    slug: 'prime-number-checker', angle: 'deterministic 64-bit primality testing',
    intro: 'A prime number has exactly two positive divisors: one and itself. The [Prime Number Checker](/%SLUG%/) tests whole numbers through the full unsigned 64-bit range using deterministic Miller-Rabin bases. This provides a definitive result for every supported integer rather than a probabilistic estimate.',
    purpose: 'Use it for number-theory exercises, divisibility checks and validation of large integer inputs. The checker is not limited by JavaScript’s safe-integer range because it parses the input as BigInt. It quickly rejects many composites through small-prime division before running the full test.',
    example: { code: 'Number: 18446744073709551557\nClassification: Prime', walkthrough: 'This value is the largest prime below 2^64. The checker performs modular exponentiation with deterministic bases that are sufficient for every unsigned 64-bit integer and classifies it as prime.', alternate: 'Enter 341550071728321. Although it can pass some simpler primality screens, it is composite and the deterministic test reports Composite. The maximum unsigned 64-bit value, 18446744073709551615, is also composite.' },
    interpretation: 'Number repeats the exact entered integer and Classification gives Prime or Composite. The report states the supported range and method. Values below 2 are rejected as invalid inputs rather than classified as composite.',
    limits: 'The supported range is 2 through 18,446,744,073,709,551,615. Larger integers and decimal values are outside the tool’s scope. The checker determines primality but does not return factors; use the Prime Factorization Calculator for suitable smaller values.',
    mistakes: 'Do not assume that passing a few small-prime checks proves primality. Strong pseudoprimes can fool limited tests, which is why the deterministic base set matters. Avoid entering digit separators or a decimal point when the field expects an integer.',
    workflow: 'Enter the exact whole number as text, then run the checker. Confirm the classification and range in the report. If you need factors for a smaller composite, carry the same number into the prime-factorization tool.',
    takeaways: ['The checker covers every unsigned 64-bit integer.', 'It uses deterministic Miller-Rabin bases.', '18446744073709551557 is prime.', '341550071728321 is composite despite fooling simpler tests.', 'Inputs below 2 are rejected.'],
    faq: [['Is the result probabilistic?', 'No. The Miller-Rabin base set used is deterministic for unsigned 64-bit integers.'], ['What is the largest supported number?', '18,446,744,073,709,551,615, which is 2^64 - 1.'], ['Does it show the factors of a composite?', 'No. It only classifies the number as prime or composite.'], ['Can I check a number larger than 64 bits?', 'No. This tool is deliberately bounded to the unsigned 64-bit range.']],
    runtimeNote: 'Range check: enter the integer as text because values above 9007199254740991 exceed JavaScript’s safe-integer range. BigInt parsing preserves every digit within the stated unsigned 64-bit range before the deterministic Miller-Rabin test and the final classification are produced.',
    coverAlt: 'A large 64-bit integer entering a deterministic primality test and receiving a prime classification', coverCaption: 'A deterministic 64-bit test avoids probabilistic prime guesses.'
  },
  {
    slug: 'factorial-calculator', angle: 'exact products from 1 through n',
    intro: 'The factorial of a nonnegative whole number n is the product of all whole numbers from 1 through n, with 0! defined as 1. The [Factorial Calculator](/%SLUG%/) uses BigInt arithmetic to keep the exact result. It also reports the digit count and a scientific approximation.',
    purpose: 'Use it for combinations, permutations, series and number-theory checks. Factorials grow rapidly, so ordinary floating-point numbers lose integer precision at relatively small inputs. Exact BigInt output lets you inspect the full value when needed without silent rounding.',
    example: { code: 'Number: 10\nFactorial: 3628800\nDigits: 7', walkthrough: 'Multiply the whole numbers from 1 through 10. The product is 3,628,800, which has seven digits. The scientific approximation is a compact companion to the exact integer.', alternate: 'For 20!, the exact result is 2432902008176640000. For 0!, the calculator returns 1 by definition. At 1000!, the exact result contains 2568 digits.' },
    interpretation: 'Number is the selected input, Factorial is the exact integer, Digits gives its length and Scientific approximation provides a short order-of-magnitude view. Copy the exact line when every digit matters; use the approximation only for estimates.',
    limits: 'The input must be a whole number from 0 through 1000. Larger factorials are rejected to keep the page responsive and the output manageable. The scientific approximation is rounded and is not a substitute for the exact integer.',
    mistakes: 'Do not use a floating-point factorial for large exact counts. Remember that 0! is 1, not 0. Avoid copying only the scientific approximation into a formula that requires an exact integer result.',
    workflow: 'Enter the whole number n and run the calculator. Check the digit count against the expected growth, then choose either the exact factorial or the approximation for the next step. For combinations and permutations, use their dedicated calculators so the division is handled exactly.',
    takeaways: ['n! is the product from 1 through n.', '0! is defined as 1.', '10! equals 3628800.', '1000! has 2568 digits.', 'Inputs are limited to whole numbers from 0 through 1000.'],
    faq: [['Why is 0! equal to 1?', 'It is the standard definition that keeps factorial and combinatorial formulas consistent.'], ['Does the calculator round large factorials?', 'No. The Factorial line is an exact BigInt integer; only the separate scientific approximation is rounded.'], ['What is the largest input?', '1000.'], ['Should I use factorial to calculate combinations?', 'Use the Combination Calculator instead, because it performs the exact division as well as the multiplication.']],
    runtimeNote: 'Magnitude check: use Digits to judge output size and Scientific approximation for a quick scale comparison. Copy the Factorial line when exact digits matter, because 20! already exceeds the safe-integer range even though it remains a finite Number.',
    coverAlt: 'The whole numbers one through ten multiplied into the exact factorial 3628800', coverCaption: 'Exact factorial output preserves digits that floating-point arithmetic would lose.'
  },
  {
    slug: 'arithmetic-sequence-calculator', angle: 'constant-difference terms and their sum',
    intro: 'An arithmetic sequence changes by the same amount between consecutive terms. The [Arithmetic Sequence Calculator](/%SLUG%/) finds the nth term and the sum of the first n terms from the first term, common difference and term count. It uses closed-form equations rather than listing every term.',
    purpose: 'Use it for patterns, linear growth, evenly spaced measurements and worksheet checks. A negative common difference produces a decreasing sequence. The calculator reports both the final term and the total, which are useful for different kinds of follow-up questions.',
    example: { code: 'First term: 3\nCommon difference: 4\nTerms: 10\nNth term: 39\nSum: 210', walkthrough: 'The tenth term is 3 + (10 - 1) x 4 = 39. The sum is 10 x (3 + 39) / 2 = 210. These formulas avoid writing all ten terms.', alternate: 'With first term 10 and common difference -2, the fifth term is 2. A negative difference simply reverses the direction of the constant step.' },
    interpretation: 'Nth term is the last term in the requested count, not the next term after it. Sum is the total of terms 1 through n. The repeated first term and common difference make the report reproducible even when only the final lines are copied.',
    limits: 'The term count must be a positive whole number up to one million. The inputs and results must remain finite. The calculator does not list the sequence, find a pattern from an unlabeled list or handle a difference that changes between terms.',
    mistakes: 'Do not use n instead of n - 1 in the nth-term formula. Avoid summing only the first and last values without multiplying by n and dividing by 2. Check whether the question asks for a particular term or the sum of all terms.',
    workflow: 'Identify the first term and constant difference, then decide how many terms are included. Run the calculator and compare the nth term with a short manual listing. Carry the term count and difference with the result if the sequence will be extended.',
    takeaways: ['Nth term = first + (n - 1) x difference.', 'Sum = n x (first + nth) / 2.', 'The default tenth term is 39 and the sum is 210.', 'A negative difference creates a decreasing sequence.', 'The tool calculates values but does not list every term.'],
    faq: [['What is the common difference?', 'The constant amount added to each term to obtain the next term.'], ['Does the nth-term formula use n or n - 1?', 'It uses n - 1 because the first term is already given and requires zero steps.'], ['Can the difference be negative?', 'Yes. That produces a decreasing arithmetic sequence.'], ['Does it list all terms?', 'No. It returns the requested nth term and the sum of the first n terms.']],
    coverAlt: 'An arithmetic sequence rising by four from 3 to 39 across ten terms with a total of 210', coverCaption: 'A constant difference gives closed-form term and sum equations.'
  },
  {
    slug: 'geometric-sequence-calculator', angle: 'constant-ratio terms and finite sums',
    intro: 'A geometric sequence multiplies each term by the same ratio to obtain the next term. The [Geometric Sequence Calculator](/%SLUG%/) calculates the nth term and finite sum without iterating through the sequence. It includes a separate sum rule for the ratio-one case.',
    purpose: 'Use it for compound growth, repeated scaling, decay models and pattern checks. The common ratio may be positive, negative or fractional. The report provides both the final term and the total, but it does not assume that an infinite series converges.',
    example: { code: 'First term: 2\nCommon ratio: 3\nTerms: 5\nNth term: 162\nSum: 242', walkthrough: 'The fifth term is 2 x 3^4 = 162. The finite sum is 2 x (3^5 - 1) / (3 - 1) = 242. The denominator is valid because the ratio is not one.', alternate: 'With first term 2 and ratio 1, every term is 2, so five terms sum to 10. With first term 8 and ratio 0.5, four terms sum to 15.' },
    interpretation: 'Nth term is the last included term and Sum is the total of the first n terms. The report repeats the first term and ratio so the sequence can be reconstructed. For a negative ratio, signs may alternate even when the magnitude grows.',
    limits: 'The term count must be a positive whole number up to one million, and all results must remain finite. The calculator handles finite sums only. It does not evaluate an infinite geometric series or determine whether a real-world growth model is sustainable.',
    mistakes: 'Do not use ratio - 1 in the denominator when the ratio is 1; the tool switches to the special rule. Avoid confusing the nth-term exponent n - 1 with the sum exponent n. Check whether the question asks for a finite sum or an infinite limit.',
    workflow: 'Enter the first term, common ratio and number of terms. Run the calculator and inspect both the final term and total. If the ratio is close to one, check that the selected formula and displayed result remain sensible for the required precision.',
    takeaways: ['Nth term = first x ratio^(n - 1).', 'Ratio 1 uses sum = n x first.', 'The default fifth term is 162 and the sum is 242.', 'Negative ratios can produce alternating signs.', 'Only finite sums are calculated.'],
    faq: [['What if the common ratio is 1?', 'Every term equals the first term, so the sum of n terms is n x first.'], ['Can the ratio be negative?', 'Yes. The terms alternate in sign according to the exponent.'], ['Does it calculate infinite series?', 'No. It calculates the sum of a finite number of terms only.'], ['Why are the exponents different?', 'The nth term uses n - 1 multiplications after the first term, while the finite-sum formula uses ratio^n.']],
    runtimeNote: 'Numerical handling: positive-ratio sums use expm1 with logarithms, and an overflowing ratio^n can fall back to log-space reconstruction. For example, first term 1e-300, ratio 1e15 and 23 terms have a finite sum even though ratio^23 overflows an ordinary Number; the final sum and nth term must still be finite.',
    coverAlt: 'A geometric sequence multiplying by three from 2 to 162 across five terms with a sum of 242', coverCaption: 'The common ratio controls both term growth and the finite-sum formula.'
  },
  {
    slug: 'mean-median-mode-calculator', angle: 'three measures of central tendency',
    intro: 'Mean, median and mode summarize a list from different angles. The [Mean Median Mode Calculator](/%SLUG%/) calculates all three in one report, including the count and sum. It handles odd and even list lengths, multiple tied modes and lists where no value repeats.',
    purpose: 'Use it for descriptive statistics, score summaries and checks of a data distribution. The mean uses every value, the median depends on ordered position and the mode depends on frequency. Seeing them together helps reveal skew or repeated observations that a single average could hide.',
    example: { code: 'Numbers: 2, 4, 4, 4, 5, 5, 7, 9\nCount: 8\nMean: 5\nMedian: 4.5\nMode: 4', walkthrough: 'The sum is 40, so the mean is 40 / 8 = 5. With eight ordered values, the median is the average of the fourth and fifth values, 4 and 5, giving 4.5. The value 4 appears three times, more than any other value.', alternate: 'For 1, 1, 2, 2 and 3, the median is 2 and the mode is reported as 1, 2. For 1, 2 and 3, no value repeats, so the mode is none.' },
    interpretation: 'Count and Sum support the mean calculation. Median is based on sorted position, while Mode lists every value tied for the highest frequency when that frequency is greater than one. A mode of none means no repeated value, not that the list is invalid.',
    limits: 'Up to 1000 finite values are supported. The calculator does not calculate variance, standard deviation or a grouped frequency distribution. It treats each entered number as one observation and does not infer missing data or measurement uncertainty.',
    mistakes: 'Do not choose the fourth value as the median of an eight-value list without averaging the two middle values. Avoid reporting a mode when every value is unique. Check for duplicate entries before assuming the mean reflects distinct observations.',
    workflow: 'Enter the complete list and compare the reported count with your source. Run the calculator, then review mean, median and mode together for a quick distribution check. Copy all three lines if the summary will be interpreted by someone else.',
    takeaways: ['Mean = sum / count.', 'Even-sized lists use the mean of the two middle values for the median.', 'The default dataset has mean 5, median 4.5 and mode 4.', 'Tied highest-frequency values are all listed as modes.', 'No repeated value is reported as mode none.'],
    faq: [['What is the median for an even number of values?', 'The average of the two middle values after sorting.'], ['Can there be more than one mode?', 'Yes. All values tied for the highest frequency are listed.'], ['What does mode none mean?', 'No value appears more than once in the entered list.'], ['Which measure is best?', 'It depends on the question and distribution; the tool reports all three so they can be compared.']],
    runtimeNote: 'Numerical handling: after sorting for the median and frequencies, the mean still uses every original value. The calculator scales by the largest absolute magnitude and applies compensated summation before reconstructing the sum and mean, so large offsets are less likely to swallow smaller contributions.',
    coverAlt: 'A sorted dataset showing mean 5, median 4.5 and mode 4 as three different summary views', coverCaption: 'Mean, median and mode describe different features of the same list.'
  },
  {
    slug: 'standard-deviation-calculator', angle: 'population and sample spread',
    intro: 'Standard deviation measures how far values tend to sit from their mean. The [Standard Deviation Calculator](/%SLUG%/) offers population and sample modes, then reports the mean, variance and standard deviation. It scales the data and uses compensated summation for the mean and squared deviations before reconstructing variance and taking a scaled square root.',
    purpose: 'Use it to describe variability in a complete population or estimate variability from a sample. The divisor changes between the two modes: n for population variance and n - 1 for sample variance. Choosing the correct mode is therefore part of the mathematical setup, not just a display preference.',
    example: { code: 'Mode: population\nNumbers: 2, 4, 4, 4, 5, 5, 7, 9\nMean: 5\nVariance: 4\nStandard deviation: 2', walkthrough: 'The mean is 5. The squared deviations sum to 32, so population variance is 32 / 8 = 4. The square root of 4 is 2.', alternate: 'Choose Sample for the same data. Variance becomes 32 / 7 = 4.5714286 and standard deviation is approximately 2.1380899. Sample mode requires at least two values.' },
    interpretation: 'Mode states whether the divisor was n or n - 1. Variance is the mean squared deviation under that choice, and Standard deviation is its square root in the original units. Compare the mean and deviation together when describing a dataset.',
    limits: 'The calculator accepts up to 1000 finite values and requires at least two values in sample mode. It does not calculate standard error, confidence intervals or a distribution-specific probability. Variance may be shown in scientific notation beyond Number range, but the reported standard deviation must remain finite.',
    mistakes: 'Do not use sample mode merely because the list is large, or population mode merely because the data looks complete. Choose based on how the data relates to the population of interest. Avoid comparing variance values without checking whether both use the same divisor.',
    workflow: 'Decide whether the entered values are the whole population or a sample, then select the matching mode. Run the calculator and check the mean against a separate average calculation. Report the mode with the deviation so the divisor is not ambiguous.',
    takeaways: ['Population variance divides by n.', 'Sample variance divides by n - 1.', 'The default population standard deviation is 2.', 'The same data gives sample standard deviation about 2.1380899.', 'Sample mode requires at least two values.'],
    faq: [['When should I choose population mode?', 'When the entered values represent the entire population you want to describe.'], ['When should I choose sample mode?', 'When the values are a sample used to estimate variability in a larger population.'], ['Why is sample variance usually larger?', 'It divides by n - 1 rather than n, which increases the variance for the same squared-deviation sum.'], ['Does this calculate standard error?', 'No. Standard error also depends on sample size and is a different quantity.']],
    runtimeNote: 'Numerical handling: values are scaled before the mean and squared deviations are accumulated with compensated summation. Variance is reconstructed as scaled parts and may be printed in scientific notation beyond Number range, such as 1e+400; standard deviation is obtained from a scaled square root and must remain finite, otherwise the calculation is rejected.',
    coverAlt: 'A population and a sample using different variance divisors to produce different standard deviations', coverCaption: 'The population or sample choice determines the variance divisor.'
  },
  {
    slug: 'combination-calculator', angle: 'unordered selections without repetition',
    intro: 'A combination counts selections where order does not matter and an item cannot be selected more than once. The [Combination Calculator](/%SLUG%/) evaluates n choose r with exact BigInt arithmetic. It supports n through 1000 and returns the full integer rather than a rounded estimate.',
    purpose: 'Use it for committee selection, card hands, subset counts and probability setups. The calculator focuses on the count, not on listing every combination. Exact arithmetic is important because factorials and binomial coefficients grow far beyond the precision of ordinary numbers.',
    example: { code: 'n: 10\nr: 3\nCombination: 120', walkthrough: 'Ten choose three is 10! / (3! x 7!). Canceling common factors gives 10 x 9 x 8 / (3 x 2 x 1) = 120. Each group of three is counted once regardless of order.', alternate: 'For 100 choose 50, the exact result is 100891344545564193334812497256. Choosing zero items or all n items gives 1.' },
    interpretation: 'n is the total number of available items, r is the number selected and Combination is the exact count. The report states that order does not matter. If r exceeds n, the input is rejected rather than returning a misleading count.',
    limits: 'n must be a whole number from 0 through 1000, and r must be between 0 and n. The calculator assumes no repetition and no additional restrictions. It counts selections but does not generate the selections themselves.',
    mistakes: 'Do not use combinations when the arrangement order matters; use permutations instead. Avoid evaluating separate large factorials in a floating-point calculator. Remember that 0 choose 0 is 1 under the empty-selection convention.',
    workflow: 'Identify the total item count and the number selected, then confirm that order is irrelevant. Enter n and r and run the calculator. Use the exact count as a denominator or multiplier in the next probability step without rounding it.',
    takeaways: ['nCr = n! / (r! x (n - r)!).', '10 choose 3 is 120.', 'Order does not matter.', 'Exact BigInt results are returned.', 'n can be as large as 1000 and r must not exceed n.'],
    faq: [['What does n choose r mean?', 'The number of ways to choose r items from n distinct items when order is ignored.'], ['Does repetition count?', 'No. This calculator is for selections without repetition.'], ['What is 0 choose 0?', 'The calculator returns 1, representing the single empty selection.'], ['Why not use the factorial calculator?', 'The combination calculator performs the exact division as well as the factorial products.']],
    coverAlt: 'Ten distinct items with one group of three highlighted to represent 120 unordered selections', coverCaption: 'Combinations count groups, not the order of items inside each group.'
  },
  {
    slug: 'permutation-calculator', angle: 'ordered arrangements without repetition',
    intro: 'A permutation counts arrangements where order matters and no item is reused. The [Permutation Calculator](/%SLUG%/) evaluates nPr using exact integer multiplication. It supports n through 1000 and reports the full count for selecting and arranging r items.',
    purpose: 'Use it for race finishes, password-free arrangement counts, scheduling order and probability setups. The key difference from combinations is that swapping two selected items creates a new permutation. The calculator keeps that distinction visible in its assumptions.',
    example: { code: 'n: 10\nr: 3\nPermutation: 720', walkthrough: 'There are 10 choices for the first position, 9 for the second and 8 for the third. Multiplying gives 10 x 9 x 8 = 720 ordered arrangements.', alternate: 'For the same n and r, 10 choose 3 is 120. Each three-item group has 3! = 6 orders, and 120 x 6 = 720. Choosing zero items gives one empty arrangement.' },
    interpretation: 'n is the number of distinct available items, r is the number placed in order and Permutation is the exact arrangement count. The report states that order matters and repetition is excluded. Read the inputs carefully before comparing the result with a combination.',
    limits: 'n must be a whole number from 0 through 1000, and r must be between 0 and n. The tool assumes every item is distinct and available at each draw. It does not handle repeated identical items or generate the actual arrangements.',
    mistakes: 'Do not use nPr when only the selected group matters and its internal order is irrelevant. Avoid allowing the same item to occupy two positions. Remember that changing r changes both the number of positions and the number of available choices.',
    workflow: 'Confirm that the problem involves ordered positions and distinct items. Enter n and r, run the calculator and compare the result with a small manual arrangement count. Keep the exact integer for subsequent probability calculations.',
    takeaways: ['nPr = n! / (n - r)!.', '10P3 is 720.', 'Order matters and repetition is excluded.', '10P3 equals 10C3 x 3!.', 'The result is an exact BigInt integer.'],
    faq: [['How is a permutation different from a combination?', 'A permutation counts different orders as different outcomes; a combination does not.'], ['Does 10P3 include repetition?', 'No. Each item can be used only once.'], ['What is nP0?', 'The calculator returns 1, representing the single empty arrangement.'], ['Can it list the arrangements?', 'No. It returns the count only.']],
    runtimeNote: 'Boundary check: r = 0 gives the single empty arrangement, while r = n gives n! full arrangements. Comparing those endpoints with the factorial result confirms that the permutation loop includes exactly r positions without reusing an item.',
    coverAlt: 'Three ordered positions filled from ten distinct items to produce 720 permutations', coverCaption: 'Changing the order creates a new permutation.'
  },
  {
    slug: 'probability-calculator', angle: 'equally likely outcomes, percentages and odds',
    intro: 'Probability can be expressed as a fraction, decimal, percentage or odds. The [Probability Calculator](/%SLUG%/) takes favorable and total outcome counts and returns all of these forms. It assumes every counted outcome is equally likely and that favorable outcomes are a subset of the total.',
    purpose: 'Use it for simple dice, card, spinner and classroom probability questions. The report includes odds in favor as well as probability, which helps distinguish two related but different representations. The calculator counts outcomes; it does not simulate repeated trials.',
    example: { code: 'Favorable outcomes: 3\nTotal outcomes: 10\nProbability: 0.3\nPercentage: 30%\nOdds in favor: 3:7', walkthrough: 'Divide 3 favorable outcomes by 10 total outcomes to get 0.3. Multiply by 100 to express the same probability as 30%. There are 7 unfavorable outcomes, so the odds in favor are 3:7.', alternate: 'With 0 favorable outcomes, probability is 0 and odds are 0:1. With every outcome favorable, probability is 1 and odds are 1:0.' },
    interpretation: 'Probability is favorable divided by total, Percentage expresses that value out of 100 and Odds in favor compares favorable with unfavorable outcomes. Odds are not the same as probability: 3:7 odds correspond to probability 3/10, not 3/7.',
    limits: 'Both counts must be whole numbers, total must be positive and favorable cannot exceed total. The calculator assumes equally likely, mutually counted outcomes. It does not handle dependent events, conditional probability, expected value or experimental uncertainty.',
    mistakes: 'Do not use odds as if they were probability. For 3:7 odds, the probability is 3/(3+7), not 3/7. Avoid counting overlapping favorable outcomes twice. Check that the total includes every outcome being considered.',
    workflow: 'Define the sample space and count total outcomes, then count the favorable subset. Enter both counts and run the calculator. Compare probability and odds to make sure the representation matches the question, and retain the assumption of equally likely outcomes.',
    takeaways: ['Probability = favorable / total.', '3 out of 10 is 0.3 or 30%.', 'The same event has odds in favor of 3:7.', 'Favorable outcomes cannot exceed total outcomes.', 'All outcomes are assumed equally likely.'],
    faq: [['Are odds the same as probability?', 'No. Odds compare favorable with unfavorable outcomes, while probability compares favorable with all outcomes.'], ['What does 3:7 odds mean?', 'For every 3 favorable outcomes there are 7 unfavorable outcomes, giving probability 3/10.'], ['Can probability be 0 or 1?', 'Yes. Those represent impossible and certain events under the stated model.'], ['Does it simulate trials?', 'No. It calculates from exact outcome counts rather than random sampling.']],
    coverAlt: 'Ten equally likely outcome tiles with three favorable tiles highlighted and odds of three to seven', coverCaption: 'Probability uses all outcomes; odds compare favorable with unfavorable.'
  },
  {
    slug: 'quadratic-equation-calculator', angle: 'roots, discriminant and vertex of ax squared plus bx plus c',
    intro: 'A quadratic equation has the form ax^2 + bx + c = 0 with a nonzero. The [Quadratic Equation Calculator](/%SLUG%/) uses the quadratic formula and reports the roots, discriminant and vertex. It distinguishes real, repeated and complex roots instead of forcing every answer into a real-number format.',
    purpose: 'Use it for algebra homework, curve checks and finding where a quadratic crosses or touches the horizontal axis. The discriminant shows the root type before interpretation. A scaled calculation improves numerical stability for the root formula when coefficients vary greatly in size.',
    example: { code: 'a: 1\nb: -3\nc: 2\nDiscriminant: 1\nRoot 1: 2\nRoot 2: 1', walkthrough: 'The equation is x^2 - 3x + 2 = 0. Its discriminant is (-3)^2 - 4 x 1 x 2 = 1. The quadratic formula gives roots 2 and 1, which also match the factorization (x - 2)(x - 1).', alternate: 'For x^2 + 1 = 0, the discriminant is -4 and the roots are 0 + 1i and 0 - 1i. For a = 1e-200, b = 0 and c = -1e-200, the discriminant is 4e-400 and the roots are 1e-100 and -1e-100; scientific notation keeps the tiny discriminant visible.' },
    interpretation: 'Equation repeats the coefficients, Discriminant indicates the root type, Root 1 and Root 2 give the solutions and Vertex x/y locate the turning point. A repeated root appears twice, while complex roots use i for the imaginary unit.',
    limits: 'Coefficient a cannot be zero; that case is linear rather than quadratic. Coefficients and reported roots must remain finite, while the discriminant may use scientific notation beyond ordinary Number range. The calculator uses decimal number arithmetic, so extreme coefficient scales may still require a higher-precision external tool.',
    mistakes: 'Do not drop the sign of b when substituting into the formula. Avoid reporting only one root for a repeated equation without explaining that both are equal. Check the discriminant sign before assuming real solutions exist.',
    workflow: 'Write the equation in standard form and identify a, b and c. Enter the coefficients, run the calculator and compare the roots with factoring or a graph when possible. Use the vertex lines separately if the question asks for a maximum or minimum.',
    takeaways: ['The quadratic formula is (-b +/- sqrt(b^2 - 4ac)) / (2a).', 'Coefficient a must be nonzero.', 'The default roots are 2 and 1.', 'A negative discriminant produces complex roots.', 'The report also gives the vertex.'],
    faq: [['What does the discriminant tell me?', 'A positive value gives two distinct real roots, zero gives a repeated real root and a negative value gives two complex conjugate roots.'], ['What if a is zero?', 'The equation is not quadratic, so this calculator rejects it.'], ['Does it show the vertex?', 'Yes. It reports the x and y coordinates of the parabola’s vertex.'], ['Are complex roots supported?', 'Yes. They are displayed in a + bi and a - bi form when the discriminant is negative.']],
    runtimeNote: 'Discriminant handling: the coefficients are scaled for the root calculation, while the reported discriminant is reconstructed separately. It can therefore use scientific notation for magnitudes outside ordinary Number range, including tiny values such as 4e-400 and huge scaled results, without replacing a tiny nonzero value by zero.',
    coverAlt: 'A parabola crossing the horizontal axis at two roots with its discriminant and vertex marked', coverCaption: 'The discriminant explains whether the roots are real, repeated or complex.'
  },
  {
    slug: 'slope-calculator', angle: 'gradient and line facts from two points',
    intro: 'Slope measures how much y changes for a given change in x between two points. The [Slope Calculator](/%SLUG%/) returns the slope, angle, y-intercept, equation, distance and midpoint. It also handles horizontal and vertical lines, where the usual slope interpretation needs special care.',
    purpose: 'Use it for coordinate geometry, graphing checks and comparing linear relationships. The report goes beyond the gradient by providing additional facts about the same two points. This makes it useful for a quick geometry summary without switching between several calculators.',
    example: { code: 'Point 1: 1, 2\nPoint 2: 4, 8\nSlope: 2\nEquation: y = 2x + 0\nDistance: 6.7082039\nMidpoint: 2.5, 5', walkthrough: 'The horizontal change is 4 - 1 = 3 and the vertical change is 8 - 2 = 6. Slope is 6/3 = 2. The line passes through the origin, so its y-intercept is zero. Distance and midpoint come from the same point pair.', alternate: 'For points (2, 1) and (2, 5), the horizontal change is zero. The line is vertical, so slope is undefined and the equation is x = 2.' },
    interpretation: 'Slope is change in y divided by change in x. Angle is measured in degrees from the positive x-axis for the line direction represented by arctangent. A vertical line reports undefined slope, angle 90 degrees and no y-intercept.',
    limits: 'The two points must be distinct. Identical points do not define a unique line and are rejected. The calculator uses finite decimal arithmetic and does not graph the line, determine a best-fit trend or handle three-dimensional coordinates.',
    mistakes: 'Do not reverse the y and x changes. Avoid reporting a finite slope for a vertical line. Check the sign of the y-intercept when writing the equation, especially when it is negative.',
    workflow: 'Enter both coordinate pairs in the intended order, then run the calculator. Compare the slope with a rough rise-over-run estimate and verify that both points satisfy the reported equation. Use the distance or midpoint line only when the question asks for it.',
    takeaways: ['Slope = (y2 - y1) / (x2 - x1).', 'The default slope is 2 and the line is y = 2x.', 'Horizontal lines have slope zero.', 'Vertical lines have undefined slope.', 'Identical points are rejected.'],
    faq: [['What is the slope of a horizontal line?', 'Zero, because the vertical change is zero while the horizontal change is nonzero.'], ['What is the slope of a vertical line?', 'Undefined, because the horizontal change is zero.'], ['Does the tool graph the line?', 'No. It reports the equation and related coordinate facts but does not draw a graph.'], ['Why are identical points rejected?', 'They do not determine a unique line, so slope and line equation would be ambiguous.']],
    coverAlt: 'Two coordinate points joined by a rise of six and run of three to produce slope two', coverCaption: 'Rise over run gives the gradient, with a special rule for vertical lines.'
  }
];

const content = Object.fromEntries(entries.map((entry) => [entry.slug, entry]));
const contentSlugs = Object.keys(content).sort();
const registrySlugs = math.map((tool) => tool.slug).sort();
if (JSON.stringify(contentSlugs) !== JSON.stringify(registrySlugs)) throw new Error('Math guide content and configured slugs do not match.');
if (entries.length !== 30) throw new Error('Expected exactly 30 math guide definitions.');
for (const entry of entries) {
  if (entry.takeaways.length !== 5) throw new Error(entry.slug + ' must have exactly five takeaways.');
  if (entry.faq.length !== 4) throw new Error(entry.slug + ' must have exactly four FAQs.');
}

const yamlString = (value) => JSON.stringify(String(value));
const fieldSummary = (config) => config.fields.map((field) => {
  const value = field.type === 'select' ? field.options.find((option) => option.value === field.value)?.label : String(field.value);
  return field.label + ' (' + value + ')';
}).join(', ');
const fieldLabels = (config) => config.fields.map((field) => field.label).join(', ');
const formatConfigNumber = (value) => Number(value).toLocaleString('en-US', { maximumFractionDigits: 12 });
const controlDetails = (config) => config.fields.map((field) => {
  if (field.type === 'select') {
    const selected = field.options.find((option) => option.value === field.value)?.label;
    const alternatives = field.options.filter((option) => option.value !== field.value).map((option) => option.label).join(', ');
    return field.label + ' starts on ' + selected + (alternatives ? ', with ' + alternatives + ' as the other choices' : '') + '.';
  }
  if (field.type === 'text') {
    return field.label + ' starts with ' + JSON.stringify(String(field.value)) + '.' + (field.help ? ' ' + field.help : '');
  }
  const range = field.min != null && field.max != null
    ? ' Its configured range is ' + formatConfigNumber(field.min) + ' through ' + formatConfigNumber(field.max) + '.'
    : '';
  const step = field.step === 1 ? ' It uses whole-number steps.' : '';
  return field.label + ' starts at ' + formatConfigNumber(field.value) + '.' + range + step;
}).join(' ');
const countBodyWords = (body) => (body.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
const substantiveParagraphs = (body) => body
  .replace(/```[\s\S]*?```/g, '')
  .replace(/<figure>[\s\S]*?<\/figure>/g, '')
  .split(/\n\s*\n/)
  .map((paragraph) => paragraph
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim())
  .filter((paragraph) => paragraph && !paragraph.startsWith('#') && !paragraph.startsWith('- ') && countBodyWords(paragraph) >= 12)
  .map((paragraph) => paragraph.toLowerCase());

function buildGuide(slug) {
  const tool = bySlug.get(slug);
  const page = toolpages[slug];
  const data = content[slug];
  const config = configs[slug];
  const description = slug === 'standard-deviation-calculator'
    ? 'Calculate population or sample variance and standard deviation with scaled compensated squared deviations.'
    : page.description;
  const outputNote = slug === 'mixed-number-converter'
    ? 'Mixed to improper subtracts the fractional numerator when the whole is negative; otherwise it adds it.'
    : config.outputNote;
  const remainingControls = config.fields.slice(1).map((field) => field.label).join(', ');
  const metaTitle = 'Math ' + tool.name + ' Guide';
  const metaDescription = 'A worked ' + page.primaryKeyword + ' guide with ' + data.angle + ', assumptions and a practical checklist.';
  if (metaTitle.length > 60 || metaDescription.length > 160) throw new Error('Guide metadata is too long for ' + slug + '.');
  const intro = data.intro.replace('%SLUG%', slug);
  const checklist = [
    'Frame the task as ' + data.angle + ' before entering data.',
    'Match ' + fieldSummary(config) + ' to the source and keep the same order.',
    'Use ' + config.actionLabel + ' only after checking the selected options.',
    'Verify this relationship: ' + data.takeaways[0],
    'Check the assumptions in ' + config.outputTitle + ' against the problem.',
    'Keep the report labels with the values when sharing the answer.'
  ];
  const frontmatter = `---
title: ${yamlString(tool.name + ': ' + data.angle)}
metaTitle: ${yamlString(metaTitle)}
metaDescription: ${yamlString(metaDescription)}
primaryKeyword: ${yamlString(page.primaryKeyword)}
relatedTerms:
${page.relatedTerms.map((term) => '  - ' + yamlString(term)).join('\n')}
description: ${yamlString(description)}
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/${slug}/hero.svg
coverAlt: ${yamlString(data.coverAlt)}
coverCaption: ${yamlString(data.coverCaption)}
takeaways:
${data.takeaways.map((item) => '  - ' + yamlString(item)).join('\n')}
faq:
${data.faq.map(([q, a]) => '  - q: ' + yamlString(q) + '\n    a: ' + yamlString(a)).join('\n')}
draft: false
---`;
  const body = `${intro}

## What this tool is for

${data.purpose}

${description} This guide focuses on ${data.angle}. The related vocabulary, ${page.relatedTerms.join(', ')}, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: ${data.takeaways.join(' ')}

## Inputs and defaults

${controlDetails(config)}

These starting values reproduce the worked example for the ${tool.name}, but they are not universal recommendations. Change only the controls your problem uses, then choose ${config.actionLabel}. Reset restores the starting configuration and clears the report.

## Worked example

\`\`\`text
${data.example.code}
\`\`\`

${data.example.walkthrough}

${data.example.alternate}

For a control check, return to the example and change only ${config.fields[0].label}. ${remainingControls ? 'Keep ' + remainingControls + ' fixed.' : 'Leave the remaining settings unchanged.'} Compare the effect on ${config.outputTitle} with this report rule: ${outputNote} Then restore the starting values. This isolates each input's role in ${data.angle} without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/${slug}/example.svg" alt="Worked example for the ${tool.name.replace(/"/g, '&quot;')}, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>${data.coverCaption}</figcaption>
</figure>

## Reading the result

${data.interpretation}

${outputNote}

In the ${config.outputTitle}, begin with the relationship rather than the last number: ${data.takeaways[0]} Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

${data.limits}${data.runtimeNote ? '\n\n' + data.runtimeNote : ''}

Before accepting an answer about ${data.angle}, compare that model with the wording of the question and the controls ${fieldLabels(config)}. If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

${data.mistakes}

For a surprising ${config.outputTitle.toLowerCase()}, recheck ${fieldLabels(config)} against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [${tool.name}](/${slug}/) handles ${fieldLabels(config)} locally, matching the page hint “${config.inputHint}.” No sign-in or calculation upload is involved.

A copied or downloaded ${config.downloadExt.toUpperCase()} report may still contain sensitive source values used for ${data.angle}. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

${data.workflow}

After choosing ${config.actionLabel}, save the ${config.outputTitle} with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/${slug}/workflow.svg" alt="Workflow for using the ${tool.name.replace(/"/g, '&quot;')} with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>${data.coverCaption} Use the ${config.outputTitle} to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

${checklist.map((item) => '- ' + item).join('\n')}

Before reusing the ${tool.name} result, settle these points:

${data.faq.map(([q, a]) => '- **' + q + '** ' + a).join('\n')}

Finish with a sentence that names ${data.angle}, the reported value and the main assumption. ${data.coverCaption} If the result will feed another calculation, carry forward the same precision and representation shown in the report.`;
  const wordCount = countBodyWords(body);
  const expectedSections = [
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
  const actualSections = Array.from(body.matchAll(/^## (.+)$/gm), (match) => match[1]);
  if (JSON.stringify(actualSections) !== JSON.stringify(expectedSections)) throw new Error('Unexpected H2 sections for ' + slug + '.');
  if ((body.match(/<figure>/g) || []).length !== 2) throw new Error(slug + ' must have exactly two inline figures.');
  return { markdown: frontmatter + '\n\n' + body + '\n', body, wordCount };
}

const postDir = path.join(root, 'src/blog/posts');
fs.mkdirSync(postDir, { recursive: true });
const counts = [];
const invalid = [];
const paragraphOwners = new Map();
for (const slug of contentSlugs) {
  const result = buildGuide(slug);
  fs.writeFileSync(path.join(postDir, slug + '.md'), result.markdown);
  counts.push(slug + '=' + result.wordCount);
  if (result.wordCount < 1000 || result.wordCount > 1300) invalid.push(slug + ' has ' + result.wordCount + ' body words');
  for (const paragraph of substantiveParagraphs(result.body)) {
    const owner = paragraphOwners.get(paragraph);
    if (owner && owner !== slug) invalid.push('Duplicate paragraph in ' + owner + ' and ' + slug + ': ' + paragraph.slice(0, 80));
    paragraphOwners.set(paragraph, slug);
  }
}
console.log('Generated ' + entries.length + ' math guides.');
console.log('Body word counts: ' + counts.join(', '));
if (invalid.length) throw new Error(invalid.join('; ') + '. Expected 1000-1300.');
