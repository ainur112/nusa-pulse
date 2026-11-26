// Nusa Pulse — the single-page reader. Hash routes are real, linkable pages; every control below works offline.
import { years, economy, people, provinces, provinceTotal, highlights } from './data.js';
import { barChart, lineChart, sparkline, donut, provinceGrid, pyramid, rankBars } from './charts.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');
const sections = [
  ['overview', 'Overview'],
  ['economy', 'Economy'],
  ['people', 'People'],
  ['regions', 'Regions'],
  ['sources', 'Sources'],
];

nav.innerHTML = sections.map(([k, label]) => `<a href="#/${k}" data-nav="${k}">${label}</a>`).join('');

function route() {
  const key = (location.hash.match(/^#\/([\w-]+)/) || [])[1] || 'overview';
  const view = sections.some(([k]) => k === key) ? key : 'overview';
  window.__shotReady = false;
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === view));
  document.body.dataset.view = view;
  document.title = `${sections.find(([k]) => k === view)[1]} — Nusa Pulse`;
  app.innerHTML = ({
    overview: overviewView,
    economy: economyView,
    people: peopleView,
    regions: regionsView,
    sources: sourcesView,
  })[view]();
  bind(view);
  window.scrollTo(0, 0);
  requestAnimationFrame(() => { window.__shotReady = true; });
}

function pageHead(kicker, title, lede) {
  return `<div class="page-head"><span class="kicker">${kicker}</span><h1>${title}</h1><p>${lede}</p></div>`;
}

function overviewView() {
  const kpis = highlights.map((h) => `<div class="kpi"><span class="kpi-value">${h.value}</span><span class="kpi-label">${h.label}</span><span class="kpi-note">${h.note}</span></div>`).join('');
  return `
  <section class="hero">
    <div class="hero-copy">
      <span class="kicker">THE COUNTRY, IN NUMBERS</span>
      <h1>Indonesia moves.<br><em>Here is the pulse.</em></h1>
      <p>Ten years of growth, 34 provinces, 281.6 million people — one clear, offline read of the world's fourth-largest nation.</p>
      <div class="hero-actions"><a class="btn primary" href="#/economy">Explore the economy →</a><a class="btn ghost" href="#/regions">Meet the provinces</a></div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="art-ring ring-a"></div><div class="art-ring ring-b"></div>
      <div class="art-card"><span>GDP 2024</span><b>$1.40T</b><span class="art-spark">${sparkline(economy.gdp)}</span></div>
      <div class="art-chip chip-a">5.03% growth</div><div class="art-chip chip-b">34 provinces</div>
    </div>
  </section>
  <section class="kpi-strip">${kpis}</section>
  <section class="feature-grid">
    <article class="card wide"><div class="card-head"><div><span class="kicker">ECONOMY</span><h2>A trillion-dollar economy, still growing</h2><p>Output at current prices, US$ billion</p></div><a class="more" href="#/economy">Open economy →</a></div>${barChart(economy.gdp, years, { height: 250, highlight: 9 })}</article>
    <article class="card"><div class="card-head"><div><span class="kicker">DECADE</span><h2>One sharp dip, then a rebound</h2><p>GDP growth, % a year</p></div></div>${lineChart(economy.growth, years, { height: 250, zero: true, color: '#e4572e' })}</article>
  </section>
  <section class="band">
    <div class="band-copy"><span class="kicker">A LIVING ATLAS</span><h2>From Aceh to Papua, every province has a number.</h2><p>Each tile is coloured by its 2020 census population. Hover, search or sort the full table on the Regions page.</p><a class="btn primary" href="#/regions">Open the atlas →</a></div>
    <div class="band-chart">${provinceGrid(provinces, 48.78)}</div>
  </section>`;
}

