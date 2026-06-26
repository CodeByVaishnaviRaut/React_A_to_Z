// This project is about repo structure, not a single App.jsx.
// Start by initializing a workspaces monorepo:
//
//   mkdir my-platform && cd my-platform
//   npm init -y
//   npm pkg set workspaces='["apps/*","packages/*"]'
//   mkdir -p apps/web packages/ui packages/api-client packages/utils
//   cd apps/web && npm create vite@latest . -- --template react
//
// Then move shared MUI wrappers into packages/ui and import via workspaces.
export default function App() {
  return <h1>See SPEC.md — set up workspaces first.</h1>;
}
