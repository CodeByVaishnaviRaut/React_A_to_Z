# 🧠 Module 9 — Quiz
1. What does `<Outlet />` do?
2. How do you read a URL param like `/users/:id`?
3. Why prefer `useSearchParams` over local state for filters?
4. How do you redirect after login back to the original page?
5. Difference between `navigate(path)` and `navigate(path, { replace: true })`.

## Answers
1. Renders the matched child route inside a layout route.
2. `const { id } = useParams();`
3. The URL becomes the source of truth → shareable, bookmarkable, browser
   back works.
4. Save `location` as `state.from` before redirecting to login; after login,
   `navigate(from, { replace: true })`.
5. `replace` swaps the current history entry instead of pushing a new one,
   so the user can't press Back to return to it.
