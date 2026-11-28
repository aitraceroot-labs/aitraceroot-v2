

export function unchanged(snap, data) {
  if (snap.current === null) return false;
  return snap.current === JSON.stringify(data);
}
export function snapshot(data) {
  return JSON.stringify(data);
}

export function withScroll(root, selector, fn) {
  const scs = Array.from(root.querySelectorAll(selector));
  const tops = scs.map(sc => sc.scrollTop);
  const result = fn();
  if (scs.length) {
    const after = Array.from(root.querySelectorAll(selector));
    after.forEach((el, i) => {
      const t = tops[i];
      if (t !== undefined && el.scrollTop !== t) el.scrollTop = t;
    });
  }
  return result;
}

export function debounce(fn, delay = 200) {
  let t = null;
  return (...args) => {
    if (t) clearTimeout(t);
    t = setTimeout(() => { t = null; fn(...args); }, delay);
  };
}

const SKEL_WIDTHS = [62, 48, 74, 55, 68, 42, 58, 70, 50, 64];
export function skeleton({ cards = 4, panels = 1, rows = 5, cols = 5, chart = false } = {}) {
  const bar = (w, cls = '') => `<div class="skel-bar ${cls}" style="width:${w}%"></div>`;
  let html = '<div class="skel-wrap" aria-hidden="true">';
  if (cards) {
    html += `<div class="overview-grid skel-overview">${Array.from({ length: cards }, () =>
      `<div class="metric-card skel-card">${bar(38)}${bar(55, 'lg')}${bar(28, 'sm')}</div>`).join('')}</div>`;
  }
  if (chart) {
    html += `<section class="panel skel-panel"><div class="panel-head">${bar(18)}</div><div class="skel-chart"></div></section>`;
  }
  for (let p = 0; p < panels; p++) {
    html += `<section class="panel skel-panel"><div class="panel-head">${bar(20)}</div><div class="table-scroll"><table class="market-table"><thead><tr>${Array.from({ length: cols }, () => `<th>${bar(70, 'sm')}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: rows }, (_, r) => `<tr>${Array.from({ length: cols }, (_, c) => `<td>${bar(SKEL_WIDTHS[(r * 3 + c) % SKEL_WIDTHS.length])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
  }
  return html + '</div>';
}
