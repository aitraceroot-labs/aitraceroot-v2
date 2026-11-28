

export function collapseCard({ title, summary, error, retryLabel, dataSources, extraNote }) {
  const retry = retryLabel ? `<button class="terminal-btn primary collapse-retry" type="button">${escapeHtml(retryLabel)}</button>` : '';
  const errBlock = error ? `<p class="collapse-error">${escapeHtml(error)}</p>` : '';
  const sources = Array.isArray(dataSources) && dataSources.length
    ? `<div class="collapse-sources">
        <h4>Asset Research Links</h4>
        <div class="sources-grid">${dataSources.map(s => `
          <a class="source-card" href="${escapeHtml(s.url || '#')}" target="_blank" rel="noreferrer">
            <span class="source-name">${escapeHtml(s.name)}</span>
            <span class="source-desc">${escapeHtml(s.desc || '')}</span>
            <span class="source-status ${escapeHtml(s.statusClass || 'loading')}">${escapeHtml(s.statusLabel || 'Checking')}</span>
          </a>`).join('')}</div>
      </div>` : '';
  const note = extraNote ? `<p class="collapse-note">${escapeHtml(extraNote)}</p>` : '';
  return `<div class="collapse-card">
    <div class="collapse-head" role="button" tabindex="0" aria-expanded="false">
      <span class="collapse-state" aria-hidden="true">▾</span>
      <div class="collapse-head-main">
        <strong class="collapse-title">${escapeHtml(title || 'Load failed')}</strong>
        ${summary ? `<span class="collapse-summary">${escapeHtml(summary)}</span>` : ''}
      </div>
      ${retry}
    </div>
    <div class="collapse-body"><div>
      <div class="collapse-content">
        ${errBlock}
        ${sources}
        ${note}
      </div>
    </div></div>
  </div>`;
}

export function bindCollapse(root, opts = {}) {
  root.querySelectorAll('.collapse-card').forEach(card => {
    const head = card.querySelector('.collapse-head');
    if (!head) return;
    const toggle = (ev) => {

      if (ev && ev.target && ev.target.closest && ev.target.closest('.collapse-retry')) return;
      const open = card.classList.toggle('open');
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    head.addEventListener('click', toggle);
    head.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); }
    });
    const retryBtn = card.querySelector('.collapse-retry');
    if (retryBtn && opts.onRetry) {
      retryBtn.addEventListener('click', e => { e.stopPropagation(); opts.onRetry(); });
    }
  });
}

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
