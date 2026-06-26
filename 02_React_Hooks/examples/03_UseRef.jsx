// ============================================================================
// 03_UseRef.jsx — DOM access + mutable value without re-render
// ============================================================================
import { useEffect, useRef, useState } from 'react';

export default function UseRefDemo() {
  // 1) Refs that point at DOM nodes
  const inputRef = useRef(null);

  // 2) Refs that hold mutable values that DON'T cause re-render
  const renderCount = useRef(0);
  renderCount.current++;                     // safe to mutate .current

  const [name, setName] = useState('');

  // Autofocus on mount
  useEffect(() => { inputRef.current?.focus(); }, []);

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <p>This component has rendered {renderCount.current} times.</p>
      <input
        ref={inputRef}
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="autofocused"
      />
      <p>Hello, {name || '...'}</p>
      {/* Notice: changing name re-renders → renderCount goes up, but updating
          renderCount.current ALONE never causes a re-render. */}
    </div>
  );
}
