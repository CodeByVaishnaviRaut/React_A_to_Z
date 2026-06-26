# 📑 Module 12 — Cheatsheet

## Folder
```
src/
├─ app/        (providers, router)
├─ shared/     (ui, hooks, lib)
├─ features/   (auth/, products/, …)  ← public via index.ts
└─ pages/      (optional composition)
```

## Naming
- Components PascalCase · hooks `useX` · constants UPPER_SNAKE
- Booleans `is/has/should…` · handlers `handleX` (impl) / `onX` (prop)

## Perf order
1. Code split routes 2. Tree-shake icons 3. Virtualize lists
4. Memoize hot rows 5. `useTransition` 6. Memoize context values

## a11y
- aria-label on icon buttons · landmarks · focus-visible
- WCAG AA 4.5:1 contrast · keyboard only · screen reader

## Security
- Sanitize with DOMPurify · httpOnly cookies for tokens
- SameSite + CSRF tokens · npm audit + Dependabot

## Testing
- RTL: `getByRole`, `getByLabelText` · `msw` for network · Playwright e2e

## Deploy
- Configure SPA fallback (`_redirects` / `vercel.json` / staticwebapp config)
- CI: lint → typecheck → test → build → preview deploy
