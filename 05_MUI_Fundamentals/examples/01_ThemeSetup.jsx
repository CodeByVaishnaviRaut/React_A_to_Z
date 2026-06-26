// ============================================================================
// 01_ThemeSetup.jsx — minimal MUI bootstrap
// ============================================================================
import { ThemeProvider, createTheme, CssBaseline, Box, Button, Typography } from '@mui/material';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary:   { main: '#1976d2' },
    secondary: { main: '#9c27b0' },
  },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: { fontSize: '2.5rem', fontWeight: 700 },
  },
  shape: { borderRadius: 8 },
});

export default function Demo() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4, maxWidth: 480, mx: 'auto' }}>
        <Typography variant="h1" gutterBottom>Hello MUI</Typography>
        <Typography color="text.secondary" gutterBottom>
          Spacing, color, typography — all driven by the theme.
        </Typography>
        <Button variant="contained" sx={{ mr: 1 }}>Primary</Button>
        <Button variant="contained" color="secondary">Secondary</Button>
      </Box>
    </ThemeProvider>
  );
}
