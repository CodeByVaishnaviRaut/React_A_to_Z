// ============================================================================
// 03_Table_DataGrid_Autocomplete.jsx
// ============================================================================
import {
  Box, Paper, Table, TableHead, TableRow, TableCell, TableBody, TableContainer,
  Autocomplete, TextField,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useState } from 'react';

const rows = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: ((i + 1) * 12.5).toFixed(2),
  stock: (i * 7) % 50,
}));

const columns = [
  { field: 'id',    headerName: 'ID',    width: 70 },
  { field: 'name',  headerName: 'Name',  flex: 1 },
  { field: 'price', headerName: 'Price', width: 120, type: 'number',
    valueFormatter: ({ value }) => `$${value}` },
  { field: 'stock', headerName: 'Stock', width: 100, type: 'number' },
];

const cities = ['Bangalore','Mumbai','Delhi','Chennai','Hyderabad','Kolkata'];

export default function Demo() {
  const [city, setCity] = useState(null);

  return (
    <Box sx={{ p: 4, display: 'grid', gap: 4 }}>
      <Autocomplete
        options={cities}
        value={city}
        onChange={(_, v) => setCity(v)}
        renderInput={(p) => <TextField {...p} label="City" />}
        sx={{ maxWidth: 360 }}
      />

      <TableContainer component={Paper} sx={{ maxWidth: 600 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell align="right">Price</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.slice(0, 5).map(r => (
              <TableRow key={r.id} hover>
                <TableCell>{r.name}</TableCell>
                <TableCell align="right">${r.price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ height: 380 }}>
        <DataGrid
          rows={rows} columns={columns}
          pageSizeOptions={[5, 10, 25]}
          initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
          checkboxSelection disableRowSelectionOnClick
        />
      </Box>
    </Box>
  );
}
