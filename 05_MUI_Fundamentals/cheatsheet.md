# 📑 Module 5 — Cheatsheet

```jsx
// Bootstrap
<ThemeProvider theme={theme}>
  <CssBaseline />
  <App />
</ThemeProvider>

// Spacing — `n` = n * 8px
sx={{ p: 2, mt: 3, gap: 1 }}

// Color tokens
sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}

// Responsive
sx={{ display: { xs: 'block', md: 'flex' } }}

// Selectors / states
sx={{ '&:hover': { bgcolor: 'primary.dark' }, '& a': { color: 'inherit' } }}
```

## Breakpoints
`xs` 0 · `sm` 600 · `md` 900 · `lg` 1200 · `xl` 1536

## Layout decision
- 1D row/column   → `Stack`
- 2D 12-col       → `Grid`
- ad-hoc styling  → `Box`
- centered page   → `Container maxWidth=…`
