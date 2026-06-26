// ============================================================================
// 06_WeatherApp.jsx — Mini project: custom hooks + useEffect + debounce
// ============================================================================
// Uses Open-Meteo (no API key needed). Run inside a Vite app.
import { useEffect, useState } from 'react';

// ---------- Custom hook: useDebounce ----------
// Returns `value` but only after it has been stable for `delay` ms.
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);          // cancel previous timer on every change
  }, [value, delay]);
  return debounced;
}

// ---------- Custom hook: useFetch ----------
// Returns { data, error, loading } for the given URL. Cancels stale requests.
function useFetch(url) {
  const [state, setState] = useState({ data: null, error: null, loading: false });
  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setState({ data: null, error: null, loading: true });
    fetch(url, { signal: ctrl.signal })
      .then(r => r.json())
      .then(data => setState({ data, error: null, loading: false }))
      .catch(err => {
        if (err.name !== 'AbortError') setState({ data: null, error: err.message, loading: false });
      });
    return () => ctrl.abort();
  }, [url]);
  return state;
}

// ---------- The Weather UI ----------
export default function WeatherApp() {
  const [city, setCity] = useState('');
  const debouncedCity   = useDebounce(city, 500);

  const geoUrl = debouncedCity
    ? `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(debouncedCity)}&count=1`
    : null;
  const geo = useFetch(geoUrl);

  const first = geo.data?.results?.[0];
  const wxUrl = first
    ? `https://api.open-meteo.com/v1/forecast?latitude=${first.latitude}&longitude=${first.longitude}&current_weather=true`
    : null;
  const wx = useFetch(wxUrl);

  return (
    <div style={{ padding: 24, maxWidth: 480, fontFamily: 'system-ui' }}>
      <h2>🌤 Weather</h2>
      <input
        value={city}
        onChange={e => setCity(e.target.value)}
        placeholder="Type a city (e.g. Bangalore)"
        style={{ width: '100%', padding: 8 }}
      />

      {geo.loading && <p>Searching city…</p>}
      {geo.error   && <p style={{ color: 'red' }}>{geo.error}</p>}
      {first && wx.loading && <p>Loading weather for {first.name}…</p>}
      {wx.data && (
        <div style={{ marginTop: 12 }}>
          <h3>{first.name}, {first.country}</h3>
          <p>🌡 {wx.data.current_weather.temperature}°C</p>
          <p>💨 {wx.data.current_weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
}
