# 📊 Project 05 — Dashboard

**Modules**: 5, 6, 7

## Requirements
- AppBar + permanent Drawer (responsive: temporary on mobile).
- KPI cards row (Sales, Users, Orders, Revenue).
- DataGrid of recent transactions.
- Mini chart (any lib: recharts / mui charts).
- Dark-mode toggle persisted to localStorage.
- Brand color customizable.

## Wireframe
```
┌──────────────────────────────────────────────┐
│  ☰  Brand                          🌓  👤   │
├──────┬───────────────────────────────────────┤
│ Nav  │ [KPI] [KPI] [KPI] [KPI]               │
│      │ ┌──────── Chart ────────┐ ┌── Top─┐   │
│      │ │                       │ │       │   │
│      │ └───────────────────────┘ └───────┘   │
│      │ ┌──── Recent Transactions ──────────┐ │
│      │ │ DataGrid                          │ │
└──────┴───────────────────────────────────────┘
```

## Architecture
- `app/AppShell.jsx` for AppBar+Drawer.
- `features/kpis/` for the KPI cards.
- `features/transactions/` for the DataGrid.
- `theme/` exporting `createAppTheme(mode)`.
