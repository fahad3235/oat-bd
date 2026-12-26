# Oat BD — ওট

Offline bilingual (EN/বাংলা) guide to oats (*Avena sativa*) in Bangladesh — a minor cereal grown on only about 30 hectares (2020–21) with no released local grain variety yet, so the country's supply relies on imports while fodder oat quietly feeds cattle in places like Savar.

**Live site:** https://fahad3235.github.io/oat-bd/ · **Repo:** https://github.com/fahad3235/oat-bd
Muse Project Factory Ω run #753 (2026-12-26, 14:00 Asia/Dhaka slot).

## Problem
Demand for oats in Bangladesh is rising, but there is almost no accessible, source-labelled reference: no local grain variety, one small fodder literature, and imported packets whose nutrition numbers (dry vs cooked) confuse buyers. This app puts the verified facts, a plot planner and a kitchen scaler in one offline page.

## Features
- **Guide** — 8 source-labelled fact cards (30 ha / 183 farmers / 1.08 t/ha in 2020–21, no local grain variety, Kent & Swan forage varieties, 100 US accessions trialled in Dinajpur 2019–20, world 22.4 Mt in 2024 led by Canada, USDA nutrition, beta-glucan 3 g claim basis, Savar fodder 27.05 t/ha, Mymensingh 30 kg/ha trial cut at 67 days).
- **Uses** — 7 searchable uses with food / fodder / industry filter (EN/বাংলা search).
- **Plan** — area in decimal → hectare/bigha/acre, estimated grain under two labelled scenarios (BD 2020–21 mean 1.08 t/ha; minor-cereal level ~2.0 t/ha), fodder seed at the trial rate 30 kg/ha, green fodder at 27.05 t/ha per cut, and a sowing-date check against the Nov–Dec trial window with the +67-day fodder cut date.
- **Kitchen** — dry grams → kcal/protein/fat/carbs/fibre (USDA FDC 173904), 40 g servings, and beta-glucan (~4 g/100 g) as a percentage of the 3 g/day FDA/EU claim basis.
- **Log** — validated localStorage harvest log (grain / green fodder / hay, future dates rejected), totals, delete.
- **Quiz** — 8 bilingual questions with explanations, persisted best score.
- **Data** — JSON export, strict-validated import, erase.
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, responsive to 390 px.

## Stack
Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/core.js` (Node-testable), UI in `js/app.js`.

## Prerequisites / install / dev
Any modern browser. Clone and open `index.html`, or serve statically:
```bash
python3 -m http.server 8000   # then http://localhost:8000
```
No environment variables, no secrets, no API keys.

## Testing
```bash
node tests/run-tests.js   # 20 unit checks
node tests/smoke.mjs      # 40 headless-Chromium checks @1280px + @390px
```
See `TEST_RESULTS.md` for the recorded run.

## Deployment
GitHub Pages from `main` branch, root folder. Static files only.

## Sources (web-verified 2026-12-26)
- *Food Security* 15:1151–1160 (2023), minor cereals in Bangladesh — minor cereals 4,813 ha; oats 30 ha (0.6%), ~183 farmers, mean yield 1.08 t/ha (2020–21, DAE/BARI/NGO data); BARI working on oat varieties.
- *Australian Journal of Crop Science* 17(12):929–934 (2023) — no local grain-oat variety, supply import-dependent; only Oat-Kent and Oat Swan studied for forage; 100 US accessions evaluated in Dinajpur Nov 2019–Apr 2020 (North South University + University of Florida).
- FAOSTAT 2024 — world production 22.4 Mt; Canada 3.4 Mt (15%), Russia 3.0 Mt (13%), Poland 1.6 Mt, Australia 1.3 Mt.
- USDA FoodData Central FDC 173904 — dry regular/quick oats per 100 g: 379 kcal, 13.15 g protein, 6.52 g fat, 67.7 g carbohydrate, 10.1 g fibre; beta-glucan about 4 g/100 g.
- FDA 21 CFR 101.81 and EU Regulation 1160/2011 — beta-glucan claim basis of at least 3 g/day (0.75 g minimum per serving for the FDA claim; oat bran minimum 5.5% beta-glucan).
- *International Journal of Natural and Social Sciences* 10(2) (2023) — Savar oat-fodder survey (30 households): green biomass 27.05 t/ha per cut, crude protein 9.06%.
- *Bangladesh Journal of Animal Science* 39(1&2):67–74 (2010) — BAU Mymensingh fodder trial: seed from CCBDF Savar broadcast at 30 kg/ha, harvested 67 days after sowing.

## Limitations
Planner outputs are labelled estimates, not yield promises. No fertiliser prescription — ask your local DAE/BLRI office. The beta-glucan figure is the regulatory claim basis within a suitable diet, not medical advice. No live prices, no medical claims.

## Status
Built and tested (20/20 unit + 40/40 smoke) as Muse Project Factory Ω run #753.
