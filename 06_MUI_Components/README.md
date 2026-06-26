# 📘 Module 6 — MUI Components (Component Zoo)

> **Goal**: A working tour through the components you'll reach for daily.
> For each: anatomy, the props that matter, a runnable example, and pitfalls.

## Table of Contents
1. [Buttons](#61-buttons)
2. [TextField & inputs](#62-textfield)
3. [Forms (with react-hook-form)](#63-forms)
4. [Cards](#64-cards)
5. [Dialog / Modal](#65-dialog)
6. [Drawer](#66-drawer)
7. [Menu / Popover](#67-menu)
8. [Table](#68-table)
9. [DataGrid](#69-datagrid)
10. [Tabs](#610-tabs)
11. [Alert](#611-alert)
12. [Snackbar](#612-snackbar)
13. [Autocomplete](#613-autocomplete)
14. [Interview questions](#-interview-questions)

---

## 6.1 Buttons

```jsx
<Button variant="contained">Primary</Button>
<Button variant="outlined" color="secondary">Outline</Button>
<Button variant="text">Text</Button>
<Button variant="contained" startIcon={<Save />} disabled>Save</Button>
<IconButton aria-label="delete"><Delete /></IconButton>
<LoadingButton loading variant="contained">Submitting</LoadingButton> // @mui/lab
```

Variants: `contained` (filled), `outlined`, `text`. Sizes: `small`, `medium`,
`large`. Colors: theme color tokens.

> Pitfall: Always pass `aria-label` to `IconButton` — it has no visible text.

---

## 6.2 TextField

The Swiss army knife input.

```jsx
<TextField
  label="Email"
  variant="outlined"           // 'outlined' | 'filled' | 'standard'
  size="small"
  fullWidth
  required
  error={!isValid}
  helperText={isValid ? 'We never share it' : 'Invalid email'}
  value={email}
  onChange={e => setEmail(e.target.value)}
  InputProps={{ startAdornment: <InputAdornment position="start">@</InputAdornment> }}
/>
```

Types: `text`, `password`, `number`, `email`, `tel`, `search`, `date`,
`datetime-local`. Use `select` prop with `<MenuItem>` to make it a dropdown.

---

## 6.3 Forms

Use **react-hook-form** for non-trivial forms:

```bash
npm i react-hook-form @hookform/resolvers zod
```

```jsx
const schema = z.object({
  email: z.string().email(),
  pwd:   z.string().min(8, '8+ chars'),
});
const { register, handleSubmit, formState: { errors, isSubmitting } } =
  useForm({ resolver: zodResolver(schema) });

<TextField
  {...register('email')}
  error={!!errors.email}
  helperText={errors.email?.message}
/>
```

Pros: zero re-renders on keystroke, schema-based validation, tiny bundle.

---

## 6.4 Cards

```jsx
<Card sx={{ maxWidth: 320 }}>
  <CardMedia component="img" image={img} height={140} />
  <CardContent>
    <Typography variant="h6">Title</Typography>
    <Typography variant="body2" color="text.secondary">Description…</Typography>
  </CardContent>
  <CardActions><Button size="small">Learn more</Button></CardActions>
</Card>
```

---

## 6.5 Dialog

```jsx
<Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
  <DialogTitle>Confirm</DialogTitle>
  <DialogContent>
    <DialogContentText>Delete this item?</DialogContentText>
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setOpen(false)}>Cancel</Button>
    <Button color="error" onClick={confirm}>Delete</Button>
  </DialogActions>
</Dialog>
```

Pitfalls: focus management is handled for you (good); don't manually
`document.body.style.overflow = 'hidden'`.

---

## 6.6 Drawer

```jsx
<Drawer
  anchor="left"
  open={open}
  onClose={() => setOpen(false)}
  variant="temporary"          // 'permanent' | 'persistent' | 'temporary'
>
  <List>
    {items.map(i => <ListItemButton key={i}>{i}</ListItemButton>)}
  </List>
</Drawer>
```

Common pattern: permanent on desktop, temporary on mobile (use
`useMediaQuery`).

---

## 6.7 Menu

```jsx
const [anchor, setAnchor] = useState(null);
<Button onClick={e => setAnchor(e.currentTarget)}>Open</Button>
<Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
  <MenuItem onClick={...}>Profile</MenuItem>
  <MenuItem onClick={...}>Logout</MenuItem>
</Menu>
```

---

## 6.8 Table

```jsx
<TableContainer component={Paper}>
  <Table size="small">
    <TableHead>
      <TableRow><TableCell>Name</TableCell><TableCell align="right">Price</TableCell></TableRow>
    </TableHead>
    <TableBody>
      {rows.map(r => (
        <TableRow key={r.id} hover>
          <TableCell>{r.name}</TableCell>
          <TableCell align="right">{r.price}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>
```

Good for ≤ 100 rows. Beyond that → DataGrid (virtualized).

---

## 6.9 DataGrid

```bash
npm i @mui/x-data-grid
```

```jsx
<DataGrid
  rows={rows}                  // [{ id, name, age, ... }]
  columns={cols}               // [{ field, headerName, width, flex, valueGetter, renderCell }]
  pageSizeOptions={[10,25,50]}
  initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
  checkboxSelection
  disableRowSelectionOnClick
  autoHeight
/>
```

Free version covers filtering, sorting, pagination, CSV export. Pro adds tree
data, server-side, master-detail.

---

## 6.10 Tabs

```jsx
const [tab, setTab] = useState(0);
<Tabs value={tab} onChange={(e, v) => setTab(v)}>
  <Tab label="Overview" /><Tab label="Stats" /><Tab label="Settings" />
</Tabs>
<Box hidden={tab !== 0}>Overview</Box>
```

---

## 6.11 Alert

```jsx
<Alert severity="success" onClose={() => {}}>Saved!</Alert>
<Alert severity="error" variant="filled">Error</Alert>
```

`severity`: success | info | warning | error.

---

## 6.12 Snackbar (toast)

```jsx
<Snackbar
  open={open}
  autoHideDuration={3000}
  onClose={() => setOpen(false)}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
>
  <Alert severity="success" variant="filled">Item added</Alert>
</Snackbar>
```

In real apps use **`notistack`** which provides a global snackbar queue.

---

## 6.13 Autocomplete

```jsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(o) => o.label}
  renderInput={(p) => <TextField {...p} label="Movie" />}
  onChange={(e, value) => setMovie(value)}
  freeSolo                     // allow values outside options
/>
```

Use `loading`, `loadingText`, and an async `options` setter for server search.

---

## 🎯 Interview questions
1. When would you prefer DataGrid over Table?
2. How do you make a Drawer responsive (perm. desktop, temp. mobile)?
3. Why is `react-hook-form` faster than fully controlled `useState` forms?
4. Show focus trap setup in `<Dialog>` — what does MUI do for you?
5. How do you customize one TextField variant globally?

## ✅ Key takeaways
- TextField + react-hook-form covers 95% of forms.
- Dialog / Drawer / Menu use `open` + `onClose` + anchor element.
- For more than ~100 rows, use DataGrid.
- Snackbar for transient feedback, Alert for inline messages.

## 🛠 Project
Build an **E-Commerce UI**: product grid (Card + Grid), filter Drawer,
add-to-cart Snackbar, checkout Dialog.

## Next → `../07_MUI_Advanced/README.md`
