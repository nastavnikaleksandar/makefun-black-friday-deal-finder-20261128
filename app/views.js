const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const money = (d, amount) => new Intl.NumberFormat('en-US', { style: 'currency', currency: d.currency, maximumFractionDigits: 0 }).format(amount);
export const percentOff = (d) => Math.round((1 - d.salePrice / d.regularPrice) * 100);
export const qualityLabel = { 'new-low':'New low', strong:'Strong price', routine:'Routine markdown', inflated:'Check reference price' };
export const qualityClass = { 'new-low':'low', strong:'strong', routine:'routine', inflated:'caution' };
const checked = (iso) => new Date(iso).toLocaleString('en-US', { month:'short', day:'numeric', hour:'numeric', minute:'2-digit', timeZone:'UTC' }) + ' UTC';

export function card(d) {
  const pct = percentOff(d);
  const sourceHost = new URL(d.source).hostname.replace(/^www\./, '');
  return `<article class="deal-card">
    <div class="card-top"><span class="category">${escape(d.category)}</span><span class="discount">-${pct}%</span></div>
    <h3>${escape(d.title)}</h3><div class="store">${escape(d.store)}</div>
    <div class="price-line"><strong>${money(d, d.salePrice)}</strong><del>${money(d, d.regularPrice)}</del><span>save ${money(d, d.regularPrice-d.salePrice)}</span></div>
    <div class="deal-signal ${qualityClass[d.quality]}"><b>${qualityLabel[d.quality]}</b><span>${escape(d.evidence)}</span></div>
    <div class="card-foot"><span>Checked ${checked(d.checkedAt)}</span><a href="${escape(d.url)}" target="_blank" rel="noopener noreferrer">Shop ${escape(d.store)} <span aria-hidden="true">↗</span></a></div>
    <a class="source-link" href="${escape(d.source)}" target="_blank" rel="noopener noreferrer">Evidence: ${escape(sourceHost)} ↗</a>
  </article>`;
}

const options = (values, allLabel) => `<option value="">${allLabel}</option>${values.map((v) => `<option value="${escape(v)}">${escape(v)}</option>`).join('')}`;

export function list(deals) {
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const categories = [...new Set(deals.map((d) => d.category))].sort();
  const best = [...deals].sort((a,b) => percentOff(b) - percentOff(a))[0];
  const average = Math.round(deals.reduce((sum, d) => sum + percentOff(d), 0) / deals.length);
  const cautious = deals.filter((d) => d.quality === 'inflated').length;
  return `<div class="dashboard">
    <section class="hero">
      <div class="hero-copy"><div class="kicker"><span class="live-dot"></span> FIELD NOTES / 2026</div><h1>Buy the price.<br><em>Not the hype.</em></h1><p>Independent price checks for Black Friday and Cyber Monday. Every listing carries its receipt.</p><div class="hero-meta"><span>BLACK FRIDAY · CYBER MONDAY</span><span>${deals.length} evidence-backed listings</span></div></div>
      <div class="hero-stamp"><span>DEALSCOPE<br>INDEX</span><strong>26</strong><small>VOL. 01 / NOV</small></div>
    </section>
    <section class="metrics" aria-label="Deal market summary">
      <div><span class="metric-label">TRACKED DEALS</span><strong id="metric-count">${deals.length}</strong><small>across ${stores.length} retailers</small></div>
       <div class="best-metric"><span class="metric-label">DEEPEST LISTED CUT</span><strong>${percentOff(best)}% <small>OFF</small></strong><small>${escape(best.title)} · ${escape(best.store)}</small></div>
       <div><span class="metric-label">REFERENCE-PRICE FLAGS</span><strong>${cautious}</strong><small>large stated cuts merit caution</small></div>
    </section>
    <section class="market-strip"><div><span class="metric-label">RETAILERS</span>${stores.map((s) => `<button class="chip store-chip" data-store="${escape(s)}">${escape(s)}</button>`).join('')}</div><div><span class="metric-label">CATEGORIES</span>${categories.slice(0,6).map((c) => `<button class="chip category-chip" data-category="${escape(c)}">${escape(c)}</button>`).join('')}</div></section>
    <section class="finder" aria-labelledby="finder-title">
      <div class="finder-heading"><div><span class="kicker">THE PRICE BOARD</span><h2 id="finder-title">Worth a closer look</h2><p>Sorted by discount. Check the evidence before you check out.</p></div><div class="view-toggle" role="group" aria-label="Deal layout"><button class="view-button active" data-view="grid" aria-pressed="true">Grid</button><button class="view-button" data-view="list" aria-pressed="false">List</button></div></div>
      <form class="filters" id="filters">
         <label class="search-field"><span>Search products or stores</span><input name="q" type="search" placeholder="Try headphones, Amazon..." autocomplete="off"></label>
        <label><span>Category</span><select name="category">${options(categories,'All categories')}</select></label>
        <label><span>Store</span><select name="store">${options(stores,'All stores')}</select></label>
        <label><span>Minimum off</span><select name="minimum"><option value="0">Any discount</option><option value="10">10% or more</option><option value="20">20% or more</option><option value="30">30% or more</option><option value="50">50% or more</option></select></label>
        <label><span>Sort by</span><select name="sort"><option value="discount">Biggest discount</option><option value="price">Lowest price</option><option value="saving">Largest savings</option><option value="name">Product name</option></select></label>
      </form>
       <div class="result-line"><span id="result-count" aria-live="polite">Showing ${deals.length} of ${deals.length} deals</span><button id="clear-filters" class="clear-button" type="button">Clear filters</button></div>
       <div id="deal-results" class="deal-grid">${[...deals].sort((a,b) => percentOff(b) - percentOff(a)).map(card).join('')}</div>
      <div id="empty-state" class="empty-state" hidden><span class="empty-mark">∅</span><h3>No prices in this aisle</h3><p>Try another search or loosen a filter to see matching verified listings.</p><button type="button" id="empty-clear">Reset the board</button></div>
    </section>
     <section class="methodology" id="method"><span class="method-number">01</span><div><h2>How this board is checked</h2><p>Prices were read from CNET’s retailer-named Black Friday 2026 roundup on Nov 28 at ${escape(checked(deals[0]?.checkedAt ?? ''))}. Every card links to that evidence and to the named retailer destination. Retailer stock and prices can change after this snapshot.</p><p>Signals are deliberately restrained: “new low” is used only when the source explicitly supports it; “strong” describes a notable reduction, “routine” a modest markdown, and “check reference price” flags unusually large stated savings that deserve skepticism. The percentage is calculated from the sale and stated regular prices. Confirm seller, availability and current price at checkout.</p></div></section>
  </div>`;
}

export function filteredCards(deals, state) {
  const query = state.q.trim().toLowerCase();
  let shown = deals.filter((d) => (!query || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(query)) && (!state.category || d.category === state.category) && (!state.store || d.store === state.store) && percentOff(d) >= Number(state.minimum || 0));
  shown.sort((a,b) => state.sort === 'price' ? a.salePrice-b.salePrice : state.sort === 'saving' ? (b.regularPrice-b.salePrice)-(a.regularPrice-a.salePrice) : state.sort === 'name' ? a.title.localeCompare(b.title) : percentOff(b)-percentOff(a));
  return shown;
}

export function deal(d) {
  return `<section class="detail-panel"><a href="#/" class="back-link">← Back to the price board</a>${card(d)}<p class="detail-note">Prices are snapshots, not guarantees. Confirm the amount and seller on the retailer page.</p></section>`;
}

export function missing() { return '<section class="empty-state"><h1>That listing is off the board</h1><a href="#/">Return to all checked deals</a></section>'; }
