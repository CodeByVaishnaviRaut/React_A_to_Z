// ============================================================================
// 01_HelloWorld.jsx — The smallest possible React component
// ============================================================================
// HOW TO RUN:
//   1) Create a Vite app:  npm create vite@latest demo -- --template react
//   2) Copy this file into demo/src/
//   3) In demo/src/App.jsx replace its content with:
//        import HelloWorld from './01_HelloWorld';
//        export default function App() { return <HelloWorld />; }
//   4) npm install && npm run dev
// ============================================================================

// A "component" in React is just a JavaScript function that returns JSX.
// The function name MUST start with a capital letter — that is how React
// distinguishes your components from regular HTML tags (e.g. <div>).
function HelloWorld() {
  // The thing being "returned" looks like HTML but it's JSX.
  // Behind the scenes Vite/Babel turns this into:
  //   React.createElement('h1', null, 'Hello, world!')
  return <h1>Hello, world! 👋</h1>;
}

// `export default` makes this the main export of the file so other files
// can import it without using curly braces:  import HelloWorld from './...'
export default HelloWorld;
