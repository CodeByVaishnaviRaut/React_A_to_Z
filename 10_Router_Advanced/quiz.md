# 🧠 Module 10 — Quiz
1. How do loaders avoid fetch waterfalls?
2. What's the data router's `<Form>` for?
3. What gets re-run after an action completes?
4. Where does an error from a loader propagate?
5. How does `lazy:` reduce initial bundle size?

## Answers
1. Loaders for nested matched routes run in parallel before any of them render.
2. To submit data to the matched route's `action` without leaving the SPA;
   triggers loader revalidation on success.
3. All matching loaders re-run, refreshing affected views.
4. To the nearest ancestor with an `errorElement` (or the root one).
5. Each `lazy:` route is its own chunk; only loaded when first visited.
