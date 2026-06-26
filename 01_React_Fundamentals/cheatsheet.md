# 📑 Module 1 — Cheatsheet

A 1-page reference. Print it, pin it.

## Project bootstrap
```bash
npm create vite@latest my-app -- --template react
cd my-app && npm install && npm run dev
```

## JSX rules
| Rule | Example |
|------|---------|
| One root | `return <>...</>;` |
| Class attr | `className="btn"` |
| Label `for` | `htmlFor="email"` |
| Events camelCase | `onClick`, `onChange`, `onSubmit` |
| Self-close empties | `<img />`, `<input />`, `<br />` |
| JS in JSX | `{expression}` |
| Style object | `style={{ color: 'red', fontSize: 14 }}` |

## Component template
```jsx
function MyComponent({ propA, propB = 'default', children }) {
  return <div>{children}</div>;
}
export default MyComponent;
```

## useState
```jsx
const [value, setValue] = useState(initial);
setValue(newValue);                 // simple set
setValue(prev => prev + 1);         // functional (use when depending on prev)
```

## Event handler
```jsx
<button onClick={() => doThing(id)}>Go</button>
```
> Wrap with arrow if you need to pass args. Plain `onClick={doThing}` is fine
> when no args are needed.

## Conditional rendering
```jsx
{cond ? <A /> : <B />}              // either / or
{cond && <A />}                     // render-or-nothing (beware 0!)
if (!show) return null;             // render nothing from a component
```

## Lists
```jsx
{items.map(item => <Row key={item.id} {...item} />)}
```
- Key on the **outermost** element returned by `.map`.
- **Stable + unique** key (real id > index > never random).

## Immutable updates (no mutation!)
```jsx
// append
setList(prev => [...prev, newItem]);
// prepend
setList(prev => [newItem, ...prev]);
// remove
setList(prev => prev.filter(x => x.id !== id));
// update one
setList(prev => prev.map(x => x.id === id ? { ...x, done: true } : x));
// update nested object
setUser(prev => ({ ...prev, address: { ...prev.address, city: 'NYC' } }));
```

## Controlled input
```jsx
const [text, setText] = useState('');
<input value={text} onChange={e => setText(e.target.value)} />
```

## Cheat: data flow
```
Parent ─ props ──► Child       (data down)
Parent ◄─ callback ─ Child     (events up)
```

## Common errors → fix
| Error | Fix |
|------|-----|
| "Adjacent JSX elements must be wrapped" | Use fragment `<>...</>` |
| "Each child in a list should have a unique key" | Add `key={item.id}` |
| "Cannot update a component while rendering a different component" | Don't call `setState` in render; do it in an event/effect |
| Input feels frozen | You passed `value` without `onChange` |
| "Too many re-renders" | You're calling the setter during render (move to handler) |
