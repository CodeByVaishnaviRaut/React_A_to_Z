// ============================================================================
// 03_ProtectedRoutes.jsx — full auth flow with return-to redirect
// ============================================================================
import { createContext, useContext, useState } from 'react';
import {
  BrowserRouter, Routes, Route, Link, Navigate, Outlet,
  useLocation, useNavigate,
} from 'react-router-dom';

// --- Auth context ---
const AuthCtx = createContext(null);
function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const login  = (name) => { const u = { name }; localStorage.setItem('user', JSON.stringify(u)); setUser(u); };
  const logout = () => { localStorage.removeItem('user'); setUser(null); };
  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>;
}
const useAuth = () => useContext(AuthCtx);

// --- Route guard ---
function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return <Outlet />;
}

// --- Pages ---
function Home()      { return <h2>🏠 Home (public)</h2>; }
function Dashboard() { const { user, logout } = useAuth(); return (
  <><h2>📊 Dashboard — hi {user.name}</h2><button onClick={logout}>Logout</button></>
); }
function Profile()   { return <h2>👤 Profile</h2>; }

function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  return (
    <div>
      <h2>Login</h2>
      <button onClick={() => { login('Alice'); navigate(from, { replace: true }); }}>
        Login as Alice
      </button>
    </div>
  );
}

// --- App ---
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{ display: 'flex', gap: 8, padding: 12 }}>
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login">Login</Link>
        </nav>
        <Routes>
          <Route path="/"      element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route element={<RequireAuth />}>             {/* group protected routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile"   element={<Profile />} />
          </Route>
          <Route path="*" element={<h2>404</h2>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
