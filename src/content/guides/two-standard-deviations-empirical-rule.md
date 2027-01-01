---
title: "2 Standard Deviations from the Mean (68-95-99.7 Rule)"
description: "What do 2 standard deviations mean? Learn the 68-95-99.7 empirical rule, how to find the range two SDs from the mean and worked examples."
silo: "standard-deviation"
pubDate: "2026-12-03T11:06:00+05:00"
motif: "bell"
kicker: "Standard Deviation"
tool: "standard-deviation-calculator"
answer: "In a bell-shaped (normal) distribution about 95% of values lie within 2 standard deviations of the mean. The empirical rule says 68% fall within 1 SD, 95% within 2 SD and 99.7% within 3 SD. With a mean of 100 and an SD of 15, 95% of values lie between 70 and 130."
info: {"kind": "facts", "title": "The empirical rule (68-95-99.7)", "facts": [["68%", "within 1 SD of the mean"], ["95%", "within 2 SD of the mean"], ["99.7%", "within 3 SD of the mean"]]}
faqs: [["What does 2 standard deviations from the mean mean?", "It means a distance of two standard deviations either side of the mean. In normal data, about 95% of values fall inside that range."], ["Is a value 2 standard deviations above the mean unusual?", "Fairly. Only about 2.5% of values in a normal distribution lie more than 2 SD above the mean, so it is uncommon but not extreme."], ["Does the empirical rule work for all data?", "No. It is accurate for bell-shaped data. For other shapes use Chebyshev's rule, which guarantees at least 75% within 2 SD."]]
related: ["what-does-standard-deviation-mean", "how-to-find-standard-deviation", "outliers-and-the-1-5-iqr-rule", "relative-standard-deviation-coefficient-of-variation"]
---

## The empirical rule

For data that follows a bell curve (a normal distribution):

| Range | Share of values |
| --- | --- |
| Mean ± 1 SD | about 68% |
| Mean ± 2 SD | about 95% |
| Mean ± 3 SD | about 99.7% |

This is often called the **68-95-99.7 rule**. It lets you judge how typical or unusual a value is straight from the mean and standard deviation.

## Example: IQ scores

IQ tests are designed to have a mean of 100 and a standard deviation of 15.

| Distance | Range | Share of people |
| --- | --- | --- |
| 1 SD | 85 to 115 | 68% |
| 2 SD | 70 to 130 | 95% |
| 3 SD | 55 to 145 | 99.7% |

A score of 130 is exactly 2 standard deviations above the mean. Because 95% of people lie within 2 SD, the remaining 5% are split between the two tails, which puts about 2.5% of people above 130.

## How to calculate mean ± 2 SD

1. Find the mean and the standard deviation.
2. Multiply the SD by 2.
3. Subtract it from the mean for the lower limit and add it for the upper limit.

**Example:** mean 50, SD 4. Two SDs = 8, so the range is 50 − 8 = **42** to 50 + 8 = **58**.

## Counting standard deviations (z-scores)

The number of standard deviations a value sits from the mean is its z-score: z = (x − mean) ÷ SD. For x = 62 with mean 50 and SD 4, z = 12 ÷ 4 = **3**, so the value is 3 SD above the mean, which is rare.

## What if my data is not bell-shaped?

Chebyshev's rule gives a guarantee that works for any distribution: at least 75% of values lie within 2 SD of the mean and at least 89% within 3 SD. The figures are lower than the empirical rule because they cannot assume a bell shape.

## Using this to spot outliers

Values beyond 2 or 3 standard deviations are candidates for outliers. See [outliers and the 1.5 IQR rule](/guides/outliers-and-the-1-5-iqr-rule/) for another method.

Find your own mean and SD with the [standard deviation calculator](/standard-deviation/standard-deviation-calculator/), which draws the bell curve with the 1, 2 and 3 SD bands.
