// Showdown math: pure functions over the deal data. No DOM here, so the
// leaderboard and the price-gap strip always agree with the cards below.

import { PRODUCTS, STORES } from './data.js';

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function discountPct(offer) {
  if (!offer.was || offer.was <= offer.price) return 0;
  return Math.round(((offer.was - offer.price) / offer.was) * 100);
}

export function saving(offer) {
  return Math.max(0, (offer.was || offer.price) - offer.price);
}

// Cheapest offer(s) of a product. Ties share the win.
export function winners(product) {
  const low = Math.min(...product.offers.map((o) => o.price));
  return product.offers.filter((o) => o.price === low);
}

export function cheapest(product) {
  return winners(product)[0];
}

export function priciest(product) {
  return product.offers.reduce((a, b) => (b.price > a.price ? b : a), product.offers[0]);
}

// Dollars between the cheapest and the priciest store for one product.
export function priceGap(product) {
  if (product.offers.length < 2) return 0;
  return priciest(product).price - cheapest(product).price;
}

// How many showdowns each store wins (ties count for every tied store).
export function storeWins() {
  const wins = Object.fromEntries(STORES.map((s) => [s, 0]));
  let showdowns = 0;
  for (const p of PRODUCTS) {
    if (p.offers.length < 2) continue;
    showdowns++;
    for (const w of winners(p)) wins[w.store]++;
  }
  return STORES.map((store) => ({ store, wins: wins[store], showdowns }))
    .sort((a, b) => b.wins - a.wins || a.store.localeCompare(b.store));
}

// Products ranked by how far apart their stores' prices are.
export function biggestGaps(limit) {
  return PRODUCTS.filter((p) => p.offers.length > 1)
    .map((p) => ({ product: p, gap: priceGap(p) }))
    .sort((a, b) => b.gap - a.gap || a.product.name.localeCompare(b.product.name))
    .slice(0, limit);
}

export function multiStoreCount() {
  return PRODUCTS.filter((p) => p.offers.length > 1).length;
}

export function totalOffers() {
  return PRODUCTS.reduce((n, p) => n + p.offers.length, 0);
}

export function totalSaving() {
  return PRODUCTS.reduce((n, p) => n + saving(cheapest(p)), 0);
}

export function categories() {
  return [...new Set(PRODUCTS.map((p) => p.category))].sort();
}
