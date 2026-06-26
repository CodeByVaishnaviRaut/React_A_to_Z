// ============================================================================
// 01_DarkMode.jsx — toggleable, persisted dark mode
// ============================================================================
import { useEffect, useMemo, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar,
         IconButton, Typography, Box, Switch } from '@mui/material';
import DarkMode from '@mui/icons-material/DarkMode';
import LightMode from '@mui/icons-material/LightMode';

export default function App() {
  const [mode, setMode] = useState(() =>
    localStorage.getItem('mode') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );
  useEffect(() => { localStorage.setItem('mode', mode); }, [mode]);

  // Memoize so the theme reference is stable across re-renders.
  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: { main: '#1976d2' },
      background: { default: mode === 'dark' ? '#121212' : '#fafafa' },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: { defaultProps: { disableElevation: true } },
    },
  }), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flex: 1 }}>My App</Typography>
          <IconButton color="inherit" onClick={() => setMode(m => m === 'light' ? 'dark' : 'light')}>
            {mode === 'dark' ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Box sx={{ p: 4 }}>
        <Typography>Current mode: <b>{mode}</b>. Theme tokens auto-flip.</Typography>
      </Box>
    </ThemeProvider>
  );
}
