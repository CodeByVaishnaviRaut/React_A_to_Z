// ============================================================================
// 02_Dialog_Drawer_Menu.jsx
// ============================================================================
import { useState } from 'react';
import {
  AppBar, Toolbar, Button, IconButton, Box,
  Drawer, List, ListItemButton, ListItemText,
  Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
  Menu, MenuItem, Avatar,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function ShellDemo() {
  const [drawer, setDrawer] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [anchor, setAnchor] = useState(null);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <IconButton color="inherit" onClick={() => setDrawer(true)}><MenuIcon /></IconButton>
          <Box sx={{ flex: 1 }} />
          <Button color="inherit" onClick={() => setDialog(true)}>Delete</Button>
          <IconButton onClick={e => setAnchor(e.currentTarget)}>
            <Avatar sx={{ width: 28, height: 28 }}>V</Avatar>
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawer} onClose={() => setDrawer(false)}>
        <List sx={{ width: 220 }}>
          {['Home', 'Products', 'Orders', 'Settings'].map(item => (
            <ListItemButton key={item} onClick={() => setDrawer(false)}>
              <ListItemText primary={item} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Dialog open={dialog} onClose={() => setDialog(false)} fullWidth maxWidth="xs">
        <DialogTitle>Delete item?</DialogTitle>
        <DialogContent>
          <DialogContentText>This cannot be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(false)}>Cancel</Button>
          <Button color="error" onClick={() => setDialog(false)}>Delete</Button>
        </DialogActions>
      </Dialog>

      <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
        <MenuItem onClick={() => setAnchor(null)}>Profile</MenuItem>
        <MenuItem onClick={() => setAnchor(null)}>Logout</MenuItem>
      </Menu>
    </Box>
  );
}
