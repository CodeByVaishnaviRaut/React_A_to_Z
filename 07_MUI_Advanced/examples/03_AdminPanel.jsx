// ============================================================================
// 03_AdminPanel.jsx — small admin shell with theme + drawer + DataGrid
// ============================================================================
import { useMemo, useState } from 'react';
import {
  ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, IconButton,
  Typography, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Box,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import MenuIcon from '@mui/icons-material/Menu';
import PeopleIcon from '@mui/icons-material/People';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SettingsIcon from '@mui/icons-material/Settings';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const DRAWER_W = 220;

const navItems = [
  { id: 'dash',   icon: <DashboardIcon />, label: 'Dashboard' },
  { id: 'users',  icon: <PeopleIcon />,    label: 'Users' },
  { id: 'settings', icon: <SettingsIcon />, label: 'Settings' },
];

const rows = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1, name: `User ${i + 1}`, email: `user${i+1}@ex.com`, role: ['admin','editor','viewer'][i%3],
}));
const cols = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'name', headerName: 'Name', flex: 1 },
  { field: 'email', headerName: 'Email', flex: 1 },
  { field: 'role', headerName: 'Role', width: 120 },
];

export default function AdminPanel() {
  const [mode, setMode]   = useState('light');
  const [open, setOpen]   = useState(true);
  const theme = useMemo(() => createTheme({
    palette: { mode, primary: { main: '#5e35b1' } },
    shape: { borderRadius: 10 },
  }), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh' }}>
        <AppBar position="fixed" sx={{ zIndex: t => t.zIndex.drawer + 1 }}>
          <Toolbar>
            <IconButton color="inherit" onClick={() => setOpen(v => !v)}><MenuIcon /></IconButton>
            <Typography variant="h6" sx={{ ml: 1, flex: 1 }}>Admin</Typography>
            <IconButton color="inherit" onClick={() => setMode(m => m === 'light' ? 'dark' : 'light')}>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Toolbar>
        </AppBar>

        <Drawer
          variant="permanent"
          open={open}
          sx={{
            width: open ? DRAWER_W : 56,
            '& .MuiDrawer-paper': {
              width: open ? DRAWER_W : 56,
              boxSizing: 'border-box',
              transition: 'width .2s',
              overflowX: 'hidden',
            },
          }}
        >
          <Toolbar />
          <List>
            {navItems.map(n => (
              <ListItemButton key={n.id}>
                <ListItemIcon>{n.icon}</ListItemIcon>
                {open && <ListItemText primary={n.label} />}
              </ListItemButton>
            ))}
          </List>
        </Drawer>

        <Box component="main" sx={{ flex: 1, p: 3, mt: 8 }}>
          <Typography variant="h5" gutterBottom>Users</Typography>
          <Box sx={{ height: 'calc(100vh - 180px)' }}>
            <DataGrid rows={rows} columns={cols} pageSizeOptions={[10, 25, 50]}
              initialState={{ pagination: { paginationModel: { pageSize: 25 } } }} />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
