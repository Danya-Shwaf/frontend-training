import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  Box,
} from "@mui/material";

import { Menu, Brightness4, Brightness7 } from "@mui/icons-material";

import { useState } from "react";

function Navbar({ darkMode, toggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar position="sticky" color="inherit">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Danya Shawaf
          </Typography>

          {/* Desktop */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              gap: 2,
            }}
          >
            <Button>Portfolio</Button>
            <Button>Blog</Button>
            <Button>Gallery</Button>
            <Button>Calculator</Button>
            <Button>Contact</Button>
          </Box>

          <IconButton onClick={toggleTheme}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>

          {/* Mobile */}

          <IconButton
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },
            }}
            onClick={() => setOpen(true)}
          >
            <Menu />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 250 }}>
          <ListItem>
            <Button fullWidth>Portfolio</Button>
          </ListItem>

          <ListItem>
            <Button fullWidth>Blog</Button>
          </ListItem>

          <ListItem>
            <Button fullWidth>Gallery</Button>
          </ListItem>

          <ListItem>
            <Button fullWidth>Calculator</Button>
          </ListItem>

          <ListItem>
            <Button fullWidth>Contact</Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}

export default Navbar;
