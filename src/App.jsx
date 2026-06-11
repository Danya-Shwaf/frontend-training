/* eslint-disable no-unused-vars */
import { ThemeProvider, createTheme } from "@mui/material";

import { useMemo, useState } from "react";
import Portfolio from "./pages/Portfolio";
import Navbar from "./components/Navbar";
import { CssBaseline } from "@mui/material";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
        },
      }),
    [darkMode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Navbar darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />

      <Portfolio />
    </ThemeProvider>
  );
}
