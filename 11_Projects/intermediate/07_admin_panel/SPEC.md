# 🛠 Project 07 — Admin Panel

**Modules**: 6, 7, 10

## Requirements
- Routes: `/users`, `/users/:id`, `/products`, `/settings`.
- DataGrid for users + products with sort/filter/pagination.
- Edit user via Dialog (form).
- Delete user with confirm dialog.
- Theme toggle (dark/light) + brand color picker (Settings page).

## Architecture
- `createBrowserRouter` with loaders for lists.
- `actions` for create/update/delete.
- Per-route `errorElement`.
- Theme stored in a Context fed by Settings page.
