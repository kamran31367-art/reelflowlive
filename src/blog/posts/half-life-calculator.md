---
title: "Half-Life Calculator: first-order decay with four selectable unknowns"
metaTitle: "Chemistry Half-Life Calculator Guide"
metaDescription: "A worked half-Life Calculator guide with first-order decay with four selectable unknowns, assumptions and a checklist."
primaryKeyword: "Half-Life Calculator"
relatedTerms:
  - "decay constant"
  - "elapsed time"
  - "remaining amount"
description: "Solve half-life, elapsed time, initial amount or remaining amount for first-order decay."
date: 2026-11-29
categories:
  - "Chemistry"
cover: assets/img/blog/half-life-calculator/hero.svg
coverAlt: "Initial amount halving over two equal time intervals to a remaining quarter with a decay curve"
coverCaption: "Half-life describes an exponential decrease, not a fixed amount lost per unit time."
takeaways:
  - "The default 10-day half-life and 20-day elapsed time leave 25 percent."
  - "The calculator can solve for remaining amount, elapsed time, half-life or initial amount."
  - "The selected time unit applies to both half-life and elapsed time."
  - "The report includes remaining fraction and inverse-time decay constant."
  - "The model assumes constant first-order decay."
faq:
  - q: "Does the substance disappear after one half-life?"
    a: "No. Half remains after one half-life, one quarter after two, and so on. The process is exponential."
  - q: "Can I calculate elapsed time from two amounts?"
    a: "Yes. Choose Elapsed time and provide initial amount, remaining amount and half-life in the same time unit."
  - q: "What if remaining amount is zero?"
    a: "Forward decay can approach zero, but elapsed time or half-life cannot be recovered from an exact zero remaining amount."
  - q: "Is this only for radioactive decay?"
    a: "No. The same first-order mathematics applies to some chemical reactions and other exponential-decay models."
draft: false
---

The [Half-Life Calculator](/half-life-calculator/) solves common first-order decay problems for remaining amount, elapsed time, half-life or initial amount. It uses N = N0 × (1/2)^(t/t½) and reports the remaining fraction and decay constant alongside the requested result.

The time unit applies to both half-life and elapsed time. Keeping those values in one unit avoids a frequent source of error in radioactive-decay and kinetic exercises.

## What this tool is for

Use it when a substance decreases by half at regular intervals. That pattern appears in radioactive decay, first-order reactions and some simplified pharmacokinetic models.

It is useful for checking how many half-lives have passed, recovering an initial amount from a later measurement or estimating a half-life from two observed amounts.

Related concepts in this guide include decay constant, elapsed time, remaining amount. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic.

## Inputs and defaults

Solve for starts at Remaining amount. Half-life is 10, elapsed time is 20 and time unit is days. Initial amount is 100 and remaining amount is blank.

Solve decay is the main action, with automatic running enabled. Reset restores the default two-half-life example. The selected unknown field is ignored as an input.

The page uses the same local calculator layout as the rest of the toolkit: inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. The exact labels and defaults are described above so the example can be reproduced without guessing.

Before entering a value, identify what is given and what the question asks for. Write down the expected unit beside the answer, then compare it with the report label. This small pause catches swapped quantities and unit mismatches before they become part of a longer calculation.

## Worked example

```text
Half-life: 10 day
Elapsed time: 20 day
Initial amount: 100
Remaining amount: 25
Remaining fraction: 0.25
```

Twenty days is two half-lives when each half-life is ten days. The remaining fraction is one half squared, or 0.25. Starting from 100 leaves 25.

Switch Solve for to Elapsed time and enter a remaining amount of 25. The calculator recovers 20 days, showing that the forward and reverse calculations use the same exponential relationship.

<figure>
  <img src="/assets/img/blog/half-life-calculator/example.svg" alt="Worked example for the Half-Life Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Half-life describes an exponential decrease, not a fixed amount lost per unit time.</figcaption>
</figure>

## Reading the result

The decay report shows half-life, elapsed time, initial amount, remaining amount, remaining fraction and decay constant. The decay constant is reported in the inverse of the selected time unit.

Copy and Download save the report. Errors explain impossible relationships such as remaining amount greater than initial amount or an attempt to recover elapsed time from a zero remaining amount.

The report is plain text by design. That keeps units, labels and notes together when the result is copied into a worksheet or saved for later review.

After a successful run, read the report from top to bottom rather than looking only at the final number. Check that each supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning.

## Assumptions and limits

The model assumes a constant half-life and first-order behaviour. It does not account for changing conditions, multiple decay pathways, equilibrium, measurement uncertainty or detection limits.

A very large elapsed-time ratio can produce a remaining value below practical detection. The arithmetic may continue, but the physical measurement should be interpreted with the method’s limits.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If two calculators give different answers, first check that they represent the same substance, state, temperature and unit basis. That comparison usually explains the difference without changing the model.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not treat half-life as the time for all material to disappear. After one half-life, half remains; after two, one quarter remains. The decrease is exponential rather than linear.

Keep the time units consistent. If half-life is in days and elapsed time is in hours, convert one value before entering it. The tool does not convert between different time-unit fields.

When an answer surprises you, verify the input unit and the written formula or state before changing any setting. A second manual calculation is often the fastest way to locate the real problem.

## Browser use and privacy

The [Half-Life Calculator](/half-life-calculator/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Decay inputs are calculated locally. Sample identities and measurements may be sensitive research data, so review exported reports and reset the form before using a shared device.

## A practical workflow

Choose the unknown and enter the other quantities in one time unit. Check the remaining fraction or elapsed half-lives as a quick reasonableness test.

For radioactive work, confirm the isotope and half-life from a reliable source. For kinetic work, verify that the process actually follows first-order behaviour over the period of interest.

Keep a short record of the inputs and assumptions beside the result. If the calculation is repeated later, that record will explain whether any difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/half-life-calculator/workflow.svg" alt="Workflow for using the Half-Life Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about first-order decay with four selectable unknowns.
- Check every formula, equation or value against the original source.
- Keep units consistent and use absolute temperature where required.
- Review the assumptions and limits listed with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and relevant preparation conditions.
