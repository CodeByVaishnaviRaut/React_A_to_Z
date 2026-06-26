# 🧠 Module 4 — Quiz

1. What's the difference between urgent and transition updates?
2. Give one case where `flushSync` is needed.
3. Why doesn't `componentDidCatch` catch errors in event handlers?
4. How does code splitting reduce time-to-interactive?
5. List 3 perf wins better than `React.memo`.
6. What happens when a component "suspends"?
7. What changed about batching in React 18?
8. Why is React 18 Strict Mode helpful even though it double-invokes effects?

## Answers
1. Urgent: typing, clicking — must apply immediately. Transition: derived
   heavy work that may be interrupted by new urgent updates.
2. Forcing a synchronous DOM update before reading layout (e.g. focusing
   based on new content).
3. Errors in handlers happen outside React's render lifecycle — wrap in try/
   catch yourself.
4. The initial JS bundle is smaller, so parse/eval is faster and the page
   becomes interactive sooner; non-critical code loads on demand.
5. Route code splitting, list virtualization, moving state down.
6. React shows the nearest `<Suspense fallback>` until the suspending child
   resolves.
7. State updates are batched everywhere — timeouts, promises, native events
   — not only synthetic events.
8. It surfaces side effects, race conditions, and missing cleanup that would
   otherwise hide in production.
