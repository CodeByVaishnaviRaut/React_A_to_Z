// ============================================================================
// 04_AuthContext.jsx — Provider + custom hook + protected component
// ============================================================================
import { createContext, useContext, useMemo, useState } from 'react';

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Memoize the value so consumers don't re-render on unrelated parent re-renders.
  const value = useMemo(() => ({
    user,
    login:  (name) => setUser({ name, ts: Date.now() }),
    logout: () => setUser(null),
  }), [user]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const v = useContext(AuthCtx);
  if (!v) throw new Error('useAuth must be used within <AuthProvider>');
  return v;
}

function ProtectedArea({ children }) {
  const { user } = useAuth();
  if (!user) return <p>🚪 Please sign in to view this.</p>;
  return children;
}

function Toolbar() {
  const { user, login, logout } = useAuth();
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {user
        ? <><span>Hi, {user.name}</span><button onClick={logout}>Logout</button></>
        : <button onClick={() => login('Alice')}>Login as Alice</button>}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div style={{ padding: 24, fontFamily: 'system-ui' }}>
        <Toolbar />
        <hr />
        <ProtectedArea>
          <h3>🔒 Secret dashboard</h3>
          <p>Only signed-in users see this.</p>
        </ProtectedArea>
      </div>
    </AuthProvider>
  );
}
