// ============================================================================
// 04_EcommerceUI.jsx — mini project: product grid + filter drawer + cart snackbar
// ============================================================================
import { useState, useMemo } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Badge, Container, Box,
  Card, CardMedia, CardContent, CardActions, Button, Drawer,
  List, ListItemButton, ListItemText, Snackbar, Alert, TextField, Stack,
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import ShoppingCart from '@mui/icons-material/ShoppingCart';
import FilterList from '@mui/icons-material/FilterList';

const PRODUCTS = [
  { id: 1, title: 'Headphones',  price: 99,  category: 'audio' },
  { id: 2, title: 'Smart Watch', price: 199, category: 'wearable' },
  { id: 3, title: 'Speaker',     price: 79,  category: 'audio' },
  { id: 4, title: 'Camera',      price: 499, category: 'photo' },
  { id: 5, title: 'Keyboard',    price: 129, category: 'pc' },
  { id: 6, title: 'Mouse',       price: 49,  category: 'pc' },
];

export default function EcommerceUI() {
  const [cart, setCart]     = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [filter, setFilter] = useState({ q: '', cat: 'all' });
  const [snack, setSnack]   = useState(null);

  const visible = useMemo(() => PRODUCTS.filter(p =>
    (filter.cat === 'all' || p.category === filter.cat) &&
    (!filter.q || p.title.toLowerCase().includes(filter.q.toLowerCase()))
  ), [filter]);

  const addToCart = (p) => { setCart(c => [...c, p]); setSnack(`${p.title} added to cart`); };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <IconButton color="inherit" onClick={() => setDrawer(true)}><FilterList /></IconButton>
          <Typography variant="h6" sx={{ ml: 1, flex: 1 }}>Shop</Typography>
          <IconButton color="inherit">
            <Badge badgeContent={cart.length} color="error"><ShoppingCart /></Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 4 }}>
        <Grid container spacing={2}>
          {visible.map(p => (
            <Grid key={p.id} xs={12} sm={6} md={4}>
              <Card>
                <CardMedia component="div" sx={{ height: 120, bgcolor: 'grey.200' }} />
                <CardContent>
                  <Typography variant="h6">{p.title}</Typography>
                  <Typography color="text.secondary">${p.price}</Typography>
                </CardContent>
                <CardActions>
                  <Button onClick={() => addToCart(p)}>Add to cart</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Drawer open={drawer} onClose={() => setDrawer(false)}>
        <Box sx={{ width: 280, p: 2 }}>
          <Typography variant="h6">Filters</Typography>
          <Stack spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="Search" size="small"
              value={filter.q} onChange={e => setFilter(f => ({ ...f, q: e.target.value }))}
            />
            <List>
              {['all','audio','wearable','photo','pc'].map(c => (
                <ListItemButton
                  key={c}
                  selected={filter.cat === c}
                  onClick={() => setFilter(f => ({ ...f, cat: c }))}
                >
                  <ListItemText primary={c} />
                </ListItemButton>
              ))}
            </List>
          </Stack>
        </Box>
      </Drawer>

      <Snackbar
        open={!!snack}
        autoHideDuration={2000}
        onClose={() => setSnack(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled">{snack}</Alert>
      </Snackbar>
    </Box>
  );
}
