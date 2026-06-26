# 🧠 Module 12 — Quiz
1. Why split code by feature instead of type at scale?
2. How would you globally handle 401 responses?
3. Why is `getByRole` preferred over `getByTestId`?
4. Pros/cons of storing JWT in localStorage.
5. What does "SPA fallback" mean in deployment?
6. What is React Query's `staleTime` vs `cacheTime`?
7. How do you ensure a slow page becomes fast?
8. Name 3 a11y checks you can run in CI.
9. How do you safely render user-generated HTML?
10. When would you NOT write a test?

## Answers
1. Coupling is naturally low between features; teams own slices; deletion is
   trivial; type-based folders create god-folders that grow forever.
2. Axios/fetch interceptor → clear token → redirect to login; or a React
   Query global `onError` handler.
3. Tests behavior the user sees (an accessible role), not internals. Forces
   you to write accessible markup as a side effect.
4. Pro: easy to read/send. Con: vulnerable to XSS (any JS on the page can
   read it). Prefer httpOnly cookies when possible.
5. The server serves `index.html` for any unknown path so React Router can
   handle routing client-side instead of returning 404.
6. `staleTime`: how long data is considered fresh (no refetch). `cacheTime`:
   how long unused data stays in memory before garbage collection.
7. Measure (Profiler/Lighthouse), find biggest culprit (bundle, render,
   layout), apply the smallest fix that helps, re-measure.
8. Lighthouse CI, axe-core / `jest-axe`, Storybook a11y addon.
9. Sanitize with DOMPurify before passing to `dangerouslySetInnerHTML`, or
   parse to React elements with a safe library.
10. For throwaway prototypes, glue code with little branching, or trivial
    presentational components — when tests would cost more than they save.
