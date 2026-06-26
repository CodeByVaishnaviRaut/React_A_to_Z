# 🏋️ Module 3 — Exercises

1. **Atomic refactor** — take any 200-line component you have and break it
   into ≤ 5 reusable pieces.
2. **Tabs compound component** — add keyboard navigation (← → Home End).
3. **Form library lite** — build `<Field name label>` that connects to a
   parent `<Form>` via context for value + onChange.
4. **Lifted Filter** — two siblings: `<FilterBar>` and `<ProductList>`. Move
   the filter state into their common parent.
5. **Split context** — refactor a single `Auth` context into two
   (`AuthValueCtx` + `AuthDispatchCtx`) and prove only writers re-render
   the toolbar.
6. **Notes app upgrades** — add localStorage persistence, search filter,
   color tags per note.
