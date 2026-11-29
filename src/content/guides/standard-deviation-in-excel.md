---
title: "Standard Deviation in Excel: STDEV.S vs STDEV.P"
description: "Which standard deviation function to use in Excel: STDEV.S for samples, STDEV.P for populations, plus the older functions and STDEVA."
silo: "standard-deviation"
pubDate: "2026-12-09T17:44:00+05:00"
motif: "bell"
kicker: "Standard Deviation"
tool: "standard-deviation-calculator"
answer: "Use STDEV.S in Excel when your data is a sample and STDEV.P when it is the whole population. For the values 4, 8, 6, 5 and 3 in A1:A5, =STDEV.S(A1:A5) returns 1.9235 and =STDEV.P(A1:A5) returns 1.7205. The older STDEV and STDEVP still work for compatibility."
info: {"kind": "steps", "title": "Standard deviation in Excel", "steps": ["Enter your numbers in a column, for example A1:A5.", "Pick STDEV.S (sample) or STDEV.P (population).", "Type =STDEV.S(A1:A5) in an empty cell and press Enter."]}
faqs: [["Which standard deviation function should I use in Excel?", "Use STDEV.S for a sample, which is the usual case, and STDEV.P when your data is the entire population."], ["What is the difference between STDEV and STDEV.S?", "They give the same result. STDEV is the older compatibility function, and STDEV.S replaced it in Excel 2010 with a clearer name."], ["What are STDEVA and STDEVPA?", "They work like STDEV.S and STDEV.P but treat text as 0 and TRUE and FALSE as 1 and 0 instead of ignoring them."]]
related: ["sample-vs-population-standard-deviation", "standard-deviation-on-ti-84", "standard-deviation-table-method", "how-to-find-standard-deviation"]
---

## Which function?

| Function | What it calculates | Use for |
| --- | --- | --- |
| STDEV.S | Sample standard deviation (n − 1) | Most data sets |
| STDEV.P | Population standard deviation (n) | Complete populations |
| STDEV | Old name for STDEV.S | Older workbooks |
| STDEVP | Old name for STDEV.P | Older workbooks |
| STDEVA / STDEVPA | Count text as 0 and TRUE/FALSE as 1/0 | Mixed ranges |

If you are unsure, choose **STDEV.S**.

## Step by step

1. Type the numbers **4, 8, 6, 5, 3** into cells A1 to A5.
2. Click an empty cell such as C1.
3. Type **=STDEV.S(A1:A5)** and press Enter. The result is **1.9235**.
4. For the population value type **=STDEV.P(A1:A5)**, which returns **1.7205**.

You can also add the range with the mouse after typing the opening bracket, and you can include several ranges, for example =STDEV.S(A1:A5, C1:C5).

## Related functions

- **=AVERAGE(A1:A5)** gives the mean, 5.2.
- **=VAR.S(A1:A5)** and **=VAR.P(A1:A5)** give the variance (3.7 and 2.96).
- **=MEDIAN(A1:A5)** gives the median, 5.
- **=QUARTILE.INC** and **=QUARTILE.EXC** give quartiles, but see below.

## What Excel ignores

STDEV.S and STDEV.P ignore text, empty cells and logical values in a range. If your numbers were pasted as text, nothing is counted, and you will see **#DIV/0!**. Convert them to numbers first.

## Excel's quartiles may not match your textbook

Excel's QUARTILE.INC interpolates between values, so for 1, 3, 4, 6, 7, 9, 12 it returns Q1 = 3.5 and Q3 = 8, while the median-of-halves method gives 3 and 9. Standard deviation does not have this ambiguity.

## Google Sheets

The same names work: STDEV.S, STDEV.P, VAR.S and so on.

## Check the result

Make sure Excel's n matches your count by using =COUNT(A1:A5), then compare with the [standard deviation calculator](/standard-deviation/standard-deviation-calculator/). If you want to see the working, follow [how to find standard deviation](/guides/how-to-find-standard-deviation/).
