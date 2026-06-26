# 📑 Module 2 — Hooks Cheatsheet

```jsx
// useState
const [x, setX] = useState(init);              // init can be a function (lazy)
setX(prev => prev + 1);                        // functional update

// useEffect
useEffect(() => { /* effect */; return () => {/* cleanup */}; }, [deps]);
// []  = once on mount;  no array = every render;  [a] = when a changes

// useRef
const r = useRef(0);                           // mutable, no re-render
r.current++;
<input ref={r} />                              // attach to DOM

// useMemo / useCallback
const v = useMemo(() => heavy(a), [a]);
const f = useCallback((x) => doIt(x), []);

// useContext
const Ctx = createContext(defaultValue);
<Ctx.Provider value={memoized}>...</Ctx.Provider>
const val = useContext(Ctx);

// useReducer
const [state, dispatch] = useReducer(reducer, initial);
dispatch({ type: 'X', payload: ... });
```

## Decision tree

```
Need state?
├─ single value & local                          → useState
├─ many fields / complex transitions             → useReducer
├─ shared across many components                 → useContext (+ useReducer)
└─ truly app-wide & complex                      → external store (Zustand, Redux)
```

## Memoization decision

```
Is the value computed each render expensive (>5ms) OR consumed by a
React.memo child / hook deps?
├─ yes → useMemo / useCallback
└─ no  → skip; it's just overhead
```
