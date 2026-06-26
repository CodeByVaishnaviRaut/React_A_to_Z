# 📑 Module 6 — Cheatsheet

```jsx
// Open/close pattern
const [open, setOpen] = useState(false);
<Drawer/Dialog/Menu open={open} onClose={() => setOpen(false)} ... />

// Menu anchor
const [a, setA] = useState(null);
<Button onClick={e => setA(e.currentTarget)}>…</Button>
<Menu anchorEl={a} open={!!a} onClose={() => setA(null)}>…</Menu>

// DataGrid columns
{ field: 'price', headerName: 'Price', valueGetter: r => r.row.price,
  renderCell: ({ value }) => <span>${value}</span> }

// Autocomplete free-solo (creatable)
<Autocomplete freeSolo options={tags} renderInput={p => <TextField {...p}/>} />

// Snackbar
<Snackbar open={...} autoHideDuration={3000} onClose={...}>
  <Alert severity="success" variant="filled">…</Alert>
</Snackbar>
```
