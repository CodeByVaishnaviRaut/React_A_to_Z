// ============================================================================
// 02_LazySuspense.jsx — code-split a heavy panel and show a fallback
// ============================================================================
import { lazy, Suspense, useState } from 'react';

// The "() => import(...)" tells the bundler to put HeavyPanel in a separate
// chunk. The chunk is fetched ONLY when this component is first rendered.
const HeavyPanel = lazy(() => import('./HeavyPanel'));

export default function App() {
  const [show, setShow] = useState(false);
  return (
    <div style={{ padding: 24 }}>
      <button onClick={() => setShow(true)}>Open heavy panel</button>
      {show && (
        <Suspense fallback={<p>📦 Loading panel chunk…</p>}>
          <HeavyPanel />
        </Suspense>
      )}
    </div>
  );
}

// You'd create HeavyPanel.jsx alongside this file:
// ----------------------------------------------------------------------------
// export default function HeavyPanel() {
//   // pretend heavy deps imported here, e.g. recharts, three.js
//   return <div>I am heavy. I was lazy-loaded.</div>;
// }
// ----------------------------------------------------------------------------
