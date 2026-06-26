# 🏋️ Module 4 — Exercises

1. Add `useDeferredValue` to a search input that filters a 50k-item list.
2. Lazy-load a charting library only when the user opens the "Analytics" tab.
3. Write an `<ErrorBoundary>` that reports errors to console and offers a
   "Reload" button.
4. Use the React DevTools Profiler on the Notes app and identify one
   unnecessary re-render. Fix it with `memo` or moving state down.
5. Wrap a Provider value in `useMemo`, then prove via DevTools that
   consumers no longer re-render on unrelated parent re-renders.
6. Combine Suspense + lazy + error boundary into a `<SafeLazy>` component
   that handles loading + error + retry.
