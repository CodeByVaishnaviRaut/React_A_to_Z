// ============================================================================
// 03_ReactQuery.jsx — read + mutate + optimistic update + cache invalidation
// ============================================================================
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { usersApi } from './02_ApiClient';

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } });

function UsersPage() {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: () => usersApi.list(),
  });

  // Optimistic delete — UI updates instantly, reverts on failure
  const del = useMutation({
    mutationFn: (id) => usersApi.remove(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['users'] });
      const prev = queryClient.getQueryData(['users']);
      queryClient.setQueryData(['users'], (old = []) => old.filter(u => u.id !== id));
      return { prev };
    },
    onError: (_e, _id, ctx) => { queryClient.setQueryData(['users'], ctx.prev); },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  if (isLoading) return <p>Loading…</p>;
  if (error)     return <p>Error: {error.message}</p>;
  return (
    <ul>
      {data.map(u => (
        <li key={u.id}>
          {u.name} <button onClick={() => del.mutate(u.id)}>delete</button>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <UsersPage />
    </QueryClientProvider>
  );
}
