# 🧠 Module 6 — Quiz
1. Three variants of `<TextField>`?
2. When to use Table vs DataGrid?
3. What does `getOptionLabel` do in `<Autocomplete>`?
4. How does `<Dialog>` handle focus and Esc-to-close?
5. What's the recommended toast library on top of MUI?

## Answers
1. `outlined`, `filled`, `standard`.
2. Table for small static lists (≤100 rows). DataGrid for large datasets,
   server-side, sort/filter built-in.
3. Tells Autocomplete how to derive a human-readable string from each option.
4. Traps focus inside the dialog, restores it on close, handles Esc.
5. `notistack` (provides a queue and a hook-based API).
