# 🗺️ Complete Course Roadmap

This is the full table-of-contents of the course. Every checkbox below maps to a
chapter in one of the module folders. Tick them off as you go.

---

## PHASE 1 — REACT CORE (Modules 1–4)

### Module 1 · React Fundamentals
- [ ] 1.1 What is React? (history, why it exists, who uses it)
- [ ] 1.2 SPA vs Traditional (MPA) web apps
- [ ] 1.3 How the Virtual DOM works (with diagram)
- [ ] 1.4 Setting up your first project (Vite)
- [ ] 1.5 JSX — the syntax of React
- [ ] 1.6 Components (function components)
- [ ] 1.7 Props — passing data down
- [ ] 1.8 State — `useState` intro
- [ ] 1.9 Event handling (onClick, onChange, …)
- [ ] 1.10 Conditional rendering (if / ternary / &&)
- [ ] 1.11 Lists and keys
- [ ] 🛠 Project: **Counter App** + **Todo App**

### Module 2 · React Hooks
- [ ] 2.1 The rules of hooks
- [ ] 2.2 `useState` deep dive (functional updates, lazy init, immutability)
- [ ] 2.3 `useEffect` (lifecycle replacement, deps array, cleanup)
- [ ] 2.4 `useRef` (DOM refs, mutable values without re-render)
- [ ] 2.5 `useMemo` (memoize expensive computations)
- [ ] 2.6 `useCallback` (memoize functions for stable refs)
- [ ] 2.7 `useContext` (avoid prop-drilling)
- [ ] 2.8 Custom hooks (extracting reusable logic)
- [ ] 2.9 Hook best practices & anti-patterns
- [ ] 🛠 Project: **Weather App** (uses fetch + custom hook)

### Module 3 · Component Architecture
- [ ] 3.1 Reusable, atomic components
- [ ] 3.2 Composition patterns (children, slots, render props)
- [ ] 3.3 Controlled vs Uncontrolled components
- [ ] 3.4 Lifting state up
- [ ] 3.5 Context API patterns (Provider + reducer)
- [ ] 3.6 State management decision tree (local → context → Zustand → Redux)
- [ ] 🛠 Project: **Notes App** (CRUD + context)

### Module 4 · Advanced React
- [ ] 4.1 React 18 highlights (createRoot, StrictMode 2x)
- [ ] 4.2 Concurrent rendering, transitions (`useTransition`, `useDeferredValue`)
- [ ] 4.3 Automatic batching
- [ ] 4.4 `<Suspense>` for data + code splitting
- [ ] 4.5 `React.lazy` & code splitting
- [ ] 4.6 Error boundaries (class component pattern)
- [ ] 4.7 Performance: `memo`, profiler, when to optimize (and when NOT to)
- [ ] 4.8 Design patterns: Compound components, HOCs, render props, hooks-as-API
- [ ] 🛠 Project: **Mini Dashboard**

---

## PHASE 2 — MATERIAL-UI (Modules 5–7)

### Module 5 · MUI Fundamentals
- [ ] 5.1 Why a design system? Why MUI?
- [ ] 5.2 Install & set up `ThemeProvider` + `CssBaseline`
- [ ] 5.3 The theme object (palette, typography, spacing, breakpoints, shape)
- [ ] 5.4 Typography component
- [ ] 5.5 Colors and palette
- [ ] 5.6 Spacing system (8px grid)
- [ ] 5.7 Layout: `Box`, `Stack`, `Grid` v2, `Container`

### Module 6 · MUI Components (component zoo)
- [ ] 6.1 Buttons (variants, sizes, icons, loading)
- [ ] 6.2 TextField & form inputs
- [ ] 6.3 Forms (with `react-hook-form` integration)
- [ ] 6.4 Cards
- [ ] 6.5 Dialog / Modal
- [ ] 6.6 Drawer (persistent / temporary)
- [ ] 6.7 Menu / Popover
- [ ] 6.8 Table
- [ ] 6.9 DataGrid (community + pro overview)
- [ ] 6.10 Tabs
- [ ] 6.11 Alert
- [ ] 6.12 Snackbar (toast notifications)
- [ ] 6.13 Autocomplete
- [ ] 🛠 Project: **E-Commerce UI**

