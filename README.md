# DealScope — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nastavnikaleksandar/makefun-black-friday-deal-finder-20261128/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nastavnikaleksandar/makefun-black-friday-deal-finder-20261128/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static, offline-first board for comparing real Black Friday offers. DealScope keeps the product price, stated reference price, retailer, evidence source and last-check time together so a large discount is not automatically presented as a good deal.

## Features

- Search 18 listed offers by product, retailer or category.
- Filter by category and minimum stated discount; sort by discount or price.
- Responsive card and list views, with a detail view for each offer.
- Reference-price warnings for unusually large stated reductions.
- Direct links to the retailer and the source used to check each offer.
- No runtime API calls, external scripts or installed dependencies; all application assets are shipped in `app/`.

## Data and limitations

The current snapshot was checked on 28 November 2026 against CNET's Black Friday deal roundup and its linked deal cards. Prices and availability can change at the retailer. The stated reference price is the source's comparison price, not a guarantee of the product's historical low. Offers marked for reference-price review should be compared with recent prices before purchase.

## Run locally

Use Node.js 22.18 or later:

```bash
node main.ts
```

The program writes the dossier and site assets to `/output` by default. For local browser review, run:

```bash
node serve.ts --port 8787
```

Then open `http://127.0.0.1:8787/`.
