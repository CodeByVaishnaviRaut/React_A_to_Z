// ============================================================================
// 02_UseEffect.jsx — deps array, cleanup, fetching with race-condition guard
// ============================================================================
import { useEffect, useState } from 'react';

export default function UserFetcher({ userId }) {
  const [user, setUser]   = useState(null);
  const [error, setError] = useState(null);

  // Effect re-runs whenever userId changes. Cleanup cancels stale fetches so
  // we don't overwrite "user 5" with the response for "user 3".
  useEffect(() => {
    let cancelled = false;
    setUser(null);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(r => r.json())
      .then(data => { if (!cancelled) setUser(data); })
      .catch(err  => { if (!cancelled) setError(err.message); });

    // Cleanup — runs BEFORE next effect, and on unmount.
    return () => { cancelled = true; };
  }, [userId]);

  // Side-effect that touches the DOM directly: update the page title.
  useEffect(() => {
    if (user) document.title = `User: ${user.name}`;
    return () => { document.title = 'React App'; };
  }, [user]);

  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>Loading…</p>;
  return <pre>{JSON.stringify(user, null, 2)}</pre>;
}

// ---------------------------------------------------------------------------
// COMMON useEffect MISTAKES
// ---------------------------------------------------------------------------
// ❌  useEffect(async () => {...})  — the function itself can't be async.
//     ✅  useEffect(() => { (async () => {...})(); })
//
// ❌  Missing deps:  useEffect(() => fetch(url), [])
//     If `url` changes you'll keep fetching the old one. Add `url`.
//
// ❌  Setting state in the effect with no condition → infinite loop.
//     Always gate updates or include the value in deps.
// ---------------------------------------------------------------------------
