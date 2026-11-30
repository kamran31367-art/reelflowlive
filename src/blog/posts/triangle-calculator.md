---
title: "Triangle Calculator: solving SSS, SAS and ASA triangles in degrees"
metaTitle: "Math Triangle Calculator Guide"
metaDescription: "A worked triangle calculator guide with solving SSS, SAS and ASA triangles in degrees, assumptions and a practical checklist."
primaryKeyword: "triangle calculator"
relatedTerms:
  - "triangle area"
  - "SSS SAS ASA triangle"
  - "triangle angles"
description: "Calculate triangle sides, angles, area and perimeter from SSS, SAS or ASA measurements."
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/triangle-calculator/hero.svg
coverAlt: "A three four five triangle showing SSS, SAS and ASA reconstruction paths in degree mode"
coverCaption: "Choose the measurement pattern first, then use only its active fields."
takeaways:
  - "SSS uses the cosine rule and Heron’s formula."
  - "SAS uses the angle included between the two known sides."
  - "ASA derives C = 180 - A - B and applies the sine rule."
  - "All triangle angles are entered and reported in degrees."
  - "The default 3-4-5 triangle has area 6 and perimeter 12."
faq:
  - q: "Which fields are ignored in each mode?"
    a: "SSS ignores angle fields; SAS ignores c, A and B; ASA ignores a, b and the included-angle field."
  - q: "Can any three sides form a triangle?"
    a: "No. Each side must be shorter than the sum of the other two."
  - q: "Does ASA need the included angle?"
    a: "No. It uses two angles and side c; the remaining angle and sides are derived."
  - q: "Can I enter radians?"
    a: "No. This calculator’s angle controls are explicitly in degrees."
draft: false
---

A triangle can be reconstructed from different combinations of known measurements. The [Triangle Calculator](/triangle-calculator/) supports three sides, two sides with their included angle, or two angles with a side. Its mode determines which fields are used and which formula reconstructs the missing measurements.

## What this tool is for

Use it to complete sides and angles, check area and verify perimeter. SSS uses the cosine rule and Heron’s formula; SAS uses the included angle; ASA uses the angle sum and sine rule. The selected mode ignores irrelevant fields.

Calculate triangle sides, angles, area and perimeter from SSS, SAS or ASA measurements. This guide focuses on solving SSS, SAS and ASA triangles in degrees. The related vocabulary, triangle area, SSS SAS ASA triangle, triangle angles, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: SSS uses the cosine rule and Heron’s formula. SAS uses the angle included between the two known sides. ASA derives C = 180 - A - B and applies the sine rule. All triangle angles are entered and reported in degrees. The default 3-4-5 triangle has area 6 and perimeter 12.

## Inputs and defaults

Known measurements starts on Three sides (SSS), with Two sides and included angle (SAS), Two angles and a side (ASA) as the other choices. Side a starts at 3. Its configured range is 0.000000001 through 1,000,000,000,000,000. Side b starts at 4. Its configured range is 0.000000001 through 1,000,000,000,000,000. Side c starts at 5. Its configured range is 0.000000001 through 1,000,000,000,000,000. Angle A (degrees) starts at 36.86989765. Its configured range is 0 through 180. Angle B (degrees) starts at 53.13010235. Its configured range is 0 through 180. Included angle C (degrees) starts at 90. Its configured range is 0 through 180.

These starting values reproduce the worked example for the Triangle Calculator, but they are not universal recommendations. Change only the controls your problem uses, then choose Calculate triangle. Reset restores the starting configuration and clears the report.

## Worked example

```text
Mode: SSS
Side a: 3
Side b: 4
Side c: 5
Angle A: 36.869898 degrees
Angle B: 53.130102 degrees
Angle C: 90 degrees
Area: 6
Perimeter: 12
```

The sides satisfy strict triangle inequalities. The cosine rule gives C = 90 degrees, then A and B are approximately 36.869898 and 53.130102 degrees. Heron’s formula with semiperimeter 6 gives sqrt(6 x 3 x 2 x 1) = 6.

