---
title: "Mean Absolute Deviation vs Standard Deviation: Key Differences"
description: "Mean absolute deviation vs standard deviation: formulas, a worked comparison, and why standard deviation reacts more to extreme values."
silo: "spread"
pubDate: "2026-12-07T10:01:00+05:00"
motif: "box"
kicker: "Spread"
tool: "mean-absolute-deviation-calculator"
answer: "Mean absolute deviation (MAD) averages the absolute distances from the mean, while standard deviation squares the distances, averages them and takes the square root. SD gives more weight to large deviations. For 4, 8, 6, 5, 3, MAD = 1.44 and the population SD = 1.7205."
info: {"kind": "compare", "title": "MAD vs standard deviation", "left": {"title": "Mean absolute deviation", "points": ["Average of |x − mean|", "Easy to explain", "Equal weight to every distance", "Used in school statistics"]}, "right": {"title": "Standard deviation", "points": ["√ of average (x − mean)²", "Squares distances", "Extra weight on large gaps", "Basis of z-scores, inference"]}}
faqs: [["Is MAD always smaller than standard deviation?", "Yes. For the same data the population standard deviation is always at least as large as the mean absolute deviation, and equal only if all deviations are the same size."], ["Why is standard deviation used more often?", "It has convenient mathematical properties, works with variance and the normal distribution and underlies most statistical tests."], ["Is mean absolute deviation the same as median absolute deviation?", "No. Median absolute deviation uses the median instead of the mean and is more robust to outliers."]]
related: ["range-vs-iqr-vs-standard-deviation", "how-to-find-standard-deviation", "what-does-standard-deviation-mean", "outliers-and-the-1-5-iqr-rule"]
---

## Two ways to average the distances

Both measures start with the distance of each value from the mean. They differ in how they combine the distances.

| Measure | Formula | Idea |
| --- | --- | --- |
| MAD | Σ|x − x̄| ÷ n | Take the absolute value, then average |
| Population SD | √[ Σ(x − μ)² ÷ n ] | Square, average, then square root |

## Worked comparison: 4, 8, 6, 5, 3

The mean is 5.2. The distances are 1.2, 2.8, 0.8, 0.2, 2.2.

- **MAD** = 7.2 ÷ 5 = **1.44**.
- **Population SD** = √(14.8 ÷ 5) = **1.7205**.

The SD is a little larger, as it always is.

## When the gap grows

Now take **2, 2, 2, 10** with mean 4. The distances are 2, 2, 2 and 6.

- MAD = 12 ÷ 4 = **3**.
- Population SD = √(48 ÷ 4) = √12 = **3.4641**.

The single large distance of 6 is squared to 36 in the SD but only counts as 6 in the MAD. That is why the SD pulls ahead when the data has an extreme value.

## Which should I use?

- **MAD** when you want a simple, intuitive "average distance", for example in school lessons, forecasting error or when outliers should not dominate.
- **SD** when you need z-scores, confidence intervals, the normal distribution or a link to variance.

For a perfectly normal distribution, SD ≈ 1.25 × MAD, which lets you convert between them if you know the data is bell-shaped.

## A word on names

"Mean absolute deviation" can mean the deviation about the mean or about the median, and some textbooks call it "average deviation". Check which definition your course uses.

Use the [mean absolute deviation calculator](/spread/mean-absolute-deviation-calculator/) and the [standard deviation calculator](/standard-deviation/standard-deviation-calculator/) side by side.
