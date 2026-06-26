# 🧠 Module 3 — Quiz

1. Define a "presentational" vs "container" component.
2. What's the difference between `children` and named slot props?
3. Pros/cons of compound components vs prop-driven components.
4. Why do most teams prefer custom hooks over HOCs today?
5. Name two cases where uncontrolled inputs are better.
6. What is "lifting state up" and what problem does it solve?
7. Why is React Context a bad choice for cursor-position state?
8. When would you reach for Zustand/Redux instead of Context?
9. What's the rule of feature-based folders for imports between features?
10. Give a one-line `useToggle` and a one-line `useCounter` custom hook.

## Answers
1. Presentational: no business logic, props in/UI out. Container: orchestrates
   data, owns state, composes presentational pieces.
2. `children` is one anonymous slot. Named slots give multiple named slots
   for layouts like `header`/`sidebar`/`main`.
3. Compound: flexible composition, multiple subcomponents; harder to discover
   and type. Prop-driven: explicit and discoverable; less flexible.
4. Hooks compose linearly without wrapping the JSX tree; no naming clashes
   with `props`; better TypeScript ergonomics.
5. Very large forms; file inputs; integrating with non-React widgets.
6. Moving state to the lowest common ancestor of components that need it; it
   gives a single source of truth.
7. Every value change re-renders every consumer.
8. App-wide, high-frequency state, with selectors, devtools, middleware.
9. Only import via the feature's public `index.ts` — never reach internals.
10. `const useToggle = (i=false) => { const [v,s]=useState(i); return [v,()=>s(p=>!p)]; }`
    `const useCounter = (i=0) => { const [n,s]=useState(i); return {n, inc:()=>s(p=>p+1), dec:()=>s(p=>p-1)}; }`
