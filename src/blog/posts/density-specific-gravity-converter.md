---
title: "Density & Specific Gravity Converter: density units and dimensionless specific gravity"
metaTitle: "Physics Density & Specific Gravity Converter Guide"
metaDescription: "A worked density and Specific Gravity Converter guide with density units and dimensionless specific gravity, assumptions and a practical checklist."
primaryKeyword: "density converter"
relatedTerms:
  - "g/cm3 to kg/m3"
  - "specific gravity"
  - "lb/ft3 conversion"
description: "Convert density between common metric and imperial units or convert specific gravity using a reference density."
date: 2026-11-29
categories:
  - "Physics"
cover: assets/img/blog/density-specific-gravity-converter/hero.svg
coverAlt: "A material density cube and reference-water vessel showing specific gravity as a dimensionless ratio"
coverCaption: "Specific gravity becomes meaningful only when its reference density is known."
takeaways:
  - "One g/cm3 equals 1000 kg/m3."
  - "Specific gravity is dimensionless."
  - "Reference density defaults to 1000 kg/m3."
  - "Same-family density conversion ignores the reference field."
  - "Temperature and mixture effects are not modeled."
faq:
  - q: "What is specific gravity?"
    a: "It is a material’s density divided by a reference density. It has no unit."
  - q: "Is SG always compared with water?"
    a: "Often, but not always. Enter the reference density required by your application."
  - q: "Does lb/ft3 mean weight density?"
    a: "This tool treats it as pound-mass per cubic foot for density conversion."
  - q: "Can it model temperature changes?"
    a: "No. Enter the density at the relevant temperature or use a material-specific model."
draft: false
---

Density compares mass with volume, while specific gravity compares a material’s density with a reference density. The [Density & Specific Gravity Converter](/density-specific-gravity-converter/) supports both tasks without mixing their units. A reference density is required only when converting to or from the dimensionless SG option.

## What this tool is for

Use it for material selection, liquid comparisons, laboratory work and checks between kg/m3, g/cm3 and imperial density units. Same-family conversion does not use the reference-density field. Cross-conversion with SG uses the reference you provide, with water at about 1000 kg/m3 as the default.

This density converter guide explains the inputs, formula, assumptions and result so the calculation can be repeated and checked.

Related concepts in this guide include g/cm3 to kg/m3, specific gravity, lb/ft3 conversion. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic and gives you useful search terms for deeper study.

## Inputs and defaults

Enter the density or specific gravity, choose the source and destination units and set the reference density only when SG is involved. The default converts 1 g/cm3 to 1000 kg/m3. Run with Convert density; Reset restores the example.

The page uses the same local calculator layout as the rest of the toolkit: clearly labelled inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. Only fields relevant to the selected calculation are used, which keeps alternate solve modes from interfering with one another.

Before entering a value, identify what is given and what the question asks for. Write the expected unit beside the answer, then compare it with the report label. This short pause catches swapped quantities, stale inputs and unit mismatches before they become part of a longer calculation.

## Worked example

```text
Input: 1 g/cm3
Converted density: 1000 kg/m3
```

One gram per cubic centimetre equals 1000 kilograms per cubic metre because both mass and volume units change. The result is also numerically close to the specific gravity of water when the reference density is 1000 kg/m3.

Convert SG 0.8 with a reference density of 1000 kg/m3. The density is 800 kg/m3 because specific gravity is a ratio, not a unit of mass per volume.

<figure>
  <img src="/assets/img/blog/density-specific-gravity-converter/example.svg" alt="Worked example for the Density & Specific Gravity Converter, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Specific gravity becomes meaningful only when its reference density is known.</figcaption>
</figure>

## Reading the result

The report identifies the source and destination quantities and states whether a reference density was used. SG results are dimensionless. Copy and Download preserve the reference value so the ratio can be interpreted later.

The report is plain text by design. That keeps units, labels, formulas and assumptions together when the result is copied into a worksheet, lab note or engineering log. Read the full report rather than only the final number, because the supporting lines explain how the answer was produced.

After a successful run, check that every supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning. If a copied report will be read by someone else, keep the formula and unit notes attached.

## Assumptions and limits

The tool does not model temperature-dependent density, mixtures or compressibility. The default reference represents water near 4 C, but the correct reference depends on the application. Imperial pound units are treated as pound-mass density.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample or task. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If another tool gives a different answer, first check that both calculations represent the same quantity, reference condition and unit basis.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not attach kg/m3 units to specific gravity. Avoid using the same numeric value for g/cm3 and kg/m3; they differ by a factor of 1000. Check the reference density whenever SG appears in a conversion.

When an answer surprises you, verify the input unit, solve target and written formula before changing any setting. A second manual calculation is often the fastest way to locate the real problem, especially when two nearby unit choices look similar.

## Browser use and privacy

The [Density & Specific Gravity Converter](/density-specific-gravity-converter/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Density data is processed locally. Proprietary material or formulation data should be cleared with Reset and reviewed before any report is shared.

## A practical workflow

Decide whether the source is an absolute density or a dimensionless ratio. Choose the destination unit and, for SG, enter the intended reference density. Run the conversion and retain the reference value beside the result.

Keep a short record of the inputs, selected mode and assumptions beside the result. If the calculation is repeated later, that record will explain whether a difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/density-specific-gravity-converter/workflow.svg" alt="Workflow for using the Density & Specific Gravity Converter with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about density units and dimensionless specific gravity.
- Check every given value and unit against the original source.
- Choose a consistent unit system before calculating.
- Review the formula and assumptions shown with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and reference conditions.

Before closing the page, record the exact solve target, source units, destination units and any reference condition used. A useful note should let another person reproduce the result without guessing which option was selected or which gravity, temperature or density was assumed. Include the formula in your own notes as well as the final value, because the formula is often the quickest way to detect a unit mistake.

Treat the report as a checked intermediate step, not as proof that the whole problem is solved. If the answer feeds a larger calculation, carry its unit and assumption forward explicitly. When the result differs from an expected range, revisit the original source before changing the formula or rounding. This documentation habit is especially valuable for repeated measurements, shared projects and calculations that will be reviewed later.
