const rows = Array.from(document.querySelectorAll('#catalog li'));
const access = document.querySelector('#access');
const strategy = document.querySelector('#strategy');
const freeRows = rows.filter(row => row.dataset.tier === 'free');

function filterCatalog() {
  for (const row of rows) row.hidden = access.value !== 'all' && row.dataset.tier !== access.value;
  document.querySelector('#count').textContent = rows.filter(row => !row.hidden).length + ' strategies';
}

const chart = document.querySelector('#open-chart');

function showSelection() {
  const row = freeRows.find(item => item.dataset.key === strategy.value);
  chart.hidden = !row;
  if (row) {
    const target = new URL('https://aitraceroot.pro/v3/strategies');
    target.searchParams.set('view', 'backtest');
    target.searchParams.set('strategy', row.dataset.strategy);
    chart.href = target.href;
  } else {
    chart.removeAttribute('href');
  }
  document.querySelector('#selection').textContent = row
    ? row.querySelector('small').textContent
    : 'This member chart requires a verified, eligible wallet in the hosted terminal. Choose A, B or C to explore a free strategy here.';
}

for (const row of freeRows) {
  strategy.add(new Option(row.querySelector('strong').textContent, row.dataset.key));
}
access.addEventListener('change', filterCatalog);
strategy.addEventListener('change', showSelection);
const params = new URLSearchParams(location.search);
const selected = freeRows.find(row => row.dataset.strategy === params.get('strategy'));
if (params.has('study')) strategy.selectedIndex = -1;
else if (selected) strategy.value = selected.dataset.key;
showSelection();
