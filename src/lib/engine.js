// Calculation engine. Every tool returns { ok, error?, answer, summary, steps[], extra[], visual }.
// Runs at build time (default worked example in the HTML) and in the browser (live calculator).
import { sum, mean, sortNum, medianSorted, nf, d4, parseData, quartiles, modesOf, sumSq, sampleSd, popSd } from './math.js';
import * as V from './visuals.js';

const bad = (error) => ({ ok: false, error });
const b = (s) => `<strong>${s}</strong>`;
const listText = (a, max = 14) => (a.length <= max ? a.map((x) => nf(x)).join(', ') : `${a.slice(0, max).map((x) => nf(x)).join(', ')}, … (${a.length} values)`);
const parse = (raw, o) => { try { return { v: parseData(raw, o) }; } catch (e) { return { e: e.message }; } };
const num = (raw, name, { min = -Infinity, positive = false, int = false } = {}) => {
  const s = String(raw ?? '').trim().replace(/−/g, '-');
  if (!s || !/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) throw new Error(`Enter a number for ${name}.`);
  const v = Number(s);
  if (positive && v <= 0) throw new Error(`${name} must be greater than zero.`);
  if (int && !Number.isInteger(v)) throw new Error(`${name} must be a whole number.`);
  if (v < min) throw new Error(`${name} must be at least ${min}.`);
  return v;
};

/** Table of deviations (kept short: up to 12 rows). */
function devTable(a, mu, cols = 'sq') {
  const shown = a.slice(0, 12);
  const head = cols === 'abs' ? '<th>x</th><th>x − mean</th><th>|x − mean|</th>' : '<th>x</th><th>x − mean</th><th>(x − mean)²</th>';
  const rows = shown.map((x) => `<tr><td>${nf(x)}</td><td>${nf(x - mu, 4)}</td><td>${nf(cols === 'abs' ? Math.abs(x - mu) : (x - mu) ** 2, 4)}</td></tr>`).join('');
  const more = a.length > 12 ? `<tr><td colspan="3">… ${a.length - 12} more rows</td></tr>` : '';
  return `<table class="mini"><thead><tr>${head}</tr></thead><tbody>${rows}${more}</tbody></table>`;
}

// ------------------------------------------------------------------ standard deviation
export function sdTool({ data, type = 'sample' }) {
  const p = parse(data, { min: type === 'population' ? 1 : 2 });
  if (p.e) return bad(p.e);
  const a = p.v, n = a.length, mu = mean(a), ss = sumSq(a, mu);
  const pop = type === 'population';
  const div = pop ? n : n - 1;
  const variance = ss / div, sd = Math.sqrt(variance);
  const other = pop ? (n > 1 ? sampleSd(a) : NaN) : popSd(a);
  const steps = [
    `Count the values: n = ${b(n)}. The data are ${listText(a)}.`,
    `Find the mean: add the values (${nf(sum(a))}) and divide by ${n}. Mean = ${b(nf(mu, 6))}.`,
    `Subtract the mean from each value and square the result:${devTable(a, mu)}`,
    `Add the squared differences: sum of squares = ${b(nf(ss, 6))}.`,
    `Divide by ${pop ? `n = ${n} (population)` : `n − 1 = ${div} (sample)`}: variance = ${nf(ss, 6)} ÷ ${div} = ${b(nf(variance, 6))}.`,
    `Take the square root of the variance: ${pop ? 'σ' : 's'} = √${nf(variance, 6)} = ${b(d4(sd))}.`,
  ];
  const visual = V.dotStrip(a, { marks: [{ v: mu, label: 'Mean' }], band: [mu - sd, mu + sd, `mean ± 1 ${pop ? 'σ' : 's'}`], title: `Your ${n} values with the mean and one standard deviation either side` }) + (n >= 3 && sd > 0 ? V.bellCurve(mu, sd, 'Rule of thumb for bell-shaped data: 68%, 95%, 99.7%') : '');
  const symbol = pop ? 'σ' : 's';
  return {
    ok: true,
    answer: `${pop ? 'Population' : 'Sample'} standard deviation (${symbol}) = ${b(d4(sd))}`,
    summary: `${pop ? 'Population' : 'Sample'} standard deviation = ${d4(sd)} (mean ${nf(mu, 4)}, variance ${nf(variance, 4)}, n = ${n})`,
    steps,
    extra: [`Mean: ${b(nf(mu, 4))}`, `Variance: ${b(nf(variance, 4))}`, `Count (n): ${b(n)}`, `${pop ? 'Sample' : 'Population'} SD: ${b(Number.isFinite(other) ? d4(other) : 'n/a')}`, `Coefficient of variation: ${b(mu !== 0 ? d4(Math.abs(sd / mu) * 100) + '%' : 'n/a')}`],
    visual,
  };
}
export const popSdTool = ({ data }) => sdTool({ data, type: 'population' });

