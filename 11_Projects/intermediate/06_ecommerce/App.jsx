// Starter shell — combines router + cart context. Extend with detail/checkout.
import { createContext, useContext, useMemo, useReducer } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, IconButton, Badge, Container, Button,
         Card, CardContent, CardActions, Snackbar, Alert } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import ShoppingCart from '@mui/icons-material/ShoppingCart';

const CartCtx = createContext(null);
const reducer = (s, a) => {
  switch (a.type) {
    case 'add':    return { items: [...s.items, a.product] };
    case 'remove': return { items: s.items.filter((_, i) => i !== a.idx) };
    case 'clear':  return { items: [] };
    default: return s;
  }
};
function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
const useCart = () => useContext(CartCtx);

const PRODUCTS = [
  { id: 1, title: 'Headphones',  price: 99 },
  { id: 2, title: 'Smart Watch', price: 199 },
  { id: 3, title: 'Speaker',     price: 79 },
];

function Header() {
  const { state } = useCart();
  return (
    <AppBar position="static">
      <Toolbar>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', flex: 1 }}>
          <Typography variant="h6">Shop</Typography>
        </Link>
        <Link to="/products" style={{ color: 'white', marginRight: 12 }}>Products</Link>
        <Link to="/cart" style={{ color: 'white' }}>
          <IconButton color="inherit">
            <Badge badgeContent={state.items.length} color="error"><ShoppingCart/></Badge>
          </IconButton>
        </Link>
      </Toolbar>
    </AppBar>
  );
}

function Home()      { return <Container sx={{py:4}}><Typography variant="h4">Welcome</Typography></Container>; }
function Products() {
  return (
    <Container sx={{py:4}}>
      <Grid container spacing={2}>
        {PRODUCTS.map(p => (
          <Grid key={p.id} xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>
                <Typography color="text.secondary">${p.price}</Typography>
              </CardContent>
              <CardActions>
                <Link to={`/products/${p.id}`}><Button>View</Button></Link>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

function Product() {
  const { id } = useParams();
  const { dispatch } = useCart();
  const navigate = useNavigate();
  const p = PRODUCTS.find(x => x.id === Number(id));
  if (!p) return <Container sx={{py:4}}>Not found</Container>;
  return (
    <Container sx={{py:4}}>
      <Typography variant="h4">{p.title}</Typography>
      <Typography>${p.price}</Typography>
      <Button variant="contained" sx={{ mt: 2 }}
              onClick={() => { dispatch({ type: 'add', product: p }); navigate('/cart'); }}>
        Add to cart
      </Button>
    </Container>
  );
}

function Cart() {
  const { state, dispatch } = useCart();
  const total = state.items.reduce((s, p) => s + p.price, 0);
  return (
    <Container sx={{py:4}}>
      <Typography variant="h4">Cart</Typography>
      {state.items.length === 0 ? <Typography>Empty.</Typography> : (
        <>
          <ul>{state.items.map((p, i) => (
            <li key={i}>{p.title} — ${p.price}{' '}
              <Button size="small" onClick={() => dispatch({ type: 'remove', idx: i })}>remove</Button>
            </li>
          ))}</ul>
          <Typography>Total: ${total}</Typography>
          <Link to="/checkout"><Button variant="contained" sx={{ mt: 2 }}>Checkout</Button></Link>
        </>
      )}
    </Container>
  );
}

function Checkout() {
  const { dispatch } = useCart();
  return (
    <Container sx={{py:4}}>
      <Typography variant="h4">Checkout</Typography>
      <Typography>Pretend payment...</Typography>
      <Button variant="contained" sx={{ mt: 2 }} onClick={() => dispatch({ type: 'clear' })}>
        Pay & clear cart
      </Button>
    </Container>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Container sx={{py:4}}>404</Container>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
