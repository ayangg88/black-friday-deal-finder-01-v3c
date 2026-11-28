# Store Showdown — Black Friday Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/ayangg88/black-friday-deal-finder-01-v3c/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Same product. Four stores. One winner. Store Showdown checks the same Black Friday deals at Amazon, Best Buy, Walmart and Target and puts them in the ring together — the cheapest store takes the bout, and the gap between stores is the shopper's edge.

**26 products · 41 store prices checked · 11 head-to-head showdowns · prices checked 28 Nov 2026, 06:30 UTC.**

## What it is

- **Cheapest-store leaderboard** — counted live from the showdowns: Amazon wins 8 of 11, Best Buy 3, Walmart 3, Target 1 (ties count for every tied store).
- **Biggest price gaps strip** — the products where stores disagree most: iPad (A16) $19.01 apart, AirPods Max 2 $12.99, MacBook Air M5 $10.
- **Showdown cards** — one card per product, every verified store side by side with its price, usual price, discount, store link, check time and source. The cheapest store gets the gold WINNER card; the saving vs the priciest store is shown on each card.
- **Verdicts with evidence** — every product carries NEW LOW, STRONG DEAL or ROUTINE with a one-line reason (e.g. AirPods Pro 3 at $149 is the lowest price 9to5Toys and Tom's Guide have tracked).
- **Working finder** — search, category / store / minimum-discount filters and four sorts (biggest store gap, biggest saving, biggest discount, lowest price), all computed from the deal data. Phone layout under 640px.

Every price was read on 28 Nov 2026 from the store's own product page (Best Buy and Target pages opened live) or from a deals roundup that names the store (The Shortcut, 9to5Toys, Tom's Guide, TradingView / Benzinga). Single-store products are shown solo and marked as such — no second price is ever guessed.

## How to run

Static files, no build step, no network loads:

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

or open `app/index.html` from any static server. To build the submission dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Built for the [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) bounty on make.fun. Referral code: `ye9vf8mj`.
