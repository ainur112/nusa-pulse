// Small hand-written SVG chart builders. No library, no network; every graphic is an inline SVG string.
const C = { teal: '#0e7c7b', coral: '#e4572e', gold: '#e2a03f', ink: '#17324d', muted: '#7d8ca3', line: '#dfe6ec' };

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function frame(w, h, inner) {
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Statistical chart" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
}

function gridLines(y, max, min, x0, x1, steps, fmt) {
  let out = '';
  for (let i = 0; i <= steps; i++) {
    const val = min + (max - min) * i / steps;
    const py = y(val);
    out += `<line x1="${x0}" y1="${py.toFixed(1)}" x2="${x1}" y2="${py.toFixed(1)}" stroke="${C.line}" stroke-width="1"/>`;
    out += `<text x="${x0 - 8}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="${C.muted}">${esc(fmt(val))}</text>`;
  }
  return out;
}

export function barChart(values, labels, opts = {}) {
  const w = opts.width || 560, h = opts.height || 260;
  const pad = { l: 54, r: 14, t: 18, b: 34 };
  const max = Math.max(...values) * 1.12;
  const min = 0;
  const y = (v) => pad.t + (h - pad.t - pad.b) * (1 - (v - min) / (max - min));
  const x0 = pad.l, x1 = w - pad.r;
  const bw = (x1 - x0) / values.length;
  let out = gridLines(y, max, min, x0, x1, 4, (v) => `$${Math.round(v)}`);
  values.forEach((v, i) => {
    const bx = x0 + bw * i + bw * 0.18;
    const by = y(v);
    const bh = h - pad.b - by;
    const active = opts.highlight === i;
    out += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${active ? C.coral : C.teal}" opacity="${active ? 1 : 0.9}"/>`;
    out += `<text x="${(bx + bw * 0.32).toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink}">${v.toLocaleString()}</text>`;
    out += `<text x="${(bx + bw * 0.32).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="9" fill="${C.muted}">${esc(labels[i])}</text>`;
  });
  return frame(w, h, out);
}

export function lineChart(values, labels, opts = {}) {
  const w = opts.width || 560, h = opts.height || 260;
  const pad = { l: 54, r: 14, t: 18, b: 34 };
  const lo = Math.min(...values, opts.zero ? 0 : Infinity);
  const hi = Math.max(...values);
  const max = hi + (hi - lo) * 0.15;
  const min = lo - (hi - lo) * 0.18;
  const y = (v) => pad.t + (h - pad.t - pad.b) * (1 - (v - min) / (max - min));
  const x = (i) => pad.l + (w - pad.l - pad.r) * i / (values.length - 1);
  const color = opts.color || C.coral;
  let out = gridLines(y, max, min, pad.l, w - pad.r, 4, (v) => `${v.toFixed(1)}%`);
  if (opts.zero) out += `<line x1="${pad.l}" y1="${y(0).toFixed(1)}" x2="${w - pad.r}" y2="${y(0).toFixed(1)}" stroke="${C.muted}" stroke-dasharray="4 4"/>`;
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  out += `<polygon points="${x(0)},${y(min)} ${pts} ${x(values.length - 1)},${y(min)}" fill="${color}" opacity="0.13"/>`;
  out += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2"/>`;
    out += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 9).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="${C.ink}">${v.toFixed(2)}</text>`;
    out += `<text x="${x(i).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="9" fill="${C.muted}">${esc(labels[i])}</text>`;
  });
  return frame(w, h, out);
}

export function sparkline(values, color = C.teal) {
  const w = 180, h = 52;
  const lo = Math.min(...values), hi = Math.max(...values);
  const pts = values.map((v, i) => `${(4 + i * (w - 8) / (values.length - 1)).toFixed(1)},${(h - 6 - (v - lo) / (hi - lo || 1) * (h - 14)).toFixed(1)}`).join(' ');
  return frame(w, h, `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`);
}

