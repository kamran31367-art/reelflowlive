---
title: "Radioactive Decay Calculator: isotope presets, custom half-life and remaining activity"
metaTitle: "Chemistry Radioactive Decay Calculator Guide"
metaDescription: "A worked radioactive Decay Calculator guide with isotope presets, custom half-life and remaining activity, assumptions and a checklist."
primaryKeyword: "Radioactive Decay Calculator"
relatedTerms:
  - "isotope half-life"
  - "remaining activity"
  - "decay constant"
description: "Calculate the remaining amount, fraction and activity of a radioactive isotope after elapsed time."
date: 2026-11-29
categories:
  - "Chemistry"
cover: assets/img/blog/radioactive-decay-calculator/hero.svg
coverAlt: "Carbon-14 sample halving over one and two half-lives with remaining percentage and activity"
coverCaption: "Radioactive decay follows a constant-fraction pattern; real decay chains require more than one isotope model."
takeaways:
  - "The default carbon-14 example leaves 50 percent after 5730 years."
  - "Six isotope presets and a custom half-life mode are available."
  - "The report includes remaining percent, elapsed half-lives and decay constant."
  - "Custom half-life and elapsed time share the selected time unit."
  - "Decay chains, ingrowth and radiation-safety assessment are outside the model."
faq:
  - q: "Can the value represent activity instead of mass?"
    a: "Yes. Choose Bq, kBq or MBq. The remaining value uses the same decay fraction and stays in the selected activity unit."
  - q: "Are preset half-lives exact?"
    a: "They are rounded reference values for general calculations. Use evaluated nuclear data for high-precision work."
  - q: "Does this model a decay chain?"
    a: "No. It models one isotope independently and does not calculate daughter-product ingrowth."
  - q: "Can I use a custom half-life?"
    a: "Yes. Choose Custom isotope and enter a positive half-life in the selected time unit."
draft: false
---

The [Radioactive Decay Calculator](/radioactive-decay-calculator/) applies first-order decay to a selected isotope or a custom half-life. It reports the remaining value, remaining percent, elapsed half-lives and decay constant. The value can represent mass, number of atoms or activity because the same exponential fraction applies to each.

Built-in isotope presets make common examples quick, while custom mode supports measured or problem-specific half-lives. Preset values are rounded references rather than high-precision nuclear data.

## What this tool is for

Use it for radioactive-decay exercises, activity estimates and checks of isotope half-life problems. Enter elapsed time, initial amount or activity and the appropriate time unit.

It is useful for understanding decay over multiple half-lives. The remaining percentage provides a quick scale check before the result is used in a larger calculation.

Related concepts in this guide include isotope half-life, remaining activity, decay constant. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic.

## Inputs and defaults

Isotope starts at Carbon-14. Elapsed time is 5730 years, initial value is 100 and value unit is grams. Custom half-life starts blank and is required only in custom mode.

Calculate radioactive decay is the main action, with automatic running enabled. Reset restores the carbon-14 example. Time unit applies to both the preset conversion and custom half-life.

The page uses the same local calculator layout as the rest of the toolkit: inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. The exact labels and defaults are described above so the example can be reproduced without guessing.

Before entering a value, identify what is given and what the question asks for. Write down the expected unit beside the answer, then compare it with the report label. This small pause catches swapped quantities and unit mismatches before they become part of a longer calculation.

## Worked example

```text
Isotope: Carbon-14
Half-life: 5730 year
Elapsed time: 5730 year
Remaining percent: 50%
Remaining value: 50 g
```

One carbon-14 half-life is approximately 5730 years. After that time, half of the initial value remains. Starting from 100 grams gives 50 grams under the model.

Double the elapsed time to 11460 years and the remaining fraction becomes 0.25. The report then shows 25 percent and 25 grams.

<figure>
  <img src="/assets/img/blog/radioactive-decay-calculator/example.svg" alt="Worked example for the Radioactive Decay Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Radioactive decay follows a constant-fraction pattern; real decay chains require more than one isotope model.</figcaption>
</figure>

## Reading the result

The radioactive-decay report includes isotope, half-life, elapsed time, elapsed half-lives, initial value, remaining value, remaining percent and decay constant. If the input is Bq, the remaining value is also activity in Bq.

Copy and Download save the report. Automatic updates recalculate after edits. Custom mode without a positive half-life produces an explicit error.

The report is plain text by design. That keeps units, labels and notes together when the result is copied into a worksheet or saved for later review.

After a successful run, read the report from top to bottom rather than looking only at the final number. Check that each supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning.

## Assumptions and limits

The model assumes a single isotope with a constant half-life and no parent-daughter ingrowth, chemical loss or measurement background. Decay chains and secular equilibrium need a different model.

Preset half-lives are rounded for general use. High-precision dating, dosimetry or regulatory work should use evaluated nuclear data and the appropriate methodology.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If two calculators give different answers, first check that they represent the same substance, state, temperature and unit basis. That comparison usually explains the difference without changing the model.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not mix time units. A custom half-life entered in days is interpreted in the selected time unit, so elapsed time must use that same unit. Preset isotopes are converted automatically.

Remember that activity decreases with the same fraction as the number of undecayed atoms. A 50 percent remaining fraction means 50 percent of the initial activity only when no other factors change.

When an answer surprises you, verify the input unit and the written formula or state before changing any setting. A second manual calculation is often the fastest way to locate the real problem.

## Browser use and privacy

The [Radioactive Decay Calculator](/radioactive-decay-calculator/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Decay calculations stay in the browser. Sample identifiers, activities and research dates may be sensitive, so review exported reports and avoid entering confidential data on a shared device.

## A practical workflow

Choose the isotope or custom mode and enter the elapsed time with its unit. Review the half-life and elapsed half-lives before accepting the remaining percentage.

For safety or regulatory decisions, use authoritative nuclear data and qualified procedures. This calculator is an educational and planning aid, not a radiation-protection assessment.

Keep a short record of the inputs and assumptions beside the result. If the calculation is repeated later, that record will explain whether any difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/radioactive-decay-calculator/workflow.svg" alt="Workflow for using the Radioactive Decay Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about isotope presets, custom half-life and remaining activity.
- Check every formula, equation or value against the original source.
- Keep units consistent and use absolute temperature where required.
- Review the assumptions and limits listed with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and relevant preparation conditions.
