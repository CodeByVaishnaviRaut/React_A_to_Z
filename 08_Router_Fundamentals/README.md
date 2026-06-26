# 📘 Module 8 — React Router (v6) Fundamentals

> **Goal**: Add multi-page navigation to your SPA without ever doing a full
> page reload.

## Table of Contents
1. [Client-side routing](#81-client-side-routing)
2. [Install & set up](#82-install--set-up)
3. [BrowserRouter / HashRouter / MemoryRouter](#83-router-flavors)
4. [Routes & Route](#84-routes--route)
5. [Link & NavLink](#85-link--navlink)
6. [Catch-all (404) route](#86-not-found-route)
7. [Interview questions](#-interview-questions)

---

## 8.1 Client-side routing

In a traditional MPA, every URL is served by the server. In an SPA, JS owns
the URL. When you navigate, **only the components swap**; no full reload, no
re-download of HTML/CSS/JS.

```
URL change → react-router intercepts → renders matching route → URL bar updates
```

React Router uses the HTML5 **History API** (`pushState`, `popstate`) so the
URL bar and browser back/forward buttons work normally.

---

## 8.2 Install & set up

```bash
npm install react-router-dom
```

Wrap your app once:

```jsx
// main.jsx
import { BrowserRouter } from 'react-router-dom';
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

---

## 8.3 Router flavors

| Router | URL looks like | Use when |
|--------|---------------|----------|
| `BrowserRouter` | `/dashboard` | Default. Need server config to send `index.html` for unknown paths. |
| `HashRouter`    | `/#/dashboard` | Static hosting that can't be configured (some legacy GH Pages setups). |
| `MemoryRouter`  | (no URL) | Tests, RN, in-memory navigation |
| `createBrowserRouter` (data API) | `/dashboard` | When you want loaders/actions (Module 10) |

Most production apps: **`BrowserRouter`** or **`createBrowserRouter`**.

---

## 8.4 Routes & Route

```jsx
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/about"    element={<About />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="*"         element={<NotFound />} />   {/* catch-all */}
    </Routes>
  );
}
```

Rules:
- `<Routes>` picks the **best match** (most specific path wins).
- `path` is relative to the parent Routes.
- `element` is the JSX to render — *not* a component class.

---

## 8.5 Link & NavLink

Never use `<a href>` for internal navigation — it triggers a full reload.

```jsx
import { Link, NavLink } from 'react-router-dom';

<Link to="/about">About</Link>

// NavLink — knows when its URL is active
<NavLink
  to="/about"
  className={({ isActive }) => isActive ? 'active' : ''}
  style={({ isActive }) => ({ fontWeight: isActive ? 700 : 400 })}
>
  About
</NavLink>
```

`NavLink` is what you use for sidebar / top-nav links.

---

## 8.6 Not-found route

```jsx
<Route path="*" element={<NotFound />} />
```

Must be the **last** child of `<Routes>`. The `*` matches anything that
didn't match earlier.

---

## 🎯 Interview questions
1. Why is `<a href>` bad for internal SPA navigation?
2. Difference between `BrowserRouter` and `HashRouter`.
3. What does `<NavLink>` give you that `<Link>` doesn't?
4. How does React Router know which route to render?
5. Why does `<Route path="*">` need to be last?

## ✅ Key takeaways
- Wrap once in a Router; add `<Routes>` + many `<Route>`s.
- Use `<Link>` for navigation, `<NavLink>` for nav menus.
- Always have a catch-all `*` route.

## 🛠 Project
Convert any earlier app into a multi-page app: `/`, `/products`, `/about`,
404. Use MUI's `Tabs` or `Drawer` as the nav.

## Next → `../09_Router_Navigation/README.md`
