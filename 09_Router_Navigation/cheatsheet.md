# 📑 Module 9 — Cheatsheet
```jsx
// Nested
<Route path="/" element={<Layout/>}>
  <Route index element={<Home/>}/>
  <Route path="x" element={<X/>}/>
</Route>
// Inside Layout: <Outlet/>

// Params & query
const { id } = useParams();
const [params, setParams] = useSearchParams();

// Code nav
const navigate = useNavigate();
navigate('/x');           navigate(-1);
navigate('/x', { replace: true, state: { from } });

// Guard
{user ? <Outlet/> : <Navigate to="/login" state={{from:loc}} replace/>}
```
