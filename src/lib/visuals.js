// SVG builders for result graphics, tool explainers, guide infographics and featured images.
// All colours come from the site palette so everything matches the logo.

export const C = {
  pri: '#4338CA',
  priDark: '#312E81',
  priMid: '#6366F1',
  priLight: '#E0E7FF',
  priBg: '#EEF2FF',
  acc: '#F0654D',
  accDark: '#B93A25',
  accLight: '#FFE4DE',
  ink: '#0F172A',
  mute: '#475569',
  line: '#CBD5E1',
  white: '#FFFFFF',
  red: '#B91C1C',
};

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const svg = (w, h, label, inner, cls = 'viz') =>
  `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><title>${esc(label)}</title>${inner}</svg>`;

const text = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size || 14}" font-weight="${o.weight || 500}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}"${o.extra ? ' ' + o.extra : ''}>${esc(s)}</text>`;

/** Break a string into lines of at most `max` characters. */
export function wrapLines(s, max) {
  const words = String(s).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; }
    else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

const wrapText = (x, y, s, max, o = {}) => {
  const lh = o.lh || (o.size || 14) * 1.3;
  return wrapLines(s, max).map((ln, i) => text(x, y + i * lh, ln, o)).join('');
};

// -------------------------------------------------------------- fraction bars


// -------------------------------------------------------------- statistics result graphics

const nice = (x) => { const e = Math.pow(10, Math.floor(Math.log10(x))); const f = x / e; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * e; };
export const nf = (v) => { if (!Number.isFinite(v)) return String(v); const r = Math.round(v * 1e6) / 1e6; return Object.is(r, -0) ? '0' : String(r); };
function scaleFor(lo, hi, x0, x1) {
  if (hi === lo) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
  const step = nice((hi - lo) / 6);
  const t0 = Math.ceil(lo / step) * step;
  const ticks = [];
  for (let t = t0; t <= hi + 1e-9; t += step) ticks.push(Math.round(t / step) * step);
  return { X: (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0), ticks, lo, hi };
}
const axis = (S, y, W) => `<line x1="30" y1="${y}" x2="${W - 30}" y2="${y}" stroke="${C.line}" stroke-width="2"/>` + S.ticks.map((t) => `<line x1="${S.X(t)}" y1="${y}" x2="${S.X(t)}" y2="${y + 6}" stroke="${C.mute}"/>${text(S.X(t), y + 22, nf(t), { anchor: 'middle', size: 12, fill: C.mute })}`).join('');

