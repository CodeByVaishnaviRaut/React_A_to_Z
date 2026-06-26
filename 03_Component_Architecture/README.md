# 📘 Module 3 — Component Architecture

> **Goal**: Learn to design component trees that scale — reusable primitives,
> composition patterns, controlled vs uncontrolled inputs, lifting state, and
> picking the right state-management tool.

---

## Table of Contents
1. [Reusable / atomic components](#31-reusable--atomic-components)
2. [Composition patterns](#32-composition-patterns)
3. [Controlled vs Uncontrolled components](#33-controlled-vs-uncontrolled)
4. [Lifting state up](#34-lifting-state-up)
5. [Context API patterns](#35-context-api-patterns)
6. [State management decision tree](#36-state-management-decision-tree)
7. [Folder structure for scaling apps](#37-folder-structure-for-scaling-apps)
8. [Interview questions](#-interview-questions)

---

## 3.1 Reusable / atomic components

Think of your UI as **Lego bricks**, not bespoke pages. Atomic Design (by
Brad Frost) breaks UI into 5 tiers:

```
Atoms       → Button, Input, Label, Icon
Molecules   → SearchBar (Input + Button), FormField (Label + Input + Error)
Organisms   → Header, ProductCard, SignupForm
Templates   → Page layout (slots, no real data)
Pages       → Templates filled with real data
```

### Signs your component is reusable

- Takes **no business-specific props** (no `productId`, no `cartTotal`).
- Doesn't know what page/feature it lives in.
- All variations driven by props (`variant="primary"`, `size="sm"`).
- Doesn't read from context unless that context is also generic (theme).

### Anti-pattern: "god component"

A 600-line `<Dashboard>` that fetches data, owns 15 pieces of state, renders
charts, modals, and tables. **Break it up** by responsibility:

```
<Dashboard>                          ← fetches data, owns layout
  <KPIPanel kpis={...} />            ← presentational
  <SalesChart data={...} />          ← presentational
  <ProductTable items={...} />       ← presentational
  <FilterDrawer onChange={...} />    ← stateful, scoped
</Dashboard>
```

---

## 3.2 Composition patterns

React's superpower is **composition over configuration**.

### A) `children` (slot composition)

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}
<Card><h2>Hello</h2><p>World</p></Card>
```

### B) Named slots via multiple props

```jsx
function Layout({ header, sidebar, content }) {
  return (
    <div className="layout">
      <header>{header}</header>
      <aside>{sidebar}</aside>
      <main>{content}</main>
    </div>
  );
}
<Layout header={<Header />} sidebar={<Nav />} content={<Article />} />
```

### C) Compound components

Multiple pieces that work together implicitly via context.

```jsx
<Tabs defaultValue="home">
  <Tabs.List>
    <Tabs.Trigger value="home">Home</Tabs.Trigger>
    <Tabs.Trigger value="about">About</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="home">Welcome</Tabs.Panel>
  <Tabs.Panel value="about">About us</Tabs.Panel>
</Tabs>
```

Internally `<Tabs>` provides context with the active value; triggers and
panels read from it. See `examples/01_CompoundTabs.jsx`.

### D) Render props (less common since hooks, still useful)

```jsx
<Mouse render={({ x, y }) => <p>{x}, {y}</p>} />
```

### E) Higher-order components (HOCs)

A function that wraps a component to add behavior:

```jsx
const withAuth = (Component) => (props) => {
  const { user } = useAuth();
  if (!user) return <Login />;
  return <Component {...props} />;
};
const ProtectedDashboard = withAuth(Dashboard);
```

> Most modern code uses **custom hooks** instead of HOCs because they're
> easier to compose and don't pollute the component tree.

---

## 3.3 Controlled vs Uncontrolled

### Controlled

Form data lives in **React state**. Every keystroke fires `onChange`.

```jsx
const [v, setV] = useState('');
<input value={v} onChange={e => setV(e.target.value)} />
```

✅ Easy validation, instant feedback, conditional UI based on input.
❌ More boilerplate; one re-render per keystroke.

### Uncontrolled

Form data lives in the **DOM** itself. Read it via `ref` when needed.

```jsx
const ref = useRef();
<input defaultValue="" ref={ref} />
<button onClick={() => console.log(ref.current.value)}>Submit</button>
```

✅ Less code; better perf for huge forms.
❌ Hard to do live validation or cross-field logic.

### Which to pick?

- **Tiny forms or any live UI dependence** → controlled.
- **Big forms / file inputs / integration with non-React** → uncontrolled
  (or libraries like react-hook-form that go uncontrolled under the hood).

---

## 3.4 Lifting state up

When two siblings need to share state, **move it to their closest common
parent** and pass it down via props (data) and callbacks (events).

```
        <Form>            ← owns the state
        /      \
   <Input>   <Preview>
   (onChange) (value)
```

```jsx
function Form() {
  const [text, setText] = useState('');
  return (
    <>
      <Input value={text} onChange={setText} />
      <Preview text={text} />
    </>
  );
}
```

> 🧠 Rule: **state should live as low as possible**, but **as high as
> necessary** to be shared. Lifting too high causes unrelated re-renders;
> too low fragments the source of truth.

---

## 3.5 Context API patterns

Context is great for **truly cross-cutting concerns** — current user, theme,
locale, feature flags. It's NOT a Redux replacement for fast-changing state.

### Pattern: Provider + custom hook

```jsx
// authContext.jsx
const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, login: setUser, logout: () => setUser(null) }), [user]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const v = useContext(AuthCtx);
  if (!v) throw new Error('useAuth must be inside <AuthProvider>');
  return v;
}
```

### Pattern: Split read/write contexts

If many components only *read* but few *write*, split into two contexts so
writers re-rendering doesn't churn readers.

```jsx
const ValueCtx  = createContext();
const UpdateCtx = createContext();
// providers wrap the tree; writers use UpdateCtx only.
```

### When NOT to use context

- Fast-changing state (cursor position, scroll) — re-renders the whole tree.
- Truly server data → React Query / SWR (caches + dedupes + revalidates).
- Complex client state shared across many features → Zustand / Redux Toolkit.

---

## 3.6 State management decision tree

```
Where does the data live?
├─ DOM only (rarely read)          → uncontrolled (refs)
├─ One component                   → useState
├─ A subtree                       → lift up to common parent
├─ Many unrelated components, slow → Context API
├─ Server cache (lists, details)   → React Query / SWR
└─ App-wide, complex, fast-changing→ Zustand / Redux Toolkit / Jotai
```

---

## 3.7 Folder structure for scaling apps

Two camps:

### A) **Type-based** (great for small apps)
```
src/
├─ components/
├─ hooks/
├─ pages/
├─ utils/
└─ api/
```

### B) **Feature-based** (preferred for medium+ apps)
```
src/
├─ app/                       ← routes, providers, global config
├─ features/
│  ├─ auth/
│  │  ├─ components/
│  │  ├─ hooks/
│  │  ├─ api.ts
│  │  └─ index.ts            ← public surface of the feature
│  ├─ products/
│  └─ cart/
├─ shared/                    ← reusable across features (Button, Modal)
└─ lib/                       ← framework-y utils (api client, formatters)
```

Each feature is a mini-app. Imports between features go through the feature's
`index.ts` — never reach into another feature's internals.

---

## 🎯 Interview questions

1. Explain "lifting state up" with an example.
2. Difference between controlled and uncontrolled inputs.
3. What's a compound component? When would you use one?
4. Why are HOCs less popular today?
5. When is Context NOT a good choice?
6. How would you avoid all consumers re-rendering when one piece of context
   changes?
7. Design a `<Modal>` API in 3 ways and discuss tradeoffs.
8. How do you decide between `useState`, Context, and a global store?

---

## ✅ Key takeaways

1. Build small, dumb, reusable atoms. Compose for behavior.
2. `children` and slot props beat configuration props for flexibility.
3. Controlled inputs for live UI; uncontrolled for big forms / files.
4. Lift state to the lowest common ancestor — no higher.
5. Context = cross-cutting concerns, not high-frequency state.
6. Feature-based folders scale; type-based folders rot at ~50 files.

## 🛠 Project

Build the **Notes App** (see `examples/06_NotesApp.jsx`) — uses context for
notes store, compound `<Modal>`, controlled forms.

## Next

→ `../04_Advanced_React/README.md`
