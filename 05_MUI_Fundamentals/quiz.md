# 🧠 Module 5 — Quiz
1. Why use `CssBaseline`?
2. What does `sx={{ p: 2 }}` translate to in pixels?
3. How do you make a `Box` `display: flex` on `md+` and `block` on smaller?
4. Difference between `Container` and `Box`.
5. What does `'primary.main'` resolve to?
6. Why are theme tokens better than hex codes for dark mode?

## Answers
1. Normalizes CSS, applies the theme's background/text colors, removes browser
   default margins.
2. 16px (default spacing unit is 8).
3. `sx={{ display: { xs: 'block', md: 'flex' } }}`
4. Container is a max-width wrapper for page content (with horizontal padding);
   Box is a generic styled `<div>`.
5. To `theme.palette.primary.main` — the configured hex (or default).
6. Tokens flip with `palette.mode = 'dark'`; raw hex values stay light.
