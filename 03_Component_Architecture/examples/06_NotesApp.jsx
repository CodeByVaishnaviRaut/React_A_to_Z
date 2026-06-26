// ============================================================================
// 06_NotesApp.jsx — Mini project combining context + compound modal + CRUD
// ============================================================================
import { createContext, useContext, useMemo, useReducer, useState } from 'react';

// ---------- Notes store via context ----------
const NotesCtx = createContext(null);

const initial = { items: [] };
function reducer(state, action) {
  switch (action.type) {
    case 'add':    return { items: [{ id: crypto.randomUUID(), ...action.payload }, ...state.items] };
    case 'remove': return { items: state.items.filter(n => n.id !== action.id) };
    case 'update': return { items: state.items.map(n => n.id === action.id ? { ...n, ...action.patch } : n) };
    default: return state;
  }
}

function NotesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <NotesCtx.Provider value={value}>{children}</NotesCtx.Provider>;
}
const useNotes = () => useContext(NotesCtx);

// ---------- UI ----------
function NoteForm({ initialNote, onDone }) {
  const [title, setTitle] = useState(initialNote?.title ?? '');
  const [body,  setBody ] = useState(initialNote?.body  ?? '');
  return (
    <form onSubmit={e => { e.preventDefault(); if (!title.trim()) return; onDone({ title, body }); }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title"
             style={{ display: 'block', width: '100%', marginBottom: 8 }} />
      <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Body"
                rows={4} style={{ display: 'block', width: '100%' }} />
      <button type="submit" style={{ marginTop: 8 }}>Save</button>
    </form>
  );
}

function NoteList() {
  const { state, dispatch } = useNotes();
  const [editingId, setEditingId] = useState(null);

  if (state.items.length === 0) return <p style={{ color: '#888' }}>No notes yet.</p>;
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {state.items.map(n => (
        <li key={n.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6, marginBottom: 8 }}>
          {editingId === n.id ? (
            <NoteForm initialNote={n} onDone={patch => { dispatch({ type: 'update', id: n.id, patch }); setEditingId(null); }} />
          ) : (
            <>
              <strong>{n.title}</strong>
              <p style={{ margin: '4px 0 8px' }}>{n.body}</p>
              <button onClick={() => setEditingId(n.id)}>Edit</button>{' '}
              <button onClick={() => dispatch({ type: 'remove', id: n.id })}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

function AddNote() {
  const { dispatch } = useNotes();
  return (
    <div style={{ marginBottom: 16 }}>
      <h4>Add a note</h4>
      <NoteForm onDone={payload => dispatch({ type: 'add', payload })} />
    </div>
  );
}

export default function NotesApp() {
  return (
    <NotesProvider>
      <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'system-ui' }}>
        <h2>📒 Notes</h2>
        <AddNote />
        <NoteList />
      </div>
    </NotesProvider>
  );
}
