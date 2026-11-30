---
title: "Profit Margin and Markup Calculator: separating margin on selling price from markup on cost"
metaTitle: "Math Profit Margin and Markup Calculator Guide"
metaDescription: "A worked profit margin and markup calculator guide with separating margin on selling price from markup on cost, assumptions and a practical checklist."
primaryKeyword: "profit margin and markup calculator"
relatedTerms:
  - "margin vs markup"
  - "gross margin"
  - "markup formula"
description: "Calculate profit, gross margin percentage and markup percentage from cost and selling price."
date: 2026-11-30
categories:
  - "Math"
cover: assets/img/blog/profit-margin-markup-calculator/hero.svg
coverAlt: "A cost of eighty and selling price of one hundred producing twenty percent margin and twenty five percent markup"
coverCaption: "Name the denominator whenever you quote margin or markup."
takeaways:
  - "Profit = selling price - cost."
  - "Margin = profit / selling price x 100."
  - "Markup = profit / cost x 100."
  - "Cost 80 and selling price 100 give 20% margin but 25% markup."
  - "Margin is undefined when selling price is zero."
faq:
  - q: "Why are margin and markup different?"
    a: "They divide the same profit by different denominators: selling price for margin and cost for markup."
  - q: "Which percentage is larger for a profitable sale?"
    a: "When selling price exceeds cost, markup is larger than margin because cost is the smaller denominator."
  - q: "Can both be negative?"
    a: "Yes. Selling below cost produces negative profit, margin and markup when selling price is positive."
  - q: "What happens at zero selling price?"
    a: "Margin is undefined because selling price is its denominator; markup is -100% for positive cost."
draft: false
---

Profit can be expressed relative to selling price or relative to cost, and those denominators produce different percentages. The [Profit Margin and Markup Calculator](/profit-margin-markup-calculator/) reports profit, gross margin and markup side by side. Comparing the two rates prevents a target margin from being mistaken for the same markup.

## What this tool is for

Use it for pricing exercises and basic business arithmetic where cost and selling price are already known. Margin describes profit as a share of selling price; markup describes profit as an increase over cost. This is general calculation information, not personalized financial advice, and it does not determine an appropriate price for a particular business.

Calculate profit, gross margin percentage and markup percentage from cost and selling price. This guide focuses on separating margin on selling price from markup on cost. The related vocabulary, margin vs markup, gross margin, markup formula, helps connect the calculator's method to the language used in the original problem.

Keep five reference points beside the calculation: Profit = selling price - cost. Margin = profit / selling price x 100. Markup = profit / cost x 100. Cost 80 and selling price 100 give 20% margin but 25% markup. Margin is undefined when selling price is zero.

## Inputs and defaults

Cost price starts at 80. Its configured range is 0.000000001 through 1,000,000,000,000,000. Selling price starts at 100. Its configured range is 0 through 1,000,000,000,000,000.

These starting values reproduce the worked example for the Profit Margin and Markup Calculator, but they are not universal recommendations. Change only the controls your problem uses, then choose Calculate margin and markup. Reset restores the starting configuration and clears the report.

## Worked example

```text
Cost price: 80
Selling price: 100
Profit: 20
Margin: 20%
Markup: 25%
```

Profit is 100 - 80 = 20. Margin divides by selling price: 20/100 x 100 = 20%. Markup divides by cost: 20/80 x 100 = 25%. The same 20 profit therefore has two valid percentages because the bases differ.

With cost 60 and selling price 45, profit is -15, margin is -15/45 x 100 = -33.333333% and markup is -15/60 x 100 = -25%. At selling price zero, margin is undefined because its denominator is zero, while markup remains -100%.

For a control check, return to the example and change only Cost price. Keep Selling price fixed. Compare the effect on Margin and markup result with this report rule: Markup divides profit by cost; margin divides profit by selling price. Margin is undefined at a zero selling price. Then restore the starting values. This isolates each input's role in separating margin on selling price from markup on cost without confusing a changed value with a changed mode.

