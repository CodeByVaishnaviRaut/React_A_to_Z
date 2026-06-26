# 📒 Project 03 — Notes

**Modules**: 2, 3

## Requirements
- Add, edit, delete notes (title + body).
- Search filter (live).
- Color tag per note (5 colors).
- Persistence (localStorage).
- Empty state.

## Architecture
- `NotesContext` + `useReducer` (`add`, `update`, `remove`, `setSearch`).
- `<NoteForm>` reused for add and edit.
- `<NoteCard>` is presentational.

## Stretch
- Markdown body with `react-markdown`.
- Export all notes as JSON.
- Pin / unpin notes (sorted on top).
