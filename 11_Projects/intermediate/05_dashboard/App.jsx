// Dashboard starter — wires AppBar/Drawer/Grid/DataGrid/dark mode together.
import { useMemo, useState } from 'react';
import {
  ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, IconButton, Typography,
  Drawer, List, ListItemButton, ListItemIcon, ListItemText, Box, Paper, Stack,
} from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { DataGrid } from '@mui/x-data-grid';
import MenuIcon from '@mui/icons-material/Menu';
import LightMode from '@mui/icons-material/LightMode';
import DarkMode from '@mui/icons-material/DarkMode';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';

const KPIS = [
  { label: 'Sales',   value: '$12,400' },
  { label: 'Users',   value: '1,284' },
  { label: 'Orders',  value: '342' },
  { label: 'Revenue', value: '$98,765' },
];

const rows = Array.from({ length: 40 }, (_, i) => ({
  id: i + 1, customer: `Customer ${i + 1}`, total: (i + 1) * 23.5, status: ['paid','pending','refunded'][i%3],
}));
const cols = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'customer', headerName: 'Customer', flex: 1 },
  { field: 'total', headerName: 'Total', width: 130, type: 'number',
    valueFormatter: ({ value }) => `$${value.toFixed(2)}` },
  { field: 'status', headerName: 'Status', width: 130 },
];

export default function Dashboard() {
  const [mode, setMode]   = useState(() => localStorage.getItem('mode') || 'light');
  const [open, setOpen]   = useState(true);
  const theme = useMemo(() => createTheme({
    palette: { mode, primary: { main: '#0a7' } },
    shape: { borderRadius: 12 },
  }), [mode]);
  const toggle = () => { const next = mode === 'light' ? 'dark' : 'light'; setMode(next); localStorage.setItem('mode', next); };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <AppBar position="fixed" sx={{ zIndex: t => t.zIndex.drawer + 1 }}>
          <Toolbar>
            <IconButton color="inherit" onClick={() => setOpen(v => !v)}><MenuIcon /></IconButton>
            <Typography variant="h6" sx={{ ml: 1, flex: 1 }}>Dashboard</Typography>
            <IconButton color="inherit" onClick={toggle}>{mode === 'dark' ? <LightMode /> : <DarkMode />}</IconButton>
          </Toolbar>
        </AppBar>
        <Drawer variant="permanent" open={open}
          sx={{ width: open ? 220 : 60,
                '& .MuiDrawer-paper': { width: open ? 220 : 60, overflowX: 'hidden', transition: 'width .2s' } }}>
          <Toolbar />
          <List>
            {[{i:<DashboardIcon/>,l:'Overview'},{i:<PeopleIcon/>,l:'Customers'},{i:<SettingsIcon/>,l:'Settings'}].map(n => (
              <ListItemButton key={n.l}><ListItemIcon>{n.i}</ListItemIcon>{open && <ListItemText primary={n.l}/>}</ListItemButton>
            ))}
          </List>
        </Drawer>
        <Box component="main" sx={{ flex: 1, p: 3, mt: 8 }}>
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {KPIS.map(k => (
              <Grid key={k.label} xs={12} sm={6} md={3}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="caption" color="text.secondary">{k.label}</Typography>
                  <Typography variant="h5">{k.value}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Recent transactions</Typography>
            <Box sx={{ height: 420 }}>
              <DataGrid rows={rows} columns={cols} pageSizeOptions={[10, 25]}
                initialState={{ pagination: { paginationModel: { pageSize: 10 } } }} />
            </Box>
          </Paper>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
