"use client";

import { Noto_Sans } from "next/font/google";
import { createTheme, responsiveFontSizes, Theme } from "@mui/material/styles";
import { brown, common } from "@mui/material/colors";

const NotoSans = Noto_Sans({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "auto",
});

// Shared typography styles
const baseTypography = {
  fontFamily: NotoSans.style.fontFamily,
  h1: {
    fontSize: "3rem", // ~48px
    fontWeight: 700,
    "@media (max-width:600px)": {
      fontSize: "2.25rem",
    },
  },
  h2: {
    fontSize: "2.25rem",
    fontWeight: 700,
    "@media (max-width:600px)": {
      fontSize: "1.75rem",
    },
  },
  h3: {
    fontSize: "1.75rem",
    fontWeight: 600,
    "@media (max-width:600px)": {
      fontSize: "1.5rem",
    },
  },
  h4: {
    fontSize: "1.5rem",
    fontWeight: 600,
    "@media (max-width:600px)": {
      fontSize: "1.25rem",
    },
  },
  h5: {
    fontSize: "1.25rem",
    fontWeight: 500,
    "@media (max-width:600px)": {
      fontSize: "1rem",
    },
  },
  h6: {
    fontSize: "1rem",
    fontWeight: 500,
    "@media (max-width:600px)": {
      fontSize: "0.875rem",
    },
  },
  body1: {
    fontSize: "0.875rem",
    "@media (max-width:600px)": {
      fontSize: "0.8125rem",
    },
  },
  body2: {
    fontSize: "0.75rem",
    "@media (max-width:600px)": {
      fontSize: "0.6875rem",
    },
  },
};

// DARK THEME
let darkTheme: Theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-toolpad-color-scheme",
  },
  palette: {
    mode: "dark",
    primary: {
      main: "#795548",
      light: "#88665a",
      dark: "#96786d",
      contrastText: common.white,
    },
    secondary: {
      main: "#a58a81",
      light: "#b49d94",
      dark: "#c3b0a9",
    },
    background: {
      default: "#121212",
      paper: "#282828",
    },
  },
  typography: {
    ...baseTypography,
    allVariants: {
      color: common.white,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "capitalize",
          color: common.white,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "#282828",
        },
      },
    },
  },
});

darkTheme = responsiveFontSizes(darkTheme);

// LIGHT THEME
let lightTheme: Theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "data-toolpad-color-scheme",
  },
  palette: {
    mode: "light",
    primary: {
      main: brown[500],
    },
    secondary: {
      main: brown[300],
    },
    common: {
      black: common.black,
      white: common.white,
    },
    background: {
      default: "#f0f0f0",
      paper: common.white,
    },
  },
  typography: {
    ...baseTypography,
    allVariants: {
      fontFamily: NotoSans.style.fontFamily,
      color: common.black,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "capitalize",
          boxShadow: "unset",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: common.white,
        },
      },
    },
  },
});

lightTheme = responsiveFontSizes(lightTheme);
export { darkTheme, lightTheme };
