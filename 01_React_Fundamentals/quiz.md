# 🧠 Module 1 — Self-check Quiz

Try to answer from memory. Answers are at the bottom. Score yourself out of 10.

---

1. What does React mean when we say "UI is a function of state"?

2. Name two differences between an SPA and a traditional MPA web app.

3. Why is the Virtual DOM faster than directly manipulating the real DOM on
   every change?

4. Why must component function names start with a **capital letter**?

5. What's wrong with this code?
   ```jsx
   function App() {
     return <h1>Hi</h1><p>There</p>;
   }
   ```

6. What does the `key` prop do? Give one example of a bad key and one example
   of a good key.

7. What's the difference between these two snippets, and which is safer?
   ```jsx
   setCount(count + 1);
   setCount(prev => prev + 1);
   ```

8. What happens if you do this?
   ```jsx
   <button onClick={alert('hi')}>Click</button>
   ```

9. Why is `{unreadCount && <Badge />}` dangerous when `unreadCount === 0`?

10. What is the special `children` prop and how is it set?

---

## ✅ Answers

1. The UI is rendered purely based on the current state. Change state → React
   re-renders. You don't manually update the DOM.

2. (Any two) (a) MPA does a full page reload per navigation, SPA swaps
   components in place. (b) MPA renders HTML on the server every time, SPA
   ships a JS bundle once and fetches data via API. (c) MPA is great for SEO
   out-of-the-box; SPA needs SSR for SEO. (d) MPA feels like a "website",
   SPA feels like a "native app".

3. React keeps a lightweight JS object tree (the VDOM). On state change it
   diffs the new VDOM against the old one and applies only the minimum set of
   real DOM mutations. Real DOM operations trigger layout/paint and are
   expensive; JS object diffs are cheap.

4. JSX uses lowercase for built-in HTML tags (`<div>`) and capitalized names
   for components (`<MyButton>`). Without the capital, React would think it's
   an HTML element and render literal `<mybutton>`.

5. JSX returns must have a single root. Wrap with a fragment:
   `return <><h1>Hi</h1><p>There</p></>;`

6. `key` tells React which item is which across renders, so it can reuse,
   move, or remove the right DOM nodes. **Good key**: a stable unique id from
   data (e.g. `user.id`). **Bad keys**: array index (when list reorders),
   `Math.random()` (changes every render).

7. The first uses the value of `count` from the current render — multiple
   calls in the same event still increment by 1. The functional form receives
   the latest queued state, so multiple calls add up correctly. The functional
   form is safer when the next state depends on the previous one.

8. `alert('hi')` runs **immediately on render** (not on click), because you
   called the function instead of passing it. Use `onClick={() => alert('hi')}`.

9. Because `0 && <Badge />` evaluates to `0`, and React renders the number
   `0` in the DOM. Use `unreadCount > 0 && <Badge />` instead.

10. `children` is automatically populated with whatever JSX/text you place
    between the opening and closing tags of a component:
    ```jsx
    <Card>Hello <b>world</b></Card>
    // inside Card, props.children === <>Hello <b>world</b></>
    ```

---

**Scoring**: 9–10 = ready for Module 2. 7–8 = re-read the relevant chapter.
≤ 6 = re-read the entire module and redo the exercises.
