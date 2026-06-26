// ============================================================================
// 01_UseTransition.jsx — keep input snappy while a heavy list filters
// ============================================================================
import { useState, useTransition } from 'react';

// Pretend list of 20k items
const ITEMS = Array.from({ length: 20000 }, (_, i) => `Item ${i}`);

export default function TransitionDemo() {
  const [query, setQuery] = useState('');
  const [list, setList]   = useState(ITEMS);
  const [isPending, startTransition] = useTransition();

  function handleChange(e) {
    const v = e.target.value;
    setQuery(v);                                  // URGENT — input must feel instant
    startTransition(() => {                       // LOW PRIORITY — can be interrupted
      setList(ITEMS.filter(item => item.includes(v)));
    });
  }

  return (
    <div style={{ padding: 24 }}>
      <input value={query} onChange={handleChange} placeholder="filter…" />
      {isPending && <span style={{ marginLeft: 8 }}>⏳ filtering…</span>}
      <ul>
        {list.slice(0, 100).map(i => <li key={i}>{i}</li>)}
      </ul>
    </div>
  );
}
