# 📘 Module 7 — MUI Advanced

> **Goal**: Customize MUI for your brand, ship dark mode, master `sx` and
> `styled`, build accessible & fast UIs.

## Table of Contents
1. [Custom themes](#71-custom-themes)
2. [Component overrides](#72-component-overrides)
3. [Responsive design](#73-responsive-design)
4. [Dark mode](#74-dark-mode)
5. [`styled()` API](#75-styled-api)
6. [`sx` prop deep dive](#76-sx-prop-deep-dive)
7. [Custom components on top of MUI](#77-custom-components)
8. [Accessibility](#78-accessibility)
9. [Performance](#79-performance)
10. [Interview questions](#-interview-questions)

---

## 7.1 Custom themes

```js
const theme = createTheme({
  palette: {
    mode: 'light',
    primary:   { main: '#0a7' },                    // main, light, dark, contrastText auto-derived
    secondary: { main: '#ff5722' },
    background: { default: '#fafafa', paper: '#fff' },
  },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 700, letterSpacing: -0.5 },
    button: { textTransform: 'none' },              // disable ALL CAPS on buttons
  },
  shape: { borderRadius: 12 },
  spacing: 8,
});
```

### Multi-brand: theme factory

```js
export const makeTheme = (brand) => createTheme({
  palette: { primary: { main: BRAND_COLORS[brand] } },
});
// switch by passing different themes to <ThemeProvider> per tenant
```

---

## 7.2 Component overrides

Customize **every instance** of a component via theme:

```js
createTheme({
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 600 },
        containedPrimary: ({ theme }) => ({
          background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        }),
      },
      variants: [
        {
          props: { variant: 'pill' },
          style: { borderRadius: 999, padding: '6px 24px' },
        },
      ],
    },
  },
});
```

Now `<Button variant="pill">` works app-wide.

---

## 7.3 Responsive design

### `sx` breakpoints (covered Module 5)
```jsx
sx={{ p: { xs: 2, md: 4 } }}
```

### `useMediaQuery` (logic-based)
```jsx
const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down('md'));
return isMobile ? <BottomNav /> : <SideNav />;
```

### Responsive typography
```js
createTheme({
  typography: {
    h1: { fontSize: '2rem', '@media (min-width:900px)': { fontSize: '3rem' } },
  },
});
// or
import { responsiveFontSizes } from '@mui/material';
const theme = responsiveFontSizes(createTheme());
```

---

## 7.4 Dark mode

Two approaches.

### A) Simple toggle (single theme with mode switch)
```jsx
const [mode, setMode] = useLocalStorage('mode', 'light');
const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

<ThemeProvider theme={theme}>...</ThemeProvider>
```

### B) Light/dark token sets (per-mode overrides)
```js
createTheme({
  palette: {
    mode,
    primary: { main: '#1976d2' },
    background: { default: mode === 'dark' ? '#121212' : '#fff' },
  },
});
```

Detect system preference once:
```js
const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
```

Persist user choice in localStorage so it survives reloads.

---

## 7.5 `styled()` API

For reusable styled components (better perf than inline `sx`):

```jsx
import { styled } from '@mui/material/styles';

const PillButton = styled(Button)(({ theme }) => ({
  borderRadius: 999,
  padding: theme.spacing(1, 3),
  textTransform: 'none',
  background: theme.palette.primary.main,
  '&:hover': { background: theme.palette.primary.dark },
}));
```

Accepts a function with `theme` (and optionally other props):
```jsx
const StatusDot = styled('span', { shouldForwardProp: (p) => p !== 'on' })(
  ({ on, theme }) => ({
    width: 10, height: 10, borderRadius: '50%',
    background: on ? theme.palette.success.main : theme.palette.error.main,
  }),
);
<StatusDot on={isOnline} />
```

> Use `shouldForwardProp` to keep custom props off the DOM.

---

## 7.6 `sx` prop deep dive

```jsx
<Box sx={(theme) => ({
  // function form gives full theme access
  p: 2,
  bgcolor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.100',
  [theme.breakpoints.up('md')]: { p: 4 },
  '&:hover': { transform: 'scale(1.02)' },
  transition: 'transform 0.2s',
})} />
```

Performance: each `sx` is parsed at render. Heavy components → use `styled()`.

---

## 7.7 Custom components on top of MUI

```jsx
// Pattern: thin wrapper exposing the right defaults + types
import { Button as MuiButton } from '@mui/material';
export const PrimaryButton = (props) => (
  <MuiButton variant="contained" color="primary" {...props} />
);
```

For a design system, define every primitive (Button, Input, Card) and **only
use those**. New devs can't accidentally break the brand by reaching for raw
MUI props.

---

## 7.8 Accessibility (a11y)

MUI is accessible by default, but you must:

- Provide `aria-label` on `IconButton` and icon-only elements.
- Use semantic variants (`<Typography component="h1" variant="h2">` keeps
  semantics regardless of size).
- Maintain focus outlines — don't disable `:focus-visible`.
- Color contrast: WCAG AA = 4.5:1 for normal text. MUI's default palette is OK
  but verify custom colors with the Lighthouse a11y audit.
- For forms: always pair `<TextField label>`; use `aria-describedby` for
  helper texts (MUI does this automatically).
- Don't use color alone to convey meaning (add icons).

---

## 7.9 Performance

- Tree-shake icons: `import Save from '@mui/icons-material/Save'`, not
  `import { Save } from '@mui/icons-material'`. (Vite/MUI v5 usually handles
  this automatically.)
- Lazy-load DataGrid and other heavy modules.
- Memoize the theme object — don't `createTheme()` inside a component.
- Prefer `styled()` over heavy inline `sx` for hot lists.
- `disableRipple` on lists with many MUI buttons can help.

---

## 🎯 Interview questions
1. How do you customize the border radius of every Button app-wide?
2. Why memoize the theme passed to `<ThemeProvider>`?
3. Compare `sx` vs `styled()`.
4. How do you toggle dark mode and persist it?
5. How do you ensure custom theme colors are accessible?
6. How does `responsiveFontSizes` work?

## ✅ Key takeaways
- Theme overrides > one-off styles for brand consistency.
- `styled` for reusable components; `sx` for one-offs.
- Dark mode = swap `palette.mode`. Tokens handle the rest.
- Build your own design-system primitives; lock down ad-hoc styling.

## 🛠 Project
Build an **Admin Panel**: dark-mode toggle, custom theme, DataGrid users
page, profile drawer, all reusable buttons.

## Next → `../08_Router_Fundamentals/README.md`
