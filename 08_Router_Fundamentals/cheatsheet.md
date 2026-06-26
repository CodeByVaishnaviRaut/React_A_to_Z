# 📑 Module 8 — Cheatsheet
```jsx
<BrowserRouter>
  <Routes>
    <Route path="/"     element={<Home />} />
    <Route path="/x"    element={<X />} />
    <Route path="*"     element={<NotFound />} />
  </Routes>
</BrowserRouter>

<Link to="/x">Go</Link>
<NavLink to="/x" end className={({isActive}) => isActive ? 'on' : ''}>X</NavLink>
```
