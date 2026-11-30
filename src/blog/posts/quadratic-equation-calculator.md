---
title: "Quadratic Equation Calculator: roots, discriminant and vertex of ax squared plus bx plus c"
metaTitle: "Math Quadratic Equation Calculator Guide"
metaDescription: "A worked quadratic equation calculator guide with roots, discriminant and vertex of ax squared plus bx plus c, assumptions and a practical checklist."
primaryKeyword: "quadratic equation calculator"
relatedTerms:
  - "quadratic formula"
  - "find roots"
  - "discriminant"
description: "Solve a quadratic equation for real, repeated or complex roots and show the discriminant and vertex."
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/quadratic-equation-calculator/hero.svg
coverAlt: "A parabola crossing the horizontal axis at two roots with its discriminant and vertex marked"
coverCaption: "The discriminant explains whether the roots are real, repeated or complex."
takeaways:
  - "The quadratic formula is (-b +/- sqrt(b^2 - 4ac)) / (2a)."
  - "Coefficient a must be nonzero."
  - "The default roots are 2 and 1."
  - "A negative discriminant produces complex roots."
  - "The report also gives the vertex."
faq:
  - q: "What does the discriminant tell me?"
    a: "A positive value gives two distinct real roots, zero gives a repeated real root and a negative value gives two complex conjugate roots."
  - q: "What if a is zero?"
    a: "The equation is not quadratic, so this calculator rejects it."
  - q: "Does it show the vertex?"
    a: "Yes. It reports the x and y coordinates of the parabola’s vertex."
  - q: "Are complex roots supported?"
    a: "Yes. They are displayed in a + bi and a - bi form when the discriminant is negative."
draft: false
---

A quadratic equation has the form ax^2 + bx + c = 0 with a nonzero. The [Quadratic Equation Calculator](/quadratic-equation-calculator/) uses the quadratic formula and reports the roots, discriminant and vertex. It distinguishes real, repeated and complex roots instead of forcing every answer into a real-number format.

## What this tool is for

Use it for algebra homework, curve checks and finding where a quadratic crosses or touches the horizontal axis. The discriminant shows the root type before interpretation. A scaled calculation improves numerical stability for the root formula when coefficients vary greatly in size.

Solve a quadratic equation for real, repeated or complex roots and show the discriminant and vertex. This guide focuses on roots, discriminant and vertex of ax squared plus bx plus c. The related vocabulary, quadratic formula, find roots, discriminant, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: The quadratic formula is (-b +/- sqrt(b^2 - 4ac)) / (2a). Coefficient a must be nonzero. The default roots are 2 and 1. A negative discriminant produces complex roots. The report also gives the vertex.

## Inputs and defaults

Coefficient a starts at 1. Its configured range is -1,000,000,000,000,000 through 1,000,000,000,000,000. Coefficient b starts at -3. Its configured range is -1,000,000,000,000,000 through 1,000,000,000,000,000. Coefficient c starts at 2. Its configured range is -1,000,000,000,000,000 through 1,000,000,000,000,000.

These starting values reproduce the worked example for the Quadratic Equation Calculator, but they are not universal recommendations. Change only the controls your problem uses, then choose Solve quadratic equation. Reset restores the starting configuration and clears the report.

## Worked example

```text
a: 1
b: -3
c: 2
Discriminant: 1
Root 1: 2
Root 2: 1
```

The equation is x^2 - 3x + 2 = 0. Its discriminant is (-3)^2 - 4 x 1 x 2 = 1. The quadratic formula gives roots 2 and 1, which also match the factorization (x - 2)(x - 1).

For x^2 + 1 = 0, the discriminant is -4 and the roots are 0 + 1i and 0 - 1i. For a = 1e-200, b = 0 and c = -1e-200, the discriminant is 4e-400 and the roots are 1e-100 and -1e-100; scientific notation keeps the tiny discriminant visible.

