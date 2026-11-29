---
title: "Solution Preparation Calculator: solid mass and stock-volume preparation recipes"
metaTitle: "Chemistry Solution Preparation Calculator Guide"
metaDescription: "A worked solution Preparation Calculator guide with solid mass and stock-volume preparation recipes, assumptions and a checklist."
primaryKeyword: "Solution Preparation Calculator"
relatedTerms:
  - "solute mass"
  - "stock solution"
  - "molarity"
description: "Calculate the solid mass or stock-solution volume needed to prepare a target solution."
date: 2026-11-29
categories:
  - "Chemistry"
cover: assets/img/blog/solution-preparation-calculator/hero.svg
coverAlt: "Target solution recipe branching into a solid mass calculation and a stock dilution calculation"
coverCaption: "A preparation recipe must end at a measured final volume, not an assumed amount of solvent."
takeaways:
  - "The default solid recipe requires 1 g of a 40 g/mol solute for 250 mL of 0.1 mol/L solution."
  - "Stock mode reports both stock volume and diluent volume."
  - "The final volume includes solute or stock plus added diluent."
  - "A stock weaker than the target is rejected."
  - "Chemical-specific safety and dissolution steps remain outside the calculator."
faq:
  - q: "Should I dissolve the solid in the full final volume?"
    a: "Usually dissolve it in less than the final volume, then add diluent to reach the final volume after dissolution is complete. Follow the chemical-specific procedure."
  - q: "How is stock volume calculated?"
    a: "It uses C1V1 = C2V2, with the stock concentration as C1 and the target concentration as C2."
  - q: "What if the stock concentration equals the target?"
    a: "The required stock volume equals the final volume and the diluent volume is zero. No dilution is needed."
  - q: "Does the tool account for hydration or purity?"
    a: "No. Adjust the molar mass or purity basis yourself before relying on the calculated mass."
draft: false
---

The [Solution Preparation Calculator](/solution-preparation-calculator/) converts a target molarity and final volume into the amount of material needed. Choose a solid to calculate solute mass, or choose a stock solution to calculate stock volume and diluent volume. The report is written as a practical recipe rather than only returning a concentration.

This makes it useful before opening reagents. You can check the scale of the preparation, confirm that the stock is concentrated enough and see the final-volume instruction alongside the calculated amount.

## What this tool is for

Use the solid mode when the solute has a known molar mass. Use stock mode when a more concentrated solution is already available. Both modes begin with target concentration and final solution volume.

The calculator is also a useful cross-check for dilution work. Its stock-volume result should agree with C1V1 = C2V2 when the same values are entered.

Related concepts in this guide include solute mass, stock solution, molarity. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic.

## Inputs and defaults

Preparation method starts at Dissolve a solid. Target concentration starts at 0.1 mol/L, final volume at 250 mL, solute molar mass at 40 g/mol and stock concentration at 1 mol/L.

Calculate preparation amounts runs the operation, with automatic running enabled. Reset restores the solid example. Fields that do not apply to the selected method are ignored.

The page uses the same local calculator layout as the rest of the toolkit: inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. The exact labels and defaults are described above so the example can be reproduced without guessing.

Before entering a value, identify what is given and what the question asks for. Write down the expected unit beside the answer, then compare it with the report label. This small pause catches swapped quantities and unit mismatches before they become part of a longer calculation.

## Worked example

```text
Solid method
Required moles: 0.025 mol
Solute mass: 1 g

Stock method
Stock volume required: 25 mL
Diluent volume: 225 mL
```

For 250 mL of 0.1 mol/L solution, the required amount is 0.025 mole. With a molar mass of 40 g/mol, that is 1 gram of solid. Dissolve it in less than 250 mL, then make up to the final volume.

Using a 1 mol/L stock instead requires 25 mL of stock. Add diluent and mix to a final volume of 250 mL, corresponding to 225 mL of diluent under the calculator’s volume bookkeeping.

<figure>
  <img src="/assets/img/blog/solution-preparation-calculator/example.svg" alt="Worked example for the Solution Preparation Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>A preparation recipe must end at a measured final volume, not an assumed amount of solvent.</figcaption>
</figure>

## Reading the result

Solid mode reports target concentration, final volume, required moles and solute mass. Stock mode reports target concentration, final volume, stock concentration, stock volume and diluent volume.

Copy and Download save the recipe. The notes explain how to reach the final volume safely in conceptual terms. Validation rejects a stock concentration below the target because dilution cannot increase concentration.

The report is plain text by design. That keeps units, labels and notes together when the result is copied into a worksheet or saved for later review.

After a successful run, read the report from top to bottom rather than looking only at the final number. Check that each supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning.

## Assumptions and limits

The calculator does not choose safe glassware, account for dissolution heat or specify mixing order for a particular chemical. Follow the reagent’s safety data sheet and the laboratory procedure for those details.

It assumes complete dissolution, accurate molar mass and ideal volume bookkeeping. Hydrates, impurities, temperature effects and volume contraction may require an adjusted recipe or empirical verification.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If two calculators give different answers, first check that they represent the same substance, state, temperature and unit basis. That comparison usually explains the difference without changing the model.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not add the calculated solvent volume to the solid and assume the result is the target volume. Always make up to the final solution volume after dissolution.

Check whether the stock is more concentrated than the target. A stock equal to the target requires no diluent, while a weaker stock cannot produce the desired concentration by dilution.

When an answer surprises you, verify the input unit and the written formula or state before changing any setting. A second manual calculation is often the fastest way to locate the real problem.

## Browser use and privacy

The [Solution Preparation Calculator](/solution-preparation-calculator/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Preparation values are processed locally. Formulation recipes can be commercially sensitive, so avoid exporting them to shared locations without checking the intended audience and permissions.

## A practical workflow

Select the preparation method and enter the target concentration and final volume. In solid mode, confirm the molar mass; in stock mode, confirm the actual stock concentration.

Read the entire recipe before measuring. Prepare the solution according to the relevant safety procedure, mix thoroughly and label it with concentration, preparation date and any storage requirements.

Keep a short record of the inputs and assumptions beside the result. If the calculation is repeated later, that record will explain whether any difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/solution-preparation-calculator/workflow.svg" alt="Workflow for using the Solution Preparation Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about solid mass and stock-volume preparation recipes.
- Check every formula, equation or value against the original source.
- Keep units consistent and use absolute temperature where required.
- Review the assumptions and limits listed with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and relevant preparation conditions.
