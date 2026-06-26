// ============================================================================
// 01_UseStateAdvanced.jsx — lazy init, functional updates, object/array state
// ============================================================================
import { useState } from 'react';

// Pretend this is expensive (reads from localStorage, parses big JSON, etc.)
function loadInitialNotes() {
  console.log('💸 expensive init ran');
  const raw = localStorage.getItem('notes');
  return raw ? JSON.parse(raw) : [];
}

export default function UseStateAdvanced() {
  // LAZY INITIALIZER — `() => loadInitialNotes()` runs ONCE, not every render.
  const [notes, setNotes] = useState(loadInitialNotes);

  // Single object state for related form fields.
  const [form, setForm] = useState({ title: '', body: '' });

  // FUNCTIONAL UPDATE — safe under batching, no stale value.
  const addNote = () => {
    if (!form.title.trim()) return;
    setNotes(prev => [...prev, { id: crypto.randomUUID(), ...form }]);
    setForm({ title: '', body: '' });   // reset
  };

  // Update one field in an object IMMUTABLY.
  const updateField = (key, value) =>
    setForm(prev => ({ ...prev, [key]: value }));

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h2>useState advanced</h2>
      <input
        placeholder="title"
        value={form.title}
        onChange={e => updateField('title', e.target.value)}
      />
      <input
        placeholder="body"
        value={form.body}
        onChange={e => updateField('body', e.target.value)}
        style={{ marginLeft: 8 }}
      />
      <button onClick={addNote} style={{ marginLeft: 8 }}>Add</button>
      <ul>{notes.map(n => <li key={n.id}><b>{n.title}</b> — {n.body}</li>)}</ul>
    </div>
  );
}
