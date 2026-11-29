---
title: "Median Formula: Odd, Even and Grouped Data Explained"
description: "The median formula and notation: position formulas for odd and even n, a worked formula example and the grouped-data median formula."
silo: "averages"
pubDate: "2026-12-01T19:17:00+05:00"
motif: "dots"
kicker: "Averages"
tool: "median-calculator"
answer: "For an odd n the median is the value in position (n + 1) ÷ 2. For an even n it is the average of the values in positions n ÷ 2 and (n ÷ 2) + 1. In the sorted list 3, 5, 7, 9, 12 there are 5 values, so the median is the 3rd, which is 7."
info: {"kind": "formula", "title": "Median position formulas", "formula": "Odd: (n + 1) ÷ 2   Even: avg of n ÷ 2 and n ÷ 2 + 1", "parts": [["n", "number of values (sorted)"], ["Odd n", "one middle value"], ["Even n", "average two middle values"]]}
faqs: [["What is the formula for the median?", "Sort the data. If n is odd, the median is the value at position (n + 1) ÷ 2. If n is even, it is the mean of the values at positions n ÷ 2 and n ÷ 2 + 1."], ["Does the median formula give the value or the position?", "The formulas give the position in the sorted list. You then read the value at that position."], ["How do I find the median of grouped data?", "Use median = L + [(n ÷ 2 − F) ÷ f] × w, where L is the lower boundary of the median class, F the cumulative frequency before it, f its frequency and w its class width."]]
related: ["how-to-find-the-median", "what-is-the-median", "mean-formula", "mean-vs-median-vs-mode"]
---

## Always sort first

Both formulas give a **position** in the ordered list, so sort the data from smallest to largest before using them.

## Odd n

Median position = **(n + 1) ÷ 2**.

For **3, 5, 7, 9, 12**, n = 5, so the position is (5 + 1) ÷ 2 = 3. The 3rd value is **7**.

## Even n

Median = average of the values in positions **n ÷ 2** and **n ÷ 2 + 1**.

For **2, 4, 6, 8, 10, 12**, n = 6. The positions are 3 and 4, holding 6 and 8, so the median is (6 + 8) ÷ 2 = **7**.

## Quick position table

| n | Median position |
| --- | --- |
| 5 | 3rd |
| 6 | 3rd and 4th |
| 9 | 5th |
| 10 | 5th and 6th |
| 101 | 51st |

## Median of grouped data

For a frequency table with classes, use:

**Median = L + [(n ÷ 2 − F) ÷ f] × w**

where L is the lower boundary of the median class, F is the cumulative frequency before that class, f is the frequency of the median class and w is its width.

**Example.** Classes 0–10 (f = 4), 10–20 (f = 9), 20–30 (f = 7), so n = 20 and n ÷ 2 = 10. The cumulative frequency reaches 13 in the class 10–20, so L = 10, F = 4, f = 9 and w = 10:

Median = 10 + [(10 − 4) ÷ 9] × 10 = 10 + 6.67 = **16.67**.

## Common errors

- Forgetting to sort.
- Reading the position number as the median value.
- Using (n + 1) ÷ 2 when n is even without averaging the two neighbouring values.

Learn the full routine in [how to find the median](/guides/how-to-find-the-median/) and confirm with the [median calculator](/averages/median-calculator/).