### Module 7 · MUI Advanced
- [ ] 7.1 Custom themes (multi-brand)
- [ ] 7.2 Theme overrides (`components.MuiButton.styleOverrides`)
- [ ] 7.3 Responsive design (`sx` breakpoints, `useMediaQuery`)
- [ ] 7.4 Dark mode (theme toggling + persistence)
- [ ] 7.5 `styled()` API
- [ ] 7.6 The `sx` prop deep dive
- [ ] 7.7 Building your own custom components on top of MUI
- [ ] 7.8 Accessibility checklist
- [ ] 7.9 Performance: tree-shaking, lazy-loading icons, avoiding re-renders
- [ ] 🛠 Project: **Admin Panel**

---

## PHASE 3 — REACT ROUTER (Modules 8–10)

### Module 8 · Router Fundamentals
- [ ] 8.1 What is client-side routing? (vs server routing)
- [ ] 8.2 Installing `react-router-dom` v6
- [ ] 8.3 `BrowserRouter` vs `HashRouter` vs `MemoryRouter`
- [ ] 8.4 `Routes` and `Route`
- [ ] 8.5 `Link` and `NavLink` (active styles)
- [ ] 8.6 Not-found (`*`) route

### Module 9 · Router Navigation
- [ ] 9.1 Nested routes & `<Outlet />`
- [ ] 9.2 Dynamic routes (`/users/:id`) + `useParams`
- [ ] 9.3 Query strings + `useSearchParams`
- [ ] 9.4 Programmatic navigation: `useNavigate`
- [ ] 9.5 Protected routes (auth wrapper)
- [ ] 9.6 Redirects with `<Navigate />`
- [ ] 🛠 Project: **Authentication System**

### Module 10 · Router Advanced
- [ ] 10.1 Layout routes (shared UI shells)
- [ ] 10.2 Data router API: `createBrowserRouter`
- [ ] 10.3 `loader` (data on route enter)
- [ ] 10.4 `action` (data mutations on form submit)
- [ ] 10.5 `errorElement` (per-route error boundaries)
- [ ] 10.6 Lazy-loading routes (code splitting per route)
- [ ] 10.7 Full auth flows (login → redirect → protected area)
- [ ] 10.8 Role-based routing (admin / user / guest)
- [ ] 10.9 Route guards & permission utilities
- [ ] 🛠 Project: **Multi-Role App**

---

## PHASE 4 — PROJECTS & PRO PRACTICES (Modules 11–12)

### Module 11 · Projects
- [ ] **Beginner**: Counter, Todo, Notes, Weather
- [ ] **Intermediate**: Dashboard, E-commerce UI, Admin Panel, Auth System
- [ ] **Advanced**: Enterprise Dashboard, CRM, Multi-Role App, Large-Scale Architecture

### Module 12 · Industry Best Practices
- [ ] 12.1 Folder structure (feature-based vs type-based)
- [ ] 12.2 Component organization & naming conventions
- [ ] 12.3 Clean code principles in React
- [ ] 12.4 Performance optimization checklist
- [ ] 12.5 Accessibility (a11y) practical guide
- [ ] 12.6 Security (XSS, CSRF, auth storage, dep audits)
- [ ] 12.7 API integration patterns (fetch / axios / React Query)
- [ ] 12.8 Error handling strategy
- [ ] 12.9 Testing strategy (unit / integration / e2e)
- [ ] 12.10 Deployment (Vercel, Netlify, Azure Static Web Apps)

---

## ⏱ Time estimates

| Phase | Modules | Estimated time |
|-------|---------|----------------|
| 1 | React Core | 2 weeks |
| 2 | MUI | 1–1.5 weeks |
| 3 | Router | 1 week |
| 4 | Projects + Best Practices | 1.5–2 weeks |
| **Total** | **All 12** | **~6 weeks** at 1–2h/day |

---

## ✅ Definition of "done" per module

You can move on when you can:
1. Explain every concept in the module to a rubber duck without notes.
2. Build the module's project from scratch on a blank repo.
3. Score ≥ 80% on the module's `quiz.md`.

Now, go open [`../01_React_Fundamentals/README.md`](../01_React_Fundamentals/README.md)
and let's begin. 🚀
