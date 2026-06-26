// ============================================================================
// 01_Buttons_TextFields.jsx
// ============================================================================
import { Box, Button, IconButton, Stack, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';

export default function Demo() {
  const [email, setEmail] = useState('');
  const valid = /^\S+@\S+\.\S+$/.test(email);

  return (
    <Box sx={{ p: 4, maxWidth: 480 }}>
      <Stack spacing={2}>
        <Stack direction="row" spacing={1}>
          <Button variant="contained">Save</Button>
          <Button variant="outlined">Cancel</Button>
          <Button variant="text" color="error">Delete</Button>
          <IconButton aria-label="delete" color="error"><DeleteIcon /></IconButton>
        </Stack>

        <TextField
          label="Search"
          fullWidth
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
        />

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          error={email.length > 0 && !valid}
          helperText={email.length > 0 && !valid ? 'Invalid email' : 'We never share it'}
          fullWidth
        />
      </Stack>
    </Box>
  );
}
