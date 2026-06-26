# 📑 Module 10 — Cheatsheet
```jsx
const router = createBrowserRouter([{
  path: '/', element: <Layout/>, errorElement: <Err/>,
  loader: maybeAuth,
  children: [
    { index: true, element: <Home/> },
    { path: 'x', element: <X/>, loader: xLoader, action: xAction,
      errorElement: <XErr/> },
    { path: 'y', lazy: () => import('./Y').then(m => ({ Component: m.default, loader: m.loader })) },
  ],
}]);
<RouterProvider router={router}/>

// In components
const data  = useLoaderData();
const nav   = useNavigation();   // 'idle' | 'loading' | 'submitting'
const err   = useRouteError();
const fetch = useFetcher();      // for sub-form mutations w/o navigation
```
