// ============================================================================
// 03_ErrorBoundary.jsx — class-based boundary + reset button
// ============================================================================
import React, { useState } from 'react';

class ErrorBoundary extends React.Component {
  state = { error: null };

  // Update state so the next render shows the fallback UI.
  static getDerivedStateFromError(error) { return { error }; }

  // Report to your monitoring service (Sentry, App Insights, etc.).
  componentDidCatch(error, info) { console.error('[boundary]', error, info); }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 16, background: '#ffebee', borderRadius: 6 }}>
          <p>💥 Something went wrong: {this.state.error.message}</p>
          <button onClick={this.reset}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

// A buggy child that throws on demand
function Bomb() {
  const [boom, setBoom] = useState(false);
  if (boom) throw new Error('Kaboom 💣');
  return <button onClick={() => setBoom(true)}>Throw!</button>;
}

export default function Demo() {
  return (
    <div style={{ padding: 24 }}>
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>
      <p>The rest of the app keeps working even if the bomb above explodes.</p>
    </div>
  );
}
