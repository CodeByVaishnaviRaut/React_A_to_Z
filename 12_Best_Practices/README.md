# 📘 Module 12 — Industry Best Practices

> **Goal**: The non-code skills senior frontend devs are paid for. Folder
> structure, performance, accessibility, security, API integration, error
> handling, testing, and deployment.

## Table of Contents
1. [Folder structure](#121-folder-structure)
2. [Component organization & naming](#122-naming-conventions)
3. [Clean code principles](#123-clean-code)
4. [Performance checklist](#124-performance)
5. [Accessibility (a11y)](#125-accessibility)
6. [Security](#126-security)
7. [API integration](#127-api-integration)
8. [Error handling strategy](#128-error-handling)
9. [Testing strategy](#129-testing)
10. [Deployment](#1210-deployment)
11. [Interview questions](#-interview-questions)

---

## 12.1 Folder structure

Prefer **feature-based** for medium/large apps:

```
src/
├─ app/              providers, router, theme, global config
├─ shared/           reusable UI primitives & utilities
│  ├─ ui/            Button, Card, Modal wrappers around MUI
│  ├─ hooks/         useDebounce, useLocalStorage, useToggle
│  └─ lib/           api client, formatters, date utils
├─ features/
│  ├─ auth/
│  │  ├─ api.ts
│  │  ├─ components/
│  │  ├─ hooks/
│  │  ├─ routes.tsx
│  │  └─ index.ts    ← PUBLIC SURFACE
│  ├─ products/
│  └─ cart/
└─ pages/            optional, if you use page-level composition
```

Rules:
- Features never import another feature's internals — only via `index.ts`.
- `shared/` has no business logic.
- Tests live next to source: `Button.test.tsx` next to `Button.tsx`.

---

## 12.2 Naming conventions

| Item | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `UserCard.tsx` |
| Hooks      | camelCase, `use` prefix | `useAuth.ts` |
| Constants  | UPPER_SNAKE | `MAX_ITEMS` |
| Booleans   | `is*`, `has*`, `should*` | `isLoading`, `hasAccess` |
| Event handlers (props) | `on*` | `onSubmit`, `onChange` |
| Event handlers (impl)  | `handle*` | `handleSubmit` |
| File names | match the default export | `Button.tsx` → `export default Button` |

---

## 12.3 Clean code principles

- **Single responsibility**: a component does ONE thing. 200 lines = too big.
- **Pure render**: no side effects in the function body.
- **Derive, don't store**: anything you can compute from state, compute.
- **Avoid props explosion**: > 6 props = consider an object or composition.
- **No magic numbers**: name them (`const PAGE_SIZE = 20`).
- **Comments**: explain WHY, not WHAT. The code shows what.

---

## 12.4 Performance

### Initial load
- [ ] Code-split per route (`lazy: () => import(...)`).
- [ ] Tree-shake icons (default import per icon).
- [ ] Compress assets (gzip/brotli on the server).
- [ ] Preconnect to font and API origins.
- [ ] Lazy-load images (`loading="lazy"`) and size them.

### Runtime
- [ ] Virtualize lists > 100 items (`react-window`).
- [ ] Stable keys.
- [ ] Memoize hot list rows (`React.memo` + `useCallback`).
- [ ] Defer non-urgent updates (`useTransition`).
- [ ] Memoize Context values.

### Measure
- React DevTools Profiler.
- Chrome Performance + Coverage tab.
- Lighthouse / WebPageTest.
- `web-vitals` library for CLS, LCP, INP in production.

---

## 12.5 Accessibility

- Run **Lighthouse a11y** in CI; aim for ≥ 90.
- Add `aria-label` to icon-only buttons.
- Maintain a logical heading order (`h1 → h2 → h3`).
- Don't suppress focus outlines. Use `:focus-visible` to be polite.
- Use **landmarks**: `<header>`, `<main>`, `<nav>`, `<footer>`.
- Forms: every input has a `<label>` (MUI does this with `<TextField label>`).
- Color contrast: ≥ 4.5:1 for text. Don't convey state by color alone.
- Test with keyboard only (Tab/Shift+Tab/Esc/Enter).
- Test with a screen reader (NVDA on Windows; VoiceOver on Mac).

---

## 12.6 Security

- **Never `dangerouslySetInnerHTML`** with untrusted input. If you must,
  sanitize with `DOMPurify`.
- **Validate input on server too** — client validation is for UX, not safety.
- **Store auth tokens carefully**:
  - JWT in `httpOnly` cookies = safest (server sets, JS can't read).
  - `localStorage` = vulnerable to XSS but easy to use.
- **Disable autocomplete** on sensitive inputs only when appropriate.
- **CSRF**: use SameSite cookies + CSRF tokens for cookie-auth APIs.
- **Dependency audits**: `npm audit`, Dependabot, Snyk.
- **CSP headers** (server side) and avoid eval.

---

## 12.7 API integration

Reach for **React Query** (TanStack Query) for server state:

```jsx
const { data, isLoading, error } = useQuery({
  queryKey: ['users', filter],
  queryFn: () => api.users.list(filter),
  staleTime: 60_000,
});
```

Benefits: caching, dedupe, background refetch, retries, devtools, mutations
with optimistic updates.

Define a thin `apiClient` (axios or fetch wrapper) with interceptors for:
- Adding auth header.
- Handling 401 → redirect to login.
- Mapping server error shape to `Error` instances.

---

## 12.8 Error handling

Layered approach:
1. **Network errors** → React Query / axios interceptors → user-friendly
   message + retry option.
2. **Render errors** → Error boundaries per route (covered Module 4).
3. **Form errors** → Show inline + summary; never lose user input.
4. **Unexpected** → Global error boundary at root + log to Sentry/AI.

Never `console.log` errors in production — pipe to a real monitor.

---

## 12.9 Testing

| Type | Tool | What |
|------|------|------|
| Unit | Vitest | pure utils, reducers, helpers |
| Component | RTL | user-visible behavior, not internals |
| Integration | RTL + msw | flows across components + mocked API |
| E2E | Playwright | happy paths in a real browser |

Guidelines:
- Test by **what the user sees/does**, not implementation details.
- Use `screen.getByRole`, `getByLabelText` — better than `getByTestId`.
- Mock the network with `msw`, not jest manual mocks.
- E2E covers critical paths only (10–20 tests, not 200).

```jsx
test('user can add a todo', async () => {
  render(<TodoApp />);
  await userEvent.type(screen.getByPlaceholderText(/needs to be done/i), 'milk');
  await userEvent.click(screen.getByRole('button', { name: /add/i }));
  expect(screen.getByText('milk')).toBeInTheDocument();
});
```

---

## 12.10 Deployment

| Host | Setup |
|------|-------|
| **Vercel** | `vercel` CLI or GitHub integration; zero config. |
| **Netlify** | Drag-drop or Git; add `_redirects` → `/*  /index.html  200`. |
| **Azure Static Web Apps** | GitHub Actions auto-generated; `staticwebapp.config.json` for fallback. |
| **S3 + CloudFront** | upload `dist/`; set default object to `index.html`; SPA fallback rule. |

Critical: configure **SPA fallback** (serve `index.html` for unknown paths)
so React Router controls routing.

CI/CD pattern:
```
PR → lint → typecheck → test → preview deploy → review → merge → prod deploy
```

---

## 🎯 Interview questions

1. Why feature-based folders over type-based at scale?
2. Where would you store an auth token and why?
3. How do you decide what to test and what to skip?
4. Walk me through your perf optimization process when a page is slow.
5. How do you ensure a button is accessible?
6. Difference between React Query mutations and a plain `useState` + fetch.
7. How do you handle 401 globally without sprinkling auth checks everywhere?
8. What's your error-handling stack for a production app?
9. Why is `getByTestId` a smell?
10. How do you deploy a SPA so deep links don't 404?

---

## ✅ Key takeaways
- Architecture > syntax. Boundaries between features matter more than clever
  code inside them.
- Measure before optimizing. Most "perf fixes" are wasted without numbers.
- a11y, security, error handling are not optional polish — they're features.
- Tests give you the confidence to refactor. Without them you stagnate.

## 🎓 Course completion

You've now reached the end of the formal course. Repeat steps:
1. Build one project per week from `11_Projects/advanced/`.
2. Read PRs in popular OSS projects (MUI, react-router) — learn from real reviews.
3. Contribute fixes to OSS — accelerates learning faster than tutorials.

🎉 **Welcome to senior-level React.**
