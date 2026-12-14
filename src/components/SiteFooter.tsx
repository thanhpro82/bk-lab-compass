"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Brand from "@/components/Brand";
import { paletteTokens } from "@/theme/theme";

export default function SiteFooter({
  illustrativeDisclaimer,
  privacyNote,
}: {
  illustrativeDisclaimer: string;
  privacyNote: string;
}) {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: paletteTokens.navy,
        color: "#FFFFFF",
        mt: 0,
        pt: { xs: 7, md: 10 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: "flex-end" }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant="h2"
              sx={{
                color: "#FFFFFF",
                maxWidth: "18ch",
              }}
            >
              So sánh tối đa 3 phòng lab
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mt: 2,
                color: "rgba(255,255,255,0.84)",
                maxWidth: "52ch",
              }}
            >
              Đặt 2 đến 3 phòng thí nghiệm cạnh nhau để đối chiếu nhiệm vụ đầu vào, nhịp sinh hoạt
              và tình hình tuyển thành viên.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 3.5, alignItems: { xs: "flex-start", sm: "center" } }}>
              <Button
                component={Link}
                href="/compare"
                variant="contained"
                size="large"
                sx={{
                  bgcolor: paletteTokens.gold,
                  color: paletteTokens.navy,
                  "&:hover": { bgcolor: paletteTokens.goldHover },
                }}
              >
                Mở bảng so sánh
              </Button>
              <Box
                component={Link}
                href="/#danh-ba-lab"
                sx={{
                  color: "#FFFFFF",
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: "underline",
                  textUnderlineOffset: "5px",
                  py: 1,
                }}
              >
                Xem lại danh bạ
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Stack
              component="nav"
              aria-label="Chân trang"
              spacing={1.25}
              sx={{ alignItems: { xs: "flex-start", md: "flex-end" } }}
            >
              <Box component={Link} href="/#danh-ba-lab" sx={{ color: "rgba(255,255,255,0.9)", "&:hover": { textDecoration: "underline" } }}>
                Danh bạ phòng lab
              </Box>
              <Box component={Link} href="/compare" sx={{ color: "rgba(255,255,255,0.9)", "&:hover": { textDecoration: "underline" } }}>
                Bảng so sánh
              </Box>
              <Box component={Link} href="/#quy-trinh" sx={{ color: "rgba(255,255,255,0.9)", "&:hover": { textDecoration: "underline" } }}>
                Cách dùng danh bạ
              </Box>
              <Box component={Link} href="/#faq" sx={{ color: "rgba(255,255,255,0.9)", "&:hover": { textDecoration: "underline" } }}>
                Câu hỏi thường gặp
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ mt: { xs: 6, md: 9 }, alignItems: "flex-end" }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Brand inverted size="large" />
            <Typography variant="caption" sx={{ display: "block", mt: 1.5, color: "rgba(255,255,255,0.78)" }}>
              Đại học Bách khoa Hà Nội
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={1.5}>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.82)", maxWidth: "68ch" }}>
                {illustrativeDisclaimer}
              </Typography>
              <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.82)", maxWidth: "68ch" }}>
                {privacyNote}
              </Typography>
              <Typography variant="caption" sx={{ color: "rgba(255,253,249,0.72)", maxWidth: "68ch" }}>
                BK Compass — Thiết kế lại giao diện biên tập nghiên cứu phục vụ sinh viên ĐHBK Hà Nội.
              </Typography>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