SAS with a = 3, b = 4 and included C = 90 degrees recovers c = 5 and area 6. ASA with c = 5, A = 36.86989765 and B = 53.13010235 recovers a about 3 and b about 4 using the sine rule.

For a control check, return to the example and change only Known measurements. Keep Side a, Side b, Side c, Angle A (degrees), Angle B (degrees), Included angle C (degrees) fixed. Compare the effect on Triangle result with this report rule: SSS uses the cosine rule and Heron’s formula; SAS uses the included angle; ASA uses the angle sum and sine rule. Angles are in degrees. Then restore the starting values. This isolates each input's role in solving SSS, SAS and ASA triangles in degrees without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/triangle-calculator/example.svg" alt="Worked example for the Triangle Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Choose the measurement pattern first, then use only its active fields.</figcaption>
</figure>

## Reading the result

Side a is opposite angle A, and likewise for b and c. Mode identifies the reconstruction path. Angles are degrees; sides share one length unit, area uses its square and perimeter uses the length unit.

SSS uses the cosine rule and Heron’s formula; SAS uses the included angle; ASA uses the angle sum and sine rule. Angles are in degrees.

In the Triangle result, begin with the relationship rather than the last number: SSS uses the cosine rule and Heron’s formula. Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

Sides must be positive, from 1e-9 through 1e15; SSS must satisfy strict triangle inequalities. SAS needs an included angle between 0 and 180 degrees. ASA needs positive A and B summing below 180 degrees, with known side c opposite derived C. There is no radian mode.

Before accepting an answer about solving SSS, SAS and ASA triangles in degrees, compare that model with the wording of the question and the controls Known measurements, Side a, Side b, Side c, Angle A (degrees), Angle B (degrees), Included angle C (degrees). If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

Do not use an angle outside the known SAS sides as the included angle. ASA specifically takes known side c, not a or b. Zero or 180-degree included angles, angle sums of 180 and collinear sides do not define nondegenerate triangles.

For a surprising triangle result, recheck Known measurements, Side a, Side b, Side c, Angle A (degrees), Angle B (degrees), Included angle C (degrees) against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [Triangle Calculator](/triangle-calculator/) handles Known measurements, Side a, Side b, Side c, Angle A (degrees), Angle B (degrees), Included angle C (degrees) locally, matching the page hint “Runs locally in your browser.” No sign-in or calculation upload is involved.

A copied or downloaded TXT report may still contain sensitive source values used for solving SSS, SAS and ASA triangles in degrees. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

Label sides and opposite angles, then select SSS, SAS or ASA. Enter only active measurements, calculate and check that angles total 180 degrees. For a right triangle, verify area with half the leg product.

After choosing Calculate triangle, save the Triangle result with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/triangle-calculator/workflow.svg" alt="Workflow for using the Triangle Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>Choose the measurement pattern first, then use only its active fields. Use the Triangle result to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

- Frame the task as solving SSS, SAS and ASA triangles in degrees before entering data.
- Match Known measurements (Three sides (SSS)), Side a (3), Side b (4), Side c (5), Angle A (degrees) (36.86989765), Angle B (degrees) (53.13010235), Included angle C (degrees) (90) to the source and keep the same order.
- Use Calculate triangle only after checking the selected options.
- Verify this relationship: SSS uses the cosine rule and Heron’s formula.
- Check the assumptions in Triangle result against the problem.
- Keep the report labels with the values when sharing the answer.

Before reusing the Triangle Calculator result, settle these points:

- **Which fields are ignored in each mode?** SSS ignores angle fields; SAS ignores c, A and B; ASA ignores a, b and the included-angle field.
- **Can any three sides form a triangle?** No. Each side must be shorter than the sum of the other two.
- **Does ASA need the included angle?** No. It uses two angles and side c; the remaining angle and sides are derived.
- **Can I enter radians?** No. This calculator’s angle controls are explicitly in degrees.

Finish with a sentence that names solving SSS, SAS and ASA triangles in degrees, the reported value and the main assumption. Choose the measurement pattern first, then use only its active fields. If the result will feed another calculation, carry forward the same precision and representation shown in the report.
