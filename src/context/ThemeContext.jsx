import React, { createContext, useState, useContext } from "react";
// import { themes } from "./themes";

const ThemeContext = createContext();

export const useThemeContext = () => useContext(ThemeContext);

export const CustomThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState("default"); 

  const toggleTheme = (name) => {
    setThemeName(name);
  };

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
