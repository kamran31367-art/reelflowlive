---
title: "Combination Calculator: unordered selections without repetition"
metaTitle: "Math Combination Calculator Guide"
metaDescription: "A worked combination calculator guide with unordered selections without repetition, assumptions and a practical checklist."
primaryKeyword: "combination calculator"
relatedTerms:
  - "n choose r"
  - "combinations without repetition"
  - "nCr"
description: "Calculate exact combinations for n choose r when order does not matter, with factorial notation and assumptions."
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/combination-calculator/hero.svg
coverAlt: "Ten distinct items with one group of three highlighted to represent 120 unordered selections"
coverCaption: "Combinations count groups, not the order of items inside each group."
takeaways:
  - "nCr = n! / (r! x (n - r)!)."
  - "10 choose 3 is 120."
  - "Order does not matter."
  - "Exact BigInt results are returned."
  - "n can be as large as 1000 and r must not exceed n."
faq:
  - q: "What does n choose r mean?"
    a: "The number of ways to choose r items from n distinct items when order is ignored."
  - q: "Does repetition count?"
    a: "No. This calculator is for selections without repetition."
  - q: "What is 0 choose 0?"
    a: "The calculator returns 1, representing the single empty selection."
  - q: "Why not use the factorial calculator?"
    a: "The combination calculator performs the exact division as well as the factorial products."
draft: false
---

A combination counts selections where order does not matter and an item cannot be selected more than once. The [Combination Calculator](/combination-calculator/) evaluates n choose r with exact BigInt arithmetic. It supports n through 1000 and returns the full integer rather than a rounded estimate.

## What this tool is for

Use it for committee selection, card hands, subset counts and probability setups. The calculator focuses on the count, not on listing every combination. Exact arithmetic is important because factorials and binomial coefficients grow far beyond the precision of ordinary numbers.

Calculate exact combinations for n choose r when order does not matter, with factorial notation and assumptions. This guide focuses on unordered selections without repetition. The related vocabulary, n choose r, combinations without repetition, nCr, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: nCr = n! / (r! x (n - r)!). 10 choose 3 is 120. Order does not matter. Exact BigInt results are returned. n can be as large as 1000 and r must not exceed n.

## Inputs and defaults

Total items (n) starts at 10. Its configured range is 0 through 1,000. It uses whole-number steps. Chosen items (r) starts at 3. Its configured range is 0 through 1,000. It uses whole-number steps.

These starting values reproduce the worked example for the Combination Calculator, but they are not universal recommendations. Change only the controls your problem uses, then choose Calculate combinations. Reset restores the starting configuration and clears the report.

## Worked example

```text
n: 10
r: 3
Combination: 120
```

Ten choose three is 10! / (3! x 7!). Canceling common factors gives 10 x 9 x 8 / (3 x 2 x 1) = 120. Each group of three is counted once regardless of order.

For 100 choose 50, the exact result is 100891344545564193334812497256. Choosing zero items or all n items gives 1.

For a control check, return to the example and change only Total items (n). Keep Chosen items (r) fixed. Compare the effect on Combination result with this report rule: nCr = n! / (r! x (n - r)!); exact BigInt arithmetic is used and r cannot exceed n. Then restore the starting values. This isolates each input's role in unordered selections without repetition without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/combination-calculator/example.svg" alt="Worked example for the Combination Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Combinations count groups, not the order of items inside each group.</figcaption>
</figure>

## Reading the result

n is the total number of available items, r is the number selected and Combination is the exact count. The report states that order does not matter. If r exceeds n, the input is rejected rather than returning a misleading count.

nCr = n! / (r! x (n - r)!); exact BigInt arithmetic is used and r cannot exceed n.

In the Combination result, begin with the relationship rather than the last number: nCr = n! / (r! x (n - r)!). Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

n must be a whole number from 0 through 1000, and r must be between 0 and n. The calculator assumes no repetition and no additional restrictions. It counts selections but does not generate the selections themselves.

Before accepting an answer about unordered selections without repetition, compare that model with the wording of the question and the controls Total items (n), Chosen items (r). If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

Do not use combinations when the arrangement order matters; use permutations instead. Avoid evaluating separate large factorials in a floating-point calculator. Remember that 0 choose 0 is 1 under the empty-selection convention.

For a surprising combination result, recheck Total items (n), Chosen items (r) against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [Combination Calculator](/combination-calculator/) handles Total items (n), Chosen items (r) locally, matching the page hint “Runs locally in your browser.” No sign-in or calculation upload is involved.

A copied or downloaded TXT report may still contain sensitive source values used for unordered selections without repetition. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

Identify the total item count and the number selected, then confirm that order is irrelevant. Enter n and r and run the calculator. Use the exact count as a denominator or multiplier in the next probability step without rounding it.

After choosing Calculate combinations, save the Combination result with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/combination-calculator/workflow.svg" alt="Workflow for using the Combination Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>Combinations count groups, not the order of items inside each group. Use the Combination result to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

- Frame the task as unordered selections without repetition before entering data.
- Match Total items (n) (10), Chosen items (r) (3) to the source and keep the same order.
- Use Calculate combinations only after checking the selected options.
- Verify this relationship: nCr = n! / (r! x (n - r)!).
- Check the assumptions in Combination result against the problem.
- Keep the report labels with the values when sharing the answer.

Before reusing the Combination Calculator result, settle these points:

- **What does n choose r mean?** The number of ways to choose r items from n distinct items when order is ignored.
- **Does repetition count?** No. This calculator is for selections without repetition.
- **What is 0 choose 0?** The calculator returns 1, representing the single empty selection.
- **Why not use the factorial calculator?** The combination calculator performs the exact division as well as the factorial products.

Finish with a sentence that names unordered selections without repetition, the reported value and the main assumption. Combinations count groups, not the order of items inside each group. If the result will feed another calculation, carry forward the same precision and representation shown in the report.
