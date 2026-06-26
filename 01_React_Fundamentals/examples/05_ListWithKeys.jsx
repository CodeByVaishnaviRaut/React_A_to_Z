// ============================================================================
// 05_ListWithKeys.jsx — Rendering arrays with .map() and proper keys
// ============================================================================
// CONCEPTS DEMONSTRATED:
//   - Turning an array of data into an array of JSX elements
//   - Why `key` matters (and what breaks without it)
//   - Stable IDs vs index keys
// ============================================================================

import { useState } from 'react';

// Sample data. Notice every item has a UNIQUE, STABLE `id`. Real apps usually
// get these IDs from the backend (database primary key) or from a uuid library.
const INITIAL_USERS = [
  { id: 'u-1', name: 'Alice',  role: 'Admin'  },
  { id: 'u-2', name: 'Bob',    role: 'Editor' },
  { id: 'u-3', name: 'Carol',  role: 'Viewer' },
];

function UserList() {
  const [users, setUsers] = useState(INITIAL_USERS);

  // Remove a user IMMUTABLY: filter returns a NEW array — never use .splice
  // or `users.pop()` which would mutate the existing array. React relies on
  // reference identity to know "did the state change?".
  function remove(id) {
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  // Add a user. Generate a unique id; in real apps prefer crypto.randomUUID()
  // or have the backend return the id after creation.
  function addRandom() {
    const id = crypto.randomUUID();
    setUsers(prev => [...prev, { id, name: 'Newbie', role: 'Viewer' }]);
  }

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h2>Users ({users.length})</h2>

      <ul style={{ paddingLeft: 18 }}>
        {users.map(user => (
          // The `key` prop goes on the OUTERMOST element returned by .map.
          // It must be unique among siblings and stable across renders.
          <li key={user.id} style={{ margin: '4px 0' }}>
            <strong>{user.name}</strong> — <em>{user.role}</em>{' '}
            <button onClick={() => remove(user.id)}>remove</button>
          </li>
        ))}
      </ul>

      <button onClick={addRandom}>+ Add user</button>

      {/* Empty-state pattern: combine list rendering with conditional render */}
      {users.length === 0 && (
        <p style={{ color: '#888', marginTop: 12 }}>No users yet. Add one above.</p>
      )}
    </div>
  );
}

export default UserList;

// -----------------------------------------------------------------------------
// WHY KEYS MATTER (illustrated)
// -----------------------------------------------------------------------------
// Suppose your list is [A, B, C] and you remove B → [A, C].
//
//  With proper keys (id):
//    React sees: A:keep, B:remove, C:keep.   Only B's DOM node is removed.
//
//  With index keys (key={i}):
//    React sees: index 0 (was A, still A), index 1 (was B, now C → re-render),
//                index 2 (was C, now nothing → remove).
//    Result: extra re-renders, possible input-focus loss, animation glitches.
//
// RULE OF THUMB:
//   - Use real, stable IDs when the list can be reordered/inserted/deleted.
//   - Index keys are OK ONLY for static, append-only lists with no inputs.
//   - Never use Math.random() — it changes every render and forces re-mount.
// -----------------------------------------------------------------------------