// ------------------------------------------------------------------ mean / median / mode / range
function core(a) {
  const s = sortNum(a), n = a.length;
  const { modes, none } = modesOf(a);
  return { s, n, total: sum(a), mu: mean(a), med: medianSorted(s), modes, none, min: s[0], max: s[n - 1], range: s[n - 1] - s[0] };
}
const modeText = (c) => (c.none ? 'no mode (every value appears once)' : c.modes.map((m) => nf(m)).join(', '));
const medianSteps = (c) => [
  `Put the values in order: ${listText(c.s)}.`,
  c.n % 2 ? `There are ${c.n} values (an odd number), so the median is the middle one, number ${(c.n + 1) / 2}: ${b(nf(c.med))}.`
    : `There are ${c.n} values (an even number), so average the two middle ones, ${nf(c.s[c.n / 2 - 1])} and ${nf(c.s[c.n / 2])}: (${nf(c.s[c.n / 2 - 1])} + ${nf(c.s[c.n / 2])}) ÷ 2 = ${b(nf(c.med))}.`,
];

export function mmmrTool({ data }) {
  const p = parse(data, { min: 1 }); if (p.e) return bad(p.e);
  const c = core(p.v);
  const steps = [
    `Mean: add all ${c.n} values to get ${nf(c.total)}, then divide by ${c.n}: ${b(nf(c.mu, 4))}.`,
    ...medianSteps(c).map((s, i) => (i === 0 ? `Median: ${s[0].toLowerCase()}${s.slice(1)}` : s)),
    `Mode: the value that appears most often is ${b(modeText(c))}.`,
    `Range: largest minus smallest = ${nf(c.max)} − ${nf(c.min)} = ${b(nf(c.range))}.`,
  ];
  return {
    ok: true,
    answer: `Mean ${b(nf(c.mu, 4))} · Median ${b(nf(c.med))} · Mode ${b(modeText(c).replace(/ \(.*\)/, ''))} · Range ${b(nf(c.range))}`,
    summary: `Mean ${nf(c.mu, 4)}, median ${nf(c.med)}, mode ${modeText(c)}, range ${nf(c.range)} (n = ${c.n})`,
    steps, extra: [`Count: ${b(c.n)}`, `Sum: ${b(nf(c.total))}`, `Smallest: ${b(nf(c.min))}`, `Largest: ${b(nf(c.max))}`],
    visual: V.statCards([{ k: 'Mean', v: nf(c.mu, 4) }, { k: 'Median', v: nf(c.med) }, { k: 'Mode', v: c.none ? 'none' : c.modes.map((m) => nf(m)).join(', ') }, { k: 'Range', v: nf(c.range), hot: true }], 'The four numbers at a glance') +
      V.dotStrip(p.v, { marks: [{ v: c.mu, label: 'Mean' }, { v: c.med, label: 'Median', color: C().priMid, dark: C().priDark }], title: 'Where the mean and median sit among your values' }),
  };
}
const C = () => V.C;

