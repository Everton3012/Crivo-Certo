---
name: ui-ux-audit
description: >-
  Use this skill when auditing visual quality, user experience, navigation,
  information hierarchy, accessibility, button clarity, or editorial organization
  across Crivo Certo pages—preferring real browser inspection at 1440px, 768px,
  390px, and 320px, with an explicit static fallback when Chrome debugging is unavailable.
---

# UI/UX Audit — Crivo Certo

Inspect rendered pages systematically and turn concrete visual/UX findings into prioritized, actionable fixes. **Never claim a live browser check ran if Chrome could not be reached.**

## Scope & Delegation

- **Owns**: Live inspection procedure, static audit fallback, navigation/wayfinding checks, accessibility review, severity triage, and audit reporting.
- **Cross-checks with**: `responsive-design` (breakpoints/overflow/touch), `conversion-design` (CTA clarity/ad separation), `design-system` (tokens/contrast/drift), `frontend-design` (composition fixes), `premium-product-design` (when findings are art-direction issues rather than bugs), `quality-assurance` (gates, evidence, and 1023px viewport).

## Core Page Set to Audit

- `/` (Home)
- `/rankings` and `/categorias`
- `/casa-e-cozinha` (Category Hub)
- `/casa-e-cozinha/melhores-air-fryers` (Top 10 Ranking)
- `/guias/como-escolher-air-fryer` (Buying Guide)
- `/comparativos/air-fryer-digital-ou-analogica` (Comparison)
- `/buscar?q=air+fryer` (Search)
- `/sobre` (Institutional / no-ads check)
- `/admin` (Fail-closed admin state)

## Procedure A — Live Browser Audit (Preferred)

1. Check Chrome remote debugging availability on Windows:
   `Test-Path "$env:LOCALAPPDATA\Google\Chrome\User Data\DevToolsActivePort"`
2. If `True`, start a local production build outside the sandbox on a free port (e.g., `3005`):
   `node node_modules\next\dist\bin\next start -p 3005` (`BypassSandbox: true`, `IsDaemon: true`).
3. Invoke the `browser` subagent to inspect the core page set across `1440x900`, `768x1024`, `390x844`, and `320x700`, verifying:
   - Document overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Clipped text, overlapping elements, misaligned cards, broken icons, and contrast.
   - Interactive flows: mobile menu open/close, FAQ `<details>` toggle, cookie banner/modal, anchor jumps under sticky header.
   - Console errors and failed network requests.
4. Always terminate the temporary daemon server once inspection finishes.

## Procedure B — Static Audit Fallback (When Browser Debugging Is Off)

1. Explicitly report in the audit output that live Chrome capture was blocked (`DevToolsActivePort` missing) and provide the 1-step enable hint (`chrome://inspect/#remote-debugging`).
2. Inspect JSX, Tailwind classes, CSS tokens, and ARIA attributes across `app/globals.css`, `app/layout.tsx`, `components/layout/*`, `components/rankings/*`, `components/search/*`, `components/ads/*`, `components/privacy/*`, and core page templates.
3. Verify landmarks (`header`, `nav`, `main`, `footer`), skip-link, unique `<h1>`, heading order, active route indication, anchor `scroll-mt-*` vs sticky header height, focus-visible styles, and button/label clarity.

## Severity & Output Format

- **P0**: Broken navigation/search at a breakpoint, covered anchor headings, document horizontal overflow, deceptive ad/CTA collision, inaccessible control.
- **P1**: Sub-44px mobile targets, weak visual hierarchy, generic boilerplate look, inconsistent UI primitives, borderline contrast.
- **P2**: Micro-polish, visual affordances, progressive enhancements.

Always structure reports with: (1) Problems Found (with file/line + viewport + severity), (2) Visual References, (3) Proposed Improvements, (4) Priorities, and (5) Implementation Plan.
