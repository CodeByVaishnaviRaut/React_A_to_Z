# 🌤 Project 04 — Weather

**Modules**: 2

## Requirements
- Input a city name (debounced).
- Use Open-Meteo Geocoding API to convert city → lat/lng.
- Then call Open-Meteo Forecast for current weather.
- Show temperature, wind speed, condition.
- Handle loading + error states.

## Hints
- Custom hooks: `useDebounce`, `useFetch`.
- Cancel stale requests with AbortController.

## Stretch
- 5-day forecast list.
- Geolocation default (`navigator.geolocation`).
- Unit switch (°C / °F).