export function meanTool({ data }) {
  const p = parse(data, { min: 1 }); if (p.e) return bad(p.e);
  const a = p.v, mu = mean(a);
  return {
    ok: true, answer: `Mean = ${b(nf(mu, 6))}`, summary: `Mean = ${nf(mu, 6)} (sum ${nf(sum(a))}, n = ${a.length})`,
    steps: [`Count the values: n = ${b(a.length)}.`, `Add them: ${a.length <= 14 ? a.map((x) => nf(x)).join(' + ') + ' = ' : ''}${b(nf(sum(a)))}.`, `Divide the sum by the count: ${nf(sum(a))} ÷ ${a.length} = ${b(nf(mu, 6))}.`],
    extra: [`Sum: ${b(nf(sum(a)))}`, `Count: ${b(a.length)}`, `Median: ${b(nf(medianSorted(sortNum(a))))}`],
    visual: V.dotStrip(a, { marks: [{ v: mu, label: 'Mean' }], title: 'The mean is the balance point of your data' }),
  };
}

export function medianTool({ data }) {
  const p = parse(data, { min: 1 }); if (p.e) return bad(p.e);
  const c = core(p.v);
  return {
    ok: true, answer: `Median = ${b(nf(c.med))}`, summary: `Median = ${nf(c.med)} (n = ${c.n})`,
    steps: medianSteps(c), extra: [`Count: ${b(c.n)}`, `Mean: ${b(nf(c.mu, 4))}`, `Lower half / upper half: ${b(Math.floor(c.n / 2))} values each side`],
    visual: V.dotStrip(p.v, { marks: [{ v: c.med, label: 'Median' }], title: 'Half of the values sit on each side of the median' }),
  };
}

export function modeTool({ data }) {
  const p = parse(data, { min: 1 }); if (p.e) return bad(p.e);
  const a = p.v, m = modesOf(a);
  const freq = new Map(); a.forEach((x) => freq.set(nf(x, 9), (freq.get(nf(x, 9)) || 0) + 1));
  const rows = [...freq.entries()].sort((x, y) => y[1] - x[1] || Number(x[0]) - Number(y[0])).slice(0, 10);
  return {
    ok: true,
    answer: m.none ? `No mode: every value appears once` : `Mode = ${b(m.modes.map((x) => nf(x)).join(', '))}${m.modes.length > 1 ? ` (${m.modes.length} modes)` : ''}`,
    summary: m.none ? 'No mode (all values appear once)' : `Mode = ${m.modes.map((x) => nf(x)).join(', ')} (appears ${m.count} times)`,
    steps: [`Count how often each value appears (top results): ${rows.map(([v, c]) => `${v} ×${c}`).join(', ')}.`, m.none ? 'No value appears more than once, so there is no mode.' : `The highest count is ${m.count}, so the mode is ${b(m.modes.map((x) => nf(x)).join(' and '))}.`],
    extra: [`Count: ${b(a.length)}`, `Distinct values: ${b(freq.size)}`, `Highest frequency: ${b(m.count)}`],
    visual: V.barsWithMark(rows.map(([v, c]) => ({ label: v, value: c })), { v: m.count }, 'How often each value appears', 'Highest count'),
  };
}

export function rangeTool({ data }) {
  const p = parse(data, { min: 1 }); if (p.e) return bad(p.e);
  const c = core(p.v);
  return {
    ok: true, answer: `Range = ${b(nf(c.range))}`, summary: `Range = ${nf(c.range)} (min ${nf(c.min)}, max ${nf(c.max)})`,
    steps: [`Find the largest value: ${b(nf(c.max))}.`, `Find the smallest value: ${b(nf(c.min))}.`, `Subtract: ${nf(c.max)} − ${nf(c.min)} = ${b(nf(c.range))}.`],
    extra: [`Smallest: ${b(nf(c.min))}`, `Largest: ${b(nf(c.max))}`, `Count: ${b(c.n)}`],
    visual: V.dotStrip(p.v, { marks: [{ v: c.min, label: 'Min', color: V.C.priMid, dark: V.C.priDark }, { v: c.max, label: 'Max', color: V.C.priMid, dark: V.C.priDark }], band: [c.min, c.max, `range ${nf(c.range)}`], title: 'The range is the distance from smallest to largest' }),
  };
}

