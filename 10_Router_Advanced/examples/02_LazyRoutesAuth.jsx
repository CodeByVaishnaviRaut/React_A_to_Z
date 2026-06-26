// ============================================================================
// 02_LazyRoutesAuth.jsx — auth via loader + lazy-loaded routes + role guard
// ============================================================================
import { createBrowserRouter, RouterProvider, redirect, Outlet, Link } from 'react-router-dom';

// Fake auth store (localStorage in real apps)
const AUTH = { user: null };
const getUser  = () => AUTH.user;
const login    = (name, role) => { AUTH.user = { name, role }; };
const logout   = () => { AUTH.user = null; };

// Guards
function requireAuth() {
  if (!getUser()) throw redirect('/login');
  return getUser();
}
function requireRole(role) {
  return () => {
    const u = requireAuth();
    if (u.role !== role) throw new Response('Forbidden', { status: 403 });
    return u;
  };
}

// Shell
function Shell() {
  const u = getUser();
  return (
    <div style={{ fontFamily: 'system-ui', padding: 16 }}>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/admin">Admin</Link>
        {u
          ? <button onClick={() => { logout(); location.reload(); }}>Logout ({u.name})</button>
          : <Link to="/login">Login</Link>}
      </nav>
      <Outlet />
    </div>
  );
}

function Login() {
  return (
    <div>
      <h2>Login</h2>
      <button onClick={() => { login('Alice', 'user');  location.href = '/dashboard'; }}>Login as user</button>{' '}
      <button onClick={() => { login('Bob',   'admin'); location.href = '/admin'; }}>Login as admin</button>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Shell />,
    children: [
      { index: true, element: <h2>Home (public)</h2> },
      { path: 'login', element: <Login /> },
      {
        loader: requireAuth,
        children: [
          { path: 'dashboard',
            lazy: async () => ({ Component: () => <h2>📊 Dashboard</h2> }) },
        ],
      },
      {
        loader: requireRole('admin'),
        children: [
          { path: 'admin',
            lazy: async () => ({ Component: () => <h2>🛠 Admin only</h2> }) },
        ],
      },
    ],
  },
]);

export default function App() { return <RouterProvider router={router} />; }
