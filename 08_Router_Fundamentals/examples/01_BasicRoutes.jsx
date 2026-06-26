// ============================================================================
// 01_BasicRoutes.jsx — minimal multi-page SPA
// ============================================================================
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';

function Layout({ children }) {
  return (
    <div style={{ fontFamily: 'system-ui', padding: 24 }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <NavLink
          to="/"
          end                                       // `end` = exact match for "/"
          style={({ isActive }) => ({ fontWeight: isActive ? 700 : 400 })}
        >Home</NavLink>
        <NavLink to="/products" style={({ isActive }) => ({ fontWeight: isActive ? 700 : 400 })}>Products</NavLink>
        <NavLink to="/about" style={({ isActive }) => ({ fontWeight: isActive ? 700 : 400 })}>About</NavLink>
      </nav>
      {children}
    </div>
  );
}

const Home     = () => <h2>🏠 Home — see our <Link to="/products">products</Link>.</h2>;
const Products = () => <h2>📦 Products list</h2>;
const About    = () => <h2>ℹ️ About us</h2>;
const NotFound = () => <h2>404 — page not found</h2>;

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about"    element={<About />} />
          <Route path="*"         element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
