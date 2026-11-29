---
title: "Concentration Converter: molarity, mass concentration, mass percent, ppm and ppb"
metaTitle: "Chemistry Concentration Converter Guide"
metaDescription: "A worked concentration Converter guide with molarity, mass concentration, mass percent, ppm and ppb, assumptions and a checklist."
primaryKeyword: "Concentration Converter"
relatedTerms:
  - "mass percent"
  - "parts per million"
  - "solution density"
description: "Convert molarity, mass concentration, mass percent, ppm and ppb with explicit assumptions."
date: 2026-11-29
categories:
  - "Chemistry"
cover: assets/img/blog/concentration-converter/hero.svg
coverAlt: "Concentration units connected by molar mass and density with ppm and mass percent examples"
coverCaption: "Concentration conversion depends on the unit family and the explicit molar-mass or density assumption."
takeaways:
  - "The default 1 mol/L to mmol/L conversion returns 1000 mmol/L."
  - "Molar-to-mass conversion requires the correct solute molar mass."
  - "Mass-fraction conversions use density only when crossing to mass or molar concentration."
  - "At density 1 g/mL, 1 ppm is exactly treated as 0.001 g/L by the mass-fraction relation."
  - "The percentage menu means mass percent, not w/v or v/v."
faq:
  - q: "When do I need density?"
    a: "Density is required when converting between mass percent, ppm or ppb and mass or molar concentration. Direct conversion within the mass-fraction family does not need it."
  - q: "When do I need molar mass?"
    a: "Molar mass is required when converting between molar concentration and mass concentration."
  - q: "Is one ppm always one mg/L?"
    a: "It is approximately true for dilute water-like density, but the exact conversion uses solution density. The tool makes that assumption explicit."
  - q: "Does the tool handle w/v percentages?"
    a: "No. The percent option is mass percent. Convert w/v values to g/L or another supported basis first."
draft: false
---

The [Concentration Converter](/concentration-converter/) moves between molarity, mass concentration, mass percent, ppm and ppb. Some conversions need only a unit factor; others need solute molar mass or solution density. The tool asks for both and states which values were used, making the assumptions visible.

This is useful because concentration labels are easy to confuse. One milligram per litre, one part per million and one micromole per litre are not automatically interchangeable, especially when density or molar mass changes.

## What this tool is for

Use it to translate a concentration from a specification, worksheet or laboratory report into the unit needed for another calculation. Molar-to-mass conversion requires molar mass. Conversion between mass-fraction units and mass or molar concentration uses solution density, while direct ppm-to-ppb conversion does not need density.

It is also useful for checking the common dilute-water approximation. For water-like density, 1 ppm is approximately 1 mg/L, but the exact relationship still depends on density.

Related concepts in this guide include mass percent, parts per million, solution density. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic.

## Inputs and defaults

Value starts at 1, From unit at mol/L and To unit at mmol/L. Molar mass starts at 40 g/mol and solution density at 1 g/mL. The menus include molar, mass-concentration and mass-fraction units.

Convert concentration is the main action, with automatic running enabled. Reset restores the default molar-to-millimolar example. Required auxiliary values are validated only when the selected conversion needs them.

The page uses the same local calculator layout as the rest of the toolkit: inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. The exact labels and defaults are described above so the example can be reproduced without guessing.

Before entering a value, identify what is given and what the question asks for. Write down the expected unit beside the answer, then compare it with the report label. This small pause catches swapped quantities and unit mismatches before they become part of a longer calculation.

## Worked example

```text
1 mol/L = 1000 mmol/L
1 ppm = 1000 ppb without density
1 ppm at density 1 g/mL = 0.001 g/L
10 g/L at density 1 g/mL = 1%
```

One mole per litre contains 1000 millimoles per litre, so the default conversion returns 1000 mmol/L. This is a direct molar-unit factor and does not depend on density or molar mass.

Direct mass-fraction conversion also needs no density: one ppm equals 1000 ppb because the same density factor would appear on both sides and cancel. Density matters when converting a mass fraction to mass or molar concentration. At 1 g/mL, one ppm corresponds to 0.001 g/L, and ten grams per litre corresponds to one mass percent.

<figure>
  <img src="/assets/img/blog/concentration-converter/example.svg" alt="Worked example for the Concentration Converter, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Concentration conversion depends on the unit family and the explicit molar-mass or density assumption.</figcaption>
</figure>

## Reading the result

The conversion report lists the input, output, molar mass and density, marking auxiliary values as not required when they are unnecessary. The notes explain when density or molar mass enters the conversion and when a direct unit factor is enough.

Copy and Download save the report. Errors identify missing molar mass or density and reject unsupported or mismatched unit choices. Automatic updates make comparisons between units quick.

The report is plain text by design. That keeps units, labels and notes together when the result is copied into a worksheet or saved for later review.

After a successful run, read the report from top to bottom rather than looking only at the final number. Check that each supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning.

## Assumptions and limits

Mass-percent and ppm results use the density you enter. Density can vary with temperature and composition, so use a measured or appropriately sourced value when precision matters.

The converter treats the stated units literally and does not infer whether a percentage means w/w, w/v or v/v. The menu uses mass percent. Molarity also does not describe dissociation into multiple ions.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If two calculators give different answers, first check that they represent the same substance, state, temperature and unit basis. That comparison usually explains the difference without changing the model.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not convert molarity to g/L without the correct molar mass, and do not treat ppm as mg/L for every solution. The approximation is convenient for dilute water but is not universal.

Check which quantity the percentage describes. A mass-percent value is a mass fraction, whereas a w/v percentage is mass per volume. Mixing those conventions produces a large error.

When an answer surprises you, verify the input unit and the written formula or state before changing any setting. A second manual calculation is often the fastest way to locate the real problem.

## Browser use and privacy

The [Concentration Converter](/concentration-converter/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Concentration values stay in the browser. Product specifications and formulation data may be sensitive, so review exported reports before sharing them outside the intended team.

## A practical workflow

Identify the source and target unit families first. Enter molar mass for conversions between molar and non-molar concentration, and density for conversions between mass fraction and mass or molar concentration. Review the auxiliary-value lines before accepting the output.

Carry the exact target unit into the next calculation. If the destination is a dilution or preparation problem, make sure its concentration input uses that same basis.

Keep a short record of the inputs and assumptions beside the result. If the calculation is repeated later, that record will explain whether any difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/concentration-converter/workflow.svg" alt="Workflow for using the Concentration Converter with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about molarity, mass concentration, mass percent, ppm and ppb.
- Check every formula, equation or value against the original source.
- Keep units consistent and use absolute temperature where required.
- Review the assumptions and limits listed with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and relevant preparation conditions.
