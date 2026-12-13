"use client";

import { createTheme } from "@mui/material/styles";

export const paletteTokens = {
  navy: "#0B2537",
  navyLight: "#1D3E54",
  navyDark: "#071A27",
  goldDark: "#854D0E",
  gold: "#E7BB7C",
  goldHover: "#DFAB62",
  goldContainer: "#F5ECE0",
  paper: "#F3F5F7",
  card: "#FFFFFF",
  tonal: "#E6ECF0",
  tonalHover: "#D9E3E9",
  hairline: "#C9D3DA",
  textSecondary: "#435562",
  successMain: "#165B3E",
  successBg: "#E3F1EA",
  warningMain: "#7C470A",
  warningBg: "#F7EBDD",
  infoMain: "#164666",
  infoBg: "#E4EDF4",
} as const;

const headingFont = 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif';
const bodyFont = 'var(--font-inter, "Inter"), -apple-system, BlinkMacSystemFont, sans-serif';

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: paletteTokens.navy,
      light: paletteTokens.navyLight,
      dark: paletteTokens.navyDark,
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: paletteTokens.goldDark,
      light: paletteTokens.gold,
      dark: "#5C3408",
      contrastText: "#FFFFFF",
    },
    background: {
      default: paletteTokens.paper,
      paper: paletteTokens.card,
    },
    text: {
      primary: paletteTokens.navy,
      secondary: paletteTokens.textSecondary,
    },
    divider: paletteTokens.hairline,
    success: {
      main: paletteTokens.successMain,
      light: paletteTokens.successBg,
    },
    warning: {
      main: paletteTokens.warningMain,
      light: paletteTokens.warningBg,
    },
    info: {
      main: paletteTokens.infoMain,
      light: paletteTokens.infoBg,
    },
  },
  shape: {
    borderRadius: 0,
  },
  typography: {
    fontFamily: bodyFont,
    fontSize: 16,
    h1: {
      fontFamily: headingFont,
      fontSize: "clamp(2.5rem, 5.2vw, 4.25rem)",
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1.05,
    },
    h2: {
      fontFamily: headingFont,
      fontSize: "clamp(1.75rem, 2.8vw, 2.25rem)",
      fontWeight: 700,
      letterSpacing: "-0.025em",
      lineHeight: 1.16,
    },
    h3: {
      fontFamily: headingFont,
      fontSize: "1.25rem",
      fontWeight: 700,
      letterSpacing: "-0.015em",
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: headingFont,
      fontSize: "1.25rem",
      fontWeight: 700,
      letterSpacing: "-0.015em",
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: headingFont,
      fontSize: "1.25rem",
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h6: {
      fontFamily: headingFont,
      fontSize: "1.25rem",
      fontWeight: 700,
      lineHeight: 1.3,
    },
    subtitle1: {
      fontSize: "1rem",
      fontWeight: 700,
      lineHeight: 1.45,
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 700,
      lineHeight: 1.45,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.62,
    },
    body2: {
      fontSize: "1rem",
      lineHeight: 1.6,
    },
    caption: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
    button: {
      fontSize: "1rem",
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0em",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: paletteTokens.paper,
          color: paletteTokens.navy,
          fontSize: "16px",
          overflowX: "clip",
          caretColor: paletteTokens.goldDark,
        },
        "::selection": {
          backgroundColor: paletteTokens.gold,
          color: paletteTokens.navy,
        },
      },
    },
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          h1: "h1",
          h2: "h2",
          h3: "h3",
          h4: "h4",
          h5: "h5",
          h6: "h6",
          subtitle1: "p",
          subtitle2: "p",
          body1: "p",
          body2: "p",
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: paletteTokens.paper,
          color: paletteTokens.navy,
          border: "none",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 2,
          paddingInline: 22,
          paddingBlock: 11,
          fontSize: "1rem",
          fontWeight: 600,
          transition:
            "background-color 180ms ease, color 180ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1)",
          "@media (prefers-reduced-motion: no-preference)": {
            "&:active": {
              transform: "scale(0.98)",
            },
          },
        },
        sizeSmall: {
          paddingInline: 14,
          paddingBlock: 7,
          fontSize: "0.875rem",
        },
        sizeLarge: {
          paddingInline: 28,
          paddingBlock: 13,
          fontSize: "1rem",
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            backgroundColor: paletteTokens.navy,
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: paletteTokens.navyLight,
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            border: "none",
            backgroundColor: paletteTokens.tonal,
            color: paletteTokens.navy,
            "&:hover": {
              border: "none",
              backgroundColor: paletteTokens.tonalHover,
            },
          },
        },
      ],
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: "none",
          backgroundColor: paletteTokens.card,
          transition: "background-color 180ms ease",
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: 0,
        },
        outlined: {
          border: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontWeight: 600,
          fontSize: "0.875rem",
          height: "auto",
          minHeight: 30,
          paddingBlock: 3,
          border: "none",
        },
        label: {
          paddingInline: 10,
        },
        outlined: {
          border: "none",
          backgroundColor: paletteTokens.tonal,
          color: paletteTokens.navy,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontSize: "1rem",
          backgroundColor: paletteTokens.card,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: paletteTokens.hairline,
            "& legend": {
              fontSize: "0.875rem",
            },
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: paletteTokens.navyLight,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: paletteTokens.navy,
            borderWidth: 2,
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          marginInline: 0,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "1rem",
          "&.MuiInputLabel-shrink": {
            fontSize: "0.875rem",
            transform: "translate(14px, -10px) scale(1)",
            backgroundColor: paletteTokens.card,
            paddingInline: 4,
            marginInline: -4,
          },
        },
      },
    },
    MuiAccordion: {
      defaultProps: {
        disableGutters: true,
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: "0px !important",
          border: "none",
          backgroundColor: paletteTokens.paper,
          marginBottom: 12,
          "&::before": {
            display: "none",
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          paddingInline: 24,
          paddingBlock: 8,
          minHeight: 60,
        },
        content: {
          marginBlock: 14,
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          paddingInline: 24,
          paddingTop: 0,
          paddingBottom: 24,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          border: "none",
          alignItems: "flex-start",
          fontSize: "1rem",
        },
      },
      variants: [
        {
          props: { variant: "standard", severity: "warning" },
          style: {
            backgroundColor: paletteTokens.warningBg,
            color: "#5C3408",
            "& .MuiAlert-icon": {
              color: paletteTokens.goldDark,
            },
          },
        },
        {
          props: { variant: "standard", severity: "info" },
          style: {
            backgroundColor: paletteTokens.tonal,
            color: paletteTokens.navy,
            "& .MuiAlert-icon": {
              color: paletteTokens.navyLight,
            },
          },
        },
        {
          props: { variant: "standard", severity: "success" },
          style: {
            backgroundColor: paletteTokens.successBg,
            color: "#114731",
            "& .MuiAlert-icon": {
              color: paletteTokens.successMain,
            },
          },
        },
      ],
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 2,
          border: "none",
          boxShadow: "0 24px 60px rgba(7, 26, 39, 0.24)",
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          backgroundColor: paletteTokens.navy,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontSize: "1rem",
          fontWeight: 600,
          minHeight: 48,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: paletteTokens.hairline,
          verticalAlign: "top",
          fontSize: "1rem",
        },
        head: {
          backgroundColor: paletteTokens.tonal,
          fontWeight: 700,
          color: paletteTokens.navy,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          borderRadius: 2,
          backgroundColor: paletteTokens.navy,
          fontSize: "0.875rem",
          padding: "8px 12px",
        },
      },
    },
  },
});

export default theme;
