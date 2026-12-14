"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { paletteTokens } from "@/theme/theme";

export default function Brand({
  inverted = false,
  size = "default",
}: {
  inverted?: boolean;
  size?: "default" | "large";
}) {
  return (
    <Box
      component={Link}
      href="/"
      aria-label="BK Lab Compass, về trang chủ"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        textDecoration: "none",
        color: inverted ? "#FFFFFF" : paletteTokens.navy,
        flexShrink: 0,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: size === "large" ? 20 : 14,
          height: size === "large" ? 20 : 14,
          borderRadius: "4px",
          bgcolor: inverted ? paletteTokens.gold : paletteTokens.goldDark,
          transform: "rotate(45deg)",
          flexShrink: 0,
        }}
      />
      <Typography
        component="span"
        sx={{
          fontFamily: 'var(--font-serif, "Source Serif 4"), Georgia, serif',
          fontSize: size === "large" ? { xs: "2.1rem", md: "3.1rem" } : "1.35rem",
          fontWeight: 700,
          letterSpacing: "-0.025em",
          lineHeight: 1,
          color: inverted ? "#FFFDF9" : paletteTokens.navy,
        }}
      >
        BK{" "}
        <Box
          component="span"
          sx={{
            fontWeight: 400,
            color: inverted ? paletteTokens.gold : paletteTokens.goldDark,
          }}
        >
          Compass
        </Box>
      </Typography>
    </Box>
  );
}
