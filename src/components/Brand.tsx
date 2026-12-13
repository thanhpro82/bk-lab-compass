"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import { paletteTokens } from "@/theme/theme";

export default function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Box
      component={Link}
      href="/"
      aria-label="labhust, về trang chủ"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1.25,
        textDecoration: "none",
        color: inverted ? "#FFFFFF" : paletteTokens.navy,
        flexShrink: 0,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          width: 38,
          height: 38,
          borderRadius: "12px",
          display: "grid",
          placeItems: "center",
          bgcolor: inverted ? paletteTokens.gold : paletteTokens.navy,
          color: inverted ? paletteTokens.navy : "#FFFFFF",
        }}
      >
        <ScienceRoundedIcon fontSize="small" />
      </Box>
      <Typography
        component="span"
        sx={{
          fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), sans-serif',
          fontSize: "1.2rem",
          fontWeight: 500,
          letterSpacing: "-0.04em",
          lineHeight: 1,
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
