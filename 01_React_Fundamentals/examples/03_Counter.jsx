// ============================================================================
// 03_Counter.jsx — useState + event handling
// ============================================================================
// CONCEPTS DEMONSTRATED:
//   - useState hook for component-local state
//   - Functional state updates (prev => prev + 1) for safety with batching
//   - Multiple state variables in one component
//   - Event handlers
// ============================================================================

// We import the useState hook from React. A "hook" is just a function whose
// name starts with `use` that hooks into React's internal state machinery.
import { useState } from 'react';

function Counter() {
  // useState(initialValue) returns a 2-element array:
  //   [currentValue, setterFunction]
  // We immediately destructure it. By convention the setter is named `setX`.
  const [count, setCount] = useState(0);

  // You can have as many state variables as you want.
  const [step, setStep] = useState(1);

  // --- Event handlers ------------------------------------------------------
  // Functional updater form. ALWAYS use this when the new state depends on
  // the previous state — it's safe even when React batches multiple updates.
  function increment() {
    setCount(prev => prev + step);
  }
  function decrement() {
    setCount(prev => prev - step);
  }
  function reset() {
    setCount(0);     // simple value form is fine when not based on prev state
  }

  // The handler for the step input. e.target.value is always a STRING, so
  // we convert it to a number with Number(...). The `|| 1` guards against NaN.
  function handleStepChange(e) {
    setStep(Number(e.target.value) || 1);
  }

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h2>Counter</h2>
      <p style={{ fontSize: 32, margin: '8px 0' }}>{count}</p>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={decrement}>−{step}</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+{step}</button>
      </div>

      <div style={{ marginTop: 16 }}>
        <label>
          Step:{' '}
          <input
            type="number"
            value={step}                  // CONTROLLED input — value comes from state
            onChange={handleStepChange}   // every keystroke updates state
            style={{ width: 60 }}
          />
        </label>
      </div>

      {/* Quick "info panel" — note the curly braces to embed a JS expression */}
      <p style={{ marginTop: 16, color: '#666' }}>
        Tip: clicking increment 3 times changes count by {step * 3}.
      </p>
    </div>
  );
}

export default Counter;

// -----------------------------------------------------------------------------
// COMMON MISTAKES
// -----------------------------------------------------------------------------
// ❌  setCount(count + 1); setCount(count + 1); setCount(count + 1);
//     → still only increments by 1, because `count` is the value from THIS
//       render. Use the functional form:
//          setCount(p => p + 1); setCount(p => p + 1); setCount(p => p + 1);
//
// ❌  count++  or  count = count + 1
//     → mutating the variable does NOT trigger a re-render. Always use setCount.
//
// ❌  <input value={step}>     (no onChange)
//     → React will warn: "You provided a `value` prop without `onChange`."
//       The input will appear "frozen" because state never updates.
// -----------------------------------------------------------------------------
