---
title: "Torque Converter: torque conversion using perpendicular lever arms"
metaTitle: "Physics Torque Converter Guide"
metaDescription: "A worked torque Converter guide with torque conversion using perpendicular lever arms, assumptions and a practical checklist."
primaryKeyword: "torque converter"
relatedTerms:
  - "Nm to lbf ft"
  - "torque units"
  - "kgf m conversion"
description: "Convert torque between newton metres, pound-force feet, pound-force inches, kilogram-force metres and metric multiples."
date: 2026-11-29
categories:
  - "Physics"
cover: assets/img/blog/torque-converter/hero.svg
coverAlt: "A wrench applying force at a perpendicular lever arm with torque unit conversions"
coverCaption: "Torque depends on force and perpendicular distance, not merely the tool’s length."
takeaways:
  - "One lbf ft is about 1.35582 Nm."
  - "Seven torque units are supported."
  - "Signed values preserve rotational direction."
  - "Torque uses perpendicular lever-arm distance."
  - "The converter does not verify safe fastener limits."
faq:
  - q: "Is torque the same as work?"
    a: "No. Torque is a turning effect; work is force applied through displacement along the force direction."
  - q: "What distance is used in torque?"
    a: "The perpendicular distance from the axis to the force’s line of action."
  - q: "Can torque be negative?"
    a: "Yes. The sign represents rotational direction relative to your reference."
  - q: "Does kgf m use standard gravity?"
    a: "Yes. Kilogram-force is defined using standard gravity."
draft: false
---

Torque measures the turning effect of a force applied at a distance from an axis. The [Torque Converter](/torque-converter/) changes units between newton metres, pound-force feet, kilogram-force metres and metric multiples. It is useful when a fastener, motor or lever calculation is expressed in a different unit system.

## What this tool is for

Use it for mechanical specifications, bicycle components, workshop notes and physics exercises. The converter works on a known torque value. It does not calculate torque from force and lever arm; that geometry must be established separately with a consistent perpendicular distance.

This torque converter guide explains the inputs, formula, assumptions and result so the calculation can be repeated and checked.

Related concepts in this guide include Nm to lbf ft, torque units, kgf m conversion. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic and gives you useful search terms for deeper study.

## Inputs and defaults

Enter the signed torque, choose From unit and select To unit. The default converts one pound-force foot to newton metres. Run with Convert torque or restore the default with Reset. Negative values preserve the direction relative to the chosen rotational reference.

The page uses the same local calculator layout as the rest of the toolkit: clearly labelled inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. Only fields relevant to the selected calculation are used, which keeps alternate solve modes from interfering with one another.

Before entering a value, identify what is given and what the question asks for. Write the expected unit beside the answer, then compare it with the report label. This short pause catches swapped quantities, stale inputs and unit mismatches before they become part of a longer calculation.

## Worked example

```text
Input: 1 lbf ft
Converted torque: 1.3558179483314004 Nm
```

One pound-force equals 4.4482216152605 newtons and one foot equals 0.3048 metres. Multiplying gives 1.3558179483314004 newton metres.

Convert one kilogram-force metre to Nm. Since kilogram-force is 9.80665 newtons, the torque is 9.80665 Nm.

<figure>
  <img src="/assets/img/blog/torque-converter/example.svg" alt="Worked example for the Torque Converter, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Torque depends on force and perpendicular distance, not merely the tool’s length.</figcaption>
</figure>

## Reading the result

The report lists the original and converted torque with their units and notes that torque is force multiplied by perpendicular lever-arm distance. Copy and Download retain the sign, units and explanatory note.

The report is plain text by design. That keeps units, labels, formulas and assumptions together when the result is copied into a worksheet, lab note or engineering log. Read the full report rather than only the final number, because the supporting lines explain how the answer was produced.

After a successful run, check that every supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning. If a copied report will be read by someone else, keep the formula and unit notes attached.

## Assumptions and limits

The converter does not determine whether a force is perpendicular to a lever, calculate stress or verify safe tightening limits. Conventional kgf m and lbf ft units use standard gravity. Real threaded joints also involve friction and material properties.

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample or task. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If another tool gives a different answer, first check that both calculations represent the same quantity, reference condition and unit basis.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

Do not use the total lever length when only the perpendicular distance matters. Avoid confusing torque with work even though both can use newton metres; their physical meanings differ. Check whether a tool specification uses Nm or N m with the same intended meaning.

When an answer surprises you, verify the input unit, solve target and written formula before changing any setting. A second manual calculation is often the fastest way to locate the real problem, especially when two nearby unit choices look similar.

## Browser use and privacy

The [Torque Converter](/torque-converter/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

Torque values remain in the local browser. Equipment and design data may be sensitive, so reset the page and review downloaded reports before sharing.

## A practical workflow

Confirm the torque value and rotational direction, then select the unit required by the task. Run the converter and compare the magnitude with the equipment rating. Keep the original specification and converted report together.

Keep a short record of the inputs, selected mode and assumptions beside the result. If the calculation is repeated later, that record will explain whether a difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/torque-converter/workflow.svg" alt="Workflow for using the Torque Converter with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

- Confirm that the problem is about torque conversion using perpendicular lever arms.
- Check every given value and unit against the original source.
- Choose a consistent unit system before calculating.
- Review the formula and assumptions shown with the result.
- Compare the answer with a rough manual estimate.
- Save the report with its units and reference conditions.

Before closing the page, record the exact solve target, source units, destination units and any reference condition used. A useful note should let another person reproduce the result without guessing which option was selected or which gravity, temperature or density was assumed. Include the formula in your own notes as well as the final value, because the formula is often the quickest way to detect a unit mistake.

Treat the report as a checked intermediate step, not as proof that the whole problem is solved. If the answer feeds a larger calculation, carry its unit and assumption forward explicitly. When the result differs from an expected range, revisit the original source before changing the formula or rounding. This documentation habit is especially valuable for repeated measurements, shared projects and calculations that will be reviewed later.
