import { deals } from './data.js';
import { card, deal, filteredCards, list, missing } from './views.js';

const app = document.getElementById('app');
const checkedAt = deals[0]?.checkedAt ?? '';

function renderBoard() {
  app.innerHTML = list(deals);
  const form = app.querySelector('#filters');
  const results = app.querySelector('#deal-results');
  const count = app.querySelector('#result-count');
  const empty = app.querySelector('#empty-state');
  let layout = 'grid';
  const update = () => {
    const state = Object.fromEntries(new FormData(form));
    const shown = filteredCards(deals, state);
    results.innerHTML = shown.map(card).join('');
    results.classList.toggle('list-view', layout === 'list');
    count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
    app.querySelector('#metric-count').textContent = shown.length;
    empty.hidden = shown.length > 0;
    results.hidden = shown.length === 0;
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  app.querySelector('#clear-filters').addEventListener('click', () => { form.reset(); update(); form.elements.q.focus(); });
  app.querySelector('#empty-clear').addEventListener('click', () => { form.reset(); update(); });
  app.querySelectorAll('.view-button').forEach((button) => button.addEventListener('click', () => {
    layout = button.dataset.view;
    app.querySelectorAll('.view-button').forEach((item) => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    update();
  }));
  app.querySelectorAll('.store-chip').forEach((button) => button.addEventListener('click', () => { form.elements.store.value = button.dataset.store; update(); form.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  app.querySelectorAll('.category-chip').forEach((button) => button.addEventListener('click', () => { form.elements.category.value = button.dataset.category; update(); form.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  update();
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    let requestedId = '';
    try { requestedId = decodeURIComponent(match[1]); } catch { requestedId = ''; }
    const found = deals.find((item) => item.id === requestedId);
    document.title = `${found ? found.title : 'Listing not found'} | DealScope 2026`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'DealScope 2026 | Black Friday price board';
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => { document.documentElement.dataset.checked = checkedAt; });
render();
