"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import Brand from "@/components/Brand";
import ShortlistDrawer from "@/components/ShortlistDrawer";
import { readStudentWorkspace, WORKSPACE_UPDATED_EVENT } from "@/lib/student-workspace";
import { paletteTokens } from "@/theme/theme";

const NAV_LINKS = [
  { href: "/#goi-y-lab", label: "Gợi ý" },
  { href: "/#danh-ba-lab", label: "Danh bạ" },
  { href: "/compare", label: "So sánh" },
  { href: "/#faq", label: "Hỏi đáp" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    const syncWorkspace = () => {
      const ws = readStudentWorkspace();
      setSavedCount(ws.shortlist.length + ws.savedCodes.length);
    };
    syncWorkspace();
    window.addEventListener(WORKSPACE_UPDATED_EVENT, syncWorkspace);
    window.addEventListener("storage", syncWorkspace);
    return () => {
      window.removeEventListener(WORKSPACE_UPDATED_EVENT, syncWorkspace);
      window.removeEventListener("storage", syncWorkspace);
    };
  }, []);

  return (
    <>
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
              spacing={{ xs: 1.5, sm: 3 }}
              sx={{ alignItems: "center" }}
            >
              {NAV_LINKS.map((item) => {
                const isCompareActive = item.href === "/compare" && pathname === "/compare";
                const isFaqActive = item.href === "/#faq" && pathname === "/" && activeHash === "#faq";
                const isQuizActive = item.href === "/#goi-y-lab" && pathname === "/" && activeHash === "#goi-y-lab";
                const isCatalogActive =
                  item.href === "/#danh-ba-lab" &&
                  pathname === "/" &&
                  activeHash !== "#faq" &&
                  activeHash !== "#goi-y-lab";
                const isActive = isCompareActive || isFaqActive || isQuizActive || isCatalogActive;

                return (
                  <Box
                    key={item.href}
                    component={Link}
                    href={item.href}
                    aria-current={isCompareActive ? "page" : undefined}
                    onClick={() => {
                      if (item.href === "/#faq") setActiveHash("#faq");
                      else if (item.href === "/#goi-y-lab") setActiveHash("#goi-y-lab");
                      else if (item.href === "/#danh-ba-lab") setActiveHash("#danh-ba-lab");
                    }}
                    sx={{
                      display: { xs: item.href === "/#faq" ? "none" : "inline-block", sm: "inline-block" },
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

              <Button
                size="small"
                variant="outlined"
                color="primary"
                onClick={() => setDrawerOpen(true)}
                startIcon={
                  savedCount > 0 ? (
                    <BookmarkRoundedIcon fontSize="small" sx={{ color: paletteTokens.goldDark }} />
                  ) : (
                    <BookmarkBorderRoundedIcon fontSize="small" />
                  )
                }
                sx={{ flexShrink: 0 }}
              >
                {savedCount > 0 ? `Nhật ký (${savedCount})` : "Nhật ký"}
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <ShortlistDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
