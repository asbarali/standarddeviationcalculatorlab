---
title: "Range vs IQR vs Standard Deviation: Which Measure of Spread?"
description: "Range, interquartile range and standard deviation compared: what each measures, how outliers affect them and which to choose."
silo: "spread"
pubDate: "2026-12-06T17:35:00+05:00"
motif: "box"
kicker: "Spread"
tool: "standard-deviation-calculator"
answer: "The range uses only the highest and lowest values, the IQR covers the middle 50% of the data and the standard deviation uses every value. Use the IQR with the median for skewed data or outliers, and the standard deviation with the mean for symmetric data."
info: {"kind": "compare", "title": "Three measures of spread", "left": {"title": "Range and IQR", "points": ["Range: max − min", "IQR: Q3 − Q1 (middle 50%)", "Easy to find by hand", "IQR ignores outliers", "Pair with the median"]}, "right": {"title": "Standard deviation", "points": ["Uses every value", "Typical distance from mean", "Sensitive to outliers", "Needed for z-scores", "Pair with the mean"]}}
faqs: [["Which measure of spread is best?", "There is no single best. The standard deviation suits symmetric data, while the IQR suits skewed data and data with outliers."], ["Which is most affected by outliers?", "The range, then the standard deviation. The IQR is hardly affected."], ["Should I report the mean with the IQR?", "Usually not. Pair the mean with the standard deviation and the median with the IQR so the centre and the spread tell the same story."]]
related: ["how-to-find-the-range", "how-to-find-quartiles-and-iqr", "how-to-find-standard-deviation", "mean-absolute-deviation-vs-standard-deviation"]
---

## What each one measures

| Measure | Idea | Uses | Outlier sensitivity |
| --- | --- | --- | --- |
| Range | Maximum − minimum | 2 values | Very high |
| IQR | Q3 − Q1 | Middle 50% | Very low |
| Standard deviation | Typical distance from the mean | All values | High |

## The same data with and without an outlier

Compare **2, 3, 4, 5, 6, 7, 50** with **2, 3, 4, 5, 6, 7**:

| Measure | With 50 | Without 50 |
| --- | --- | --- |
| Range | 48 | 5 |
| IQR | 4 | 3 |
| Sample SD | 17.282 | 1.8708 |

Removing the single value 50 shrinks the range from 48 to 5 and the standard deviation from 17.282 to 1.8708. The IQR moves from 4 to 3 only, because Q1 and Q3 sit in the middle of the data.

## How to choose

- **Symmetric data, no outliers:** mean and standard deviation. They support z-scores and the empirical rule.
- **Skewed data or outliers:** median and IQR.
- **A quick look at the extremes:** the range, as a sanity check.

## Other pairs to know

- Variance is the SD squared and is used in formulas.
- Mean absolute deviation is an easier-to-explain alternative. See [mean absolute deviation vs standard deviation](/guides/mean-absolute-deviation-vs-standard-deviation/).
- The coefficient of variation compares spread across different scales.

## Reporting spread

State the measure and the centre together, for example "median 5, IQR 4" or "mean 11, SD 16.7". Using matching pairs keeps your summary consistent.

Calculate each one with the [range calculator](/spread/range-calculator/), the [IQR calculator](/spread/interquartile-range-calculator/) and the [standard deviation calculator](/standard-deviation/standard-deviation-calculator/).