// ------------------------------------------------------------------ quartiles, IQR, outliers
function fences(a) {
  const s = sortNum(a), { q1, q3, lower, upper } = quartiles(s), iqr = q3 - q1;
  const lo = q1 - 1.5 * iqr, hi = q3 + 1.5 * iqr;
  const outliers = s.filter((x) => x < lo || x > hi);
  const inside = s.filter((x) => x >= lo && x <= hi);
  return { s, q1, q3, iqr, lo, hi, outliers, wlo: inside[0], whi: inside[inside.length - 1], med: medianSorted(s), lower, upper };
}
export function iqrTool({ data }) {
  const p = parse(data, { min: 4, label: 'value' }); if (p.e) return bad(p.e);
  const f = fences(p.v);
  return {
    ok: true, answer: `IQR = ${b(nf(f.iqr, 6))} (Q1 = ${nf(f.q1)}, Q3 = ${nf(f.q3)})`, summary: `IQR = ${nf(f.iqr, 6)}; Q1 = ${nf(f.q1)}, median = ${nf(f.med)}, Q3 = ${nf(f.q3)}`,
    steps: [`Sort the values: ${listText(f.s)}.`, `Median of all values: ${b(nf(f.med))}. It splits the data into a lower half (${listText(f.lower, 8)}) and an upper half (${listText(f.upper, 8)}).`, `Q1 is the median of the lower half: ${b(nf(f.q1))}. Q3 is the median of the upper half: ${b(nf(f.q3))}.`, `IQR = Q3 − Q1 = ${nf(f.q3)} − ${nf(f.q1)} = ${b(nf(f.iqr, 6))}.`],
    extra: [`Q1: ${b(nf(f.q1))}`, `Median: ${b(nf(f.med))}`, `Q3: ${b(nf(f.q3))}`, `Minimum: ${b(nf(f.s[0]))}`, `Maximum: ${b(nf(f.s[f.s.length - 1]))}`],
    visual: V.boxPlot({ min: f.s[0], q1: f.q1, median: f.med, q3: f.q3, max: f.s[f.s.length - 1], outliers: f.outliers, wlo: f.wlo, whi: f.whi }, 'Box plot: the box is the IQR'),
  };
}
export function outlierTool({ data }) {
  const p = parse(data, { min: 4, label: 'value' }); if (p.e) return bad(p.e);
  const f = fences(p.v);
  return {
    ok: true,
    answer: f.outliers.length ? `${b(f.outliers.length)} outlier${f.outliers.length > 1 ? 's' : ''}: ${b(f.outliers.map((x) => nf(x)).join(', '))}` : `${b('No outliers')} found by the 1.5 × IQR rule`,
    summary: `${f.outliers.length ? 'Outliers: ' + f.outliers.map((x) => nf(x)).join(', ') : 'No outliers'} (fences ${nf(f.lo, 4)} to ${nf(f.hi, 4)})`,
    steps: [`Sort the data and find Q1 = ${b(nf(f.q1))} and Q3 = ${b(nf(f.q3))}.`, `IQR = Q3 − Q1 = ${b(nf(f.iqr, 6))}.`, `Lower fence = Q1 − 1.5 × IQR = ${nf(f.q1)} − ${nf(1.5 * f.iqr, 6)} = ${b(nf(f.lo, 6))}.`, `Upper fence = Q3 + 1.5 × IQR = ${nf(f.q3)} + ${nf(1.5 * f.iqr, 6)} = ${b(nf(f.hi, 6))}.`, f.outliers.length ? `Values outside the fences are outliers: ${b(f.outliers.map((x) => nf(x)).join(', '))}.` : 'Every value lies inside the fences, so there are no outliers.'],
    extra: [`Lower fence: ${b(nf(f.lo, 4))}`, `Upper fence: ${b(nf(f.hi, 4))}`, `IQR: ${b(nf(f.iqr, 4))}`],
    visual: V.boxPlot({ min: f.s[0], q1: f.q1, median: f.med, q3: f.q3, max: f.s[f.s.length - 1], outliers: f.outliers, wlo: f.wlo, whi: f.whi }, 'Outliers sit beyond the whiskers (open circles)'),
  };
}

