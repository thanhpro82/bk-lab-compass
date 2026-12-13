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
      aria-label="labhust, về trang chủ"
      sx={{
        display: "inline-flex",
        alignItems: "baseline",
        textDecoration: "none",
        color: inverted ? "#FFFFFF" : paletteTokens.navy,
        flexShrink: 0,
      }}
    >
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
        lab
        <Box component="span" sx={{ fontWeight: 800 }}>
          hust
        </Box>
      </Typography>
    </Box>
  );
}
