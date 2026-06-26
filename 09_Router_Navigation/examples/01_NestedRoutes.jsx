// ============================================================================
// 01_NestedRoutes.jsx — layout route + outlet + dynamic param
// ============================================================================
import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams } from 'react-router-dom';

function Layout() {
  return (
    <div style={{ fontFamily: 'system-ui' }}>
      <header style={{ background: '#1976d2', color: 'white', padding: 12 }}>
        <nav style={{ display: 'flex', gap: 12 }}>
          {['/', '/products', '/users/1'].map(p => (
            <NavLink key={p} to={p} end={p === '/'}
              style={({ isActive }) => ({ color: 'white', fontWeight: isActive ? 700 : 400 })}>
              {p}
            </NavLink>
          ))}
        </nav>
      </header>
      <main style={{ padding: 16 }}>
        <Outlet />              {/* current child route renders here */}
      </main>
    </div>
  );
}

const Home = () => <h2>Home</h2>;

function Products() {
  // Nested links into dynamic routes
  return (
    <>
      <h2>Products</h2>
      <ul>
        {[1,2,3].map(id => <li key={id}><Link to={`/users/${id}`}>User {id}</Link></li>)}
      </ul>
    </>
  );
}

function User() {
  const { id } = useParams();
  return <h2>User detail #{id}</h2>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index           element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="users/:id" element={<User />} />
          <Route path="*" element={<h2>404</h2>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
