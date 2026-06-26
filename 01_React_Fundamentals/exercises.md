# 🏋️ Module 1 — Exercises

Work through these in order. **Try first**, then check the hints. Full
reference solutions are inside the `examples/` folder where noted.

---

## ⭐ Beginner

### Exercise 1.1 — Personal Card
Create a `<ProfileCard />` component that takes `name`, `title`, and `bio`
props and renders them in a styled box. Render three different cards in `App`.

**Concepts**: components, props, JSX.

<details><summary>Hint</summary>

```jsx
function ProfileCard({ name, title, bio }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
      <h3>{name}</h3>
      <small>{title}</small>
      <p>{bio}</p>
    </div>
  );
}
```
</details>

---

### Exercise 1.2 — Toggle Switch
Build a `<ToggleSwitch />` that shows "ON" or "OFF" and flips when clicked.

**Concepts**: `useState`, events, conditional text.

<details><summary>Hint</summary>

```jsx
const [on, setOn] = useState(false);
<button onClick={() => setOn(v => !v)}>{on ? 'ON' : 'OFF'}</button>
```
</details>

---

### Exercise 1.3 — Like Button
Build a like button. First click → "❤️ 1 like". Subsequent clicks increment.
Add an "Unlike" button that decrements but never goes below 0.

**Concepts**: functional state updates, multiple handlers.

---

## ⭐⭐ Intermediate

### Exercise 1.4 — Shopping List
Render an array of items (`['Milk', 'Eggs', 'Bread']`) as a `<ul>`. Add an
input + button to append new items. Each item has a "remove" button.

**Concepts**: lists + keys, immutable array updates, controlled input.

<details><summary>Hint</summary>

- Use `crypto.randomUUID()` for ids.
- `setItems(prev => [...prev, newItem])` to append.
- `setItems(prev => prev.filter(i => i.id !== id))` to remove.
</details>

---

### Exercise 1.5 — Tabs
Build a `<Tabs />` component that takes an array of `{label, content}` and
renders tab buttons + the content of the currently selected tab.

**Concepts**: lifting state, conditional rendering, lists.

---

### Exercise 1.6 — Search Filter
Take a hard-coded list of 20 names. Add a search input that filters the
displayed list as you type (case-insensitive).

**Concepts**: derived data (don't store filtered list in state — compute it).

---

## ⭐⭐⭐ Advanced (stretch goals)

### Exercise 1.7 — Extend the Todo App
Open `examples/06_TodoApp.jsx` and add:
1. An **edit** mode: double-click a todo to edit, Enter to save, Esc to cancel.
2. A **"Clear completed"** button.
3. A **count badge** in the page title (`document.title = ...`) — yes this
   requires `useEffect` from Module 2, but try it!

### Exercise 1.8 — Tic-Tac-Toe
Build the classic 3×3 tic-tac-toe. State: 9-cell array + whose turn. Detect
the winner and disable clicks once the game ends.

**Concepts**: array of state, derived "winner" via helper function, conditional
rendering of "Player X wins" banner.

---

## 🔍 Self-review checklist

Before moving on, you should be able to answer YES to all of these:

- [ ] I can explain what a component is and write one without looking.
- [ ] I understand the difference between props and state.
- [ ] I always use the setter (never mutate state) and prefer the functional
      form when based on previous state.
- [ ] I know why `key` is required in lists and what makes a good key.
- [ ] I can render UI conditionally in at least three different ways.
- [ ] I can wire up a controlled `<input>` to state.
