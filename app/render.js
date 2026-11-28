// Renders the showdown arena: leaderboard, price-gap strip and product cards.
// All text comes from data.js; all numbers from showdown.js.

import { CHECKED_AT, PRODUCTS, VERDICTS } from './data.js';
import {
  biggestGaps,
  cheapest,
  discountPct,
  money,
  multiStoreCount,
  priceGap,
  priciest,
  saving,
  storeWins,
  totalOffers,
  totalSaving,
  winners,
} from './showdown.js';

const STORE_CLASS = {
  Amazon: 'store-amazon',
  'Best Buy': 'store-bestbuy',
  Walmart: 'store-walmart',
  Target: 'store-target',
};

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

export function renderStats() {
  const box = document.getElementById('stats');
  box.replaceChildren();
  const stats = [
    [String(PRODUCTS.length), 'products in the ring'],
    [String(multiStoreCount()), 'head-to-head showdowns'],
    [String(totalOffers()), 'store prices checked'],
    [money(totalSaving()), 'saved at the cheapest store'],
  ];
  for (const [num, label] of stats) {
    const d = el('div', 'stat');
    d.append(el('div', 'stat-num', num), el('div', 'stat-label', label));
    box.append(d);
  }
  document.getElementById('checked-line').textContent =
    'All prices checked ' + CHECKED_AT + ' — every price below names its store, its link and its source.';
}

export function renderLeaderboard() {
  const rows = storeWins();
  const list = document.getElementById('leaderboard');
  list.replaceChildren();
  const medals = ['1st', '2nd', '3rd', '4th'];
  rows.forEach((row, i) => {
    const li = el('li', 'board-row' + (i === 0 ? ' board-champ' : ''));
    const rank = el('span', 'board-rank', medals[i]);
    const name = el('span', 'board-store ' + (STORE_CLASS[row.store] || ''), row.store);
    const bar = el('span', 'board-bar');
    const fill = el('span', 'board-fill');
    fill.style.width = Math.max(6, (row.wins / Math.max(1, rows[0].wins)) * 100) + '%';
    bar.append(fill);
    const wins = el('span', 'board-wins', row.wins + (row.wins === 1 ? ' win' : ' wins'));
    const note = el('span', 'board-note', 'cheapest on ' + row.wins + ' of ' + row.showdowns + ' showdowns');
    li.append(rank, name, bar, wins, note);
    list.append(li);
  });
}

export function renderGaps() {
  const gaps = biggestGaps(5);
  const strip = document.getElementById('gap-strip');
  strip.replaceChildren();
  for (const { product, gap } of gaps) {
    const card = el('article', 'gap-card');
    const low = cheapest(product);
    const high = priciest(product);
    card.append(
      el('div', 'gap-amount', money(gap) + ' apart'),
      el('div', 'gap-name', product.name),
      el('div', 'gap-line', low.store + ' ' + money(low.price) + '  vs  ' + high.store + ' ' + money(high.price)),
    );
    card.addEventListener('click', () => {
      document.getElementById('card-' + product.id).scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    strip.append(card);
  }
  document.getElementById('gap-note').textContent =
    'Stores mostly price-match each other this year — these are the rare products where picking the right store actually pays.';
}

function offerNode(product, offer) {
  const isWin = winners(product).some((w) => w.store === offer.store);
  const box = el('div', 'offer' + (isWin ? ' offer-winner' : ''));
  const head = el('div', 'offer-head');
  head.append(el('span', 'offer-store ' + (STORE_CLASS[offer.store] || ''), offer.store));
  if (isWin) head.append(el('span', 'winner-badge', 'WINNER'));
  box.append(head);
  box.append(el('div', 'offer-price', money(offer.price)));
  const was = el('div', 'offer-was');
  was.append(el('s', null, money(offer.was)), el('span', 'offer-pct', ' −' + discountPct(offer) + '%'));
  box.append(was);
  box.append(el('div', 'offer-save', 'Save ' + money(saving(offer)) + ' vs usual'));
  const buy = el('a', 'offer-buy', 'Buy at ' + offer.store);
  buy.href = offer.link;
  buy.target = '_blank';
  buy.rel = 'noopener';
  box.append(buy);
  const meta = el('div', 'offer-meta');
  meta.append(
    el('span', null, 'Checked ' + CHECKED_AT),
    el('span', null, 'Source: ' + offer.source),
  );
  box.append(meta);
  return box;
}

function productCard(product) {
  const card = el('article', 'fight-card');
  card.id = 'card-' + product.id;
  const head = el('header', 'fight-head');
  const titles = el('div', 'fight-titles');
  titles.append(el('h3', 'fight-name', product.name));
  titles.append(el('p', 'fight-blurb', product.blurb));
  const verdict = VERDICTS[product.verdict];
  const badge = el('div', 'verdict verdict-' + product.verdict.toLowerCase());
  badge.append(el('span', 'verdict-label', verdict.label), el('span', 'verdict-note', verdict.note));
  head.append(titles, badge);
  card.append(head);

  const arena = el('div', 'arena' + (product.offers.length >= 4 ? ' arena-4' : ''));
  const sorted = [...product.offers].sort((a, b) => a.price - b.price);
  sorted.forEach((offer, i) => {
    arena.append(offerNode(product, offer));
    if (i < sorted.length - 1) arena.append(el('div', 'vs', 'VS'));
  });
  if (product.offers.length === 1) {
    const solo = el('p', 'solo-note', 'Only one store checked for this product — no showdown yet. ' +
      'We list it solo rather than guess a second price.');
    card.append(arena, solo);
  } else {
    const gap = priceGap(product);
    const low = cheapest(product);
    const high = priciest(product);
    const foot = el('p', 'fight-foot');
    foot.textContent = gap > 0
      ? 'Shopping edge: ' + low.store + ' beats ' + high.store + ' by ' + money(gap) + ' on this product.'
      : 'Dead heat: every store charges the same ' + money(low.price) + ' — pick whoever delivers fastest.';
    card.append(arena, foot);
  }

  const evidence = el('p', 'fight-evidence');
  evidence.append(el('strong', null, 'Why it\u2019s a deal: '), document.createTextNode(product.evidence));
  card.append(evidence);
  const cat = el('span', 'fight-cat', product.category);
  card.append(cat);
  return card;
}

export function renderCards(products) {
  const grid = document.getElementById('arena-grid');
  grid.replaceChildren();
  for (const p of products) grid.append(productCard(p));
  const count = document.getElementById('result-count');
  count.textContent = products.length === PRODUCTS.length
    ? PRODUCTS.length + ' products · ' + totalOffers() + ' store prices'
    : 'Showing ' + products.length + ' of ' + PRODUCTS.length + ' products';
  document.getElementById('empty').hidden = products.length !== 0;
}
