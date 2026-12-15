# Changelog

## 0.1.1 — 2026-12-15

### Security

- Next.js 14.2.5 -> 16.5.1 (React stays on 18). `npm audit` reported one critical and several high
  advisories for Next 14, and the fixes only exist in newer majors. Now 0 vulnerabilities. All seven
  pages were loaded in Chromium after the upgrade with no console errors; the live model demo was not
  exercised because no inference backend was running.

### Changed

- The Results page reads its numbers from `research/results/*.json` at build time instead of a copy
  typed into the page. One displayed value changes as a result: the RGB AnnualCrop F1 shows 0.950, not
  0.951 (the old copy had been rounded twice).
- `npm run lint` now runs ESLint directly (`next lint` was removed in Next 16), with a flat config.
- README: results table with the real numbers and their limits, check commands, the inference URL setting.

### Added

- `npm test` (Vitest): class order is identical in the site, `inference/model.py` and
  `research/experiments/data.py`; every Dataset Library image exists; Results numbers match the
  metrics files.
- CI (lint, typecheck, tests, build, audit, Python syntax check), Dependabot, issue forms, PR template
  and `SECURITY.md`.

## 0.1.0

Research site, inference service and two baseline experiments.