/** Dot plot of the data with labelled marker lines and an optional shaded band. marks: [{v,label,color}] */
export function dotStrip(values, { marks = [], band, title, caption } = {}) {
  const W = 640, base = 168;
  const all = [...values, ...marks.map((m) => m.v), ...(band ? band.slice(0, 2) : [])];
  const S = scaleFor(Math.min(...all), Math.max(...all), 40, W - 40);
  const sorted = [...values].sort((a, b) => a - b);
  const stack = new Map();
  const r = sorted.length > 40 ? 3.5 : 6;
  let out = '';
  if (band) out += `<rect x="${S.X(band[0])}" y="64" width="${Math.max(2, S.X(band[1]) - S.X(band[0]))}" height="${base - 64}" fill="${C.priLight}" fill-opacity=".75"/>${text((S.X(band[0]) + S.X(band[1])) / 2, 82, band[2] || '', { anchor: 'middle', size: 12, weight: 700, fill: C.priDark })}`;
  out += axis(S, base, W);
  for (const v of sorted) {
    const key = Math.round(S.X(v) / (r * 2));
    const k = stack.get(key) || 0; stack.set(key, k + 1);
    out += `<circle cx="${S.X(v)}" cy="${base - r - 2 - k * (r * 2 + 1)}" r="${r}" fill="${C.pri}" fill-opacity=".9" stroke="#fff"/>`;
  }
  marks.forEach((m, i) => {
    const y = 46 + (i % 2) * 14;
    out += `<line x1="${S.X(m.v)}" y1="${y + 4}" x2="${S.X(m.v)}" y2="${base}" stroke="${m.color || C.acc}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
    out += text(S.X(m.v), y, `${m.label} ${nf(m.v)}`, { anchor: 'middle', size: 13, weight: 800, fill: m.dark || C.accDark });
  });
  out += text(W / 2, 22, title || 'Your data on a number line', { anchor: 'middle', size: 15, weight: 800 });
  if (caption) out += text(W / 2, base + 46, caption, { anchor: 'middle', size: 12, fill: C.mute });
  return svg(W, base + 56, title || 'Dot plot of the data', out);
}

/** Bell curve with 1, 2 and 3 standard deviation bands. */
export function bellCurve(mean, sd, title) {
  const W = 640, H = 250, x0 = 40, x1 = W - 40, base = 190, top = 50;
  const lo = mean - 3.6 * sd, hi = mean + 3.6 * sd;
  const X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  const pdf = (v) => Math.exp(-0.5 * ((v - mean) / sd) ** 2);
  const Y = (v) => base - pdf(v) * (base - top);
  const area = (a, b, fill) => {
    let d = `M${X(a)} ${base}`;
    for (let i = 0; i <= 60; i++) { const v = a + ((b - a) * i) / 60; d += ` L${X(v)} ${Y(v)}`; }
    return `<path d="${d} L${X(b)} ${base} Z" fill="${fill}"/>`;
  };
  let out = text(W / 2, 22, title || 'Where most values fall', { anchor: 'middle', size: 15, weight: 800 });
  out += area(mean - 3 * sd, mean + 3 * sd, C.priBg) + area(mean - 2 * sd, mean + 2 * sd, C.priLight) + area(mean - sd, mean + sd, C.priMid + '88');
  let curve = '';
  for (let i = 0; i <= 120; i++) { const v = lo + ((hi - lo) * i) / 120; curve += `${i ? 'L' : 'M'}${X(v)} ${Y(v)} `; }
  out += `<path d="${curve}" fill="none" stroke="${C.priDark}" stroke-width="2.5"/>`;
  out += `<line x1="${X(mean)}" y1="${top - 6}" x2="${X(mean)}" y2="${base}" stroke="${C.acc}" stroke-width="2.5" stroke-dasharray="6 4"/>`;
  out += `<line x1="${x0}" y1="${base}" x2="${x1}" y2="${base}" stroke="${C.line}" stroke-width="2"/>`;
  [[-3, ''], [-2, '68%'], [-1, ''], [0, ''], [1, ''], [2, ''], [3, '']].forEach(([k]) => {
    out += `<line x1="${X(mean + k * sd)}" y1="${base}" x2="${X(mean + k * sd)}" y2="${base + 6}" stroke="${C.mute}"/>`;
    out += text(X(mean + k * sd), base + 22, nf(mean + k * sd), { anchor: 'middle', size: 12, fill: k === 0 ? C.accDark : C.mute, weight: k === 0 ? 800 : 500 });
    out += text(X(mean + k * sd), base + 38, k === 0 ? 'mean' : (k > 0 ? '+' : '−') + Math.abs(k) + ' SD', { anchor: 'middle', size: 11, fill: C.mute });
  });
  out += text(X(mean), top + 24, '68%', { anchor: 'middle', size: 13, weight: 800, fill: '#fff' });
  out += text(X(mean + 1.5 * sd), Y(mean + 1.5 * sd) + 34, '95%', { anchor: 'middle', size: 12, weight: 800, fill: C.priDark });
  out += text(X(mean + 2.5 * sd), base - 10, '99.7%', { anchor: 'middle', size: 11, weight: 800, fill: C.priDark });
  return svg(W, H, title || 'Bell curve', out);
}

/** Box plot with whiskers and outliers. */
export function boxPlot(s, title) {
  const W = 640, y = 96, h = 54;
  const vals = [s.min, s.q1, s.median, s.q3, s.max, ...(s.outliers || [])];
  const S = scaleFor(Math.min(...vals), Math.max(...vals), 50, W - 50);
  const wl = s.wlo ?? s.min, wh = s.whi ?? s.max;
  let out = text(W / 2, 22, title || 'Box plot of your data', { anchor: 'middle', size: 15, weight: 800 });
  out += `<line x1="${S.X(wl)}" y1="${y + h / 2}" x2="${S.X(wh)}" y2="${y + h / 2}" stroke="${C.priDark}" stroke-width="2.5"/>`;
  [wl, wh].forEach((v) => { out += `<line x1="${S.X(v)}" y1="${y + 12}" x2="${S.X(v)}" y2="${y + h - 12}" stroke="${C.priDark}" stroke-width="2.5"/>`; });
  out += `<rect x="${S.X(s.q1)}" y="${y}" width="${Math.max(3, S.X(s.q3) - S.X(s.q1))}" height="${h}" rx="6" fill="${C.priLight}" stroke="${C.pri}" stroke-width="2.5"/>`;
  out += `<line x1="${S.X(s.median)}" y1="${y}" x2="${S.X(s.median)}" y2="${y + h}" stroke="${C.acc}" stroke-width="4"/>`;
  (s.outliers || []).forEach((v) => { out += `<circle cx="${S.X(v)}" cy="${y + h / 2}" r="6" fill="none" stroke="${C.accDark}" stroke-width="2.5"/>`; });
  out += text(S.X(s.q1), y - 12, `Q1 ${nf(s.q1)}`, { anchor: 'middle', size: 12, weight: 800, fill: C.priDark });
  out += text(S.X(s.median), y + h + 30, `Median ${nf(s.median)}`, { anchor: 'middle', size: 12, weight: 800, fill: C.accDark });
  out += text(S.X(s.q3), y - 12, `Q3 ${nf(s.q3)}`, { anchor: 'middle', size: 12, weight: 800, fill: C.priDark });
  if (s.q3 > s.q1) out += `<path d="M${S.X(s.q1)} ${y + h + 10} H${S.X(s.q3)}" stroke="${C.priDark}" stroke-width="2"/>`;
  out += axis(S, y + h + 44, W).replace(/y="(\d+)"/g, 'y="$1"');
  return svg(W, y + h + 76, title || 'Box plot', out);
}

/** Horizontal bars: rows [{label, value, weight?}] with a marker line for the result. */
export function barsWithMark(rows, mark, title, markLabel) {
  const W = 640, rowH = 30, H = 70 + rows.length * rowH;
  const max = Math.max(...rows.map((r) => Math.abs(r.value)), Math.abs(mark.v)) || 1;
  const X = (v) => 150 + (v / max) * (W - 190);
  let out = text(W / 2, 22, title, { anchor: 'middle', size: 15, weight: 800 });
  rows.forEach((r, i) => {
    const y = 44 + i * rowH;
    out += text(140, y + 15, r.label, { anchor: 'end', size: 13, fill: C.mute });
    out += `<rect x="150" y="${y}" width="${Math.max(2, X(Math.abs(r.value)) - 150)}" height="20" rx="4" fill="${C.pri}" fill-opacity="${r.weight ? 0.35 + 0.65 * r.weight : 0.9}"/>`;
    out += text(X(Math.abs(r.value)) + 6, y + 15, nf(r.value) + (r.note ? ` (${r.note})` : ''), { size: 12, weight: 700 });
  });
  const my = 44 + rows.length * rowH;
  out += `<line x1="${X(mark.v)}" y1="40" x2="${X(mark.v)}" y2="${my}" stroke="${C.acc}" stroke-width="3" stroke-dasharray="6 4"/>`;
  out += text(X(mark.v), my + 18, `${markLabel} ${nf(mark.v)}`, { anchor: 'middle', size: 13, weight: 800, fill: C.accDark });
  return svg(W, H, title, out);
}

/** A row of big figures. items: [{k, v}] */
export function statCards(items, title) {
  const W = 640, n = items.length, gap = 12, cw = (W - 40 - (n - 1) * gap) / n;
  let out = text(W / 2, 22, title, { anchor: 'middle', size: 15, weight: 800 });
  items.forEach((it, i) => {
    const x = 20 + i * (cw + gap), hot = it.hot;
    out += `<rect x="${x}" y="40" width="${cw}" height="76" rx="12" fill="${hot ? C.accLight : C.priBg}" stroke="${hot ? C.acc : C.pri}" stroke-width="2"/>`;
    out += text(x + cw / 2, 68, it.k, { anchor: 'middle', size: 12, weight: 700, fill: C.mute });
    out += text(x + cw / 2, 100, it.v, { anchor: 'middle', size: cw < 110 ? 18 : 22, weight: 800, fill: hot ? C.accDark : C.priDark });
  });
  return svg(W, 132, title, out);
}

/** Mini equation card */
export function equationCard(lines, title) {
  const W = 640, H = 40 + lines.length * 38;
  let out = `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="14" fill="${C.priBg}" stroke="${C.pri}" stroke-width="1.5"/>`;
  lines.forEach((ln, i) => { out += text(W / 2, 46 + i * 38, ln.t, { anchor: 'middle', size: ln.size || 18, weight: ln.weight || 700, fill: ln.fill || C.ink }); });
  return svg(W, H, title || lines.map((l) => l.t).join(' '), out);
}
/** steps: [{label, value}] -> 3-card flow: input -> method -> result. */
export function flowInfographic({ title, input, method, result, note }) {
  const W = 760, H = 250;
  const cw = 210, gap = 40, x0 = (W - (3 * cw + 2 * gap)) / 2;
  const cards = [
    { h: 'YOU ENTER', t: input, c: C.priLight, s: C.pri },
    { h: 'THE CALCULATOR', t: method, c: '#fff', s: C.line },
    { h: 'YOU GET', t: result, c: C.accLight, s: C.acc },
  ];
  let out = text(W / 2, 28, title, { anchor: 'middle', size: 17, weight: 800 });
  cards.forEach((cd, i) => {
    const x = x0 + i * (cw + gap);
    out += `<rect x="${x}" y="48" width="${cw}" height="150" rx="14" fill="${cd.c}" stroke="${cd.s}" stroke-width="2"/>`;
    out += text(x + cw / 2, 74, cd.h, { anchor: 'middle', size: 11, weight: 800, fill: C.mute, extra: 'letter-spacing="1.5"' });
    out += wrapText(x + cw / 2, 106, cd.t, 20, { anchor: 'middle', size: 16, weight: 700, lh: 22 });
    if (i < 2) out += `<path d="M${x + cw + 8} 123 h${gap - 16} m-8 -7 l8 7 l-8 7" fill="none" stroke="${C.pri}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  if (note) out += wrapText(W / 2, 226, note, 90, { anchor: 'middle', size: 13, fill: C.mute });
  return svg(W, H, `${title}. ${input} → ${method} → ${result}`, out, 'viz viz-wide');
}

// -------------------------------------------------------------- guide infographics

/** kind: steps | formula | compare | facts */
export function guideInfographic(spec) {
  if (!spec) return '';
  const W = 760;
  if (spec.kind === 'steps') {
    const steps = spec.steps;
    const rowH = 66;
    const H = 70 + steps.length * rowH;
    let out = text(W / 2, 34, spec.title, { anchor: 'middle', size: 19, weight: 800 });
    steps.forEach((s, i) => {
      const y = 62 + i * rowH;
      out += `<rect x="30" y="${y}" width="${W - 60}" height="${rowH - 12}" rx="12" fill="${i % 2 ? '#fff' : C.priBg}" stroke="${C.pri}" stroke-opacity=".35"/>`;
      out += `<circle cx="64" cy="${y + (rowH - 12) / 2}" r="18" fill="${C.pri}"/>${text(64, y + (rowH - 12) / 2 + 6, String(i + 1), { anchor: 'middle', size: 17, weight: 800, fill: '#fff' })}`;
      out += wrapText(96, y + 24, s, 70, { size: 15, weight: 600, lh: 18 });
    });
    return svg(W, H, spec.title, out, 'viz viz-wide');
  }
  if (spec.kind === 'formula') {
    const parts = spec.parts || [];
    const H = 150 + parts.length * 32;
    let out = text(W / 2, 34, spec.title, { anchor: 'middle', size: 19, weight: 800 });
    out += `<rect x="60" y="54" width="${W - 120}" height="62" rx="14" fill="${C.priBg}" stroke="${C.pri}" stroke-width="2"/>`;
    out += text(W / 2, 94, spec.formula, { anchor: 'middle', size: 26, weight: 800, fill: C.priDark });
    parts.forEach((p, i) => {
      const y = 148 + i * 32;
      out += `<circle cx="84" cy="${y - 5}" r="6" fill="${C.acc}"/>${text(100, y, p[0], { size: 15, weight: 800 })}${text(236, y, p[1], { size: 15, fill: C.mute })}`;
    });
    if (spec.example) out = out; // example handled below in H
    return svg(W, H, spec.title, out, 'viz viz-wide');
  }
  if (spec.kind === 'compare') {
    const L = spec.left, R = spec.right;
    const n = Math.max(L.points.length, R.points.length);
    const H = 110 + n * 34;
    let out = text(W / 2, 34, spec.title, { anchor: 'middle', size: 19, weight: 800 });
    const col = (x, d, fill, stroke) => {
      let s = `<rect x="${x}" y="54" width="340" height="${H - 70}" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
      s += text(x + 170, 84, d.title, { anchor: 'middle', size: 17, weight: 800, fill: stroke === C.pri ? C.priDark : C.accDark });
      d.points.forEach((p, i) => { s += wrapText(x + 20, 116 + i * 34, '• ' + p, 40, { size: 14, weight: 500, lh: 16 }); });
      return s;
    };
    out += col(30, L, C.priBg, C.pri) + col(390, R, C.accLight, C.acc);
    return svg(W, H, spec.title, out, 'viz viz-wide');
  }
  if (spec.kind === 'facts') {
    const f = spec.facts;
    const n = f.length;
    const cw = (W - 60 - (n - 1) * 16) / n;
    const H = 190;
    let out = text(W / 2, 34, spec.title, { anchor: 'middle', size: 19, weight: 800 });
    f.forEach((x, i) => {
      const px = 30 + i * (cw + 16);
      out += `<rect x="${px}" y="54" width="${cw}" height="116" rx="14" fill="${i % 2 ? C.accLight : C.priBg}" stroke="${i % 2 ? C.acc : C.pri}" stroke-width="2"/>`;
      out += text(px + cw / 2, 100, x[0], { anchor: 'middle', size: 28, weight: 800, fill: i % 2 ? C.accDark : C.priDark });
      out += wrapText(px + cw / 2, 128, x[1], Math.floor(cw / 8.5), { anchor: 'middle', size: 13, fill: C.mute, lh: 16 });
    });
    return svg(W, H, spec.title, out, 'viz viz-wide');
  }
  return '';
}

// -------------------------------------------------------------- brand mark + featured images


// -------------------------------------------------------------- brand mark + featured images

/** The logo icon: indigo tile, white bell curve, coral mean line. */
export function logoIcon(size = 64, withBg = true) {
  const bg = withBg ? `<rect width="64" height="64" rx="15" fill="${C.pri}"/>` : '';
  return `${bg}<path d="M9 49 H55" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><path d="M10 48 C21 48 23 15 32 15 C41 15 43 48 54 48" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M32 8 V49" stroke="${C.acc}" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="1 8"/><circle cx="32" cy="15" r="5" fill="${C.acc}"/>`;
}

export const logoSvg = (size = 64) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="Standard Deviation Calculator Lab logo">${logoIcon(size)}</svg>`;

const motifShapes = {
  bell: () => `<path d="M-160 110 C-90 110 -80 -110 0 -110 C80 -110 90 110 160 110" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><line x1="0" y1="-150" x2="0" y2="120" stroke="${C.acc}" stroke-width="12" stroke-dasharray="2 24" stroke-linecap="round"/><circle cx="0" cy="-110" r="20" fill="${C.acc}"/>`,
  dots: () => [[-130, 60], [-90, 60], [-90, 20], [-40, 60], [0, 60], [0, 20], [0, -20], [40, 60], [40, 20], [90, 60], [130, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" fill="${i === 6 ? C.acc : '#fff'}"/>`).join('') + `<line x1="-160" y1="95" x2="160" y2="95" stroke="#fff" stroke-width="6"/>`,
  box: () => `<line x1="-150" y1="0" x2="150" y2="0" stroke="#fff" stroke-width="8"/><rect x="-70" y="-50" width="150" height="100" rx="10" fill="#fff"/><line x1="0" y1="-50" x2="0" y2="50" stroke="${C.acc}" stroke-width="12"/><line x1="-150" y1="-24" x2="-150" y2="24" stroke="#fff" stroke-width="8"/><line x1="150" y1="-24" x2="150" y2="24" stroke="#fff" stroke-width="8"/>`,
  bars: () => [60, 110, 160, 90, 130].map((h, i) => `<rect x="${-150 + i * 62}" y="${100 - h}" width="48" height="${h}" rx="8" fill="${i === 2 ? C.acc : '#fff'}"/>`).join(''),
  scale: () => `<line x1="-150" y1="40" x2="150" y2="40" stroke="#fff" stroke-width="8"/><path d="M0 40 L-26 100 H26 Z" fill="${C.acc}"/><rect x="-150" y="-30" width="70" height="70" rx="8" fill="#fff"/><rect x="-30" y="-90" width="90" height="130" rx="8" fill="#fff" fill-opacity=".85"/><rect x="80" y="-60" width="70" height="100" rx="8" fill="#fff" fill-opacity=".7"/>`,
};

export function featuredImageSvg({ title, kicker, motif = 'bell' }) {
  const W = 1200, H = 630;
  const lines = wrapLines(title, 21).slice(0, 4);
  const fs = lines.length > 3 ? 50 : 56;
  let out = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.priDark}"/><stop offset="1" stop-color="${C.pri}"/></linearGradient></defs>`;
  out += `<rect width="${W}" height="${H}" fill="url(#g)"/>`;
  out += `<circle cx="1010" cy="140" r="300" fill="#fff" fill-opacity=".05"/><circle cx="1130" cy="560" r="220" fill="#fff" fill-opacity=".05"/>`;
  out += `<g transform="translate(995 400) scale(.85)">${(motifShapes[motif] || motifShapes.bell)()}</g>`;
  out += `<g transform="translate(70 70)">${logoIcon(64)}</g>`;
  out += `<text x="152" y="116" font-family="Inter, sans-serif" font-size="30" font-weight="700" fill="#fff">Standard Deviation Calculator Lab</text>`;
  if (kicker) out += `<text x="70" y="236" font-family="Inter, sans-serif" font-size="26" font-weight="700" fill="${C.acc}" letter-spacing="3">${esc(kicker.toUpperCase())}</text>`;
  lines.forEach((ln, i) => {
    out += `<text x="70" y="${300 + i * (fs + 10)}" font-family="Inter, sans-serif" font-size="${fs}" font-weight="800" fill="#fff">${esc(ln)}</text>`;
  });
  out += `<text x="70" y="582" font-family="Inter, sans-serif" font-size="26" font-weight="600" fill="${C.priLight}">standarddeviationcalculatorlab.com</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${out}</svg>`;
}
