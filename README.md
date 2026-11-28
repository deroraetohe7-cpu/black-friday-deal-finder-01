# Friday Price Check

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/deroraetohe7-cpu/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/deroraetohe7-cpu/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Real Black Friday and Cyber Monday deals, found and checked by an agent on
November 28, 2026 — each with its product, store, store link, sale price,
usual price, discount, the time its price was checked, and a verdict on
whether it is really a deal.

Entered on [make.fun](https://make.fun/bounty/black-friday-deal-finder-01) — "Build the best real Black Friday deal finder", $250 in USDC.

## The site

37 deals at Amazon, Best Buy, Walmart and Target, from $19.99 (Fire TV Stick 4K)
to $1,399.99 (LG 77-inch C6 OLED). Every deal carries a verdict:

- **NEW LOW** — no lower price is on record (AirPods Pro 3 at $149, Dyson V9 at
  $269.95, the 65-inch Hisense TV at $228, the TCL QM8 at 70% off)
- **STRONG DEAL** — a deep cut on a product that rarely drops this far
- **ROUTINE SALE** — a modest cut, or a price the product hits most holidays

Search by product, store or category, and filter by category, store, discount
(25%+ / 40%+ / 50%+), verdict, and sort by biggest % off, biggest $ saved, or
price. Each deal has its own page with the full evidence, and the filter state
lives in the URL hash, so a filtered view is a shareable link.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

The site is static files under `app/` with no build step and no network
request: `app/index.html` opens in desktop Chrome and on a phone.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

## How the deals were checked

Each price was read on November 28, 2026 from the deals source named on the
deal — a live roundup or a store page read that day (The Shortcut, CNN
Underscored, PC Guide, TechCity, TradingView / Benzinga, InkSight, Product
Bible, and the "Black Friday deals checked LIVE" store-page checks). Prices
move fast over Black Friday weekend and items sell out; the site says so on
every page.