export function donut(sectors) {
  const w = 260, h = 260, cx = 130, cy = 130, r = 86, thick = 34;
  let a = -Math.PI / 2, out = '';
  sectors.forEach((s) => {
    const b = a + Math.PI * 2 * s.value / 100;
    const x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a);
    const x2 = cx + r * Math.cos(b), y2 = cy + r * Math.sin(b);
    const large = b - a > Math.PI ? 1 : 0;
    out += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${s.color}" stroke-width="${thick}"/>`;
    a = b;
  });
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${C.ink}">2024</text>`;
  out += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${C.muted}">GDP share</text>`;
  sectors.forEach((s, i) => {
    const ly = 22 + i * 22;
    out += `<rect x="8" y="${ly - 9}" width="12" height="12" rx="3" fill="${s.color}"/><text x="26" y="${ly}" font-size="12" fill="${C.ink}">${esc(s.label)} ${s.value}%</text>`;
  });
  return frame(w, h, out);
}

export function provinceGrid(provinces, max) {
  const cols = 6, cw = 68, ch = 52, w = cols * cw, h = Math.ceil(provinces.length / cols) * ch;
  let out = '';
  provinces.forEach((p, i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const x = col * cw + 4, y = row * ch + 4;
    const t = p.pop / max;
    const fill = t > 0.6 ? C.coral : t > 0.25 ? '#d98b4a' : t > 0.12 ? C.gold : '#8fb8b5';
    out += `<g><rect x="${x}" y="${y}" width="${cw - 8}" height="${ch - 8}" rx="8" fill="${fill}" opacity="${0.35 + t * 0.65}"/><text x="${x + (cw - 8) / 2}" y="${y + 20}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${esc(p.code)}</text><text x="${x + (cw - 8) / 2}" y="${y + 34}" text-anchor="middle" font-size="8" fill="#fff" opacity="0.9">${p.pop.toFixed(1)}M</text></g>`;
  });
  return frame(w, h, out);
}

export function pyramid(rows) {
  const w = 560, h = 250, mid = w / 2;
  let out = `<line x1="${mid}" y1="12" x2="${mid}" y2="${h - 24}" stroke="${C.line}"/>`;
  rows.forEach((r, i) => {
    const y = 18 + i * 44;
    const mw = r.male / 22 * (mid - 70), fw = r.female / 22 * (mid - 70);
    out += `<rect x="${mid - mw}" y="${y}" width="${mw}" height="26" rx="4" fill="${C.teal}"/>`;
    out += `<rect x="${mid}" y="${y}" width="${fw}" height="26" rx="4" fill="${C.coral}"/>`;
    out += `<text x="${mid - mw - 6}" y="${y + 17}" text-anchor="end" font-size="10" fill="${C.muted}">${r.male}%</text>`;
    out += `<text x="${mid + fw + 6}" y="${y + 17}" font-size="10" fill="${C.muted}">${r.female}%</text>`;
    out += `<text x="${mid}" y="${y + 17}" text-anchor="middle" font-size="11" font-weight="700" fill="${C.ink}">${esc(r.band)}</text>`;
  });
  return frame(w, h, out);
}

export function rankBars(items) {
  const w = 560, rowH = 34, h = items.length * rowH + 30;
  const max = Math.max(...items.map((d) => d.pop));
  let out = '';
  items.forEach((d, i) => {
    const y = 10 + i * rowH;
    const bw = d.pop / max * 360;
    out += `<text x="0" y="${y + 16}" font-size="11" font-weight="600" fill="${C.ink}">${esc(d.name)}</text>`;
    out += `<rect x="156" y="${y + 3}" width="${bw.toFixed(1)}" height="20" rx="4" fill="${i === 0 ? C.coral : C.teal}" opacity="${0.95 - i * 0.03}"/>`;
    out += `<text x="${(160 + bw).toFixed(1)}" y="${y + 17}" font-size="10" fill="${C.muted}">${d.pop.toFixed(2)}M</text>`;
  });
  return frame(w, h, out);
}
