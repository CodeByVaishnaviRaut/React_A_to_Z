# 📘 Module 11 — Real Projects (Beginner → Advanced)

> **Goal**: Apply everything from Modules 1–10 by building **12 progressively
> harder projects**. Each project folder contains a `SPEC.md` (requirements +
> wireframe) and a `App.jsx` starter. Build them from scratch.

## How to use this module

1. Read the project's `SPEC.md` end-to-end.
2. Sketch components on paper. Decide what's state vs derived.
3. Scaffold with Vite + MUI + Router.
4. Build feature by feature, committing each.
5. When stuck, peek at the `App.jsx` starter and the modules referenced.

---

## Beginner tier — `beginner/`

| Project | Focus | Modules |
|---------|-------|---------|
| `01_counter` | useState, events | 1 |
| `02_todo`    | lists/keys, controlled inputs, derived state | 1, 2 |
| `03_notes`   | context + reducer + CRUD | 2, 3 |
| `04_weather` | fetch, custom hooks, debounce | 2 |

## Intermediate tier — `intermediate/`

| Project | Focus | Modules |
|---------|-------|---------|
| `05_dashboard`   | MUI Grid + DataGrid, dark mode | 5, 6, 7 |
| `06_ecommerce`   | Router, cart context, MUI Snackbar | 6, 8, 9 |
| `07_admin_panel` | DataGrid CRUD, drawer nav, theme | 6, 7, 10 |
| `08_auth_system` | Protected routes, loader-based auth | 9, 10 |

## Advanced tier — `advanced/`

| Project | Focus | Modules |
|---------|-------|---------|
| `09_enterprise_dashboard` | Feature folders, lazy routes, React Query, RBAC | 4, 10, 12 |
| `10_crm`                  | Complex forms, optimistic UI, charts | 4, 6, 10 |
| `11_multi_role_app`       | Loader-based RBAC, role-specific layouts | 10 |
| `12_large_scale_arch`     | Monorepo-ish layout, design system package | 12 |

---

## Tier expectations

### Beginner
- Single page, no routing required.
- State in a few components; no global store.
- Plain CSS or `sx` is fine.

### Intermediate
- 3–6 routes; protected vs public mix.
- Context + reducer for shared state.
- MUI theme + dark mode + responsive layout.

### Advanced
- Feature-based folder structure.
- Data router with loaders, actions, error elements.
- React Query for server cache.
- RBAC enforced at route and component levels.
- Tests for at least one feature (RTL).
- Bundle split per route; LCP < 2.5s on a fast 3G profile.

---

## Recommended workflow per project

```
day 1 → wireframe, folder scaffold, set up router & theme
day 2 → data layer (mock API, hooks, queries)
day 3 → main flows happy path
day 4 → edge cases, errors, loading states
day 5 → polish, a11y, perf, deploy
```

Deploy targets: **Vercel**, **Netlify**, **Azure Static Web Apps** — all
support SPA fallback (serve `index.html` for unknown paths).
