// ============================================================================
// 04_MemoPatterns.jsx — React.memo + useCallback + stable keys
// ============================================================================
import { memo, useCallback, useState } from 'react';

const Row = memo(function Row({ item, onPick }) {
  console.log('render row', item.id);
  return (
    <li style={{ cursor: 'pointer' }} onClick={() => onPick(item.id)}>
      {item.label}
    </li>
  );
});

export default function App() {
  const [items] = useState(
    Array.from({ length: 10 }, (_, i) => ({ id: i, label: `Item ${i}` }))
  );
  const [count, setCount] = useState(0);

  // Without useCallback this function changes identity each render → every
  // memoized row re-renders. With it, rows skip rendering when count changes.
  const handlePick = useCallback((id) => alert(`Picked ${id}`), []);

  return (
    <div style={{ padding: 24 }}>
      <button onClick={() => setCount(c => c + 1)}>Re-render parent ({count})</button>
      <ul>{items.map(it => <Row key={it.id} item={it} onPick={handlePick} />)}</ul>
      <p>Open the console — rows render only on first mount.</p>
    </div>
  );
}