// ------------------------------------------------------------------ mean absolute deviation
export function madTool({ data }) {
  const p = parse(data, { min: 2 }); if (p.e) return bad(p.e);
  const a = p.v, mu = mean(a), tot = sum(a.map((x) => Math.abs(x - mu))), mad = tot / a.length;
  return {
    ok: true, answer: `Mean absolute deviation = ${b(d4(mad))}`, summary: `MAD = ${d4(mad)} (mean ${nf(mu, 4)}, n = ${a.length})`,
    steps: [`Find the mean: ${nf(sum(a))} ÷ ${a.length} = ${b(nf(mu, 6))}.`, `Find each value's distance from the mean (ignore the sign):${devTable(a, mu, 'abs')}`, `Add the distances: ${b(nf(tot, 6))}.`, `Divide by n = ${a.length}: MAD = ${nf(tot, 6)} ÷ ${a.length} = ${b(d4(mad))}.`],
    extra: [`Mean: ${b(nf(mu, 4))}`, `Total distance: ${b(nf(tot, 4))}`, `Standard deviation (pop.): ${b(d4(popSd(a)))}`],
    visual: V.dotStrip(a, { marks: [{ v: mu, label: 'Mean' }], band: [mu - mad, mu + mad, `mean ± MAD`], title: 'Typical distance from the mean' }),
  };
}

// ------------------------------------------------------------------ standard error
export function seTool({ mode = 'data', data, sd, n }) {
  let s, N, note = '';
  try {
    if (mode === 'data') { const p = parse(data, { min: 2 }); if (p.e) return bad(p.e); N = p.v.length; s = sampleSd(p.v); note = `Sample standard deviation of your data: s = ${b(d4(s))}, n = ${b(N)}.`; }
    else { s = num(sd, 'the standard deviation', { min: 0 }); N = num(n, 'the sample size', { positive: true, int: true }); note = `Using s = ${b(nf(s))} and n = ${b(N)}.`; }
  } catch (e) { return bad(e.message); }
  const se = s / Math.sqrt(N);
  return {
    ok: true, answer: `Standard error of the mean = ${b(d4(se))}`, summary: `SE = ${d4(se)} (s = ${d4(s)}, n = ${N})`,
    steps: [note, `Take the square root of the sample size: √${N} = ${b(d4(Math.sqrt(N)))}.`, `Divide: SE = s ÷ √n = ${d4(s)} ÷ ${d4(Math.sqrt(N))} = ${b(d4(se))}.`],
    extra: [`Sample size (n): ${b(N)}`, `Standard deviation (s): ${b(d4(s))}`, `Approx. 95% margin (±1.96 × SE): ${b(d4(1.96 * se))}`],
    visual: V.statCards([{ k: 'Std deviation (s)', v: d4(s) }, { k: 'Sample size (n)', v: String(N) }, { k: 'Standard error', v: d4(se), hot: true }], 'Standard error = s ÷ √n'),
  };
}

