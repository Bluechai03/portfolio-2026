"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

/** Playground MUI theme — brand primary, full semantic palette. */
export const playgroundMuiTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#3B1C4C",
      dark: "#2A1038",
      light: "#7D3B72",
      contrastText: "#FFF3DA",
    },
    secondary: {
      main: "#1C5A66",
      dark: "#123A48",
      light: "#2F8A80",
      contrastText: "#FFF3DA",
    },
    error: {
      main: "#B83F3B",
    },
    warning: {
      main: "#A8560F",
    },
    info: {
      main: "#1C5A66",
    },
    success: {
      main: "#1C5A66",
      light: "#9ED3CF",
      dark: "#3B1C4C",
      contrastText: "#FFF3DA",
    },
    background: {
      default: "#FFF3DA",
      paper: "#FFF3DA",
    },
    text: {
      primary: "#3B1C4C",
      secondary: "#4F3259",
      disabled: "#675066",
    },
    divider: "rgba(59, 28, 76, 0.45)",
  },
  typography: {
    fontFamily: "var(--font-instrument), ui-sans-serif, sans-serif",
    h6: {
      fontFamily: "var(--font-instrument), ui-sans-serif, sans-serif",
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    button: {
      fontFamily: "var(--font-instrument), ui-sans-serif, sans-serif",
      fontWeight: 600,
      letterSpacing: "0.01em",
      textTransform: "none",
    },
    body1: {
      lineHeight: 1.55,
    },
    body2: {
      lineHeight: 1.55,
    },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 4,
          paddingInline: 18,
          paddingBlock: 9,
          transition:
            "background-color 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms cubic-bezier(0.22, 1, 0.36, 1), color 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 120ms cubic-bezier(0.22, 1, 0.36, 1)",
          "&:active": {
            transform: "scale(0.98)",
          },
          "&.Mui-focusVisible": {
            outline: "3px solid #3B1C4C",
            outlineOffset: 3,
          },
        },
        outlined: {
          borderColor: "rgba(59, 28, 76, 0.45)",
          backgroundColor: "transparent",
          "&:hover": {
            borderColor: "#3B1C4C",
            backgroundColor: "#9ED3CF",
          },
        },
      },
    },
    MuiDialog: {
      defaultProps: {
        fullWidth: true,
        maxWidth: "xs",
      },
      styleOverrides: {
        paper: {
          borderRadius: 4,
          border: "2px solid #3B1C4C",
          backgroundImage: "none",
          boxShadow: "0 18px 48px rgba(42, 16, 56, 0.35)",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-instrument), ui-sans-serif, sans-serif",
          fontWeight: 600,
          fontSize: "1.25rem",
          letterSpacing: "-0.02em",
          paddingTop: 24,
          paddingInline: 24,
          paddingBottom: 8,
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          paddingInline: 24,
          paddingTop: "4px !important",
        },
      },
    },
    MuiDialogContentText: {
      styleOverrides: {
        root: {
          color: "#3B1C4C",
          fontSize: "0.975rem",
        },
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: "20px 24px 22px",
          gap: 8,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          alignItems: "center",
          fontFamily: "var(--font-instrument), ui-sans-serif, sans-serif",
          fontWeight: 500,
        },
      },
    },
  },
});

export function PlaygroundMuiProvider({ children }: { children: ReactNode }) {
  return <ThemeProvider theme={playgroundMuiTheme}>{children}</ThemeProvider>;
}