function economyView() {
  return `
  ${pageHead('ECONOMY', 'The long climb, and the year it stopped', 'Pick a year to see where output, growth and prices stood. Figures are cited on the Sources page.')}
  <section class="control-bar">
    <label for="yearSelect">Observation year</label>
    <select id="yearSelect">${years.map((y, i) => `<option value="${i}" ${i === 9 ? 'selected' : ''}>${y}</option>`).join('')}</select>
    <div id="yearCards" class="mini-kpis"></div>
  </section>
  <section class="feature-grid">
    <article class="card"><div class="card-head"><div><span class="kicker">OUTPUT</span><h2>GDP, 2015–2024</h2><p>US$ billion, current prices</p></div></div>${barChart(economy.gdp, years, { height: 260, highlight: 9 })}</article>
    <article class="card"><div class="card-head"><div><span class="kicker">GROWTH</span><h2>Year on year, %</h2><p>The 2020 contraction is visible at a glance</p></div></div>${lineChart(economy.growth, years, { height: 260, zero: true, color: '#e4572e' })}</article>
  </section>
  <section class="split">
    <article class="card"><div class="card-head"><div><span class="kicker">PRICES</span><h2>Inflation, December on December</h2><p>Percent</p></div></div>${lineChart(economy.inflation, years, { height: 250, color: '#e2a03f' })}</article>
    <article class="card"><div class="card-head"><div><span class="kicker">MIX</span><h2>What makes the output</h2><p>Share of GDP, approximate</p></div></div>${donut(economy.sectors)}</article>
  </section>
  <p class="footnote">Sources: World Bank World Development Indicators and BPS national accounts. Values are rounded for display.</p>`;
}

function peopleView() {
  return `
  ${pageHead('PEOPLE', 'A young, crowded, moving country', "Indonesia's population pyramid, its long march to the cities, and the numbers behind daily life.")}
  <section class="kpi-strip">
    <div class="kpi"><span class="kpi-value">281.6M</span><span class="kpi-label">People</span><span class="kpi-note">2024 estimate</span></div>
    <div class="kpi"><span class="kpi-value">57.3%</span><span class="kpi-label">Urban</span><span class="kpi-note">of the population</span></div>
    <div class="kpi"><span class="kpi-value">30.7</span><span class="kpi-label">Median age</span><span class="kpi-note">years</span></div>
    <div class="kpi"><span class="kpi-value">71.9</span><span class="kpi-label">Life expectancy</span><span class="kpi-note">years</span></div>
  </section>
  <section class="split">
    <article class="card wide"><div class="card-head"><div><span class="kicker">STRUCTURE</span><h2>The population pyramid</h2><p>Share of total population, male and female</p></div><div class="legend"><span class="dot teal"></span>Male <span class="dot coral"></span>Female</div></div>${pyramid(people.pyramid)}</article>
    <article class="card"><div class="card-head"><div><span class="kicker">MOVEMENT</span><h2>Living in cities</h2><p>Urban share, %</p></div></div>${lineChart(people.urbanTrend, people.urbanYears, { height: 250, color: '#0e7c7b' })}</article>
  </section>
  <section class="control-bar">
    <div><b>Data view</b><span class="hint"> Switch between the chart and the underlying figures.</span></div>
    <div class="segmented"><button class="seg active" data-mode="chart">Chart</button><button class="seg" data-mode="table">Table</button></div>
  </section>
  <section class="card" id="urbanPanel"></section>
  <p class="footnote">Sources: BPS 2020 Census and 2024 estimates; World Bank urban population series.</p>`;
}

function regionsView() {
  const sorted = [...provinces].sort((a, b) => b.pop - a.pop);
  return `
  ${pageHead('REGIONS', 'Thirty-four provinces, one country', 'Search by province or capital, sort the figures, or read the atlas. The colour key follows population size.')}
  <section class="atlas">
    <div class="card"><div class="card-head"><div><span class="kicker">ATLAS</span><h2>Population by province</h2><p>2020 census, millions</p></div></div>${provinceGrid(provinces, 48.78)}<div class="legend scale"><span class="swatch s1"></span>small <span class="swatch s2"></span>mid <span class="swatch s3"></span>large</div></div>
    <div class="card"><div class="card-head"><div><span class="kicker">LEADERS</span><h2>The six largest</h2><p>Share of the 270.2M counted in 2020</p></div></div>${rankBars(sorted.slice(0, 6))}</div>
  </section>
  <section class="card">
    <div class="card-head"><div><span class="kicker">DIRECTORY</span><h2>Every province, with its figures</h2></div></div>
    <div class="table-controls"><input id="provSearch" type="search" placeholder="Find a province or capital…" aria-label="Find a province"><div class="segmented"><button class="seg active" data-sort="pop">Population</button><button class="seg" data-sort="name">Name</button><button class="seg" data-sort="code">Code</button></div></div>
    <table class="data-table"><thead><tr><th>Province</th><th>Capital</th><th>Population, 2020</th><th>Share</th></tr></thead><tbody id="provRows"></tbody></table>
  </section>
  <p class="footnote">Source: Badan Pusat Statistik, 2020 Population Census. Figures are rounded to two decimals.</p>`;
}

