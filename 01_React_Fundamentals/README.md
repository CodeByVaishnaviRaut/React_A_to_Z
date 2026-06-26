# 📘 Module 1 — React Fundamentals

> **Goal**: By the end of this module, you'll understand what React is, why it
> exists, and you'll be able to build small interactive UIs using components,
> props, state, events, conditional rendering, and lists.
>
> **Time**: 2–4 days · **Prereqs**: HTML, CSS, basic JavaScript (ES6: `let`,
> `const`, arrow functions, destructuring, `map`, spread `...`).

---

## Table of Contents

1. [What is React?](#11-what-is-react)
2. [SPA vs Traditional Web Apps](#12-spa-vs-traditional-mpa-web-apps)
3. [The Virtual DOM](#13-the-virtual-dom)
4. [Setting up your first project (Vite)](#14-setting-up-your-first-project-vite)
5. [JSX — the syntax of React](#15-jsx)
6. [Components](#16-components)
7. [Props — passing data down](#17-props)
8. [State — `useState` intro](#18-state--usestate-intro)
9. [Event handling](#19-event-handling)
10. [Conditional rendering](#110-conditional-rendering)
11. [Lists and keys](#111-lists-and-keys)
12. [Key takeaways](#-key-takeaways)
13. [What to do next](#-what-to-do-next)

---

## 1.1 What is React?

**React** is a JavaScript **library** (not a framework) for building **user
interfaces**, created by Facebook (now Meta) in 2013 and open-sourced the same
year. It powers Facebook, Instagram, WhatsApp Web, Netflix, Airbnb, Uber,
Microsoft Teams web, and millions of other apps.

### The "why" behind React (the real-world problem it solves)

Before React, building interactive UIs with vanilla JavaScript or jQuery looked
like this:

```js
// Pseudocode of jQuery-era code
$('#likeButton').click(function () {
  const count = parseInt($('#count').text(), 10);
  $('#count').text(count + 1);
  $('#likeButton').addClass('liked');
  $('#likedBy').append('<li>You</li>');
  // ...and 50 more lines of "go find this DOM node and change it"
});
```

The problem: **you manually keep the UI in sync with the data.** Forget one
update → bug. Add a new feature → 10 more places to update.

React flipped this idea:

> "**Describe** what the UI should look like **for a given state**, and React
> will figure out which DOM nodes to update."

You write your UI as a **function of state**:

```
UI = f(state)
```

Change the state → React re-renders the UI for you. No more manually hunting
DOM nodes.

### Analogy 🍳

Vanilla JS is like **cooking a dish step-by-step**: "add salt, stir, taste,
add water, stir again…". You manage every transition.

React is like **giving a recipe to a chef**: you say "I want the dish to taste
like X", and the chef figures out the steps. You just describe the *final
state*.

### Where does React fit?

```
   ┌─────────────────────────────────────────┐
   │                  Browser                │
   │  ┌───────────────────────────────────┐  │
   │  │             Your App              │  │
   │  │ ┌──────────┐   ┌────────────────┐ │  │
   │  │ │  React   │ + │  React Router  │ │  │
   │  │ │  + MUI   │   │ (navigation)   │ │  │
   │  │ └──────────┘   └────────────────┘ │  │
   │  └───────────────────────────────────┘  │
   └─────────────────────────────────────────┘
              ▲
              │ HTTP/JSON
              ▼
        Backend API (Node, .NET, Java, …)
```

React only cares about the **view layer**. Networking, routing, state
management, forms — all handled by separate libraries you choose.

---

## 1.2 SPA vs Traditional (MPA) web apps

### Traditional Multi-Page App (MPA)

```
Browser ──GET /home────►  Server  ──renders HTML───►  Browser shows page
Browser ──GET /about───►  Server  ──renders HTML───►  Browser shows page (full reload!)
```

Every click that goes to a new URL = **full page reload**. The browser throws
away the old DOM and JavaScript state, and rebuilds everything.

### Single Page Application (SPA)

```
Browser ──GET /────────►  Server  ──sends ONE shell HTML + JS bundle
                                          │
                                          ▼
                            Browser runs React
                            URL changes → React swaps components
                            (no full reload, no re-download)
```

- **First load**: bigger (the JS bundle).
- **Every navigation after**: instant — only data is fetched, not HTML.
- **State persists** across "pages" because it's the same JS runtime.

| Feature | MPA | SPA (React) |
|---------|-----|-------------|
| First load | Fast | Slower (bundle) |
| Subsequent navigation | Full reload | Instant |
| SEO | Built-in | Needs SSR (Next.js) |
| Backend involvement | Renders every page | Only API calls |
| Feel | Website | App |

> ✅ React's default is SPA. For SEO-critical pages (blogs, marketing) use
> Next.js (SSR/SSG on top of React). We'll stick with pure React SPAs in this
> course.

---

## 1.3 The Virtual DOM

The **DOM** (Document Object Model) is the browser's tree of HTML nodes.
Updating it is **slow** — every change can trigger layout + repaint.

React's trick: keep a lightweight **JavaScript copy** of the DOM, called the
**Virtual DOM (VDOM)**.

### How it works (the 3-step dance)

```
                   1) State changes
                   ─────────────────
                          │
                          ▼
                ┌───────────────────┐
                │  New Virtual DOM  │  (cheap to create)
                └───────────────────┘
                          │
                          ▼
              2) Diff old VDOM vs new VDOM
                "what actually changed?"
                          │
                          ▼
              3) Patch only those changes
                 into the real DOM
                          │
                          ▼
                    Browser repaints
                    only what changed
```

### Why it's fast

- Mutating real DOM = expensive (style, layout, paint).
- Mutating JS objects = cheap.
- React **batches** changes and applies the **minimum set** of real DOM updates.

### Analogy 📝

Imagine editing a 500-page book. The "real DOM" approach: photocopy the whole
book every time you change a sentence. The "Virtual DOM" approach: keep a draft
in your head, diff it with the printed book, and only re-print the pages that
actually changed.

---

## 1.4 Setting up your first project (Vite)

We'll use **Vite** — a modern, lightning-fast build tool. (Create React App is
deprecated as of 2023.)

### Step 1 — Verify Node.js

```bash
node -v       # should be ≥ 18
npm -v        # any recent version
```

If not installed: download from https://nodejs.org (LTS).

### Step 2 — Create the project

```bash
# In your terminal, pick a folder you like, then:
npm create vite@latest my-first-react -- --template react
cd my-first-react
npm install
npm run dev
```

Open `http://localhost:5173` — you should see the Vite + React starter page. 🎉

### Step 3 — Project tour

```
my-first-react/
├── index.html          ← single HTML page (the "S" in SPA)
├── package.json        ← dependencies & scripts
├── vite.config.js      ← Vite config
└── src/
    ├── main.jsx        ← entry point: mounts <App /> into #root
    ├── App.jsx         ← your root component
    ├── App.css
    └── index.css
```

Open `src/main.jsx` — this is the magic 4 lines:

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
```

> 💡 `createRoot` is the **React 18** way (replaces old `ReactDOM.render`). It
> enables concurrent features (covered in Module 4).

---

## 1.5 JSX

**JSX** = "JavaScript XML". It lets you write HTML-like syntax inside
JavaScript. It's *not* a string and it's *not* HTML — it's syntax sugar that
gets compiled to `React.createElement(...)` calls.

```jsx
const element = <h1 className="title">Hello, React!</h1>;
```

Behind the scenes Vite/Babel compiles to:

```js
const element = React.createElement('h1', { className: 'title' }, 'Hello, React!');
```

### JSX rules (the ones that trip up everyone)

1. **One root element per return.** Wrap siblings in a `<div>` or fragment `<>...</>`.
   ```jsx
   // ❌ Error
   return <h1>Hi</h1><p>There</p>;
   // ✅ Fragment
   return (<><h1>Hi</h1><p>There</p></>);
   ```
2. **`className` instead of `class`** (because `class` is a JS keyword).
3. **`htmlFor` instead of `for`** (same reason).
4. **camelCase for events**: `onClick`, `onChange`, not `onclick`.
5. **Self-close empty tags**: `<img />`, `<br />`, `<input />`.
6. **Use `{}` for JS expressions** inside JSX:
   ```jsx
   const name = 'Vir';
   return <p>Hello, {name.toUpperCase()}!</p>;
   ```
7. **Inline styles use objects with camelCase**:
   ```jsx
   <div style={{ backgroundColor: 'tomato', fontSize: 16 }}>Hi</div>
   ```
   (Note the **double braces**: outer `{}` = JS expression, inner `{}` = object.)

### Common mistakes 🐛

- Forgetting the wrapping element → "Adjacent JSX elements must be wrapped".
- Writing `class=` → React warns in console.
- Using `if`/`for` statements directly inside JSX (you can't). Use ternaries or
  pre-compute outside.

---

## 1.6 Components

A **component** is a JavaScript function that **returns JSX**. The function
name **must start with a capital letter** (React uses this to distinguish your
components from built-in HTML tags).

```jsx
// File: src/components/Greeting.jsx
function Greeting() {
  return <h1>Hello, world!</h1>;
}

export default Greeting;
```

Use it like an HTML tag:

```jsx
import Greeting from './components/Greeting';

function App() {
  return (
    <div>
      <Greeting />
      <Greeting />   {/* reusable! */}
    </div>
  );
}
```

### Diagram — component tree

```
        <App />
       /   |   \
<Header> <Main> <Footer>
         /     \
   <Sidebar> <Article>
```

This tree mirrors the rendered HTML and is how React thinks about your UI.

### Naming convention

| Type | Convention | Example |
|------|-----------|---------|
| Component file | PascalCase | `UserCard.jsx` |
| Component function | PascalCase | `function UserCard()` |
| Folder | kebab-case or PascalCase | `components/user-card/` |
| Hooks | camelCase, start with `use` | `useAuth.js` |

---

## 1.7 Props

**Props** ("properties") are how parent components **pass data to children**.
They are read-only — a child must never mutate its props.

```jsx
// Greeting now takes a `name` prop
function Greeting({ name, age }) {
  // Destructuring the props object — cleaner than props.name
  return <h1>Hello, {name}! You are {age}.</h1>;
}

function App() {
  return (
    <>
      <Greeting name="Alice" age={30} />        {/* string prop, number prop */}
      <Greeting name="Bob"   age={25} />
    </>
  );
}
```

### Three things to know

1. **Strings** are passed in quotes: `name="Alice"`. **Anything else** (number,
   boolean, array, object, function) goes in curly braces: `age={30}`.
2. **`children`** is a special prop — whatever you put *between* the tags:
   ```jsx
   function Card({ children }) {
     return <div className="card">{children}</div>;
   }
   <Card><h2>Title</h2><p>Body</p></Card>
   ```
3. **Default values** with destructuring defaults:
   ```jsx
   function Button({ label = 'Click me', kind = 'primary' }) { ... }
   ```

### Data flows DOWN ⬇️

```
   <App>
     │  props: user, theme
     ▼
   <Header>
     │  props: title
     ▼
   <Logo>
```

Parents pass to children. Children **don't** pass back via props — they use
**callback props** (functions passed down). More on that in Module 3 ("Lifting
state up").

---

## 1.8 State — `useState` intro

**State** is data that, when it changes, causes the component to **re-render**.
Props come from outside; state lives inside the component.

```jsx
import { useState } from 'react';

function Counter() {
  // useState returns [currentValue, setterFunction]
  const [count, setCount] = useState(0);   // 0 is the initial value

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}
```

### What's happening under the hood

1. First render: `count` is `0`.
2. User clicks → `setCount(1)` is called.
3. React **schedules a re-render** of `Counter`.
4. The function runs again, this time `useState` returns `[1, setCount]`.
5. The new JSX is diffed against the old VDOM, and only the `<p>` text changes
   in the real DOM.

### Important rules

- **Never mutate state directly**: `count++` does NOT work. You must call the
  setter (`setCount(...)`).
- **State updates are asynchronous & batched.** After calling `setCount(1)`,
  reading `count` on the next line still returns the OLD value (this render's
  value).
- For updates **based on previous state**, use the **functional form**:
  ```jsx
  setCount(prev => prev + 1);   // ✅ safe even when batched
  ```

### Analogy 📷

State is like a **photo of your component's data at this moment**. You can't
edit the photo — you take a new one. React shows the latest photo.

---

## 1.9 Event handling

React events look like HTML events but are **camelCase** and receive a
**function**, not a string.

```jsx
// Vanilla HTML:
// <button onclick="doThing()">

// React:
<button onClick={doThing}>Go</button>
```

### Common events

```jsx
function Form() {
  function handleClick()  { alert('clicked'); }
  function handleChange(e) { console.log(e.target.value); }
  function handleSubmit(e) {
    e.preventDefault();              // stop full page reload
    console.log('submitted');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={handleChange} />
      <button type="button" onClick={handleClick}>Click</button>
    </form>
  );
}
```

### Passing arguments

```jsx
// ❌ This calls deleteItem(5) IMMEDIATELY on render
<button onClick={deleteItem(5)}>X</button>

// ✅ Wrap in an arrow function so it's only called on click
<button onClick={() => deleteItem(5)}>X</button>
```

### The synthetic event

`e` is a **SyntheticEvent** — React's cross-browser wrapper around the native
event. It works the same in every browser. Common ones: `e.target.value`,
`e.preventDefault()`, `e.stopPropagation()`, `e.key`.

---

## 1.10 Conditional rendering

Just regular JavaScript inside `{}`.

### 1) `if` outside JSX

```jsx
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) return <h1>Welcome back!</h1>;
  return <h1>Please sign in.</h1>;
}
```

### 2) Ternary inside JSX (most common)

```jsx
return (
  <div>{isLoggedIn ? <Dashboard /> : <Login />}</div>
);
```

### 3) Short-circuit `&&` (render or nothing)

```jsx
{unreadCount > 0 && <Badge count={unreadCount} />}
```

> ⚠️ **Gotcha**: `{count && <X />}` — if `count` is `0`, React will render the
> number `0`. Prefer `{count > 0 && <X />}` or `{Boolean(count) && <X />}`.

### 4) Returning `null`

A component can return `null` to render nothing:

```jsx
function Banner({ show }) {
  if (!show) return null;
  return <div className="banner">Hi!</div>;
}
```

---

## 1.11 Lists and keys

Use `.map()` to turn an array of data into an array of JSX elements.

```jsx
function TodoList({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}
```

### Why `key`?

When the list changes (add, remove, reorder), React uses `key` to figure out
*which item is which* between renders. Without keys, React falls back to index
matching, which causes:

- wrong items being re-used,
- inputs losing focus,
- animation glitches.

### Rules for keys

1. **Must be unique** among siblings (not globally).
2. **Stable** — don't generate with `Math.random()` on each render.
3. **Prefer real IDs** from your data (`item.id`).
4. Index as key (`items.map((it, i) => <li key={i}>`) is OK **only if** the
   list is static (no reorder/insert/delete in the middle).

### Common mistakes 🐛

- `key` placed on the wrong element (must be on the **outermost** element
  returned inside `.map`).
- Using `Math.random()` for keys (forces re-mount every render — bad perf, lost
  focus).
- Forgetting keys → React console warning.

---

## ✅ Key takeaways

1. React = "UI = f(state)". You describe the UI; React updates the DOM.
2. SPAs load once and never full-reload; great UX, JS-heavy first paint.
3. The **Virtual DOM** diffs cheaply in JS and patches the real DOM minimally.
4. **JSX** is JS-with-XML; remember `className`, fragments, and `{expr}`.
5. **Components** are PascalCase functions that return JSX.
6. **Props** flow down, are read-only.
7. **State** lives inside components; change it with the setter only.
8. **Events** are camelCase props that take functions, not strings.
9. **Conditional rendering** uses normal JS (`if`, ternary, `&&`, `null`).
10. **Lists** need stable, unique **keys**.

---

## 🧪 Hands-on examples

Check the `examples/` folder. Each file is a self-contained component you can
drop into a Vite project's `src/` and import in `App.jsx`:

- `01_HelloWorld.jsx` — the smallest possible component
- `02_PropsDemo.jsx` — passing props and `children`
- `03_Counter.jsx` — `useState` + events
- `04_ConditionalRendering.jsx` — all four conditional patterns
- `05_ListWithKeys.jsx` — `.map` with proper keys
- `06_TodoApp.jsx` — the Module 1 mini-project (state + events + lists + conditional)

Run them by creating a Vite app (see §1.4), pasting a file into `src/`, and
importing it in `App.jsx`.

---

## 📝 Exercises & Quiz

- Practice problems: [`exercises.md`](./exercises.md)
- Self-check quiz: [`quiz.md`](./quiz.md)
- Quick reference: [`cheatsheet.md`](./cheatsheet.md)

---

## 👉 What to do next

1. Run the examples in a Vite project.
2. Build the **Counter App** and **Todo App** from scratch without looking.
3. Take the quiz; aim for ≥ 8/10.
4. Move to **Module 2 — React Hooks** → `../02_React_Hooks/README.md`.

You now know enough React to be dangerous. Onwards! 🚀
