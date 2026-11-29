// Plain statistics helpers shared by the build (default worked examples) and the browser (live calculators).
export const sum = (a) => a.reduce((s, x) => s + x, 0);
export const mean = (a) => sum(a) / a.length;
export const sortNum = (a) => [...a].sort((x, y) => x - y);
export const medianSorted = (s) => { const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
export const round = (v, d = 6) => { const m = Math.pow(10, d); const r = Math.round((v + Number.EPSILON * Math.sign(v)) * m) / m; return Object.is(r, -0) ? 0 : r; };
export const nf = (v, d = 6) => (Number.isFinite(v) ? String(round(v, d)) : String(v));
export const d4 = (v) => nf(v, 4);

/** Parse a list of numbers separated by commas, spaces, semicolons or new lines. */
export function parseData(raw, { min = 1, max = 1000, positive = false, label = 'number' } = {}) {
  const parts = String(raw ?? '').replace(/−/g, '-').split(/[\s,;]+/).filter(Boolean);
  if (parts.length > max) throw new Error(`Please enter no more than ${max} values.`);
  const out = parts.map((p) => {
    if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(p)) throw new Error(`"${p}" is not a number. Use commas or spaces between values, for example 4, 8, 6, 5, 3.`);
    const v = Number(p);
    if (positive && v <= 0) throw new Error('Use positive numbers only (greater than zero).');
    return v;
  });
  if (out.length < min) throw new Error(`Enter at least ${min} ${label}${min > 1 ? 's' : ''}, separated by commas or spaces.`);
  return out;
}

/** Quartiles by the median-of-halves method (the median is left out of both halves when n is odd). */
export function quartiles(sorted) {
  const n = sorted.length;
  const lower = sorted.slice(0, Math.floor(n / 2));
  const upper = sorted.slice(Math.ceil(n / 2));
  const q1 = lower.length ? medianSorted(lower) : sorted[0];
  const q3 = upper.length ? medianSorted(upper) : sorted[n - 1];
  return { q1, q3, lower, upper };
}

export function modesOf(a) {
  const m = new Map();
  for (const v of a) m.set(round(v, 9), (m.get(round(v, 9)) || 0) + 1);
  const max = Math.max(...m.values());
  const modes = [...m.entries()].filter(([, c]) => c === max).map(([v]) => v).sort((x, y) => x - y);
  return { modes, count: max, none: max === 1 && m.size === a.length };
}

export const sumSq = (a, mu) => sum(a.map((x) => (x - mu) ** 2));
export const sampleSd = (a) => Math.sqrt(sumSq(a, mean(a)) / (a.length - 1));
export const popSd = (a) => Math.sqrt(sumSq(a, mean(a)) / a.length);
