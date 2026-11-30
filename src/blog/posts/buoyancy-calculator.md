---
title: "Buoyancy Calculator: Archimedes’ principle and displaced volume"
metaTitle: "Physics Buoyancy Calculator Guide"
metaDescription: "A worked buoyancy Calculator guide with Archimedes’ principle and displaced volume, assumptions and a practical checklist."
primaryKeyword: "buoyancy calculator"
relatedTerms:
  - "Archimedes principle"
  - "buoyant force"
  - "displaced volume"
description: "Calculate buoyant force, displaced volume or fluid density using Archimedes principle."
date: 2026-11-29
categories:
  - "Physics"
cover: assets/img/blog/buoyancy-calculator/hero.svg
coverAlt: "A submerged cube displacing fluid with an upward buoyant-force arrow"
coverCaption: "Buoyancy equals the weight of the fluid displaced by the submerged volume."
takeaways:
  - "0.01 m3 of water produces 98.0665 N of buoyancy."
  - "Force, volume and density can be solved."
  - "Archimedes’ principle uses displaced fluid weight."
  - "The stated volume is assumed fully submerged."
  - "Floating stability and partial submersion are not modeled."
faq:
  - q: "What determines buoyant force?"
    a: "Fluid density, gravity and the volume of fluid displaced."
  - q: "Does the object’s density enter the formula?"
    a: "Not directly. The object’s weight and submerged fraction determine whether it floats or sinks."
  - q: "Can I calculate partial submersion?"
    a: "Use the actual displaced volume, which may be only part of the object’s total volume."
  - q: "Is buoyant force always upward?"
    a: "Yes, in the usual gravity field represented by this model."
draft: false
---

A submerged object experiences an upward buoyant force equal to the weight of the fluid it displaces. The [Buoyancy Calculator](/buoyancy-calculator/) uses Fb = rho g V and can solve for force, displaced volume or fluid density. It assumes the stated volume is actually submerged.

## What this tool is for

Use it for floating and submerged objects, boat displacement, laboratory measurements and fluid-mechanics checks. The calculator uses newtons, cubic metres, kilograms per cubic metre and standard or supplied gravity. It reports the upward force magnitude.

This buoyancy calculator guide explains the inputs, formula, assumptions and result so the calculation can be repeated and checked.

Related concepts in this guide include Archimedes principle, buoyant force, displaced volume. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic and gives you useful search terms for deeper study.

## Inputs and defaults

Choose Solve for and enter the other required values. The default finds buoyant force for 0.01 m3 of water displaced under standard gravity. Run with Calculate buoyancy; Reset restores defaults. Volume and density must be positive.

The page uses the same local calculator layout as the rest of the toolkit: clearly labelled inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. Only fields relevant to the selected calculation are used, which keeps alternate solve modes from interfering with one another.

Before entering a value, identify what is given and what the question asks for. Write the expected unit beside the answer, then compare it with the report label. This short pause catches swapped quantities, stale inputs and unit mismatches before they become part of a longer calculation.

## Worked example

```text
Density: 1000 kg/m3
Gravity: 9.80665 mps2
Volume: 0.01 m3
Buoyant force: 98.0665 N
```

Multiply fluid density by gravity and displaced volume. One thousand times 9.80665 times 0.01 equals 98.0665 newtons upward.

Solve for displaced volume using force 98.0665 N and water density. The result is 0.01 m3, or 10 litres.

<figure>
  <img src="/assets/img/blog/buoyancy-calculator/example.svg" alt="Worked example for the Buoyancy Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Buoyancy equals the weight of the fluid displaced by the submerged volume.</figcaption>
</figure>

## Reading the result

The report identifies the solve target, Archimedes formula, inputs and upward force or alternative result. Copy and Download preserve the fluid density, gravity and submerged-volume assumption.

The report is plain text by design. That keeps units, labels, formulas and assumptions together when the result is copied into a worksheet, lab note or engineering log. Read the full report rather than only the final number, because the supporting lines explain how the answer was produced.

After a successful run, check that every supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning. If a copied report will be read by someone else, keep the formula and unit notes attached.

## Assumptions and limits

The calculator assumes a uniform fluid and fully submerged displaced volume. It does not determine whether an object floats, calculate stability or model partial submersion. Air buoyancy, surface tension and fluid motion are ignored.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample or task. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If another tool gives a different answer, first check that both calculations represent the same quantity, reference condition and unit basis.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not use the object’s total volume when only part is submerged. Avoid using object density instead of fluid density in the buoyant-force formula. Remember that buoyant force is upward and must be compared with weight using the same sign convention.

When an answer surprises you, verify the input unit, solve target and written formula before changing any setting. A second manual calculation is often the fastest way to locate the real problem, especially when two nearby unit choices look similar.

## Browser use and privacy

The [Buoyancy Calculator](/buoyancy-calculator/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Buoyancy and displacement data are processed locally. Vessel or experimental measurements should be cleared and reviewed before sharing.

## A practical workflow

Identify the fluid density and actual displaced volume, then choose the unknown. Enter SI values and run the calculator. For a floating object, compare buoyant force with weight and verify the submerged fraction separately.

Keep a short record of the inputs, selected mode and assumptions beside the result. If the calculation is repeated later, that record will explain whether a difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/buoyancy-calculator/workflow.svg" alt="Workflow for using the Buoyancy Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about Archimedes’ principle and displaced volume.
- Check every given value and unit against the original source.
- Choose a consistent unit system before calculating.
- Review the formula and assumptions shown with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and reference conditions.

Before closing the page, record the exact solve target, source units, destination units and any reference condition used. A useful note should let another person reproduce the result without guessing which option was selected or which gravity, temperature or density was assumed. Include the formula in your own notes as well as the final value, because the formula is often the quickest way to detect a unit mistake.

Treat the report as a checked intermediate step, not as proof that the whole problem is solved. If the answer feeds a larger calculation, carry its unit and assumption forward explicitly. When the result differs from an expected range, revisit the original source before changing the formula or rounding. This documentation habit is especially valuable for repeated measurements, shared projects and calculations that will be reviewed later.
