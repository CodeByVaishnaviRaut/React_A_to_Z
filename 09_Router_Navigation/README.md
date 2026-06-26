# 📘 Module 9 — Router Navigation

> **Goal**: Nested routes, dynamic URLs, params, query strings, programmatic
> navigation, and protected routes.

## Table of Contents
1. [Nested routes & `<Outlet />`](#91-nested-routes)
2. [Dynamic routes & `useParams`](#92-dynamic-routes)
3. [Query strings & `useSearchParams`](#93-query-strings)
4. [Programmatic navigation: `useNavigate`](#94-programmatic-navigation)
5. [Protected routes](#95-protected-routes)
6. [Redirects with `<Navigate />`](#96-redirects)
7. [`useLocation`](#97-uselocation)
8. [Interview questions](#-interview-questions)

---

## 9.1 Nested routes

Use a parent route with children; render the active child via `<Outlet />`.

```jsx
<Routes>
  <Route path="/" element={<Layout />}>          {/* parent renders shell */}
    <Route index           element={<Home />} />  {/* matches "/" */}
    <Route path="products" element={<Products />} />
    <Route path="about"    element={<About />} />
  </Route>
</Routes>

function Layout() {
  return (
    <>
      <Nav />
      <main><Outlet /></main>                     {/* child route renders here */}
    </>
  );
}
```

Benefits:
- Shared UI shells (nav, sidebar, footer) live in the layout.
- URL structure mirrors visual structure.

`<Route index>` = "this is the default child" (no path of its own).

---

## 9.2 Dynamic routes

```jsx
<Route path="/users/:id" element={<UserDetail />} />

function UserDetail() {
  const { id } = useParams();          // string
  return <p>User #{id}</p>;
}
```

Multiple params: `path="/teams/:teamId/users/:userId"`.

> Convert numerics: `Number(id)`. Validate — params come from the URL bar
> and can be anything (treat as untrusted input).

---

## 9.3 Query strings

URLs like `/products?cat=audio&page=2`.

```jsx
const [searchParams, setSearchParams] = useSearchParams();
const cat  = searchParams.get('cat');
const page = Number(searchParams.get('page') ?? 1);

setSearchParams({ cat: 'audio', page: '3' });    // updates URL
```

Use search params for **filter / pagination / sort state** so users can share
the URL. Don't put secrets in there.

---

## 9.4 Programmatic navigation

```jsx
const navigate = useNavigate();

function onSave() {
  saveData();
  navigate('/dashboard');
  // navigate('/dashboard', { replace: true });    // replace history entry
  // navigate(-1);                                 // back one step
  // navigate('/products', { state: { from: 'home' } }); // pass state
}
```

The `state` is read on the next page via `useLocation().state`.

---

## 9.5 Protected routes

Wrap protected children in an auth gate:

```jsx
function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}

<Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
```

After login, redirect back:
```jsx
const from = location.state?.from?.pathname || '/';
navigate(from, { replace: true });
```

---

## 9.6 Redirects

```jsx
<Route path="/old-path" element={<Navigate to="/new-path" replace />} />
```

`replace` prevents back-button from returning to the old URL.

---

## 9.7 `useLocation`

```jsx
const { pathname, search, hash, state } = useLocation();
```

Great for analytics, scroll-restoration, conditional UI based on URL.

---

## 🎯 Interview questions
1. What is `<Outlet />` for?
2. How would you implement breadcrumbs from the URL?
3. Why use `useSearchParams` over local `useState` for filters?
4. Implement a protected route in 10 lines.
5. Difference between `navigate(-1)` and `<Navigate to=…>`.
6. How would you preserve the page the user wanted to visit before being
   bounced to `/login`?

## ✅ Key takeaways
- Nest routes for shared layouts; use `<Outlet />`.
- `useParams` for path params; `useSearchParams` for query strings.
- `useNavigate` for code-driven navigation; `<Navigate>` for redirects.
- Protect routes with a small wrapper component.

## 🛠 Project
**Auth System**: `/login`, `/signup`, `/dashboard`, `/profile`. Dashboard is
protected; after login, return user to the page they tried to visit.

## Next → `../10_Router_Advanced/README.md`
