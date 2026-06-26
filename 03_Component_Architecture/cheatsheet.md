# 📑 Module 3 — Cheatsheet

## Patterns
| Pattern | Use it for |
|---------|-----------|
| `children` slot | Generic container (Card, Modal body) |
| Named slots (props) | Layouts with fixed regions |
| Compound (`<Tabs.Trigger>`) | Coordinated subcomponents |
| Render prop | Sharing transient data (mouse, scroll) |
| HOC | Cross-cutting wrappers (auth, theme) — prefer hooks |
| Custom hook | Reusable stateful logic |

## Controlled vs uncontrolled
| Need | Use |
|------|-----|
| Live validation / dependent UI | Controlled |
| Big form, perf-critical | Uncontrolled / react-hook-form |
| File inputs | Uncontrolled |

## State location decision
```
Local component  → useState
Shared subtree   → lift to common parent
Cross-app, slow  → Context (memoize value!)
Cross-app, fast  → external store
Server data      → React Query / SWR
```

## Context perf rules
- `useMemo` the provider value.
- Split read/write contexts when writers are noisy.
- Don't put cursor / scroll / animation state in context.