<figure>
  <img src="/assets/img/blog/profit-margin-markup-calculator/example.svg" alt="Worked example for the Profit Margin and Markup Calculator, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>Name the denominator whenever you quote margin or markup.</figcaption>
</figure>

## Reading the result

Profit is a currency-unit difference between selling price and the entered cost. Margin and markup are percentages with different meanings, not two rounded versions of one rate. A positive markup above zero corresponds to a smaller positive margin when selling price exceeds cost.

Markup divides profit by cost; margin divides profit by selling price. Margin is undefined at a zero selling price.

In the Margin and markup result, begin with the relationship rather than the last number: Profit = selling price - cost. Compare the supporting labels with the inputs so that a correct value is not attached to the wrong quantity or convention.

## Assumptions and limits

Cost must be positive, from 1e-9 through 1e15; selling price may be zero and is capped at 1e15. Results must remain finite. Margin is undefined at zero selling price, while markup remains defined. Fees and taxes are excluded, and the entered cost may not include every overhead or accounting category.

Before accepting an answer about separating margin on selling price from markup on cost, compare that model with the wording of the question and the controls Cost price, Selling price. If either differs, the arithmetic may be sound while the result addresses the wrong problem.

## Common mistakes

Do not divide profit by cost and label the answer margin. Equally, do not divide by selling price and label it markup. A 25% markup on cost 80 gives selling price 100, but that sale has a 20% margin, not 25%. Avoid treating negative profit percentages as input errors when the selling price is below cost.

For a surprising margin and markup result, recheck Cost price, Selling price against the source, then repeat the example with smaller values. A mismatch at that stage usually identifies an input, mode or formula problem before any setting needs changing.

## Browser use and privacy

The [Profit Margin and Markup Calculator](/profit-margin-markup-calculator/) handles Cost price, Selling price locally, matching the page hint “Runs locally in your browser.” No sign-in or calculation upload is involved.

A copied or downloaded TXT report may still contain sensitive source values used for separating margin on selling price from markup on cost. Use Reset on a shared device and inspect the report before sending it elsewhere; local calculation limits transmission during the calculation, not disclosure after you copy the result.

## A practical workflow

Enter the cost and actual or proposed selling price on the same basis, then calculate. Check Profit as selling price minus cost before comparing the rates. State explicitly whether a reported percentage uses selling price or cost as its denominator, and remember that fees and taxes are outside this simplified model.

After choosing Calculate margin and markup, save the Margin and markup result with the original values and the convention you selected. That record distinguishes a changed input from a changed interpretation when the calculation is repeated.

<figure>
  <img src="/assets/img/blog/profit-margin-markup-calculator/workflow.svg" alt="Workflow for using the Profit Margin and Markup Calculator with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>Name the denominator whenever you quote margin or markup. Use the Margin and markup result to confirm that the recorded inputs and assumptions match the report.</figcaption>
</figure>

## Preflight checklist

- Frame the task as separating margin on selling price from markup on cost before entering data.
- Match Cost price (80), Selling price (100) to the source and keep the same order.
- Use Calculate margin and markup only after checking the selected options.
- Verify this relationship: Profit = selling price - cost.
- Check the assumptions in Margin and markup result against the problem.
- Keep the report labels with the values when sharing the answer.

Before reusing the Profit Margin and Markup Calculator result, settle these points:

- **Why are margin and markup different?** They divide the same profit by different denominators: selling price for margin and cost for markup.
- **Which percentage is larger for a profitable sale?** When selling price exceeds cost, markup is larger than margin because cost is the smaller denominator.
- **Can both be negative?** Yes. Selling below cost produces negative profit, margin and markup when selling price is positive.
- **What happens at zero selling price?** Margin is undefined because selling price is its denominator; markup is -100% for positive cost.

Finish with a sentence that names separating margin on selling price from markup on cost, the reported value and the main assumption. Name the denominator whenever you quote margin or markup. If the result will feed another calculation, carry forward the same precision and representation shown in the report.
