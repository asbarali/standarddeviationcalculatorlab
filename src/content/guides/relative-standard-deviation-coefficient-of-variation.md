---
title: "Relative Standard Deviation (Coefficient of Variation) Explained"
description: "Relative standard deviation (RSD) or coefficient of variation divides the standard deviation by the mean. Formula, example and interpretation."
silo: "advanced"
pubDate: "2026-12-09T07:58:00+05:00"
motif: "scale"
kicker: "Advanced"
tool: "standard-deviation-calculator"
answer: "Relative standard deviation (RSD), also called the coefficient of variation (CV), is the standard deviation divided by the mean, times 100. It expresses spread as a percentage so data sets with different units or sizes can be compared. For 4, 8, 6, 5, 3, RSD = 1.9235 ÷ 5.2 × 100 = 36.99%."
info: {"kind": "formula", "title": "Relative standard deviation", "formula": "RSD = (s ÷ x̄) × 100%", "parts": [["s", "standard deviation"], ["x̄", "the mean"], ["RSD / CV", "spread as a percentage of the mean"]]}
faqs: [["Are RSD and coefficient of variation the same?", "Yes. They are the same measure. RSD is the term used in chemistry and quality control and CV in statistics and biology."], ["What is a good RSD?", "It depends on the field. Analytical chemistry often accepts under 2 to 5%, while biological data may have a CV of 20% or more."], ["Can I use RSD when the mean is zero or negative?", "No. The mean must be positive and not near zero, otherwise the ratio is meaningless or extreme."]]
related: ["what-does-standard-deviation-mean", "how-to-find-standard-deviation", "standard-error-vs-standard-deviation", "sample-vs-population-standard-deviation"]
---

## Definition

The **relative standard deviation (RSD)** is the standard deviation expressed as a percentage of the mean:

**RSD = (s ÷ x̄) × 100%**

It is identical to the **coefficient of variation (CV)**. Because it is a ratio, it has no units, so you can compare the variability of data measured in different units or on different scales.

## Worked example

For the data **4, 8, 6, 5, 3** the mean is 5.2 and the sample standard deviation is 1.9235.

RSD = 1.9235 ÷ 5.2 × 100 = **36.99%**.

## Why not just compare standard deviations?

Suppose two tools make parts:

| Product | Mean | SD | RSD |
| --- | --- | --- | --- |
| Bolts (mm) | 50 | 1.0 | 2% |
| Rivets (mm) | 5 | 0.5 | 10% |

Bolts have the larger standard deviation (1.0 against 0.5), but relative to their size they are far more consistent. The RSD shows rivets vary five times as much in proportion.

## How to interpret RSD

- **Low RSD:** values are tightly clustered relative to the mean.
- **High RSD:** values vary a lot relative to the mean.
- A common rule in analytical chemistry is that replicate measurements should have an RSD under 5%, though acceptable limits depend on the method.

## Limitations

- It needs a mean that is positive and not close to zero.
- It only makes sense for ratio-scale data, where zero means "none" (mass, length, cost), not for temperature in °C.
- It is sensitive to outliers because both the mean and SD are.

## Sample or population?

Use the sample standard deviation if your data is a sample, and the population version if it is the whole group. State which you used.

## Related ideas

Standard deviation is the base measure. See [what standard deviation means](/guides/what-does-standard-deviation-mean/). To describe the precision of the mean use the [standard error](/guides/standard-error-vs-standard-deviation/).

The [standard deviation calculator](/standard-deviation/standard-deviation-calculator/) shows the coefficient of variation next to the mean and variance.
