# 📑 Module 4 — Cheatsheet

```jsx
// Lazy + Suspense
const Page = lazy(() => import('./Page'));
<Suspense fallback={<Spinner />}><Page /></Suspense>

// Error boundary (essential class component)
class EB extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(e) { return { error: e }; }
  componentDidCatch(e, info) { report(e, info); }
  render() { return this.state.error ? this.props.fallback : this.props.children; }
}

// Transitions
const [pending, start] = useTransition();
start(() => setBigFilter(value));
const deferred = useDeferredValue(query);

// Memo
const Row = React.memo(Row);
const fn = useCallback(() => {}, [deps]);
const v  = useMemo(() => heavy(x), [x]);
```

## Perf checklist
- [ ] Bundle analyzed (`vite-bundle-visualizer`)
- [ ] Routes lazy-loaded
- [ ] Long lists virtualized
- [ ] Context values memoized
- [ ] Heavy filters wrapped in `startTransition`
- [ ] React.memo on hot list rows w/ `useCallback` handlers
- [ ] Images lazy + sized; fonts preconnected
