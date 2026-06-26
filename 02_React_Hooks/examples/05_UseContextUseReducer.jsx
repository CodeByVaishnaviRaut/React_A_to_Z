// ============================================================================
// 05_UseContextUseReducer.jsx — global theme via context + reducer
// ============================================================================
import { createContext, useContext, useReducer, useMemo } from 'react';

// 1) Create the context with a sensible default
const ThemeCtx = createContext(null);

// 2) A reducer encapsulates all theme transitions
function themeReducer(state, action) {
  switch (action.type) {
    case 'toggle':   return { ...state, mode: state.mode === 'light' ? 'dark' : 'light' };
    case 'setAccent': return { ...state, accent: action.color };
    default: throw new Error(`Unknown action ${action.type}`);
  }
}

// 3) Provider component — memoize the value so consumers don't re-render
//    whenever the parent re-renders for unrelated reasons.
export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, { mode: 'light', accent: '#1976d2' });
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

// 4) Custom hook hides the context detail and throws a useful error if you
//    forget the provider.
export function useTheme() {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}

// 5) Consumers
function ThemedButton() {
  const { state, dispatch } = useTheme();
  return (
    <button
      onClick={() => dispatch({ type: 'toggle' })}
      style={{
        background: state.mode === 'dark' ? '#222' : '#fff',
        color: state.mode === 'dark' ? '#fff' : '#222',
        border: `2px solid ${state.accent}`,
        padding: '6px 14px',
      }}
    >
      Toggle ({state.mode})
    </button>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ padding: 24 }}>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}
