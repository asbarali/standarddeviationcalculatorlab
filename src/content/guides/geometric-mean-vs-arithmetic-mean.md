---
title: "Geometric Mean vs Arithmetic Mean: Formula and When to Use"
description: "Geometric mean vs arithmetic mean: formulas, a growth-rate example and when to use each. The geometric mean is never larger."
silo: "advanced"
pubDate: "2026-12-08T21:51:00+05:00"
motif: "scale"
kicker: "Advanced"
tool: "geometric-mean-calculator"
answer: "The arithmetic mean adds values and divides by the count, while the geometric mean multiplies the values and takes the nth root. Use the geometric mean for growth rates, returns and ratios. For 4 and 9 the arithmetic mean is 6.5 and the geometric mean is 6, which is always the smaller or equal."
info: {"kind": "compare", "title": "Arithmetic vs geometric mean", "left": {"title": "Arithmetic mean", "points": ["Add, divide by n", "For quantities that add", "Heights, scores, prices", "Never smaller than GM"]}, "right": {"title": "Geometric mean", "points": ["Multiply, take nth root", "For quantities that multiply", "Growth rates, returns, ratios", "Positive numbers only"]}}
faqs: [["When should I use the geometric mean?", "When values compound or multiply, such as investment returns, population growth or ratios."], ["Why is the geometric mean never larger than the arithmetic mean?", "This is the AM-GM inequality. The two are equal only when all the values are identical."], ["Can the geometric mean include zero or negative numbers?", "No. A zero makes the product zero and negative values can make the root undefined, so use positive numbers."]]
related: ["how-to-find-the-mean", "mean-formula", "how-to-calculate-a-weighted-average", "how-to-calculate-average-percentage"]
---

## The two formulas

| | Arithmetic mean | Geometric mean |
| --- | --- | --- |
| Formula | (x₁ + x₂ + … + xₙ) ÷ n | (x₁ × x₂ × … × xₙ)^(1/n) |
| How it is found | Add the values, then divide by n | Multiply the values, then take the nth root |
| Use it for | Heights, scores, prices | Growth rates, returns, ratios |

## A simple example: 4 and 9

- Arithmetic mean = (4 + 9) ÷ 2 = **6.5**.
- Geometric mean = √(4 × 9) = √36 = **6**.

## Growth example

An investment gains **+10%** in year 1 and loses **20%** in year 2.

- The arithmetic mean of the returns is (10 − 20) ÷ 2 = −5% per year.
- The growth factors are 1.10 and 0.80. The geometric mean is √(1.10 × 0.80) = √0.88 = 0.9381, which is a change of **-6.19% per year**.

Check: £100 becomes 100 × 1.10 × 0.80 = £88. A steady −5% per year would give 100 × 0.95 × 0.95 = £90.25, which is too high. A steady -6.19% per year gives 100 × 0.9381 × 0.9381 = £88, which matches. The geometric mean describes compounding correctly.

## Another use: ratios and indices

Price indices and benchmark scores that are ratios are averaged with the geometric mean because it treats a doubling and a halving as equal and opposite. The arithmetic mean of 2 and 0.5 is 1.25, but their geometric mean is exactly 1.

## Calculating with logarithms

For many values the product is huge. Instead average the natural logarithms and exponentiate: **GM = exp( Σ ln x ÷ n )**. This gives the same answer and avoids overflow.

## Quick rules

- Quantities that **add** (heights, scores): arithmetic mean.
- Quantities that **multiply** (growth factors, ratios): geometric mean.
- Rates over equal distances (speed): harmonic mean.

Compute yours with the [geometric mean calculator](/advanced/geometric-mean-calculator/), which also shows the arithmetic mean for comparison.
