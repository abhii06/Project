import React, { createContext, useState, useContext } from "react";
import { ThemeProvider } from "@mui/material";
import { themes } from "../theme/theme";

const ThemeContext = createContext();
export const useThemeContext = () => useContext(ThemeContext);

export default function AppThemeProvider({ children }) {
  const [themeName, setThemeName] = useState("default");
  const toggleTheme = (name) => setThemeName(name);

  const theme = themes[themeName] || themes["gold"];

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
}
