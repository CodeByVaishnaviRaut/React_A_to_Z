# 📘 Module 5 — Material-UI (MUI v5) Fundamentals

> **Goal**: Install MUI, understand the theme system, and learn the layout
> primitives you'll use on every screen.

## Table of Contents
1. [Why MUI](#51-why-mui)
2. [Install & configure](#52-install--configure)
3. [The theme object](#53-the-theme-object)
4. [Typography](#54-typography)
5. [Color palette](#55-colors)
6. [Spacing (8px grid)](#56-spacing)
7. [Layout: Box, Stack, Grid, Container](#57-layout)
8. [The `sx` prop crash course](#58-sx-prop)
9. [Interview questions](#-interview-questions)

---

## 5.1 Why MUI

MUI implements Google's **Material Design** and gives you:
- 50+ accessible components out of the box.
- A powerful theme system (one source of truth for color, spacing, typography).
- First-class TypeScript types.
- An ecosystem: DataGrid, Date Pickers, Charts, Joy UI, Base UI (headless).

When *not* to use it: you need a fully bespoke design language. Then look at
Tailwind + Radix UI / Headless UI / Mantine.

---

## 5.2 Install & configure

```bash
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material         # optional but ubiquitous
```

Wrap your app once at the root:

```jsx
// main.jsx
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import App from './App.jsx';

const theme = createTheme({
  palette: { mode: 'light', primary: { main: '#1976d2' } },
});

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />     {/* normalizes browser CSS (margin, box-sizing, fonts) */}
    <App />
  </ThemeProvider>
);
```

Add the Roboto font in `index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
```

---

## 5.3 The theme object

`createTheme(...)` returns a deeply merged object you can later read with the
`useTheme()` hook. The big sections:

```js
{
  palette: { mode, primary, secondary, error, warning, info, success,
             background, text, divider, ... },
  typography: { fontFamily, h1, h2, body1, button, ... },
  spacing:   8,                        // default unit; theme.spacing(2) → '16px'
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 } },
  shape: { borderRadius: 4 },
  shadows: [ 'none', ...24 elevations ],
  zIndex: { appBar, drawer, modal, ... },
  transitions: { duration, easing },
  components: { /* overrides per component */ },
}
```

Read in components:
```jsx
const theme = useTheme();
const isMd = useMediaQuery(theme.breakpoints.up('md'));
```

---

## 5.4 Typography

```jsx
<Typography variant="h1">Hello</Typography>
<Typography variant="body1" color="text.secondary">subtitle</Typography>
<Typography variant="caption" sx={{ fontStyle: 'italic' }}>fine print</Typography>
```

Variants: `h1`–`h6`, `subtitle1`, `subtitle2`, `body1`, `body2`, `button`,
`caption`, `overline`. Customize in theme.

```js
createTheme({
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 700 },
  },
});
```

---

## 5.5 Colors

Each color (primary, secondary, error, …) has `main`, `light`, `dark`, and
`contrastText`. Reference them anywhere:

```jsx
<Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', p: 2 }}>
  Branded
</Box>
```

Use color tokens (`'text.primary'`, `'background.paper'`) rather than raw
hex codes — they auto-adapt to dark mode.

---

## 5.6 Spacing

Default spacing unit = 8px. So:

| Value | px |
|------|----|
| `0`  | 0  |
| `1`  | 8  |
| `2`  | 16 |
| `3`  | 24 |
| `4`  | 32 |

In `sx`: `p` = padding, `m` = margin. Directional variants: `pt`, `pr`, `pb`,
`pl`, `px` (horizontal), `py` (vertical), `mt`, `mr`…

```jsx
<Box sx={{ p: 2, mt: 4, mx: 'auto' }}>Centered</Box>
```

---

## 5.7 Layout

### `<Box>` — generic div with the `sx` prop
```jsx
<Box sx={{ display: 'flex', gap: 2, p: 2, bgcolor: 'grey.100' }}>
  <span>A</span><span>B</span>
</Box>
```

### `<Stack>` — vertical/horizontal flex with `spacing`
```jsx
<Stack direction="row" spacing={2} alignItems="center">
  <Button>One</Button><Button>Two</Button>
</Stack>
```

### `<Grid>` v2 — responsive 12-column grid
```jsx
<Grid container spacing={2}>
  <Grid xs={12} md={6}><Card1 /></Grid>
  <Grid xs={12} md={6}><Card2 /></Grid>
</Grid>
```
> Import: `import Grid from '@mui/material/Unstable_Grid2';` (v5) or just
> `Grid` in newer minor versions.

### `<Container>` — max-width wrapper for centered content
```jsx
<Container maxWidth="md">
  <h1>Page</h1>
</Container>
```

---

## 5.8 The `sx` prop crash course

`sx` is a super-powered style prop with **shorthand**, **theme awareness**,
**responsive values**, and **selectors**:

```jsx
<Box
  sx={{
    p: 2,                              // 16px padding
    bgcolor: 'primary.main',           // theme token
    color: 'primary.contrastText',
    borderRadius: 1,                   // theme.shape.borderRadius * 1
    boxShadow: 3,
    display: { xs: 'block', md: 'flex' },   // responsive!
    '&:hover': { bgcolor: 'primary.dark' }, // pseudo-class
    '& a': { color: 'inherit' },            // descendant selector
  }}
/>
```

> `sx` compiles to Emotion CSS at runtime. Don't put it in tight render
> loops; for static styles, prefer `styled()` (Module 7).

---

## 🎯 Interview questions
1. What is `CssBaseline` and why include it?
2. How does MUI's theme spacing work?
3. Difference between `sx` and `styled()`.
4. How do you make MUI responsive without media queries in CSS?
5. Why prefer `'primary.main'` over `'#1976d2'`?
6. Show a `Box` that is `flex-column` on mobile and `flex-row` on desktop.

## ✅ Key takeaways
- One `ThemeProvider`, one `CssBaseline`, at the very top.
- Use theme tokens, not raw values, for color & spacing.
- `Box` + `Stack` + `Grid` cover 95% of layouts.
- `sx` is your friend for one-off styles; theme overrides for global ones.

## 🛠 Project
Style the dashboard from Module 4 with MUI: AppBar, Drawer, KPI cards on a
12-col grid, responsive on mobile.

## Next → `../06_MUI_Components/README.md`
