# 📘 Module 4 — Advanced React (React 18)

> **Goal**: Master the new concurrent features in React 18, code splitting,
> error boundaries, performance optimization, and pro-level patterns.

## Table of Contents
1. [React 18 highlights](#41-react-18-highlights)
2. [Concurrent rendering & transitions](#42-concurrent-rendering)
3. [Automatic batching](#43-automatic-batching)
4. [Suspense](#44-suspense)
5. [`React.lazy` & code splitting](#45-reactlazy--code-splitting)
6. [Error boundaries](#46-error-boundaries)
7. [Performance optimization](#47-performance-optimization)
8. [Design patterns](#48-design-patterns)
9. [Interview questions](#-interview-questions)

---

## 4.1 React 18 highlights

- **`createRoot`** replaces `ReactDOM.render` — enables concurrent features.
- **Strict Mode runs effects twice** in dev to flush out bugs.
- **Concurrent renderer** — React can pause/resume/discard renders.
- New hooks: **`useTransition`**, **`useDeferredValue`**, **`useId`**,
  `useSyncExternalStore`, `useInsertionEffect`.
- **`Suspense`** now works for data fetching (with frameworks like Next 13+
  and Relay), not just lazy components.
- **Automatic batching** in all contexts (timeouts, promises, events).

```jsx
// React 17
ReactDOM.render(<App />, document.getElementById('root'));

// React 18
createRoot(document.getElementById('root')).render(<App />);
```

---

## 4.2 Concurrent rendering

React 18 can mark some updates as **transitions** — low-priority renders that
can be interrupted by user input.

### `useTransition`

```jsx
const [isPending, startTransition] = useTransition();

function handleType(value) {
  setInput(value);                          // urgent — keeps the input responsive
  startTransition(() => {
    setResults(slowFilter(value));          // non-urgent — can be paused
  });
}
```

While the transition is running, `isPending` is `true` — show a spinner.

### `useDeferredValue`

Same idea, but value-based:

```jsx
const deferredQuery = useDeferredValue(query);
// Pass deferredQuery to the expensive child; the visible input updates first.
```

### Analogy 🚦

The user typing = ambulance: must go through immediately. Filtering 10k items
= regular traffic: yield. `startTransition` says "this is regular traffic".

---

## 4.3 Automatic batching

React batches multiple state updates into one re-render. Pre-18, this only
worked inside event handlers. **React 18 batches everywhere** — promises,
`setTimeout`, native events.

```jsx
setTimeout(() => {
  setA(1);
  setB(2);             // 18: one re-render. 17: two re-renders.
}, 0);
```

Opt out with `flushSync(() => setX(...))` if you need an immediate render
(rare — usually for measuring DOM right after a state change).

---

## 4.4 Suspense

`<Suspense fallback={...}>` shows a fallback UI while children are "loading":

```jsx
<Suspense fallback={<Spinner />}>
  <LazyDashboard />
</Suspense>
```

Suspense triggers when a child:
1. Is a lazy-loaded component still loading, OR
2. (With frameworks) throws a promise during render (suspends).

You can nest Suspense boundaries to keep parts of the page progressive.

---

## 4.5 `React.lazy` & code splitting

Code splitting = ship less JS up front; load route/feature bundles on demand.

```jsx
import { lazy, Suspense } from 'react';
const Settings = lazy(() => import('./Settings'));

<Suspense fallback={<p>Loading…</p>}>
  <Settings />
</Suspense>
```

Vite/webpack will create a separate chunk for `Settings.jsx`. First time the
user navigates to it, the chunk is fetched.

### Common places to split
- Route components (huge win — covered in Module 10).
- Heavy libraries used only conditionally (chart libs, pdf libs).
- Modals/dialogs the user rarely opens.

---

## 4.6 Error boundaries

A component that **catches errors** in its descendants and renders a fallback
instead of unmounting the whole tree. Must be a **class component** (no hook
equivalent yet).

```jsx
class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { logToService(error, info); }
  render() {
    return this.state.error
      ? this.props.fallback
      : this.props.children;
  }
}
<ErrorBoundary fallback={<p>Something broke</p>}>
  <Page />
</ErrorBoundary>
```

> Doesn't catch: errors in event handlers, async code, the boundary itself.
> Catches: render errors, lifecycle errors, constructor errors.

In practice, use **`react-error-boundary`** package — it has a hook-friendly
API with `<ErrorBoundary>`, `useErrorBoundary`, and reset capability.

---

## 4.7 Performance optimization

### Measure FIRST

- **React DevTools Profiler** — record an interaction, see which components
  re-rendered and why.
- **Chrome Performance tab** — JS work, layout, paint times.
- **Lighthouse** — bundle size, CLS, LCP, TBT.

### Common wins (in order of impact)

1. **Code-split routes** (`React.lazy`) → smaller initial bundle.
2. **Virtualize long lists** (`react-window`) → render 20 rows, not 5000.
3. **Memoize expensive renders**: `React.memo`, `useMemo`, `useCallback`.
4. **Move state down** — keep updates local to the smallest subtree.
5. **Defer non-urgent updates** (`useTransition`/`useDeferredValue`).
6. **Avoid huge context values** that change on every keystroke; split
   contexts.
7. **Stabilize keys** in lists.
8. **Lazy-load heavy deps** (charts, maps) only when visible.

### `React.memo`

```jsx
const Row = React.memo(function Row({ item }) { ... });
```

`Row` re-renders only if `item` reference changes. Pair with `useCallback`
when passing handlers.

> 💡 React.memo is **not free** — it does a shallow compare. Don't slap it
> on every component.

---

## 4.8 Design patterns

### A) Container / Presentational
Separate "data + logic" from "JSX + styles". Improves testability.

### B) Compound components (Module 3)

### C) Controlled vs Headless components
"Headless" components expose state + behavior via hooks/render props; the
caller supplies the JSX. Examples: react-table, react-aria, Radix UI.

### D) Provider tree
Compose providers at the root. Use a helper to avoid pyramid of doom:

```jsx
function AppProviders({ children }) {
  return (
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
```

### E) "Slots" pattern (compound + named children)

### F) State machines (XState) for complex flows
Forms with many steps, wizards, retries — model as states + transitions.

---

## 🎯 Interview questions

1. What does `createRoot` enable that `ReactDOM.render` didn't?
2. Explain `useTransition` vs `useDeferredValue` — when to pick each.
3. What is automatic batching and what changed in React 18?
4. How does `Suspense` work under the hood?
5. Write an error boundary in 10 lines.
6. Profile a slow list — what's your first optimization?
7. What does `React.memo` do, and what makes it ineffective?
8. How would you code-split a feature accessible from a button?
9. Pros/cons of using `flushSync`.
10. What is a "headless" component? Give an example library.

---

## ✅ Key takeaways
1. React 18's concurrent renderer lets you mark renders as low-priority.
2. Automatic batching = fewer re-renders, more consistent UX.
3. Suspense + lazy = simple code splitting; with frameworks, also data.
4. Error boundaries protect render trees from crashes.
5. Perf optimization is **measure → identify → fix**, in that order.

## 🛠 Project
Build a **Mini Dashboard** that lazy-loads each panel, uses Suspense, has an
error boundary per panel, and a transition on a heavy filter.

## Next → `../05_MUI_Fundamentals/README.md`
