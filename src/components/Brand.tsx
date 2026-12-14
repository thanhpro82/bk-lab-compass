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
          width: size === "large" ? 14 : 10,
          height: size === "large" ? 14 : 10,
          borderRadius: "999px",
          bgcolor: inverted ? paletteTokens.gold : paletteTokens.goldDark,
          flexShrink: 0,
        }}
      />
      <Typography
        component="span"
        sx={{
          fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), sans-serif',
          fontSize: size === "large" ? { xs: "2.25rem", md: "3.5rem" } : "1.25rem",
          fontWeight: 500,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: inverted ? "#FFFFFF" : paletteTokens.navy,
        }}
      >
        bk
        <Box component="span" sx={{ fontWeight: 800 }}>
          compass
        </Box>
      </Typography>
    </Box>
  );
}
