"use client";
import React from "react";
import { CssBaseline, ThemeProvider as MuiThemeProvider } from "@mui/material";
import useUserTheme from "@/hooks/useUserTheme";

interface Props {
  children: React.ReactNode;
}

function ThemeProvider({ children }: Props) {
  const theme = useUserTheme();
  return (
    <MuiThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}

export default ThemeProvider;
