// ============================================================================
// 03_LiftingStateUp.jsx — Two sibling inputs synced via shared parent state
// ============================================================================
import { useState } from 'react';

// Convert between Celsius and Fahrenheit
const toF = (c) => (c * 9) / 5 + 32;
const toC = (f) => ((f - 32) * 5) / 9;

function TempInput({ scale, value, onChange }) {
  return (
    <label style={{ display: 'block', margin: 8 }}>
      Enter {scale === 'c' ? 'Celsius' : 'Fahrenheit'}:
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ marginLeft: 8 }}
      />
    </label>
  );
}

export default function Thermometer() {
  // Single source of truth held by parent
  const [temperature, setTemperature] = useState('');
  const [scale, setScale]             = useState('c');

  const celsius    = scale === 'f' ? (temperature === '' ? '' : toC(parseFloat(temperature)).toFixed(1)) : temperature;
  const fahrenheit = scale === 'c' ? (temperature === '' ? '' : toF(parseFloat(temperature)).toFixed(1)) : temperature;

  const handle = (s) => (v) => { setScale(s); setTemperature(v); };

  return (
    <div style={{ padding: 24 }}>
      <TempInput scale="c" value={celsius}    onChange={handle('c')} />
      <TempInput scale="f" value={fahrenheit} onChange={handle('f')} />
      <p>{temperature === '' ? 'Enter a value.' :
          parseFloat(celsius) >= 100 ? '💧 The water would boil.' :
          parseFloat(celsius) <= 0   ? '❄️ The water would freeze.' :
          '💦 Liquid water.'}</p>
    </div>
  );
}
