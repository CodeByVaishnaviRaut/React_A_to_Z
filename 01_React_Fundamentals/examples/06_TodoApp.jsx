// ============================================================================
// 06_TodoApp.jsx — Module 1 mini-project: combines EVERY concept so far
// ============================================================================
// FEATURES:
//   - Add a todo (form + controlled input)
//   - Toggle a todo as done (event + state update)
//   - Delete a todo (immutable filter)
//   - Filter view: all / active / done (conditional rendering)
//   - Empty state
//
// CONCEPTS COVERED:
//   - Components, props, children
//   - useState (multiple pieces of state)
//   - Controlled inputs
//   - Lists with stable keys
//   - Conditional rendering (ternary, &&, return null)
//   - Immutable state updates (spread, filter, map)
//   - Lifting state up (TodoItem reports clicks to TodoApp via callbacks)
// ============================================================================

import { useState } from 'react';

// --- Presentational subcomponent --------------------------------------------
// "Presentational" = no state of its own, just renders props and emits events.
// This makes it easy to test and reuse.
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}     // call parent's handler
      />
      <span
        style={{
          flex: 1,
          textDecoration: todo.done ? 'line-through' : 'none',
          color: todo.done ? '#888' : '#111',
        }}
      >
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)} aria-label={`Delete ${todo.text}`}>
        ✕
      </button>
    </li>
  );
}

// --- The main container component -------------------------------------------
function TodoApp() {
  // Three independent pieces of state
  const [todos, setTodos]   = useState([]);          // array of {id, text, done}
  const [draft, setDraft]   = useState('');          // current input value
  const [filter, setFilter] = useState('all');       // 'all' | 'active' | 'done'

  // --- Handlers ------------------------------------------------------------
  function addTodo(e) {
    e.preventDefault();                              // prevent page reload
    const text = draft.trim();
    if (!text) return;                               // ignore empty input
    const newTodo = { id: crypto.randomUUID(), text, done: false };
    setTodos(prev => [...prev, newTodo]);            // immutable append
    setDraft('');                                    // clear the input
  }

  function toggleTodo(id) {
    // map returns a NEW array; the toggled item is a NEW object — never mutate.
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  // --- Derived data (computed during render, not stored in state!) ---------
  // Rule of thumb: if it can be derived from existing state, DON'T put it in
  // state — just compute it. Avoids "out of sync" bugs.
  const visibleTodos = todos.filter(t => {
    if (filter === 'active') return !t.done;
    if (filter === 'done')   return  t.done;
    return true;                                     // 'all'
  });

  const remaining = todos.filter(t => !t.done).length;

  // --- Render --------------------------------------------------------------
  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'system-ui' }}>
      <h2>📝 Todo App</h2>

      {/* Controlled-input form */}
      <form onSubmit={addTodo} style={{ display: 'flex', gap: 8 }}>
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          placeholder="What needs to be done?"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Add</button>
      </form>

      {/* Filter buttons. Conditional styling via ternary in style prop. */}
      <div style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
        {['all', 'active', 'done'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontWeight: filter === f ? 'bold' : 'normal',
              textDecoration: filter === f ? 'underline' : 'none',
            }}
          >
            {f}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', color: '#666' }}>
          {remaining} remaining
        </span>
      </div>

      {/* The list itself — keyed by stable id */}
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {visibleTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </ul>

      {/* Empty-state messages — note we differentiate "no todos at all" vs
          "nothing matches the current filter". */}
      {todos.length === 0 && (
        <p style={{ color: '#888' }}>No todos yet. Add your first one above! ✨</p>
      )}
      {todos.length > 0 && visibleTodos.length === 0 && (
        <p style={{ color: '#888' }}>Nothing to show for filter “{filter}”.</p>
      )}
    </div>
  );
}

export default TodoApp;

// -----------------------------------------------------------------------------
// EXERCISES — try these on your own (then peek at exercises.md for solutions)
// -----------------------------------------------------------------------------
//   1) Add an "Edit" button to TodoItem that turns the text into an input.
//   2) Persist todos to localStorage so they survive a page reload.
//      (Hint: read in useState's initializer, write in a useEffect — Module 2)
//   3) Add a "Clear completed" button.
//   4) Show a confirmation dialog before deleting.
//   5) Animate item removal (CSS transition on opacity/height).
// -----------------------------------------------------------------------------
