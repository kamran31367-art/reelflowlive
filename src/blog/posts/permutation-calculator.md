---
title: "Permutation Calculator: ordered arrangements without repetition"
metaTitle: "Math Permutation Calculator Guide"
metaDescription: "A worked permutation calculator guide with ordered arrangements without repetition, assumptions and a practical checklist."
primaryKeyword: "permutation calculator"
relatedTerms:
  - "nPr"
  - "ordered arrangements"
  - "permutation formula"
description: "Calculate exact permutations for arranging r items from n when order matters and repetition is excluded."
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/permutation-calculator/hero.svg
coverAlt: "Three ordered positions filled from ten distinct items to produce 720 permutations"
coverCaption: "Changing the order creates a new permutation."
takeaways:
  - "nPr = n! / (n - r)!."
  - "10P3 is 720."
  - "Order matters and repetition is excluded."
  - "10P3 equals 10C3 x 3!."
  - "The result is an exact BigInt integer."
faq:
  - q: "How is a permutation different from a combination?"
    a: "A permutation counts different orders as different outcomes; a combination does not."
  - q: "Does 10P3 include repetition?"
    a: "No. Each item can be used only once."
  - q: "What is nP0?"
    a: "The calculator returns 1, representing the single empty arrangement."
  - q: "Can it list the arrangements?"
    a: "No. It returns the count only."
draft: false
---

A permutation counts arrangements where order matters and no item is reused. The [Permutation Calculator](/permutation-calculator/) evaluates nPr using exact integer multiplication. It supports n through 1000 and reports the full count for selecting and arranging r items.

## What this tool is for

Use it for race finishes, password-free arrangement counts, scheduling order and probability setups. The key difference from combinations is that swapping two selected items creates a new permutation. The calculator keeps that distinction visible in its assumptions.

Calculate exact permutations for arranging r items from n when order matters and repetition is excluded. This guide focuses on ordered arrangements without repetition. The related vocabulary, nPr, ordered arrangements, permutation formula, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: nPr = n! / (n - r)!. 10P3 is 720. Order matters and repetition is excluded. 10P3 equals 10C3 x 3!. The result is an exact BigInt integer.

## Inputs and defaults

Total items (n) starts at 10. Its configured range is 0 through 1,000. It uses whole-number steps. Arranged items (r) starts at 3. Its configured range is 0 through 1,000. It uses whole-number steps.

These starting values reproduce the worked example for the Permutation Calculator, but they are not universal recommendations. Change only the controls your problem uses, then choose Calculate permutations. Reset restores the starting configuration and clears the report.

## Worked example

```text
n: 10
r: 3
Permutation: 720
```

There are 10 choices for the first position, 9 for the second and 8 for the third. Multiplying gives 10 x 9 x 8 = 720 ordered arrangements.

For the same n and r, 10 choose 3 is 120. Each three-item group has 3! = 6 orders, and 120 x 6 = 720. Choosing zero items gives one empty arrangement.

For a control check, return to the example and change only Total items (n). Keep Arranged items (r) fixed. Compare the effect on Permutation result with this report rule: nPr = n! / (n - r)!; exact BigInt arithmetic is used and r cannot exceed n. Then restore the starting values. This isolates each input's role in ordered arrangements without repetition without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/permutation-calculator/example.svg" alt="Worked example for the Permutation Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Changing the order creates a new permutation.</figcaption>
</figure>

## Reading the result

n is the number of distinct available items, r is the number placed in order and Permutation is the exact arrangement count. The report states that order matters and repetition is excluded. Read the inputs carefully before comparing the result with a combination.

nPr = n! / (n - r)!; exact BigInt arithmetic is used and r cannot exceed n.

In the Permutation result, begin with the relationship rather than the last number: nPr = n! / (n - r)!. Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

n must be a whole number from 0 through 1000, and r must be between 0 and n. The tool assumes every item is distinct and available at each draw. It does not handle repeated identical items or generate the actual arrangements.

Boundary check: r = 0 gives the single empty arrangement, while r = n gives n! full arrangements. Comparing those endpoints with the factorial result confirms that the permutation loop includes exactly r positions without reusing an item.

Before accepting an answer about ordered arrangements without repetition, compare that model with the wording of the question and the controls Total items (n), Arranged items (r). If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

Do not use nPr when only the selected group matters and its internal order is irrelevant. Avoid allowing the same item to occupy two positions. Remember that changing r changes both the number of positions and the number of available choices.

For a surprising permutation result, recheck Total items (n), Arranged items (r) against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [Permutation Calculator](/permutation-calculator/) handles Total items (n), Arranged items (r) locally, matching the page hint “Runs locally in your browser.” No sign-in or calculation upload is involved.

A copied or downloaded TXT report may still contain sensitive source values used for ordered arrangements without repetition. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

Confirm that the problem involves ordered positions and distinct items. Enter n and r, run the calculator and compare the result with a small manual arrangement count. Keep the exact integer for subsequent probability calculations.

After choosing Calculate permutations, save the Permutation result with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/permutation-calculator/workflow.svg" alt="Workflow for using the Permutation Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>Changing the order creates a new permutation. Use the Permutation result to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

- Frame the task as ordered arrangements without repetition before entering data.
- Match Total items (n) (10), Arranged items (r) (3) to the source and keep the same order.
- Use Calculate permutations only after checking the selected options.
- Verify this relationship: nPr = n! / (n - r)!.
- Check the assumptions in Permutation result against the problem.
- Keep the report labels with the values when sharing the answer.

Before reusing the Permutation Calculator result, settle these points:

- **How is a permutation different from a combination?** A permutation counts different orders as different outcomes; a combination does not.
- **Does 10P3 include repetition?** No. Each item can be used only once.
- **What is nP0?** The calculator returns 1, representing the single empty arrangement.
- **Can it list the arrangements?** No. It returns the count only.

Finish with a sentence that names ordered arrangements without repetition, the reported value and the main assumption. Changing the order creates a new permutation. If the result will feed another calculation, carry forward the same precision and representation shown in the report.
