# 🧠 Module 7 — Quiz
1. What does `styleOverrides.root` target?
2. Why use `shouldForwardProp` with `styled`?
3. When would you NOT use `sx`?
4. How does dark mode flip all components automatically?
5. Why memoize the theme?

## Answers
1. The root DOM element of the component (every instance).
2. To prevent custom props (like `tone`) from leaking onto the DOM and causing
   React warnings about unknown attributes.
3. Inside tight render loops or for reusable visual primitives — use `styled`.
4. Components reference `theme.palette.*` tokens; tokens are recomputed when
   `palette.mode` changes.
5. To keep its reference stable so consumers don't re-render unnecessarily.
