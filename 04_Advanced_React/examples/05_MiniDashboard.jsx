// ============================================================================
// 05_MiniDashboard.jsx — combines lazy + Suspense + error boundary + transition
// ============================================================================
import { lazy, Suspense, useState, useTransition } from 'react';
import React from 'react';

const SalesPanel    = lazy(() => Promise.resolve({ default: () => <p>📈 Sales panel</p> }));
const UsersPanel    = lazy(() => Promise.resolve({ default: () => <p>👥 Users panel</p> }));
const ReportsPanel  = lazy(() => Promise.resolve({ default: () => <p>📊 Reports panel</p> }));

class Boundary extends React.Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    return this.state.err
      ? <div style={{ color: 'crimson' }}>Panel failed: {this.state.err.message}</div>
      : this.props.children;
  }
}

const PANELS = { sales: SalesPanel, users: UsersPanel, reports: ReportsPanel };

export default function MiniDashboard() {
  const [tab, setTab] = useState('sales');
  const [isPending, startTransition] = useTransition();
  const Panel = PANELS[tab];

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <nav style={{ display: 'flex', gap: 8 }}>
        {Object.keys(PANELS).map(k => (
          <button
            key={k}
            onClick={() => startTransition(() => setTab(k))}
            style={{ fontWeight: tab === k ? 'bold' : 'normal' }}
          >
            {k}
          </button>
        ))}
      </nav>
      {isPending && <p>Switching…</p>}
      <Boundary>
        <Suspense fallback={<p>Loading panel…</p>}>
          <Panel />
        </Suspense>
      </Boundary>
    </div>
  );
}
