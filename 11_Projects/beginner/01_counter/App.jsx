import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [step,  setStep]  = useState(1);

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui', textAlign: 'center' }}>
      <h1>Counter</h1>
      <p style={{ fontSize: 64, margin: 8 }}>{count}</p>
      <div>
        <button onClick={() => setCount(c => c - step)}>−</button>
        <button onClick={() => setCount(0)} style={{ margin: '0 8px' }}>reset</button>
        <button onClick={() => setCount(c => c + step)}>+</button>
      </div>
      <div style={{ marginTop: 16 }}>
        Step: <input type="number" value={step} onChange={e => setStep(Number(e.target.value) || 1)} />
      </div>
      <p>{count % 2 === 0 ? 'Even' : 'Odd'}</p>
    </div>
  );
}
