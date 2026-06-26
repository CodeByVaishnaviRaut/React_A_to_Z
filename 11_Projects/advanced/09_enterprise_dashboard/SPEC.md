# 🏢 Project 09 — Enterprise Dashboard

**Modules**: 4, 10, 12

## Requirements
- Feature-based folder structure.
- Auth via loader; RBAC.
- React Query for server cache (mock with msw or static handlers).
- DataGrid with server-side pagination & filtering.
- Lazy routes per feature (Sales, Customers, Reports).
- Suspense + error boundaries per panel.
- Charts (recharts) for analytics.
- Tests (Vitest + RTL) for one feature.

## Suggested folder structure
```
src/
├─ app/                 router, providers, theme
├─ shared/              ui kit (Button, Card)
├─ features/
│  ├─ auth/
│  ├─ customers/
│  ├─ sales/
│  └─ reports/
└─ lib/                 api client, utils
```

## Performance targets
- LCP < 2.5s on Slow 4G
- Initial JS < 200KB gzip
- Per-route chunks < 100KB

## Stretch
- I18n (react-i18next).
- Feature flags via context.
