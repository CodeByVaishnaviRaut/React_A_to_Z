// ============================================================================
// 02_PropsDemo.jsx — Passing data into components via props
// ============================================================================
// CONCEPTS DEMONSTRATED:
//   - Receiving props via destructuring
//   - Default prop values
//   - The special `children` prop
//   - Passing different types (string, number, boolean, object, function)
// ============================================================================

// ----- A small reusable "Card" component --------------------------------------
// Everything between <Card>...</Card> in the parent becomes `children`.
// We also accept an optional `title` and an optional `accent` color.
function Card({ title, accent = '#1976d2', children }) {
  // Inline styles in React use a JS object with camelCase keys.
  // Note the DOUBLE braces: outer {} = "this is a JS expression",
  // inner {} = the actual object literal.
  const wrapperStyle = {
    border: `2px solid ${accent}`,
    borderRadius: 8,
    padding: 16,
    margin: '12px 0',
    fontFamily: 'system-ui, sans-serif',
  };

  return (
    <section style={wrapperStyle}>
      {/* Conditionally render the title only when it's provided.            */}
      {/* `title && <h3>...</h3>` returns the <h3> only if `title` is truthy. */}
      {title && <h3 style={{ color: accent, margin: '0 0 8px' }}>{title}</h3>}

      {/* `children` is whatever JSX/text the parent put inside the tag.     */}
      <div>{children}</div>
    </section>
  );
}

// ----- A "UserBadge" that takes a complex object prop ------------------------
function UserBadge({ user, onGreet }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 24 }}>{user.emoji}</span>
      <strong>{user.name}</strong>
      <em>({user.role})</em>
      {/* Calling the callback prop on click — this is how children talk back */}
      <button onClick={() => onGreet(user.name)}>Say hi</button>
    </div>
  );
}

// ----- The parent component that USES the above ------------------------------
function PropsDemo() {
  // A plain JS object we'll pass as a single prop. Components can accept
  // any shape of data — strings, numbers, booleans, arrays, objects, functions.
  const alice = { name: 'Alice', role: 'Admin', emoji: '👩‍💻' };

  // A function we'll pass down so the child can "talk back" to us.
  // (We'll formalize this pattern in Module 3 as "lifting state up".)
  function handleGreet(name) {
    alert(`Hello, ${name}!`);
  }

  return (
    <div style={{ padding: 24, maxWidth: 600 }}>
      <h2>Props Demo</h2>

      {/* String prop uses quotes; everything else uses { } */}
      <Card title="Welcome" accent="#43a047">
        <p>This card received a <code>title</code> and a custom <code>accent</code>.</p>
        <p>Everything inside the tags becomes the <code>children</code> prop.</p>
      </Card>

      {/* No title prop → falls back to omitting the heading. Default accent. */}
      <Card>
        <p>No title here. The default accent color is used.</p>
      </Card>

      {/* Passing an object and a function as props */}
      <Card title="User Badge">
        <UserBadge user={alice} onGreet={handleGreet} />
      </Card>
    </div>
  );
}

export default PropsDemo;
