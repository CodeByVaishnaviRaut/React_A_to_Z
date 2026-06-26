// ============================================================================
// 01_FolderStructure.js — example feature-based layout (illustrative)
// ============================================================================
//
// src/
// ├─ app/
// │  ├─ providers.tsx       <ThemeProvider><AuthProvider><QueryClient>...
// │  ├─ router.tsx          createBrowserRouter + lazy routes
// │  └─ theme.ts
// ├─ shared/
// │  ├─ ui/                 PrimaryButton, Card, Modal, FormField
// │  ├─ hooks/              useDebounce, useLocalStorage, useToggle
// │  └─ lib/                apiClient.ts, formatters.ts, dates.ts
// ├─ features/
// │  ├─ auth/
// │  │  ├─ api.ts           login(), logout(), me()
// │  │  ├─ components/      LoginForm.tsx, SignupForm.tsx
// │  │  ├─ hooks/           useAuth.ts, useRequireRole.ts
// │  │  ├─ routes.tsx       route subtree exported to app/router
// │  │  └─ index.ts         { useAuth, AuthProvider, loginRoute }
// │  ├─ products/
// │  └─ cart/
// └─ main.tsx
//
// RULE: only `app/`, `pages/`, or `features/*/routes.tsx` are aware of routes.
// RULE: components never import from another feature's deep paths — only via index.ts.
