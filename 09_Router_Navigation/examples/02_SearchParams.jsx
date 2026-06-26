// ============================================================================
// 02_SearchParams.jsx — URL-driven filters & pagination
// ============================================================================
import { useSearchParams } from 'react-router-dom';
import { TextField, Stack, Button, Typography } from '@mui/material';

const ALL = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);

export default function ProductList() {
  const [params, setParams] = useSearchParams();
  const q    = params.get('q')   ?? '';
  const page = Number(params.get('page') ?? 1);
  const pageSize = 10;

  const filtered = ALL.filter(x => x.toLowerCase().includes(q.toLowerCase()));
  const visible  = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  // Helper: keep existing params, override a few. Reset page when q changes.
  const update = (patch) => {
    const next = Object.fromEntries(params);
    Object.assign(next, patch);
    setParams(next);
  };

  return (
    <Stack spacing={2} sx={{ p: 3, maxWidth: 480 }}>
      <TextField
        label="Search"
        value={q}
        onChange={e => update({ q: e.target.value, page: '1' })}
      />
      <ul>{visible.map(x => <li key={x}>{x}</li>)}</ul>
      <Stack direction="row" spacing={1} alignItems="center">
        <Button disabled={page <= 1} onClick={() => update({ page: String(page - 1) })}>Prev</Button>
        <Typography>Page {page} / {totalPages}</Typography>
        <Button disabled={page >= totalPages} onClick={() => update({ page: String(page + 1) })}>Next</Button>
      </Stack>
      <Typography variant="caption">
        URL is the source of truth — share this link and your filter persists.
      </Typography>
    </Stack>
  );
}
