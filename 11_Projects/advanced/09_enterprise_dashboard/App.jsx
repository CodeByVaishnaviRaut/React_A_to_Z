// Bootstrap only — build out feature folders per SPEC.md
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { Suspense } from 'react';

const theme = createTheme({ palette: { primary: { main: '#1565c0' } }, shape: { borderRadius: 10 } });

const router = createBrowserRouter([
  {
    path: '/',
    element: <Outlet />,
    children: [
      { index: true, lazy: () => import('./features/home/HomePage').then(m => ({ Component: m.default })) },
      { path: 'sales',     lazy: () => import('./features/sales/SalesPage').then(m => ({ Component: m.default, loader: m.loader })) },
      { path: 'customers', lazy: () => import('./features/customers/CustomersPage').then(m => ({ Component: m.default, loader: m.loader })) },
      { path: 'reports',   lazy: () => import('./features/reports/ReportsPage').then(m => ({ Component: m.default })) },
    ],
  },
]);

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Suspense fallback={<p>Loading…</p>}>
        <RouterProvider router={router} />
      </Suspense>
    </ThemeProvider>
  );
}
