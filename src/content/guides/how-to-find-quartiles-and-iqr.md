---
title: "How to Find Quartiles and the Interquartile Range (IQR)"
description: "Find Q1, Q3 and the interquartile range by hand with odd and even data sets, plus why different tools give different quartiles."
silo: "spread"
pubDate: "2026-12-05T17:06:00+05:00"
motif: "box"
kicker: "Spread"
tool: "interquartile-range-calculator"
answer: "To find the IQR, sort the data, split it into a lower and upper half at the median, then find Q1 (the median of the lower half) and Q3 (the median of the upper half). IQR = Q3 − Q1. For 1, 3, 4, 6, 7, 9, 12, Q1 = 3, Q3 = 9 and the IQR is 6."
info: {"kind": "steps", "title": "Quartiles and IQR in 4 steps", "steps": ["Sort the data and find the median (Q2).", "Split the data into lower and upper halves.", "Q1 = median of lower half, Q3 = median of upper half.", "IQR = Q3 − Q1."]}
faqs: [["What is the interquartile range?", "The IQR is Q3 minus Q1. It measures the spread of the middle 50% of the data."], ["Should the median be included in the halves?", "With the common median-of-halves method, leave the median out of both halves when n is odd. Some software includes it, which can change Q1 and Q3."], ["Why does Excel give different quartiles?", "Excel's QUARTILE.INC interpolates between values, so for some data sets it differs from the median-of-halves method taught in textbooks."]]
related: ["outliers-and-the-1-5-iqr-rule", "range-vs-iqr-vs-standard-deviation", "what-is-the-median", "range-of-a-data-set"]
---

## What quartiles are

Quartiles cut sorted data into four parts with the same number of values:

- **Q1** (first quartile): 25% of values lie below it.
- **Q2**: the median, 50% below.
- **Q3** (third quartile): 75% of values lie below it.

The **interquartile range (IQR)** is Q3 − Q1, the spread of the middle half of the data.

## Odd number of values: 1, 3, 4, 6, 7, 9, 12

1. The data is sorted. The median (4th of 7) is **6**.
2. Leave the median out. Lower half: **1, 3, 4**. Upper half: **7, 9, 12**.
3. Q1 = median of the lower half = **3**. Q3 = median of the upper half = **9**.
4. IQR = 9 − 3 = **6**.

## Even number of values: 4, 8, 6, 5, 3, 7

1. Sorted: **3, 4, 5, 6, 7, 8**. The median is (5 + 6) ÷ 2 = **5.5**.
2. Split exactly in half. Lower: **3, 4, 5**. Upper: **6, 7, 8**.
3. Q1 = **4**, Q3 = **7**.
4. IQR = 7 − 4 = **3**.

## The five-number summary

Minimum, Q1, median, Q3 and maximum together form the five-number summary used to draw a box plot. For 1, 3, 4, 6, 7, 9, 12 it is **1, 3, 6, 9, 12**.

## Why different tools disagree

There is no single agreed definition of a quartile. Excel's QUARTILE.INC gives Q1 = 3.5 and Q3 = 8 for 1, 3, 4, 6, 7, 9, 12, so an IQR of 4.5 instead of 6. Both are valid, so always state the method. The calculators on this site use the median-of-halves method described above.

## What the IQR is used for

- Describing spread without letting extreme values interfere.
- Finding outliers with the 1.5 × IQR rule. See [outliers and the 1.5 IQR rule](/guides/outliers-and-the-1-5-iqr-rule/).
- Comparing the spread of two groups using box plots.

Try your own data in the [interquartile range calculator](/spread/interquartile-range-calculator/), which draws the box plot for you.
