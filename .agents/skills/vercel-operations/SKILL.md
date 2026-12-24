---
name: vercel-operations
description: >-
  Use this skill when preparing Crivo Certo for Vercel deployment, managing
  environment variables, reviewing runtime/caching compatibility, configuring
  Vercel Cron Jobs, auditing dependency security, troubleshooting build or
  production failures, or planning safe rollbacks. Triggers: Vercel, deploy,
  variáveis de ambiente, .env, cron, rollback, logs de build, produção.
---

# Vercel Operations — Crivo Certo

Keep Crivo Certo reliably buildable, secure, and ready for Vercel serverless hosting—without ever deploying, pushing, or modifying production settings without explicit authorization.

**Related skills**: run `quality-assurance` gates prior to release preparation; consult `nextjs-architecture` for runtime/caching rules and `project-continuity` to record deployment readiness.

## 1. Objective

Provide a repeatable checklist for preflight validation, env variable hygiene, Cron setup, failure triage, rollback planning, and documentation of Vercel operations.

## 2. When to Use

- Preparing a Preview or Production deployment checklist.
- Adding, renaming, or verifying environment variables across `.env.example` and `ENV_SETUP_GUIDE.md`.
- Changing `vercel.json`, `next.config.ts`, `proxy.ts`, or `app/api/cron/check-catalog/route.ts`.
- Investigating build errors, serverless runtime errors, stale caches, or `npm audit` findings.
- Documenting rollback procedures.

## 3. Operating Procedure

### Deployment Preflight
1. Run all `quality-assurance` technical gates (`npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run build`, smoke test).
2. Confirm Vercel project settings match repo reality: Framework `Next.js`, Root Directory `./` (no `src/`), Install `npm ci`, Build `npm run build`.
3. Cross-check `.env.example` against `ENV_SETUP_GUIDE.md` so every read env var is documented with scope (public vs. server-only) and default behavior.
4. Remember **`NEXT_PUBLIC_*` build-time embedding**: set `NEXT_PUBLIC_SITE_URL` (no trailing slash) *before* running the production build so canonicals, `sitemap.xml`, and `robots.txt` use the final domain. Trigger a redeploy after changing any `NEXT_PUBLIC_*` value.
5. Confirm zero persistent writes to local filesystem anywhere in `app/` or `lib/` (serverless disk is ephemeral/read-only).

### Cron Jobs & On-Demand Revalidation
- `vercel.json` triggers `GET /api/cron/check-catalog` daily (`0 6 * * *` UTC).
- Endpoint requires `Authorization: Bearer ${CRON_SECRET}` (minimum 16 chars, constant-time comparison; returns `503` if unset, `401` if invalid).
- Manual cache invalidation uses authenticated `POST /api/admin/revalidate`.

### Investigating Build & Runtime Failures
1. Inspect build logs and function logs in the Vercel dashboard (never paste secret values into tickets or markdown docs).
2. Reproduce locally with `npm run build` and `node node_modules\next\dist\bin\next start -p 3015`.
3. Check common causes: missing `NEXT_PUBLIC_SITE_URL`, invalid regex on `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID`, missing `ADMIN_PASSWORD`/`ADMIN_SESSION_SECRET` (`503` fail-closed), Google Fonts network access in restricted CI, or version drift against `package-lock.json`.

### Rollback Procedure
- Prefer **Instant Rollback / Promote** to the last healthy deployment inside the Vercel dashboard.
- If the Vercel CLI is installed locally *and* the user explicitly authorizes it, rollback can also be performed via `vercel rollback` (do not assume the CLI is installed).
- For data/content errors in `data/*.ts`, revert the offending Git commit and redeploy through the normal review path.

### Security & Cost Hygiene
- Audit production dependencies periodically with `npm audit --omit=dev`; propose controlled upgrades with full test re-runs rather than running blind `--force` fixes.
- Keep `DATABASE_URL` unused until a future PostgreSQL migration (blueprint in `db/schema.sql`, contract in `lib/storage/types.ts`) is explicitly approved.
- Document every change in `VERCEL_DEPLOYMENT.md` and `PROJECT_STATE.md`.

## 4. Relevant Files

- `vercel.json`, `next.config.ts`, `proxy.ts`, `.env.example`, `.gitignore`, `package.json`, `package-lock.json`
- `app/api/cron/check-catalog/route.ts`, `app/api/admin/revalidate/route.ts`, `app/api/health/route.ts`
- `db/schema.sql`, `lib/storage/types.ts`
- `VERCEL_DEPLOYMENT.md`, `ENV_SETUP_GUIDE.md`, `PROJECT_STATE.md`

## 5. Rules & Constraints

- **Never** run production deploys, `git push`, domain changes, or paid service sign-ups without explicit user authorization.
- **Never** read, print, commit, or echo `.env.local` values or secrets.
- **Never** use ephemeral Vercel disk for persistent state.
- **Never** add `NEXT_PUBLIC_` to tokens, passwords, private keys, or secrets.
- Keep `VERCEL_DEPLOYMENT.md` honest about unconfigured env vars and dependency advisories.

## 6. Validation Criteria

- Preflight checklist confirms `tsc`, `lint`, `npm test`, and `npm run build` pass.
- Every variable referenced in code exists in `.env.example` and `ENV_SETUP_GUIDE.md`.
- Cron route fails closed (`503` without `CRON_SECRET`, `401` on mismatch).
- Rollback path and post-deploy checks are documented without exposing secrets.

## 7. Usage Example

> "Adicione uma nova chave opcional de integração e prepare o checklist para subir no Preview Deploy da Vercel."

Agent documents the variable (server-only, no `NEXT_PUBLIC_`) in `.env.example`, `ENV_SETUP_GUIDE.md`, and `VERCEL_DEPLOYMENT.md`, runs preflight checks, reminds the user to configure env vars before build/redeploy, and stops short of executing `git push` or deploy.

## 8. Expected Output Format

1. **Preflight readiness** (`PRONTO PARA DEPLOY` vs. blockers, with gate results).
2. **Environment variable delta** (name | scope | required before build? | default when unset).
3. **Runtime / Cron / Security notes** (fail-closed check, filesystem safety, `npm audit` status).
4. **Post-deploy verification & rollback steps** (requiring user execution/authorization).
