// ============================================================================
// 02_LayoutBoxStackGrid.jsx — Box, Stack, Grid v2, Container
// ============================================================================
import { Box, Stack, Container, Paper, Typography } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';

const Cell = ({ label }) => (
  <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'grey.100' }}>{label}</Paper>
);

export default function LayoutDemo() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Layout primitives</Typography>

      {/* Stack: 1D arrangement with even spacing */}
      <Typography variant="h6" sx={{ mt: 3 }}>Stack (row)</Typography>
      <Stack direction="row" spacing={2}>
        <Cell label="A" /><Cell label="B" /><Cell label="C" />
      </Stack>

      <Typography variant="h6" sx={{ mt: 3 }}>Stack responsive direction</Typography>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <Cell label="Stacks" /><Cell label="vertically on mobile" /><Cell label="row on desktop" />
      </Stack>

      {/* Grid v2: 12-col, responsive breakpoints per item */}
      <Typography variant="h6" sx={{ mt: 3 }}>Grid v2</Typography>
      <Grid container spacing={2}>
        <Grid xs={12} sm={6} md={4}><Cell label="xs=12 sm=6 md=4" /></Grid>
        <Grid xs={12} sm={6} md={4}><Cell label="xs=12 sm=6 md=4" /></Grid>
        <Grid xs={12} sm={12} md={4}><Cell label="xs=12 sm=12 md=4" /></Grid>
      </Grid>

      {/* Box with sx breakpoints */}
      <Typography variant="h6" sx={{ mt: 3 }}>Box responsive sx</Typography>
      <Box
        sx={{
          display: { xs: 'grid', md: 'flex' },
          gap: 2,
          gridTemplateColumns: 'repeat(2, 1fr)',
        }}
      >
        <Cell label="auto layout" />
        <Cell label="works both ways" />
      </Box>
    </Container>
  );
}
