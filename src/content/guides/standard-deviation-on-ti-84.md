---
title: "How to Find Standard Deviation on a TI-84 (1-Var Stats)"
description: "Step-by-step keystrokes to find standard deviation on a TI-84 Plus using 1-Var Stats, and which of Sx and σx to read."
silo: "standard-deviation"
pubDate: "2026-12-03T22:18:00+05:00"
motif: "bell"
kicker: "Standard Deviation"
tool: "standard-deviation-calculator"
answer: "On a TI-84, press STAT, choose 1:Edit and type your data into L1. Then press STAT, arrow right to CALC, choose 1:1-Var Stats and press Calculate. Read Sx for the sample standard deviation and σx for the population value. For 4, 8, 6, 5, 3 they are 1.9235 and 1.7205."
info: {"kind": "steps", "title": "Standard deviation on a TI-84", "steps": ["STAT, 1:Edit: type the data into list L1.", "STAT, arrow to CALC, 1:1-Var Stats, press ENTER.", "Choose List: L1, then Calculate.", "Read Sx (sample) or σx (population)."]}
faqs: [["Which is the standard deviation on a TI-84, Sx or σx?", "Sx is the sample standard deviation (divides by n − 1). σx is the population standard deviation (divides by n). Use Sx unless your data is the whole population."], ["How do I clear old data from L1?", "Press STAT, choose 4:ClrList, press 2nd then 1 for L1 and press ENTER. Or highlight the list name L1 at the top and press CLEAR then ENTER."], ["Why can't I see Sx and σx?", "The results scroll. Press the down arrow to see the rest of the 1-Var Stats output."]]
related: ["standard-deviation-on-a-calculator", "sample-vs-population-standard-deviation", "how-to-find-standard-deviation", "standard-deviation-in-excel"]
---

## Before you start

Clear old data from list L1 so earlier numbers do not mix with yours. Press **STAT**, choose **4:ClrList**, press **2nd** then **1** (that types L1) and press **ENTER**.

## Step 1: enter the data

1. Press **STAT** and choose **1:Edit**.
2. Under **L1**, type each value and press **ENTER**. For this guide use **4, 8, 6, 5, 3**.

## Step 2: run 1-Var Stats

1. Press **STAT**, then arrow right to the **CALC** menu.
2. Choose **1:1-Var Stats** and press **ENTER**.
3. On the TI-84 Plus CE, set **List** to L1 and leave FreqList blank, then choose **Calculate**.

## Step 3: read the results

The calculator shows a list of statistics. For our data:

| Display | Value |
| --- | --- |
| x̄ | 5.2 |
| Σx | 26 |
| Σx² | 150 |
| Sx | 1.9235 |
| σx | 1.7205 |
| n | 5 |
| minX | 3 |
| Q1 | 3.5 |
| Med | 5 |
| Q3 | 7 |
| maxX | 8 |

- **Sx = 1.9235** is the sample standard deviation.
- **σx = 1.7205** is the population standard deviation.

Press the down arrow to scroll to the rows below x̄ if they are off-screen.

## Which one to use

Use **Sx** when your data is a sample, which is the usual case in homework and research. Use **σx** only when the data is the entire population. See [sample vs population standard deviation](/guides/sample-vs-population-standard-deviation/).

## If the data has frequencies

Put the values in L1 and their frequencies in L2. In 1-Var Stats set **FreqList** to L2.

## Common problems

- **ERR: DIM MISMATCH:** your value list and frequency list have different lengths.
- **Strange results:** old numbers remain in L1. Clear the list and re-enter.
- **Different model:** key names vary slightly between TI-83, TI-84 and TI-Nspire, but the 1-Var Stats idea is the same. Check your manual.

Verify the answer with the [standard deviation calculator](/standard-deviation/standard-deviation-calculator/).
