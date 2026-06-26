// ============================================================================
// 01_DataRouter.jsx — createBrowserRouter with loaders, actions, errors
// ============================================================================
import {
  createBrowserRouter, RouterProvider, Form, Link, Outlet,
  useLoaderData, useNavigation, useRouteError, isRouteErrorResponse, redirect,
} from 'react-router-dom';

// --- Fake API ---
const db = { products: [{ id: 1, name: 'Headphones' }, { id: 2, name: 'Camera' }] };
const delay = (ms) => new Promise(r => setTimeout(r, ms));

// --- Loaders ---
async function productsLoader() {
  await delay(300);
  return db.products;
}
async function productLoader({ params }) {
  await delay(300);
  const p = db.products.find(p => p.id === Number(params.id));
  if (!p) throw new Response('Not found', { status: 404 });
  return p;
}

// --- Action ---
async function newProductAction({ request }) {
  const data = Object.fromEntries(await request.formData());
  if (!data.name) throw new Response('Name required', { status: 400 });
  db.products.push({ id: db.products.length + 1, name: data.name });
  return redirect('/products');
}

// --- Components ---
function RootLayout() {
  const nav = useNavigation();
  return (
    <div style={{ fontFamily: 'system-ui', padding: 16 }}>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/products/new">New</Link>
      </nav>
      {nav.state === 'loading' && <p>⏳ loading…</p>}
      <Outlet />
    </div>
  );
}

function Home() { return <h2>Home</h2>; }

function Products() {
  const list = useLoaderData();
  return (
    <>
      <h2>Products</h2>
      <ul>{list.map(p => <li key={p.id}><Link to={`/products/${p.id}`}>{p.name}</Link></li>)}</ul>
    </>
  );
}

function Product() {
  const p = useLoaderData();
  return <h2>{p.name} (#{p.id})</h2>;
}

function NewProduct() {
  return (
    <Form method="post">
      <h2>New product</h2>
      <input name="name" placeholder="name" />
      <button>Create</button>
    </Form>
  );
}

function ErrorPage() {
  const err = useRouteError();
  if (isRouteErrorResponse(err)) return <p>💥 {err.status} — {err.statusText}</p>;
  return <p>💥 {err.message}</p>;
}

// --- Router ---
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products />, loader: productsLoader },
      { path: 'products/new', element: <NewProduct />, action: newProductAction },
      { path: 'products/:id', element: <Product />, loader: productLoader,
        errorElement: <ErrorPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
