// ============================================================================
// 04_ConditionalRendering.jsx — All four conditional-render patterns
// ============================================================================
// CONCEPTS DEMONSTRATED:
//   1) if / early return
//   2) Ternary inside JSX
//   3) Short-circuit && (with the "0 gotcha")
//   4) Returning null
// ============================================================================

import { useState } from 'react';

// --- Pattern 1: early return (if statement outside JSX) ----------------------
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) {
    return <h3>Welcome back! 🎉</h3>;
  }
  // The function exits before we get here, so the next return is the "else".
  return <h3>Please sign in.</h3>;
}

// --- Pattern 2: ternary inside JSX (most common) -----------------------------
function StatusPill({ online }) {
  return (
    <span
      style={{
        padding: '2px 8px',
        borderRadius: 12,
        color: 'white',
        background: online ? '#43a047' : '#e53935', // ternary in a value
      }}
    >
      {online ? 'Online' : 'Offline' /* ternary as JSX children */}
    </span>
  );
}

// --- Pattern 3: && short-circuit (render-or-nothing) -------------------------
function Inbox({ unreadCount }) {
  return (
    <div>
      <p>Inbox</p>
      {/*
         If unreadCount is truthy, render the badge.
         ⚠️ DANGER: if unreadCount === 0, React renders the number 0 (visible).
         Always compare explicitly when the value can be 0.
      */}
      {unreadCount > 0 && (
        <span style={{ background: '#1976d2', color: 'white', padding: '2px 6px' }}>
          {unreadCount} new
        </span>
      )}
    </div>
  );
}

// --- Pattern 4: return null to render nothing --------------------------------
function Banner({ show, message }) {
  if (!show) return null;          // component renders absolutely nothing
  return (
    <div style={{ background: '#fff3cd', padding: 8, border: '1px solid #ffc107' }}>
      {message}
    </div>
  );
}

// --- Put it all together -----------------------------------------------------
function ConditionalRenderingDemo() {
  const [logged, setLogged] = useState(false);
  const [online, setOnline] = useState(true);
  const [count, setCount]   = useState(3);
  const [show, setShow]     = useState(true);

  return (
    <div style={{ padding: 24, display: 'grid', gap: 16, fontFamily: 'system-ui' }}>
      <h2>Conditional Rendering Patterns</h2>

      <section>
        <h4>1. Early return</h4>
        <Greeting isLoggedIn={logged} />
        <button onClick={() => setLogged(v => !v)}>Toggle login</button>
      </section>

      <section>
        <h4>2. Ternary</h4>
        <StatusPill online={online} />{' '}
        <button onClick={() => setOnline(v => !v)}>Toggle online</button>
      </section>

      <section>
        <h4>3. && short-circuit</h4>
        <Inbox unreadCount={count} />
        <button onClick={() => setCount(c => Math.max(0, c - 1))}>Read one</button>
        <button onClick={() => setCount(c => c + 1)}>Receive one</button>
      </section>

      <section>
        <h4>4. Return null</h4>
        <Banner show={show} message="This banner can hide itself!" />
        <button onClick={() => setShow(v => !v)}>Toggle banner</button>
      </section>
    </div>
  );
}

export default ConditionalRenderingDemo;
