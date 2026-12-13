"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Brand from "@/components/Brand";
import { paletteTokens } from "@/theme/theme";

const NAV_LINKS = [
  { href: "/#danh-ba-lab", label: "Danh bạ" },
  { href: "/compare", label: "So sánh" },
  { href: "/#faq", label: "Hỏi đáp" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: { xs: 64, sm: 76 },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Brand />

          <Stack
            component="nav"
            aria-label="Chính"
            direction="row"
            spacing={{ xs: 2, sm: 3.5 }}
            sx={{ alignItems: "center" }}
          >
            {NAV_LINKS.map((item) => {
              const isCompareActive = item.href === "/compare" && pathname === "/compare";
              const isFaqActive = item.href === "/#faq" && pathname === "/" && activeHash === "#faq";
              const isCatalogActive =
                item.href === "/#danh-ba-lab" && pathname === "/" && activeHash !== "#faq";
              const isActive = isCompareActive || isFaqActive || isCatalogActive;

              return (
                <Box
                  key={item.href}
                  component={Link}
                  href={item.href}
                  aria-current={isCompareActive ? "page" : undefined}
                  onClick={() => {
                    if (item.href === "/#faq") setActiveHash("#faq");
                    else if (item.href === "/#danh-ba-lab") setActiveHash("#danh-ba-lab");
                  }}
                  sx={{
                    fontSize: "1rem",
                    fontWeight: isActive ? 700 : 500,
                    color: paletteTokens.navy,
                    py: 1,
                    textDecoration: "underline",
                    textDecorationColor: isActive ? paletteTokens.goldDark : "transparent",
                    textDecorationThickness: "2px",
                    textUnderlineOffset: "6px",
                    transition: "text-decoration-color 180ms ease, color 180ms ease",
                    "&:hover": {
                      textDecorationColor: paletteTokens.navy,
                    },
                  }}
                >
                  {item.label}
                </Box>
              );
            })}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
