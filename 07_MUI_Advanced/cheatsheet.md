# 📑 Module 7 — Cheatsheet

```js
// Global override + custom variant
components: {
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: { root: { borderRadius: 12 } },
    variants: [{ props: { variant: 'pill' }, style: { borderRadius: 999 } }],
  },
}
```

```jsx
// styled with theme
const Card = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  background: theme.palette.background.paper,
}));

// Responsive logic
const isMd = useMediaQuery(theme.breakpoints.up('md'));

// Dark mode
const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);
```

## a11y checklist
- [ ] `aria-label` on icon-only buttons
- [ ] `<Typography component="h1" variant="h3">` (semantics vs size)
- [ ] Focus-visible outlines preserved
- [ ] WCAG AA contrast ≥ 4.5:1
- [ ] Color + icon for status (not color alone)
