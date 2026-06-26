# 📘 Module 10 — React Router Advanced (Data API)

> **Goal**: Master the v6.4+ data router — loaders, actions, error elements,
> lazy routes — plus role-based routing and full auth flows.

## Table of Contents
1. [`createBrowserRouter` & data API](#101-createbrowserrouter)
2. [Layout routes](#102-layout-routes)
3. [`loader` — load data on route enter](#103-loaders)
4. [`action` — mutate data on form submit](#104-actions)
5. [`errorElement` per route](#105-error-handling)
6. [Lazy route splitting](#106-lazy-routes)
7. [Auth flows with loaders](#107-auth-flows)
8. [Role-based routing & guards](#108-role-based-routing)
9. [Interview questions](#-interview-questions)

---

## 10.1 `createBrowserRouter`

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RootError />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products />, loader: productsLoader },
      { path: 'products/:id', element: <Product />, loader: productLoader },
      { path: 'new', element: <NewProduct />, action: newProductAction },
    ],
  },
]);

<RouterProvider router={router} />
```

This API replaces `<BrowserRouter>` + `<Routes>` when you want data features.

---

## 10.2 Layout routes

Any route with `children` is a layout. Render `<Outlet />` inside its element.
Share `<AppBar>`, sidebars, etc., across many pages.

```jsx
function RootLayout() {
  return (
    <>
      <NavBar />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
```

---

## 10.3 Loaders

A **loader** is an async function that runs **before** the route renders.
Whatever it returns is available via `useLoaderData()`.

```jsx
async function productsLoader() {
  const r = await fetch('/api/products');
  if (!r.ok) throw new Response('Bad', { status: r.status });
  return r.json();
}

function Products() {
  const products = useLoaderData();
  return <ul>{products.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}
```

Loaders fire **in parallel** for nested routes, eliminating fetch waterfalls.

### Loader params
```jsx
async function productLoader({ params, request }) {
  return fetch(`/api/products/${params.id}`, { signal: request.signal })
    .then(r => r.json());
}
```

### Show a pending state with `useNavigation`
```jsx
const navigation = useNavigation();
if (navigation.state === 'loading') return <Spinner />;
```

---

## 10.4 Actions

Forms submit to the route's `action`:

```jsx
async function newProductAction({ request }) {
  const data = Object.fromEntries(await request.formData());
  await fetch('/api/products', { method: 'POST', body: JSON.stringify(data) });
  return redirect('/products');                 // sends user elsewhere
}

function NewProduct() {
  return (
    <Form method="post">
      <input name="title" />
      <button>Create</button>
    </Form>
  );
}
```

Use Router's `<Form>` (not raw `<form>`) so submissions stay in-app and
trigger the action. After the action, the matching loaders refetch.

---

## 10.5 Error handling per route

```jsx
{
  path: '/products/:id',
  element: <Product />,
  loader: productLoader,
  errorElement: <ProductError />,
}

function ProductError() {
  const err = useRouteError();
  if (isRouteErrorResponse(err)) return <p>{err.status}: {err.statusText}</p>;
  return <p>Unexpected error: {err.message}</p>;
}
```

Loaders/actions can `throw new Response(...)` or any Error; the nearest
`errorElement` renders.

---

## 10.6 Lazy routes

Split each route's code:

```js
{
  path: 'reports',
  lazy: async () => {
    const m = await import('./pages/Reports');
    return { Component: m.default, loader: m.loader };
  },
}
```

The chunk is fetched only when the user navigates to `/reports`.

---

## 10.7 Auth flows with loaders

```js
// Protect via a loader
async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) throw redirect('/login');
  return user;
}

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    loader: requireAuth,
    element: <Shell />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'profile', element: <Profile /> },
    ],
  },
]);
```

This is cleaner than wrapping every protected route in `<RequireAuth>`.

---

## 10.8 Role-based routing

```jsx
function requireRole(role) {
  return async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect('/login');
    if (!user.roles.includes(role)) throw new Response('Forbidden', { status: 403 });
    return user;
  };
}

{ path: '/admin', loader: requireRole('admin'), element: <AdminShell />,
  children: [ ... ] }
```

Pair with a per-feature guard helper for fine-grained checks inside components:

```jsx
const { user } = useAuth();
if (!user.permissions.includes('users:delete')) return null;
```

---

## 🎯 Interview questions
1. Why does the data router eliminate fetch waterfalls?
2. Difference between `<Form>` from react-router and a plain `<form>`?
3. How would you implement optimistic UI on form submit?
4. Compare component-based auth guard vs loader-based.
5. When would you choose `<BrowserRouter>` over `createBrowserRouter`?
6. How do you test a loader?
7. What does `useNavigation()` return and when is it useful?

## ✅ Key takeaways
- The data router pulls loaders/actions out of components — clean separation.
- Loaders parallelize fetches across nested routes.
- Lazy routes are the biggest perf win for large apps.
- Auth via loaders centralizes redirects and 401 handling.

## 🛠 Project
Build a **Multi-Role App**: public site, customer dashboard, admin console.
Use loaders for auth, lazy routes per area, errorElement per route.

## Next → `../11_Projects/README.md`
