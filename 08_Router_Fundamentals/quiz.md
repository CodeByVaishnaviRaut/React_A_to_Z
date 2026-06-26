# 🧠 Module 8 — Quiz
1. What does the History API provide that lets SPAs change URLs without reloads?
2. Why does `<Route path="*">` go last?
3. Why use `<NavLink end>` for the `/` route?
4. Where do you place `<BrowserRouter>`?

## Answers
1. `pushState`/`replaceState`/`popstate` — they let JS push URL entries onto
   the browser's history without fetching a new document.
2. `<Routes>` picks the first match in order with the `*` wildcard matching
   anything, so it must come after all specific routes.
3. Without `end`, `to="/"` is considered "active" for every URL because every
   URL starts with `/`. `end` requires an exact match.
4. Once, at the top of the tree, typically in `main.jsx` wrapping `<App />`.
