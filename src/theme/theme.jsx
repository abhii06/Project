import { createTheme } from "@mui/material/styles";
import { bghospital, bghospitalgold, bgPrimary } from "../assets/assets";

const defaultTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#007c9d",
      light: "#00a8d6ff",
    },
    secondary: {
      main: "#DD7A3A",
      light: "#f8b487",
    },
    text: {
      primary: "#555555",
      secondary: "#333",
    },
    background: {
      white: "#FFFFFF",
      dark: "#F5F5F5",
      default: "#EDFAFE",
      paper: "#FCFCFC",
    },
    success: {
      main: "#17B289",
    },
  },
  custom: {
    primaryGradient: `linear-gradient(45deg, #007c9d 0%, #00a8d6ff 100%)`,
    blurBackground: "#ffffff50",
    backgroundImage: bgPrimary,
    canvasBackgroundImage: bghospital,
  },
  gradients: {
    primary: `linear-gradient(45deg, #007c9d 0%, #00a8d6ff 100%)`,
  },
});
export const themes = {
  default: defaultTheme,
};

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#007c9d",
      light: "#00a8d6ff",
    },
    secondary: {
      main: "#DD7A3A",
      light: "#f2ab7cff",
    },
    text: {
      primary: "#555555",
      secondary: "#333",
    },
    background: {
      default: "#EAEFF0",
    },
  },
  custom: {
    primaryGradient: `linear-gradient(45deg, #007c9d 0%, #00a8d6ff 100%)`,
    blurBackground: "#ffffff50",
    backgroundImage: bgPrimary,
    canvasBackgroundImage: bghospital,
  },
  gradients: {
    primary: `linear-gradient(45deg, #007c9d 0%, #00a8d6ff 100%)`,
  },
});
