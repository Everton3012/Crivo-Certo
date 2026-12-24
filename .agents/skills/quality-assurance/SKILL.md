---
name: quality-assurance
description: >-
  Use this skill to run technical, functional, accessibility, security,
  regression, and responsive visual verification gates in Crivo Certo—including
  TypeScript, ESLint, Node tests, production build, local smoke testing, and
  320px/390px/768px/1023px/1440px checks with honest evidence reporting.
  Triggers: validar, testar, QA, smoke test, regressão, acessibilidade,
  evidências, pronto para produção.
---

# Quality Assurance — Crivo Certo

Require concrete, reproducible evidence before calling any change complete. **A passing build never proves visual quality, accessibility, or live UX.**

**Related skills**: pair with `ui-ux-audit` for live/static visual inspection, `responsive-design` for viewport rules, and `project-continuity` to log results in `PROJECT_STATE.md`.

## 1. Objective

Enforce consistent verification gates across TypeScript, lint, automated tests, production build, route/header smoke tests, security invariants, accessibility basics, and multi-viewport visual review.

## 2. When to Use

- After completing any feature, bug fix, redesign slice, or dependency/config change.
- Before handing work off, recommending deploy, or marking any `NS-###` task done.
- When investigating regressions on legacy routes, 404 handling, `/admin`, or Cron endpoints.

## 3. Operating Procedure

### Technical Gates (Windows PowerShell 5.1)
Run in order; use `;` and check `$LASTEXITCODE` (never `&&`):
1. `npx tsc --noEmit` — strict type safety (must exit `0`).
2. `npm run lint` — ESLint (must exit `0`, ideally `0` warnings).
3. `npm test` — Node test runner across `tests/*.test.ts` (must pass 100%).
4. `npm run build` — production build (requires network for Google Fonts fetch; must exit `0`).
5. Smoke test — execute `.agents/skills/quality-assurance/scripts/smoke-test.ps1` against the freshly built app (defaults to port `3015` so port `3000` is never disrupted; always kills the server in `finally`). Pass `-BrandName` if `NEXT_PUBLIC_SITE_NAME` was customized.

### Multi-Viewport Visual Matrix
Verify every changed page across these five exact viewports:
- `320px` (small phone — stacking, sticky table col width, cookie height, zero overflow).
- `390px` (standard phone — header controls, tap targets ≥ `44px`, card rhythm).
- `768px` (tablet — zero visibility gaps for Search/Nav/Categories).
- `1023px` (tablet-to-desktop boundary — transition before `lg:`).
- `1440px` (desktop — measure, centering, sticky sidebar clearance).

Check Chrome remote debugging availability first:
`Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"`
- If `True`: follow Procedure A in `ui-ux-audit` using real browser inspection.
- If `False`: **do not fabricate screenshots or claim visual verification passed.** Execute Procedure B (static audit) in `ui-ux-audit` and log visual QA as `BLOQUEADO` with the enable hint (`chrome://inspect/#remote-debugging`).

### Focused Cross-Checks
- **Accessibility**: skip-link, unique `<h1>`, heading order, `aria-current="page"`, `focus-visible` rings, WCAG AA contrast, `min-h-[44px]` primary mobile touch targets, `aria-label` on icon/external buttons.
- **Security**: `/admin` and `/api/cron/check-catalog` fail-closed (`503`/`401`); `X-Robots-Tag: noindex, nofollow` on `/admin` and `/api`; security headers in `next.config.ts`; no secrets bundled client-side; `serializeJsonLd()` escapes `<`.
- **Regression**: legacy routes (`/teclados/melhor-teclado-ate-200`, `/mouses/melhor-mouse-para-fps`, `/headsets/melhor-headset-custo-beneficio`) return `200`; draft/invalid slugs return real `404`.

## 4. Relevant Files

- `.agents/skills/quality-assurance/scripts/smoke-test.ps1`
- `tests/` (all `*.test.ts` suites + `tests/register-alias.mjs`)
- `VISUAL_QA_REPORT.md`, `PROJECT_STATE.md`
- `next.config.ts`, `proxy.ts`, `app/api/health/route.ts`, `app/api/cron/check-catalog/route.ts`

## 5. Rules & Constraints

- **No invented evidence**: report exact exit codes, counts, dates, and skipped checks.
- **Build ≠ visual pass**: explicitly separate automated technical gates from browser-rendered visual checks.
- **Do not silence failing checks** by weakening tests, adding `eslint-disable`, or loosening TypeScript strictness without justification.
- **Always clean up** temporary local servers started for testing.
- Do not run `npm audit fix --force` or major upgrades without user authorization.

## 6. Validation Criteria

- Every executed gate has recorded command, exit/result, and date.
- Smoke test reports `FAILURES COUNT: 0` when run after a build.
- Visual QA status truthfully reflects `TESTADO` (real browser) or `BLOQUEADO` (no remote debugging).
- Any known warning (e.g., Node module-type warnings) is disclosed honestly.

## 7. Usage Example

> "Antes de concluir as mudanças nas páginas de comparativo, rode o checklist de `quality-assurance` e registre as evidências."

Agent runs `tsc`, `lint`, `npm test`, `npm run build`, and `smoke-test.ps1 -Port 3015`, checks `DevToolsActivePort`, runs Procedure A or documents Procedure B fallback, updates `VISUAL_QA_REPORT.md` / `PROJECT_STATE.md`, and returns the evidence table.

## 8. Expected Output Format

Always return an evidence table:

| Verification | Command / Method | Result | Date |
| :--- | :--- | :--- | :--- |
| TypeScript | `npx tsc --noEmit` | `EXIT 0` / errors | `YYYY-MM-DD` |
| ESLint | `npm run lint` | `EXIT 0` / warnings | `YYYY-MM-DD` |
| Tests | `npm test` | `X/Y pass` | `YYYY-MM-DD` |
| Build | `npm run build` | `EXIT 0` / note | `YYYY-MM-DD` |
| Smoke test | `smoke-test.ps1 -Port 3015` | `FAILURES COUNT: 0` / skipped | `YYYY-MM-DD` |
| Visual QA (`320–1440px`) | Browser / Fallback | `TESTADO` / `BLOQUEADO` | `YYYY-MM-DD` |

Followed by: regressions found (if any) and items still blocked.
