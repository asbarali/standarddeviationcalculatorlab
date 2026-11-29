---
title: "Outliers and the 1.5 IQR Rule: How to Find Outliers"
description: "Learn how to find outliers with the 1.5 × IQR rule: quartiles, fences, a worked example and what to do with an outlier."
silo: "spread"
pubDate: "2026-12-06T11:32:00+05:00"
motif: "box"
kicker: "Spread"
tool: "outlier-calculator"
answer: "Under the 1.5 IQR rule, a value is an outlier if it is below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR. For 2, 3, 4, 5, 6, 7, 50, Q1 = 3, Q3 = 7 and IQR = 4, so the fences are -3 and 13, and 50 is an outlier."
info: {"kind": "formula", "title": "The 1.5 IQR rule", "formula": "Fences: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR", "parts": [["Q1, Q3", "first and third quartiles"], ["IQR", "Q3 − Q1"], ["Outlier", "any value beyond a fence"]]}
faqs: [["What is an outlier?", "A value that lies unusually far from the rest of the data. The 1.5 IQR rule is one way to define \"unusually far\"."], ["Should I remove outliers?", "Not automatically. First check whether it is an error. If it is a genuine observation, keep it or analyse the data with and without it."], ["What is the difference between a mild and an extreme outlier?", "Some texts call values beyond 1.5 × IQR mild outliers and beyond 3 × IQR extreme outliers."]]
related: ["how-to-find-quartiles-and-iqr", "range-vs-iqr-vs-standard-deviation", "two-standard-deviations-empirical-rule", "what-is-the-median"]
---

## The rule

1. Find Q1 and Q3 and compute **IQR = Q3 − Q1**.
2. **Lower fence = Q1 − 1.5 × IQR.**
3. **Upper fence = Q3 + 1.5 × IQR.**
4. Any value below the lower fence or above the upper fence is an **outlier**.

## Worked example: 2, 3, 4, 5, 6, 7, 50

- Median = 5. Lower half: 2, 3, 4. Upper half: 6, 7, 50.
- Q1 = **3**, Q3 = **7**, so IQR = **4**.
- 1.5 × IQR = 6.
- Lower fence = 3 − 6 = **-3**.
- Upper fence = 7 + 6 = **13**.

No value is below -3, but **50 is above 13**, so 50 is an outlier. Every other value is inside the fences.

## Why 1.5?

The factor 1.5 was chosen by the statistician John Tukey as a practical cut-off. For a normal distribution it flags roughly 0.7% of values, which is rare enough to deserve a look without being too sensitive.

## What an outlier does to your statistics

| Measure | With 50 | Without 50 |
| --- | --- | --- |
| Mean | 11 | 4.5 |
| Median | 5 | 4.5 |
| Range | 48 | 5 |
| Sample SD | 17.282 | 1.8708 |

The mean and standard deviation change dramatically. The median barely moves. This is why the IQR and median are called robust.

## What to do with an outlier

1. **Check for a mistake**, such as a typing error or a wrong unit.
2. **Understand the cause.** It might be a real but rare event.
3. **Decide and document.** Remove it only with a good reason, or report results with and without it.

## Another way: z-scores

Some analysts flag values more than 3 standard deviations from the mean. That method assumes a bell-shaped distribution and is itself distorted by the outlier, so the IQR rule is usually more reliable for small samples.

Test your own data with the [outlier calculator](/spread/outlier-calculator/).
