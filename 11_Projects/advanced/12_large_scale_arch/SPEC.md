# 🏗 Project 12 — Large-Scale Frontend Architecture

**Modules**: 12

## Goal
Demonstrate a production-grade React architecture suitable for a 10-person
team working on a long-lived product.

## Requirements
- Monorepo (pnpm workspaces or npm workspaces):
  ```
  apps/
    web/                 ← Vite React app
  packages/
    ui/                  ← design system (MUI wrappers)
    api-client/          ← typed API client
    utils/
  ```
- Feature-based folders in `apps/web/src/features/`.
- ESLint + Prettier + Husky pre-commit (lint-staged).
- Vitest + RTL with ≥ 60% coverage on `ui` package.
- GitHub Actions: lint → test → build → deploy preview.
- Tracing (OpenTelemetry or App Insights) and error reporting (Sentry).

## Deliverables
- ADR (Architecture Decision Records) for: state management, styling, testing.
- README in each package explaining its public API.
- Storybook for the design system.

## Why this matters
Junior devs pick libraries; senior devs design boundaries. This project
forces you to think about boundaries.
