// ============================================================================
// 04_UseMemoUseCallback.jsx — memoization for expensive work and stable refs
// ============================================================================
import { memo, useCallback, useMemo, useState } from 'react';

// Pretend this is slow. We measure it in the console.
function slowFilter(list, query) {
  console.time('filter');
  const out = list.filter(x => x.toLowerCase().includes(query.toLowerCase()));
  // Simulate work
  for (let i = 0; i < 5_000_000; i++) {}
  console.timeEnd('filter');
  return out;
}

// Child wrapped in React.memo — only re-renders when props CHANGE BY REFERENCE.
const Row = memo(function Row({ item, onPick }) {
  console.log('render row', item);
  return <li onClick={() => onPick(item)} style={{ cursor: 'pointer' }}>{item}</li>;
});

const BIG_LIST = Array.from({ length: 500 }, (_, i) => `Item ${i}`);

export default function MemoDemo() {
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(0);   // unrelated state; toggling forces re-render

  // useMemo — only re-runs slowFilter when query changes (not when `count` toggles).
  const visible = useMemo(() => slowFilter(BIG_LIST, query), [query]);

  // useCallback — stable function identity so memoized rows don't re-render.
  const handlePick = useCallback((item) => alert(item), []);

  return (
    <div style={{ padding: 24 }}>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="filter" />
      <button onClick={() => setCount(c => c + 1)}>unrelated render ({count})</button>
      <ul>
        {visible.slice(0, 20).map(item => (
          <Row key={item} item={item} onPick={handlePick} />
        ))}
      </ul>
    </div>
  );
}