function sourcesView() {
  return `
  ${pageHead('SOURCES', 'Where the numbers come from', 'Every figure shown here is embedded in the site. Nothing is fetched when the page opens.')}
  <section class="card prose">
    <h2>Primary sources</h2>
    <dl>
      <dt>World Bank, World Development Indicators</dt><dd>GDP at current US$ prices, GDP growth, inflation and urban population share.</dd>
      <dt>Badan Pusat Statistik (BPS)</dt><dd>2020 Population Census by province; 2024 population estimate; national accounts.</dd>
    </dl>
    <h2>Method</h2>
    <p>Annual series are shown for 2015–2024. GDP is in current US$ billions. Growth is the year-on-year change in real output. Inflation is December on December. Provincial populations are the 2020 census counts, rounded to two decimals for display; the atlas colour scale runs from pale teal at 0.7M to coral at 48.8M.</p>
    <h2>About this site</h2>
    <p>Nusa Pulse is an independent statistical reader built as a set of static files. It has no brand or content borrowed from any statistics agency. Charts are drawn as inline SVG from the numbers in <code>data.js</code>, so the whole site works from a folder with no connection.</p>
    <a class="btn primary" href="#/overview">Back to the overview →</a>
  </section>`;
}

function yearCards(i) {
  const fmt = (n, unit) => `${n.toFixed(2)}${unit}`;
  return `<div class="kpi"><span class="kpi-value">$${economy.gdp[i].toLocaleString()}B</span><span class="kpi-label">GDP</span><span class="kpi-note">${years[i]}</span></div>
  <div class="kpi"><span class="kpi-value">${fmt(economy.growth[i], '%')}</span><span class="kpi-label">Growth</span><span class="kpi-note">${years[i]}</span></div>
  <div class="kpi"><span class="kpi-value">${fmt(economy.inflation[i], '%')}</span><span class="kpi-label">Inflation</span><span class="kpi-note">${years[i]}</span></div>`;
}

function renderProvRows(sort = 'pop', query = '') {
  const q = query.trim().toLowerCase();
  const rows = provinces.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.code.toLowerCase().includes(q));
  rows.sort((a, b) => sort === 'pop' ? b.pop - a.pop : a[sort].localeCompare(b[sort]));
  document.getElementById('provRows').innerHTML = rows.map((p) => `<tr><td><b>${p.name}</b><small>${p.code}</small></td><td>${p.capital}</td><td>${p.pop.toFixed(2)}M</td><td>${(p.pop / provinceTotal * 100).toFixed(2)}%</td></tr>`).join('') || '<tr><td colspan="4">No matching province.</td></tr>';
}

function bind(view) {
  if (view === 'economy') {
    const sel = document.getElementById('yearSelect');
    const cards = document.getElementById('yearCards');
    cards.innerHTML = yearCards(9);
    sel.addEventListener('change', () => {
      cards.innerHTML = yearCards(Number(sel.value));
      const chart = document.querySelectorAll('#app .card svg')[0];
      if (chart) chart.innerHTML = barChart(economy.gdp, years, { height: 260, highlight: Number(sel.value) }).match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1];
    });
  }
  if (view === 'people') {
    const panel = document.getElementById('urbanPanel');
    const draw = (mode) => {
      panel.innerHTML = mode === 'chart'
        ? `<div class="card-head"><div><span class="kicker">URBAN SHARE</span><h2>2018 – 2024</h2></div></div>${lineChart(people.urbanTrend, people.urbanYears, { height: 250, color: '#0e7c7b' })}`
        : `<div class="card-head"><div><span class="kicker">URBAN SHARE</span><h2>The figures behind the line</h2></div></div><table class="data-table"><thead><tr><th>Year</th><th>Urban share</th></tr></thead><tbody>${people.urbanYears.map((y, i) => `<tr><td>${y}</td><td>${people.urbanTrend[i].toFixed(1)}%</td></tr>`).join('')}</tbody></table>`;
      document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    };
    draw('chart');
    document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => draw(b.dataset.mode)));
  }
  if (view === 'regions') {
    renderProvRows();
    document.getElementById('provSearch').addEventListener('input', (e) => renderProvRows(document.querySelector('[data-sort].active').dataset.sort, e.target.value));
    document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => {
      document.querySelectorAll('[data-sort]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      renderProvRows(b.dataset.sort, document.getElementById('provSearch').value);
    }));
  }
}

document.getElementById('navToggle').addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  document.getElementById('navToggle').setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', route);
route();
