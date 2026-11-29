---
title: "Standard Deviation Table Method: How to Get It in a Table"
description: "Use a simple three-column table to find standard deviation: value, deviation and squared deviation. Full worked example."
silo: "standard-deviation"
pubDate: "2026-11-29T14:00:00+05:00"
motif: "bell"
kicker: "Standard Deviation"
tool: "standard-deviation-calculator"
answer: "To find standard deviation in a table, list the values, add a column for each value minus the mean and a column for that difference squared. Total the last column, divide by n − 1 or n, and take the square root. For 4, 8, 6, 5, 3 the sample standard deviation is 1.9235."
info: {"kind": "steps", "title": "The table method", "steps": ["Write the values in column 1 and find their mean.", "Column 2: value − mean. Column 3: that difference squared.", "Add column 3, divide by n − 1 (or n), then square root."]}
faqs: [["Why do the deviations in column 2 add to zero?", "Because the mean is the balance point of the data. Distances above it exactly cancel distances below it, which is a useful check on your arithmetic."], ["Can I use a table for a frequency distribution?", "Yes. Add a frequency column and multiply each squared deviation by its frequency before totalling."], ["Is the table method different from the formula?", "No. It is the same formula laid out in columns so each step is easy to check."]]
related: ["how-to-find-standard-deviation", "sample-vs-population-standard-deviation", "standard-deviation-on-ti-84", "standard-deviation-in-excel"]
---

## Why use a table?

The standard deviation formula has several stages. A table keeps each stage in its own column, so you can check as you go instead of juggling numbers in your head. It is also the layout most exam mark schemes expect.

## Set up the table

For the data **4, 8, 6, 5, 3** the mean is 26 ÷ 5 = **5.2**. Build three columns and fill them in:

| x | x − mean | (x − mean)² |
| --- | --- | --- |
| 4 | -1.2 | 1.44 |
| 8 | 2.8 | 7.84 |
| 6 | 0.8 | 0.64 |
| 5 | -0.2 | 0.04 |
| 3 | -2.2 | 4.84 |
| **Total** | 0 | **14.8** |

**Check:** the middle column adds to 0. If it does not, recheck your mean or your subtractions.

## Finish the calculation

- Sum of squares = **14.8**.
- **Sample:** variance = 14.8 ÷ 4 = 3.7; s = **1.9235**.
- **Population:** variance = 14.8 ÷ 5 = 2.96; σ = **1.7205**.

## Table for a frequency distribution

When values repeat, add a frequency column f. For the data 2 (×1), 4 (×3) and 6 (×1), the mean is (2 + 12 + 6) ÷ 5 = 4.

| x | f | x − mean | (x − mean)² | f × (x − mean)² |
| --- | --- | --- | --- | --- |
| 2 | 1 | −2 | 4 | 4 |
| 4 | 3 | 0 | 0 | 0 |
| 6 | 1 | 2 | 4 | 4 |

The total of the last column is 8, so the population variance is 8 ÷ 5 = 1.6 and σ = **1.2649**.

## A shortcut version

You can also use Σx² and Σx: variance = [Σx² − (Σx)² ÷ n] ÷ (n − 1). It needs fewer columns but is easier to get wrong, because rounding errors grow when Σx² is large. The deviation table is safer.

## Tips

- Keep at least four decimal places in column 2 until the end.
- Make sure the number of rows equals n before dividing.
- Compare your final answer with the [standard deviation calculator](/standard-deviation/standard-deviation-calculator/).
