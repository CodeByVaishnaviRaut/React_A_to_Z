# 🛒 Project 06 — E-Commerce UI

**Modules**: 6, 8, 9

## Requirements
- Routes: `/`, `/products`, `/products/:id`, `/cart`, `/checkout`.
- Header with cart badge.
- Product list with filters (category, search, sort).
- Detail page with "Add to cart" → Snackbar.
- Cart page: change qty, remove, total.
- Checkout: simple form (no real payment).

## Architecture
- `CartContext` (useReducer).
- React Router v6 with `<Routes>`.
- Use `useSearchParams` for filters.

## Stretch
- Persist cart to localStorage.
- Lazy-load `/checkout`.
- React Hook Form + Zod on checkout.
