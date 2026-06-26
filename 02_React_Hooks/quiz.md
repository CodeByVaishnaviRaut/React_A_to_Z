# 🧠 Module 2 — Quiz

1. State the two rules of hooks.
2. What's wrong with `useState(loadHugeJson())`? How do you fix it?
3. When does the cleanup function in `useEffect` run? Give two scenarios.
4. Why does React 18 dev-mode mount-unmount-remount each component?
5. Difference between `useRef` and `useState` (3 differences).
6. When does `useMemo` provide no benefit?
7. Why is `useCallback` only useful with `React.memo` or hook deps?
8. What's the perf bug in `<Ctx.Provider value={{user, setUser}}>`? Fix it.
9. When would you prefer `useReducer` over `useState`?
10. Write a custom `useToggle()` hook in 3 lines.

---

## Answers

1. Top-level only; only from React functions or other hooks.
2. It runs on every render. Wrap in a function: `useState(() => loadHugeJson())`.
3. Before the next effect (when deps change) and on unmount.
4. To surface effects that aren't safe to re-run — missing cleanup, side
   effects in render, etc.
5. (a) Updating state re-renders; updating ref does not. (b) State has a
   setter; ref you mutate `.current` directly. (c) State value is captured
   per render (closures); ref always reflects the latest `.current`.
6. When the computation is cheap, or when its result is consumed by a non-
   memoized child anyway.
7. Otherwise the new function reference makes no difference — children
   re-render regardless because their parent did.
8. New object every render → all consumers re-render. Wrap with `useMemo`.
9. Multiple related sub-states with complex transitions, or when you want
   actions to be testable/replayable.
10. `const useToggle = (init=false) => { const [v,s]=useState(init); return [v, ()=>s(p=>!p)]; }`
