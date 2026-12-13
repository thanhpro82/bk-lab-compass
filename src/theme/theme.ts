"use client";

import { createTheme, alpha } from "@mui/material/styles";

export const paletteTokens = {
  navy: "#0B2537",
  navyLight: "#214358",
  navyDark: "#061824",
  goldDark: "#854D0E",
  gold: "#E7BB7C",
  goldContainer: "#FFF7E6",
  paper: "#F5F5F1",
  card: "#FFFFFF",
  tonal: "#EAF0F4",
  tonalHover: "#DCE6EE",
  hairline: "#D3DADD",
  textSecondary: "#52616B",
  successMain: "#1B6B4A",
  successBg: "#E6F4EE",
  warningMain: "#854D0E",
  warningBg: "#FFF4E0",
  infoMain: "#1A5276",
  infoBg: "#E8F1F8",
} as const;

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
    borderRadius: 4,
  },
  typography: {
    fontFamily: 'var(--font-inter, "Inter"), -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif',
      fontWeight: 800,
      letterSpacing: "-0.025em",
      lineHeight: 1.15,
    },
    h2: {
      fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.02em",
      lineHeight: 1.2,
    },
    h3: {
      fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.015em",
      lineHeight: 1.25,
    },
    h4: {
      fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif',
      fontWeight: 700,
      letterSpacing: "-0.01em",
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif',
      fontWeight: 700,
      lineHeight: 1.35,
    },
    h6: {
      fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), "Inter", sans-serif',
      fontWeight: 700,
      lineHeight: 1.35,
    },
    subtitle1: {
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      lineHeight: 1.68,
    },
    body2: {
      lineHeight: 1.6,
    },
    button: {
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
          overflowX: "hidden",
        },
        "::selection": {
          backgroundColor: paletteTokens.gold,
          color: paletteTokens.navy,
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundColor: alpha(paletteTokens.card, 0.94),
          backdropFilter: "blur(10px)",
          color: paletteTokens.navy,
          borderBottom: `1px solid ${paletteTokens.hairline}`,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 20,
          paddingBlock: 9,
          fontWeight: 600,
          transition: "background-color 0.18s ease, border-color 0.18s ease, transform 0.12s ease",
        },
        sizeSmall: {
          paddingInline: 14,
          paddingBlock: 6,
          fontSize: "0.8125rem",
        },
        sizeLarge: {
          paddingInline: 26,
          paddingBlock: 12,
          fontSize: "0.95rem",
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            backgroundColor: paletteTokens.navy,
            "&:hover": {
              backgroundColor: paletteTokens.navyLight,
            },
          },
        },
        {
          props: { variant: "outlined", color: "primary" },
          style: {
            borderColor: paletteTokens.hairline,
            color: paletteTokens.navy,
            "&:hover": {
              borderColor: paletteTokens.navy,
              backgroundColor: paletteTokens.tonal,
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
          borderRadius: 20,
          border: `1px solid ${paletteTokens.hairline}`,
          backgroundColor: paletteTokens.card,
          transition: "border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease",
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        rounded: {
          borderRadius: 16,
        },
        outlined: {
          borderColor: paletteTokens.hairline,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
          fontSize: "0.8125rem",
        },
        outlined: {
          borderColor: paletteTokens.hairline,
          backgroundColor: paletteTokens.card,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backgroundColor: paletteTokens.card,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: paletteTokens.hairline,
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
    MuiAccordion: {
      defaultProps: {
        disableGutters: true,
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: "16px !important",
          border: `1px solid ${paletteTokens.hairline}`,
          backgroundColor: paletteTokens.card,
          marginBottom: 10,
          "&::before": {
            display: "none",
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          paddingInline: 20,
          paddingBlock: 6,
          minHeight: 56,
        },
        content: {
          marginBlock: 12,
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          paddingInline: 20,
          paddingTop: 0,
          paddingBottom: 20,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          alignItems: "flex-start",
        },
      },
      variants: [
        {
          props: { variant: "standard", severity: "warning" },
          style: {
            backgroundColor: paletteTokens.warningBg,
            color: "#5C3408",
            border: `1px solid ${alpha(paletteTokens.goldDark, 0.28)}`,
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
            border: `1px solid ${paletteTokens.hairline}`,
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
            border: `1px solid ${alpha(paletteTokens.successMain, 0.28)}`,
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
          borderRadius: 24,
          border: `1px solid ${paletteTokens.hairline}`,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          height: 3,
          borderRadius: 3,
          backgroundColor: paletteTokens.navy,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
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
          borderRadius: 10,
          backgroundColor: paletteTokens.navy,
          fontSize: "0.78rem",
          padding: "8px 12px",
        },
      },
    },
  },
});

export default theme;
