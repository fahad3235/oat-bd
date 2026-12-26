# Test results — oat-bd (run #753, 2026-12-26 14:00 slot)

## Unit — `node tests/run-tests.js`
20/20 passed. Hand-verified: 33 decimal = 1 bigha = 0.133546 ha; 100 decimal → 0.404686 ha, grain 0.437 t at 1.08 t/ha, fodder seed 12.14 kg at 30 kg/ha, green fodder 10.95 t at 27.05 t/ha; 40 g dry oats → 151.6 kcal, 5.26 g protein, 4.04 g fibre, 1.6 g beta-glucan (53.3% of 3 g); 75 g → 3.0 g beta-glucan; sowing 2026-11-15 in window, +67 days = 2027-01-21; future log dates and malformed imports rejected.

## Smoke — `node tests/smoke.mjs` (headless Chromium, file://)
40/40 passed (20 checks @1280px + 20 @390px): title, 7 tabs, Bengali visible, 8 fact cards, no horizontal overflow, uses 7 → fodder filter 2 → search-empty state, plan 100 decimal (seed 12.1 kg, cut date 2027-01-21), plan invalid rejected, kitchen 40 g (152 kcal, beta 53%), log empty state → add persisted → future date rejected, quiz answer marked, বাংলা toggle, 0 page errors, 0 network requests.

## Repairs
1 real app bug found by smoke: quiz `classList.add("")` threw for unselected options — fixed to conditional adds; re-ran 40/40.