// ------------------------------------------------------------------ weighted average
export function weightedTool({ values, weights }) {
  const pv = parse(values, { min: 1 }); if (pv.e) return bad(pv.e);
  const pw = parse(weights, { min: 1 }); if (pw.e) return bad(pw.e);
  const v = pv.v, w = pw.v;
  if (v.length !== w.length) return bad(`You entered ${v.length} value${v.length > 1 ? 's' : ''} but ${w.length} weight${w.length > 1 ? 's' : ''}. They must match one for one.`);
  if (w.some((x) => x < 0)) return bad('Weights cannot be negative.');
  const tw = sum(w); if (tw === 0) return bad('The weights add up to zero. Use at least one weight above zero.');
  const sp = sum(v.map((x, i) => x * w[i])), wm = sp / tw;
  const maxw = Math.max(...w);
  return {
    ok: true, answer: `Weighted average = ${b(nf(wm, 6))}`, summary: `Weighted average = ${nf(wm, 6)} (Σwx = ${nf(sp)}, Σw = ${nf(tw)})`,
    steps: [`Multiply each value by its weight: ${v.slice(0, 10).map((x, i) => `${nf(x)} × ${nf(w[i])} = ${nf(x * w[i], 6)}`).join('; ')}${v.length > 10 ? '; …' : ''}.`, `Add the products: Σ(value × weight) = ${b(nf(sp, 6))}.`, `Add the weights: Σ weights = ${b(nf(tw, 6))}.`, `Divide: ${nf(sp, 6)} ÷ ${nf(tw, 6)} = ${b(nf(wm, 6))}.`],
    extra: [`Σ(value × weight): ${b(nf(sp, 4))}`, `Σ weights: ${b(nf(tw, 4))}`, `Simple average: ${b(nf(mean(v), 4))}`],
    visual: V.barsWithMark(v.slice(0, 12).map((x, i) => ({ label: `Value ${i + 1} (w ${nf(w[i])})`, value: x, weight: maxw ? w[i] / maxw : 1 })), { v: wm }, 'Heavier weights pull the average toward them (darker bars)', 'Weighted avg'),
  };
}

// ------------------------------------------------------------------ geometric mean
export function geoTool({ data }) {
  const p = parse(data, { min: 2, positive: true }); if (p.e) return bad(p.e);
  const a = p.v, n = a.length, gm = Math.exp(sum(a.map(Math.log)) / n), am = mean(a);
  const prod = a.reduce((x, y) => x * y, 1);
  return {
    ok: true, answer: `Geometric mean = ${b(nf(gm, 6))}`, summary: `Geometric mean = ${nf(gm, 6)} (arithmetic mean ${nf(am, 4)}, n = ${n})`,
    steps: [`Count the values: n = ${b(n)}. All must be positive.`, Number.isFinite(prod) && prod < 1e15 ? `Multiply them: ${a.slice(0, 10).map((x) => nf(x)).join(' × ')}${n > 10 ? ' × …' : ''} = ${b(nf(prod, 6))}.` : `Work with logarithms to avoid a huge product: add ln(x) for every value.`, `Take the ${n === 2 ? 'square' : n + 'th'} root of the product (raise it to the power 1/${n}): ${b(nf(gm, 6))}.`],
    extra: [`Arithmetic mean: ${b(nf(am, 4))}`, `Count: ${b(n)}`, `Geometric ≤ arithmetic: ${b(gm <= am + 1e-9 ? 'yes' : 'check')}`],
    visual: V.dotStrip(a, { marks: [{ v: gm, label: 'Geometric' }, { v: am, label: 'Arithmetic', color: V.C.priMid, dark: V.C.priDark }], title: 'The geometric mean is never larger than the arithmetic mean' }),
  };
}

// ------------------------------------------------------------------ dispatcher
const TOOLS_MAP = { sd: sdTool, popsd: popSdTool, mmmr: mmmrTool, mean: meanTool, median: medianTool, mode: modeTool, range: rangeTool, iqr: iqrTool, outlier: outlierTool, mad: madTool, se: seTool, weighted: weightedTool, geo: geoTool };
export function runTool(kind, input) {
  const fn = TOOLS_MAP[kind];
  if (!fn) return bad('Unknown calculator.');
  try { return fn(input); } catch (e) { return bad(e.message || 'Something went wrong. Check your numbers.'); }
}
