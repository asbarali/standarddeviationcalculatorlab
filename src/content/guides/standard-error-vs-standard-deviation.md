---
title: "Standard Error vs Standard Deviation: What Is the Difference?"
description: "Standard error vs standard deviation: SD describes the spread of data, SE describes the uncertainty of the mean. Formula and example."
silo: "advanced"
pubDate: "2026-12-07T18:10:00+05:00"
motif: "scale"
kicker: "Advanced"
tool: "standard-error-calculator"
answer: "Standard deviation measures how spread out individual values are. Standard error of the mean measures how precisely the sample mean estimates the true mean, and equals the standard deviation divided by the square root of the sample size. With s = 1.9235 and n = 5, SE = 0.8602."
info: {"kind": "formula", "title": "Standard error of the mean", "formula": "SE = s ÷ √n", "parts": [["s", "sample standard deviation"], ["n", "sample size"], ["SE", "precision of the sample mean"]]}
faqs: [["What is the difference between standard error and standard deviation?", "Standard deviation describes variation among individual observations. Standard error describes how much the sample mean would vary across repeated samples."], ["Does standard error decrease with sample size?", "Yes. SE shrinks in proportion to 1 ÷ √n, so quadrupling the sample halves the standard error. The standard deviation does not systematically change."], ["Which should I report in a paper?", "Report the standard deviation to describe the sample, and the standard error or a confidence interval to describe the precision of the estimated mean."]]
related: ["sample-vs-population-standard-deviation", "how-to-find-standard-deviation", "relative-standard-deviation-coefficient-of-variation", "what-does-standard-deviation-mean"]
---

## One sentence each

- **Standard deviation (SD):** how far individual values typically are from the mean.
- **Standard error (SE):** how far the sample mean is likely to be from the true population mean.

## The formula

**SE = s ÷ √n**

You first need the sample standard deviation s, then divide by the square root of the sample size.

## Worked example

For the data 4, 8, 6, 5, 3 the sample standard deviation is s = 1.9235 and n = 5.

SE = 1.9235 ÷ √5 = 1.9235 ÷ 2.2361 = **0.8602**.

## What happens as the sample grows

Keep s at 1.9235 and change only n:

| n | Standard error |
| --- | --- |
| 5 | 0.8602 |
| 20 | 0.4301 |
| 80 | 0.2151 |
| 500 | 0.086 |

The standard error keeps shrinking as you collect more data, because a bigger sample pins the mean down more tightly. The standard deviation of the data stays about the same, because the individuals do not become less varied.

## A rough confidence interval

An approximate 95% confidence interval for the mean is **mean ± 1.96 × SE** for reasonably large samples. With a mean of 5.2 and SE of 0.86 the rough interval is 5.2 ± 1.69, but for n as small as 5 you would use a t-multiplier of 2.776 rather than 1.96, which widens it to about 5.2 ± 2.39.

## Which to use when

| Goal | Use |
| --- | --- |
| Describing the spread of the data | Standard deviation |
| Showing the precision of an average | Standard error |
| Comparing groups with a test | Standard error (inside the test) |
| Error bars on a chart | State which one you used |

## Common mistake

Using SE as if it described the spread of the data. A small standard error does not mean the individuals are similar. It means the mean is well estimated.

Calculate it with the [standard error calculator](/advanced/standard-error-calculator/), starting from raw data or from s and n.
