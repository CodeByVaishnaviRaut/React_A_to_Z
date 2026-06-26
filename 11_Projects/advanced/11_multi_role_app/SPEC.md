# 👥 Project 11 — Multi-Role App

**Modules**: 10

## Roles
- `guest`   → can browse `/`, `/products`
- `user`    → can `/account`, `/orders`
- `manager` → can `/manager`, `/orders/manage`
- `admin`   → can `/admin/*`

## Requirements
- Loader-based RBAC: each route group has its own loader that throws 401/403.
- Role-specific layouts (header/menu adapt).
- Impersonation toggle for admins.
- Forbidden page with explanation + "go back" link.

## Architecture
- `requireRole(['user','manager'])` factory.
- `<RoleLayout role="admin">` wrappers.
