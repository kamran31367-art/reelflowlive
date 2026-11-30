---
title: "Reverse Percentage Calculator: recovering a value before a known change"
metaTitle: "Math Reverse Percentage Calculator Guide"
metaDescription: "A worked reverse percentage calculator guide with recovering a value before a known change, assumptions and a practical checklist."
primaryKeyword: "reverse percentage calculator"
relatedTerms:
  - "original value before percentage"
  - "reverse percent"
  - "before after percentage"
description: "Find the original value before a known percentage increase or decrease from the final value."
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/reverse-percentage-calculator/hero.svg
coverAlt: "A final price connected backward through an increase or decrease factor to an original value"
coverCaption: "Reverse the change factor instead of subtracting the rate from the final value."
takeaways:
  - "Increase mode divides by 100 + percentage."
  - "Decrease mode divides by 100 - percentage."
  - "120 after a 20% increase came from 100."
  - "80 after a 20% decrease also came from 100."
  - "A decrease must be below 100 percent."
faq:
  - q: "Why can’t I just subtract the percentage from the final value?"
    a: "Because the percentage is relative to the unknown original, not to the final value."
  - q: "What does 20% increase mean?"
    a: "The final value is 120% of the original."
  - q: "What does 20% decrease mean?"
    a: "The final value is 80% of the original."
  - q: "Can the decrease be 100%?"
    a: "No. That would make the original calculation undefined, so the tool rejects it."
draft: false
---

Sometimes the final price or score is known, but the value before an increase or decrease is missing. The [Reverse Percentage Calculator](/reverse-percentage-calculator/) works backward using the correct base. You provide the final value, the change rate and whether the change was an increase or decrease.

## What this tool is for

Use it when a sale price is described as a percentage off, when a new value includes a markup, or when a report gives only the after-change amount. It removes the temptation to apply the same percentage in the wrong direction. The direction selector keeps the denominator explicit.

Find the original value before a known percentage increase or decrease from the final value. This guide focuses on recovering a value before a known change. The related vocabulary, original value before percentage, reverse percent, before after percentage, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: Increase mode divides by 100 + percentage. Decrease mode divides by 100 - percentage. 120 after a 20% increase came from 100. 80 after a 20% decrease also came from 100. A decrease must be below 100 percent.

## Inputs and defaults

Final value starts at 120. Its configured range is -1,000,000,000,000,000 through 1,000,000,000,000,000. Change (%) starts at 20. Its configured range is -1,000,000,000,000,000 through 1,000,000,000,000,000. Direction of change starts on Increase, with Decrease as the other choices.

These starting values reproduce the worked example for the Reverse Percentage Calculator, but they are not universal recommendations. Change only the controls your problem uses, then choose Find original value. Reset restores the starting configuration and clears the report.

## Worked example

```text
Final value: 120
Change: 20% increase
Original value: 100
```

A 20% increase means the final value is 120% of the original. Divide 120 by 1.20, or multiply 120 by 100 and divide by 120. The original value is 100.

For a final value of 80 after a 20% decrease, the final value is 80% of the original. Dividing 80 by 0.80 also gives 100. Notice that subtracting 20 from 120 would not recover the original increase.

For a control check, return to the example and change only Final value. Keep Change (%), Direction of change fixed. Compare the effect on Reverse percentage result with this report rule: Original = final / (1 +/- percentage / 100); an increase adds the rate and a decrease subtracts it. Then restore the starting values. This isolates each input's role in recovering a value before a known change without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/reverse-percentage-calculator/example.svg" alt="Worked example for the Reverse Percentage Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Reverse the change factor instead of subtracting the rate from the final value.</figcaption>
</figure>

## Reading the result

The report repeats the final value, labels the direction and gives the recovered original. The Change line is part of the explanation, not a second result. Check that the recovered value would produce the stated final value when the percentage change is reapplied.

Original = final / (1 +/- percentage / 100); an increase adds the rate and a decrease subtracts it.

In the Reverse percentage result, begin with the relationship rather than the last number: Increase mode divides by 100 + percentage. Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

The tool handles one increase or decrease applied to one original value. A decrease must be less than 100 percent, and the percentage cannot be zero. Taxes, successive discounts and changes applied in a different order require separate steps.

Before accepting an answer about recovering a value before a known change, compare that model with the wording of the question and the controls Final value, Change (%), Direction of change. If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

Do not subtract an increase percentage directly from the final value. For an increase, divide by 100 plus the rate; for a decrease, divide by 100 minus the rate. Avoid selecting decrease when the wording means that the final value is a percentage of the original rather than a reduction by that percentage.

For a surprising reverse percentage result, recheck Final value, Change (%), Direction of change against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [Reverse Percentage Calculator](/reverse-percentage-calculator/) handles Final value, Change (%), Direction of change locally, matching the page hint “Runs locally in your browser.” No sign-in or calculation upload is involved.

A copied or downloaded TXT report may still contain sensitive source values used for recovering a value before a known change. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

Underline the final value and the exact wording of the change. Choose Increase or Decrease, enter the rate as a percent and run the calculator. Multiply the recovered original by the stated factor as a quick verification before using the result.

After choosing Find original value, save the Reverse percentage result with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/reverse-percentage-calculator/workflow.svg" alt="Workflow for using the Reverse Percentage Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>Reverse the change factor instead of subtracting the rate from the final value. Use the Reverse percentage result to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

- Frame the task as recovering a value before a known change before entering data.
- Match Final value (120), Change (%) (20), Direction of change (Increase) to the source and keep the same order.
- Use Find original value only after checking the selected options.
- Verify this relationship: Increase mode divides by 100 + percentage.
- Check the assumptions in Reverse percentage result against the problem.
- Keep the report labels with the values when sharing the answer.

Before reusing the Reverse Percentage Calculator result, settle these points:

- **Why can’t I just subtract the percentage from the final value?** Because the percentage is relative to the unknown original, not to the final value.
- **What does 20% increase mean?** The final value is 120% of the original.
- **What does 20% decrease mean?** The final value is 80% of the original.
- **Can the decrease be 100%?** No. That would make the original calculation undefined, so the tool rejects it.

Finish with a sentence that names recovering a value before a known change, the reported value and the main assumption. Reverse the change factor instead of subtracting the rate from the final value. If the result will feed another calculation, carry forward the same precision and representation shown in the report.
