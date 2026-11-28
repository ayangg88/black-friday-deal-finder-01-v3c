// Filter bar wiring: search, category, store, minimum discount and sort.
// Reads the same filters from the URL on load (?q=&category=&store=&min=&sort=)
// so a filtered view can be linked and screenshotted.

import { PRODUCTS } from './data.js';
import { categories, cheapest, discountPct, priceGap, saving } from './showdown.js';
import { renderCards } from './render.js';

const SORTS = {
  gap: { label: 'Biggest store gap', fn: (a, b) => priceGap(b) - priceGap(a) },
  saving: { label: 'Biggest saving ($)', fn: (a, b) => saving(cheapest(b)) - saving(cheapest(a)) },
  pct: { label: 'Biggest discount (%)', fn: (a, b) => discountPct(cheapest(b)) - discountPct(cheapest(a)) },
  price: { label: 'Lowest price', fn: (a, b) => cheapest(a).price - cheapest(b).price },
};

const state = { q: '', category: 'All', store: 'All', min: 0, sort: 'gap' };

export function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.category !== 'All' && p.category !== state.category) return false;
    if (state.store !== 'All' && !p.offers.some((o) => o.store === state.store)) return false;
    if (discountPct(cheapest(p)) < state.min) return false;
    if (q && !(p.name + ' ' + p.blurb + ' ' + p.category).toLowerCase().includes(q)) return false;
    return true;
  });
  list = [...list].sort(SORTS[state.sort].fn);
  renderCards(list);
}

function fillSelect(select, values) {
  for (const v of values) {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    select.append(opt);
  }
}

export function initFilters() {
  const params = new URLSearchParams(location.search);
  state.q = params.get('q') || '';
  state.category = params.get('category') || 'All';
  state.store = params.get('store') || 'All';
  state.min = Number(params.get('min') || 0);
  state.sort = SORTS[params.get('sort')] ? params.get('sort') : 'gap';

  const q = document.getElementById('f-search');
  const cat = document.getElementById('f-category');
  const store = document.getElementById('f-store');
  const min = document.getElementById('f-min');
  const sort = document.getElementById('f-sort');

  fillSelect(cat, ['All', ...categories()]);
  fillSelect(store, ['All', 'Amazon', 'Best Buy', 'Walmart', 'Target']);
  fillSelect(min, ['0', '20', '40', '60']);
  min.querySelectorAll('option').forEach((o) => {
    o.textContent = o.value === '0' ? 'Any discount' : o.value + '% off or more';
  });
  for (const [key, s] of Object.entries(SORTS)) {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = s.label;
    sort.append(opt);
  }

  q.value = state.q;
  cat.value = categories().includes(state.category) ? state.category : 'All';
  store.value = ['Amazon', 'Best Buy', 'Walmart', 'Target'].includes(state.store) ? state.store : 'All';
  min.value = ['0', '20', '40', '60'].includes(String(state.min)) ? String(state.min) : '0';
  sort.value = state.sort;

  q.addEventListener('input', () => { state.q = q.value; applyFilters(); });
  cat.addEventListener('change', () => { state.category = cat.value; applyFilters(); });
  store.addEventListener('change', () => { state.store = store.value; applyFilters(); });
  min.addEventListener('change', () => { state.min = Number(min.value); applyFilters(); });
  sort.addEventListener('change', () => { state.sort = sort.value; applyFilters(); });

  document.getElementById('f-reset').addEventListener('click', () => {
    state.q = ''; state.category = 'All'; state.store = 'All'; state.min = 0; state.sort = 'gap';
    q.value = ''; cat.value = 'All'; store.value = 'All'; min.value = '0'; sort.value = 'gap';
    applyFilters();
  });

  applyFilters();
}
