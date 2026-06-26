# 🚀 The Complete React 18 + MUI + React Router Course

Welcome! This is a structured, beginner-to-advanced course that takes you from
"I've never written a line of React" to "I can architect and ship enterprise
frontends." It is built around three pillars:

1. **React 18** – the UI library
2. **Material-UI (MUI v5)** – the design system / component library
3. **React Router v6** – the routing layer

Everything is taught **step-by-step**, with **why → what → how**, hands-on code,
diagrams (in ASCII), exercises, common mistakes, and interview questions.

---

## 🗺️ How this course is organized

```
React_tutorial/
├── README.md                  ← you are here (course overview)
├── 00_Roadmap/                ← full roadmap & study plan
├── 01_React_Fundamentals/     ← Module 1
├── 02_React_Hooks/            ← Module 2
├── 03_Component_Architecture/ ← Module 3
├── 04_Advanced_React/         ← Module 4
├── 05_MUI_Fundamentals/       ← Module 5
├── 06_MUI_Components/         ← Module 6
├── 07_MUI_Advanced/           ← Module 7
├── 08_Router_Fundamentals/    ← Module 8
├── 09_Router_Navigation/      ← Module 9
├── 10_Router_Advanced/        ← Module 10
├── 11_Projects/               ← Module 11 (beginner / intermediate / advanced)
└── 12_Best_Practices/         ← Module 12
```

Each module folder contains:

- `README.md` – the lessons (theory + analogies + diagrams)
- `examples/` – working code with **line-by-line comments**
- `exercises.md` – practice problems
- `quiz.md` – self-check questions
- `cheatsheet.md` – quick reference

---

## 📚 The 12 Modules at a glance

| # | Module | What you'll learn | Outcome |
|---|--------|-------------------|---------|
| 1 | React Fundamentals | JSX, components, props, state, events, conditional render, lists/keys | Build a Counter & Todo |
| 2 | React Hooks | useState, useEffect, useRef, useMemo, useCallback, useContext, custom hooks | Build a Weather App |
| 3 | Component Architecture | Reusable components, composition, controlled vs uncontrolled, lifting state, Context API | Build a Notes App |
| 4 | Advanced React | React 18 features, Suspense, lazy, error boundaries, perf optimization, design patterns | Build a Dashboard |
| 5 | MUI Fundamentals | Install/config, theme, typography, colors, spacing, layout (Box/Grid/Stack) | Style your dashboard |
| 6 | MUI Components | Buttons, TextField, Forms, Cards, Dialogs, Drawers, Menus, Tables, DataGrid, Tabs, Alerts, Snackbar, Autocomplete | Build E-commerce UI |
| 7 | MUI Advanced | Custom themes, overrides, responsive design, dark mode, `sx`, styled, a11y, perf | Build Admin Panel |
| 8 | Router Fundamentals | Client-side routing, `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink` | Navigable multi-page app |
| 9 | Router Navigation | Nested/dynamic routes, params, query params, programmatic nav, protected routes | Auth System |
| 10 | Router Advanced | Layout routes, loaders, actions, error handling, lazy routes, auth flows, role-based, route guards | Multi-Role App |
| 11 | Projects | Counter → Todo → Notes → Weather → Dashboard → E-commerce → Admin → CRM → Enterprise | Portfolio-ready apps |
| 12 | Best Practices | Folder structure, naming, clean code, perf, a11y, security, API, error handling, testing | Production-grade skills |

---

## 🧰 Tooling we'll use

- **Node.js 18+** and **npm** (or pnpm / yarn)
- **Vite** for project scaffolding (faster than CRA, modern default in 2024+)
- **React 18.x**, **MUI v5.x**, **react-router-dom v6.x**
- **Vitest + React Testing Library** for testing
- **ESLint + Prettier** for code quality
- VS Code recommended

### One-time setup (you'll do this in Module 1)

```bash
# Create a new React project with Vite
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

> You'll repeat this command at the start of most modules — each module ships with
> its own self-contained example project so you can run them independently.

---

## 🧭 How to study this course

1. **Read** the module's `README.md` end-to-end. Don't skip the analogies — they
   are the mental model.
2. **Type** the example code by hand (don't copy-paste). Muscle memory matters.
3. **Run** the examples and *break* them on purpose to see the errors.
4. **Do** the exercises in `exercises.md` before checking the solution.
5. **Take** the quiz. If you score < 80%, re-read the chapter.
6. **Build** the module's project from scratch without looking.
7. **Move on** to the next module.

Suggested pace: **1 module per 2–4 days**, ~1–2 hours per day → finish in ~6 weeks.

---

## 🎯 What you'll be able to do at the end

- ✅ Build production-ready React 18 apps from scratch
- ✅ Architect scalable component trees and state flows
- ✅ Design beautiful, accessible, theme-able UIs with MUI
- ✅ Implement multi-page apps with nested layouts, auth, and role-based routes
- ✅ Profile and optimize React performance
- ✅ Write clean, testable, secure frontend code
- ✅ Ship and deploy enterprise-grade applications

---

## 👉 Start here

Open [`00_Roadmap/ROADMAP.md`](./00_Roadmap/ROADMAP.md) for the detailed roadmap,
then jump into [`01_React_Fundamentals/README.md`](./01_React_Fundamentals/README.md).

Happy learning! 🎓