For a control check, return to the example and change only Coefficient a. Keep Coefficient b, Coefficient c fixed. Compare the effect on Quadratic equation result with this report rule: Uses the quadratic formula and a scaled discriminant for stability; coefficient a cannot be zero. Then restore the starting values. This isolates each input's role in roots, discriminant and vertex of ax squared plus bx plus c without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/quadratic-equation-calculator/example.svg" alt="Worked example for the Quadratic Equation Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>The discriminant explains whether the roots are real, repeated or complex.</figcaption>
</figure>

## Reading the result

Equation repeats the coefficients, Discriminant indicates the root type, Root 1 and Root 2 give the solutions and Vertex x/y locate the turning point. A repeated root appears twice, while complex roots use i for the imaginary unit.

Uses the quadratic formula and a scaled discriminant for stability; coefficient a cannot be zero.

In the Quadratic equation result, begin with the relationship rather than the last number: The quadratic formula is (-b +/- sqrt(b^2 - 4ac)) / (2a). Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

Coefficient a cannot be zero; that case is linear rather than quadratic. Coefficients and reported roots must remain finite, while the discriminant may use scientific notation beyond ordinary Number range. The calculator uses decimal number arithmetic, so extreme coefficient scales may still require a higher-precision external tool.

Discriminant handling: the coefficients are scaled for the root calculation, while the reported discriminant is reconstructed separately. It can therefore use scientific notation for magnitudes outside ordinary Number range, including tiny values such as 4e-400 and huge scaled results, without replacing a tiny nonzero value by zero.

Before accepting an answer about roots, discriminant and vertex of ax squared plus bx plus c, compare that model with the wording of the question and the controls Coefficient a, Coefficient b, Coefficient c. If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

Do not drop the sign of b when substituting into the formula. Avoid reporting only one root for a repeated equation without explaining that both are equal. Check the discriminant sign before assuming real solutions exist.

For a surprising quadratic equation result, recheck Coefficient a, Coefficient b, Coefficient c against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [Quadratic Equation Calculator](/quadratic-equation-calculator/) handles Coefficient a, Coefficient b, Coefficient c locally, matching the page hint “Runs locally in your browser.” No sign-in or calculation upload is involved.

A copied or downloaded TXT report may still contain sensitive source values used for roots, discriminant and vertex of ax squared plus bx plus c. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

Write the equation in standard form and identify a, b and c. Enter the coefficients, run the calculator and compare the roots with factoring or a graph when possible. Use the vertex lines separately if the question asks for a maximum or minimum.

After choosing Solve quadratic equation, save the Quadratic equation result with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/quadratic-equation-calculator/workflow.svg" alt="Workflow for using the Quadratic Equation Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>The discriminant explains whether the roots are real, repeated or complex. Use the Quadratic equation result to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

- Frame the task as roots, discriminant and vertex of ax squared plus bx plus c before entering data.
- Match Coefficient a (1), Coefficient b (-3), Coefficient c (2) to the source and keep the same order.
- Use Solve quadratic equation only after checking the selected options.
- Verify this relationship: The quadratic formula is (-b +/- sqrt(b^2 - 4ac)) / (2a).
- Check the assumptions in Quadratic equation result against the problem.
- Keep the report labels with the values when sharing the answer.

Before reusing the Quadratic Equation Calculator result, settle these points:

- **What does the discriminant tell me?** A positive value gives two distinct real roots, zero gives a repeated real root and a negative value gives two complex conjugate roots.
- **What if a is zero?** The equation is not quadratic, so this calculator rejects it.
- **Does it show the vertex?** Yes. It reports the x and y coordinates of the parabola’s vertex.
- **Are complex roots supported?** Yes. They are displayed in a + bi and a - bi form when the discriminant is negative.

Finish with a sentence that names roots, discriminant and vertex of ax squared plus bx plus c, the reported value and the main assumption. The discriminant explains whether the roots are real, repeated or complex. If the result will feed another calculation, carry forward the same precision and representation shown in the report.
