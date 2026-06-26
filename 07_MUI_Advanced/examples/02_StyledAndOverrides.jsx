// ============================================================================
// 02_StyledAndOverrides.jsx — styled() + theme.components overrides
// ============================================================================
import { ThemeProvider, createTheme, CssBaseline, Button, Stack, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

// Global override: every Button gets pill shape and no caps text.
const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true, variant: 'contained' },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 999,
          textTransform: 'none',
          padding: theme.spacing(0.75, 3),
        }),
      },
      variants: [
        { props: { variant: 'soft' }, style: { background: '#e3f2fd', color: '#1565c0' } },
      ],
    },
  },
});

// Local styled component for a status pill.
const StatusPill = styled('span', { shouldForwardProp: (p) => p !== 'tone' })(
  ({ theme, tone = 'info' }) => ({
    display: 'inline-block',
    padding: theme.spacing(0.25, 1.25),
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    background: theme.palette[tone].light,
    color: theme.palette[tone].dark,
  })
);

export default function Demo() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 3 }}>
          <Button>Primary</Button>
          <Button color="secondary">Secondary</Button>
          <Button variant="soft">Soft</Button>
        </Stack>

        <Stack direction="row" spacing={1}>
          <StatusPill tone="success">Active</StatusPill>
          <StatusPill tone="warning">Pending</StatusPill>
          <StatusPill tone="error">Failed</StatusPill>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
