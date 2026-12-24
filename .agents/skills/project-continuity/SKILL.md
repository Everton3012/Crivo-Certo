---
name: project-continuity
description: >-
  Use this skill at the beginning and end of every development session in Crivo
  Certo to resume interrupted work, consult prior decisions, verify real task
  status, avoid duplicating completed features, log blockers, and update
  versioned continuity files (PROJECT_STATE.md, DECISIONS.md, NEXT_STEPS.md).
  Triggers: retomar trabalho, continuidade, próximos passos, registrar decisão,
  status do projeto, encerrar sessão.
---

# Project Continuity — Crivo Certo

Keep multi-session, multi-agent work (Claude, Gemini, Antigravity) coherent, auditable, and free of duplicated effort using versioned continuity files.

**Related skills**: run alongside `project-context` at session start and `quality-assurance` before marking implementation tasks done.

## 1. Objective

Guarantee that any agent can pick up Crivo Certo from `PROJECT_STATE.md`, `DECISIONS.md`, and `NEXT_STEPS.md`, confirm reality against Git and code, execute incremental progress, and leave an honest handoff for the next session.

## 2. When to Use

- Starting a new session or resuming an interrupted task.
- Making an architectural, product, visual, or schema choice worth recording as an ADR.
- Hitting an external blocker (credentials, approvals, browser tooling, user authorization).
- Concluding any task before delivering the final reply.

## 3. Operating Procedure

### At Session Start
1. Read `AGENTS.md` to confirm project rules.
2. Identify the exact user request and scope.
3. Read `PROJECT_STATE.md` (current capabilities, known issues, latest verified evidence).
4. Read `NEXT_STEPS.md` (pending tasks, dependencies, acceptance criteria) and scan `DECISIONS.md` for constraints affecting the task.
5. Read only the relevant skills from `.agents/skills/` (check `SKILLS_CATALOG.md`).
6. Inspect the target source files and avoid creating anything that already exists (use `Select-String` to search before creating).
7. Verify real repository state: `git status --short`, `git log --oneline -5`, and (when code changes are planned) baseline `npx tsc --noEmit` / `npm test`.
8. Resume incrementally from the verified state—do not redo completed work.

### During Execution
1. Work in small, verifiable increments tied to a task ID (`NS-###`) when applicable.
2. Record meaningful architectural or product choices in `DECISIONS.md` using the ADR template in `references/templates.md`.
3. Run checks appropriate to what changed (see `quality-assurance`).
4. Preserve working features, routes, and unrelated uncommitted changes.
5. Log blockers immediately with: what is blocked, evidence, who can unblock it, and safe workaround (never fabricate results to clear a blocker).

### At Session End
1. Update `PROJECT_STATE.md` (current status, known issues, latest test evidence with dates, and a session log entry).
2. Update `NEXT_STEPS.md` (status changes, newly discovered tasks, updated "Próxima tarefa recomendada").
3. Add or update ADRs in `DECISIONS.md` if decisions were made or superseded.
4. List created and modified files clearly.
5. Record exact commands executed and their real exit codes/outputs.
6. Explicitly list remaining external pendencies and blockers.

### Standard Status Vocabulary
Use only these exact tags across continuity files:
- `IMPLEMENTADO` — code/file written on disk, not yet fully verified.
- `TESTADO` — verified with real command output or inspection recorded with date.
- `PRONTO PARA DEPLOY` — production build and checks passed; awaits user deploy action.
- `PENDENTE DE CREDENCIAIS` — code ready, waits for env keys/tokens.
- `PENDENTE DE APROVAÇÃO` — waits for external platform approval (e.g., AdSense, Open API, Creators API).
- `PENDENTE DE DADOS` — waits for real business inputs (e.g., affiliate URLs, INPI result, domain).
- `NÃO IMPLEMENTADO` — intentionally deferred or not built yet.
- `BLOQUEADO` — cannot proceed until a specific external or user condition clears.

Templates for `NEXT_STEPS.md` items, `DECISIONS.md` ADRs, and session log blocks live in `.agents/skills/project-continuity/references/templates.md`.

## 4. Relevant Files

- `PROJECT_STATE.md` — living snapshot of operational state, known issues, and session history.
- `DECISIONS.md` — Architecture Decision Records (`D-###`).
- `NEXT_STEPS.md` — prioritized backlog (`NS-###`) with acceptance criteria.
- `.agents/skills/project-continuity/references/templates.md` — canonical markdown templates.
- `AGENTS.md`, `SKILLS_CATALOG.md`.

## 5. Rules & Constraints

- **Continuity files never override code or tests**: if `PROJECT_STATE.md` says a feature works but `npm test` fails, trust the test output and fix the doc.
- **No completion without evidence**: never mark a task `TESTADO` or done without command output, file check, or inspection result plus date.
- **Never delete or rewrite historical ADRs**: when a decision changes, mark the old ADR `Substituída por D-###` and add a new ADR.
- **Do not stash temporary status inside `SKILL.md` files**: put counts, dates, and pendencies in `PROJECT_STATE.md` / `NEXT_STEPS.md`.
- **Do not auto-commit or auto-push**: note uncommitted work in `PROJECT_STATE.md` and ask before running `git commit` or `git push`.

## 6. Validation Criteria

- `PROJECT_STATE.md` reflects the true `git status`, latest test results with dates, and current blockers.
- Every new decision in `DECISIONS.md` has a unique sequential `D-###` ID and status.
- Every task in `NEXT_STEPS.md` has a unique `NS-###` ID, priority (`P0`–`P3`), dependencies, and measurable acceptance criteria.
- No duplicate task entries exist for work already implemented in code.

## 7. Usage Example

> "Retome o projeto do ponto em que parou e inicie a próxima tarefa recomendada."

Agent reads `AGENTS.md`, `PROJECT_STATE.md`, `NEXT_STEPS.md`, checks `git status --short`, flags if `NS-001` requires user authorization (e.g., Git checkpoint), reports verified state, and either begins the first unblocked task or asks for the needed decision—updating the three continuity files at session end.

## 8. Expected Output Format

Provide a **Handoff Summary** at session end:
1. **Task(s) worked** (`NS-###` and status transition).
2. **Files created / modified**.
3. **Verification evidence** (command | result | date).
4. **Decisions recorded** (`D-###`, if any).
5. **Blockers & pending items** (tag + owner to unblock).
6. **Next recommended action** (pointing to `NEXT_STEPS.md`).
