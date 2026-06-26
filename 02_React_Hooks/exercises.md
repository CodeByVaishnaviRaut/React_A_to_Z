# 🏋️ Module 2 — Exercises

1. **useEffect log** — log "mounted" on mount, "unmounted" on unmount, and
   "updated" when a prop changes. Verify in console with Strict Mode.

2. **useInterval custom hook** — `useInterval(callback, delay)` that runs
   `callback` every `delay` ms, pauses when `delay === null`, and stays
   correct when `callback` changes between renders.

3. **usePrevious custom hook** — `usePrevious(value)` returns the previous
   value of a state (hint: `useRef`).

4. **useLocalStorage** — write the hook shown in §2.10 and use it to persist
   a counter across page reloads.

5. **Debounced search** — wire `useDebounce` to a search input that hits a
   real API only after the user stops typing for 400ms.

6. **Form with useReducer** — multi-field signup form (name, email, password,
   confirmPassword) with validation per field and submit gate.

7. **Theme context** — extend the example with light/dark + 3 accent colors
   the user can pick, persisted to localStorage.

8. **Race condition** — write a `<UserPage userId>` that fetches user data.
   Add a button that quickly toggles between IDs; verify with cleanup that
   you never display data for the wrong user.
