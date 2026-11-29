---
title: "Dilution Calculator: C1V1 equals C2V2 with a selectable unknown"
metaTitle: "Chemistry Dilution Calculator Guide"
metaDescription: "A worked dilution Calculator guide with C1V1 equals C2V2 with a selectable unknown, assumptions and a checklist."
primaryKeyword: "Dilution Calculator"
relatedTerms:
  - "stock solution"
  - "final concentration"
  - "dilution factor"
description: "Solve a dilution problem with C1V1 equals C2V2 and show the dilution factor."
date: 2026-11-29
categories:
  - "Chemistry"
cover: assets/img/blog/dilution-calculator/hero.svg
coverAlt: "Stock solution C1 and V1 flowing through the dilution equation to a larger final volume"
coverCaption: "C1V1 equals C2V2 only when concentration units and volume units are consistent."
takeaways:
  - "The calculator solves for C1, V1, C2 or V2 from C1V1 = C2V2."
  - "The default stock example gives V2 = 400 mL and a fourfold dilution."
  - "Both concentrations must share one unit, and both volumes must share one unit."
  - "Dilution factor is C1 divided by C2."
  - "Preparation should use final solution volume, not an assumed solvent volume."
faq:
  - q: "Which field should be blank?"
    a: "Leave the field selected in Solve for blank. Enter the other three values; the calculator ignores the selected field as an input."
  - q: "Can concentration units differ between C1 and C2?"
    a: "Not in this tool. Convert both to the same concentration unit before using the dilution equation."
  - q: "Does V2 include the stock volume?"
    a: "Yes. V2 is the final total solution volume, including the stock and added diluent."
  - q: "Why does the dilution factor help?"
    a: "It is C1/C2. A factor of 4 means the final concentration should be one quarter of the stock concentration."
draft: false
---

The [Dilution Calculator](/dilution-calculator/) solves C1V1 = C2V2 for one missing value. Choose whether you need the initial concentration, initial volume, final concentration or final volume, then fill the other three fields. It also reports the dilution factor so the relationship between stock and final solution stays visible.

Dilution arithmetic is widely used, but a correct number can still be wrong if the concentration or volume units are mixed. This page keeps each unit choice explicit and validates the values used in the equation.

## What this tool is for

Use it to prepare a lower-concentration solution from a stock, find the volume of stock needed for a target, or work backwards to an unknown concentration. The same equation applies as long as both concentration values use one unit and both volume values use one unit.

It is useful for checking serial dilution plans and laboratory recipes. The dilution factor provides a quick reasonableness check: a larger factor should produce a lower final concentration.

Related concepts in this guide include stock solution, final concentration, dilution factor. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic.

## Inputs and defaults

Solve for starts at Final volume V2. C1 starts at 2, C2 at 0.5 and V1 at 100 mL, while V2 is blank. Concentration unit starts at mol/L and volume unit at millilitres.

Solve dilution is the main action, with automatic running enabled. Reset restores the default unknown-volume setup. The field selected in Solve for is ignored as an input and calculated from the others.

The page uses the same local calculator layout as the rest of the toolkit: inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. The exact labels and defaults are described above so the example can be reproduced without guessing.

Before entering a value, identify what is given and what the question asks for. Write down the expected unit beside the answer, then compare it with the report label. This small pause catches swapped quantities and unit mismatches before they become part of a longer calculation.

## Worked example

```text
C1V1 = C2V2
V2: 400 mL
Dilution factor: 4×
```

With C1 equal to 2, V1 equal to 100 mL and C2 equal to 0.5, rearrange the equation to V2 = C1V1/C2. The result is 400 mL, and the dilution factor is 4.

That means the final solution is four times more dilute than the stock. In practice, place the 100 mL stock in a suitable vessel and add diluent to a final volume of 400 mL rather than adding 400 mL of diluent.

<figure>
  <img src="/assets/img/blog/dilution-calculator/example.svg" alt="Worked example for the Dilution Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>C1V1 equals C2V2 only when concentration units and volume units are consistent.</figcaption>
</figure>

## Reading the result

The dilution report shows the governing equation, all four values with their selected units and the dilution factor C1/C2. This makes it easy to spot a reversed ratio or a volume entered in the wrong unit.

Copy and Download save the report. Automatic running refreshes the result after edits. If a required value is blank or non-positive, the tool names the missing field.

The report is plain text by design. That keeps units, labels and notes together when the result is copied into a worksheet or saved for later review.

After a successful run, read the report from top to bottom rather than looking only at the final number. Check that each supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning.

## Assumptions and limits

The calculator assumes volumes are additive only through the final-volume convention and does not model contraction, mixing heat or non-ideal behavior. Always make up to the final volume rather than relying on a guessed solvent volume.

The selected concentration unit is a label shared by C1 and C2. It does not convert between mol/L and g/L. Convert the concentration basis first if your stock and target use different units.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If two calculators give different answers, first check that they represent the same substance, state, temperature and unit basis. That comparison usually explains the difference without changing the model.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not solve with mismatched units. If V1 is in millilitres, V2 must also be in millilitres. If the stock is in mol/L and the target is in g/L, use a concentration converter before applying C1V1 = C2V2.

Avoid confusing dilution factor with added diluent volume. A fourfold dilution of 100 mL gives 400 mL final solution, which requires about 300 mL of diluent under ideal volume assumptions.

When an answer surprises you, verify the input unit and the written formula or state before changing any setting. A second manual calculation is often the fastest way to locate the real problem.

## Browser use and privacy

The [Dilution Calculator](/dilution-calculator/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Dilution inputs stay local and are not uploaded. Stock formulations and process concentrations may be sensitive, so review copied results and reset the page before using a shared device.

## A practical workflow

Choose the unknown first, enter the three known values and confirm both unit selectors. Read the dilution factor as a quick check before measuring anything.

Translate the result into a preparation instruction that says final volume explicitly. For work with hazardous or concentrated stocks, follow the laboratory procedure and safety controls rather than relying on the calculator alone.

Keep a short record of the inputs and assumptions beside the result. If the calculation is repeated later, that record will explain whether any difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/dilution-calculator/workflow.svg" alt="Workflow for using the Dilution Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about C1V1 equals C2V2 with a selectable unknown.
- Check every formula, equation or value against the original source.
- Keep units consistent and use absolute temperature where required.
- Review the assumptions and limits listed with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and relevant preparation conditions.
