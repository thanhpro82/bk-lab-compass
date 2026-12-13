"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import Brand from "@/components/Brand";
import { paletteTokens } from "@/theme/theme";

export default function SiteHeader({ labCount = 0 }: { labCount?: number }) {
  const pathname = usePathname();
  const isCompare = pathname === "/compare";
  const isHome = pathname === "/";

  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: { xs: 64, sm: 72 },
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Brand />

          <Stack
            component="nav"
            aria-label="Điều hướng chính"
            direction="row"
            spacing={{ xs: 0.5, sm: 1 }}
            sx={{ alignItems: "center" }}
          >
            <Button
              component={Link}
              href="/#danh-ba-lab"
              size="small"
              startIcon={<ExploreRoundedIcon fontSize="small" />}
              sx={{
                color: isHome ? paletteTokens.navy : paletteTokens.textSecondary,
                bgcolor: isHome ? paletteTokens.tonal : "transparent",
                px: { xs: 1.25, sm: 2 },
                "&:hover": {
                  bgcolor: paletteTokens.tonal,
                  color: paletteTokens.navy,
                },
              }}
            >
              Khám phá lab
            </Button>

            <Button
              component={Link}
              href="/compare"
              size="small"
              startIcon={<CompareArrowsRoundedIcon fontSize="small" />}
              sx={{
                color: isCompare ? "#FFFFFF" : paletteTokens.textSecondary,
                bgcolor: isCompare ? paletteTokens.navy : "transparent",
                px: { xs: 1.25, sm: 2 },
                "&:hover": {
                  bgcolor: isCompare ? paletteTokens.navyLight : paletteTokens.tonal,
                  color: isCompare ? "#FFFFFF" : paletteTokens.navy,
                },
              }}
            >
              So sánh
            </Button>

            <Button
              component={Link}
              href="/#faq"
              size="small"
              startIcon={<HelpOutlineRoundedIcon fontSize="small" />}
              sx={{
                display: { xs: "none", md: "inline-flex" },
                color: paletteTokens.textSecondary,
                "&:hover": {
                  bgcolor: paletteTokens.tonal,
                  color: paletteTokens.navy,
                },
              }}
            >
              Hỏi đáp chung
            </Button>

            <Chip
              label={labCount > 0 ? `${labCount} Lab HUST` : "Lab HUST"}
              size="small"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                bgcolor: paletteTokens.goldContainer,
                color: paletteTokens.goldDark,
                border: `1px solid ${paletteTokens.gold}`,
                fontWeight: 700,
              }}
            />
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
