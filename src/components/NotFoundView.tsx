"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { paletteTokens } from "@/theme/theme";

export default function NotFoundView() {
  return (
    <Box component="main" id="main-content" sx={{ py: { xs: 8, md: 14 } }}>
      <Container maxWidth="md">
        <Box
          sx={{
            p: { xs: 3.5, sm: 6 },
            bgcolor: paletteTokens.card,
            borderRadius: "20px",
            border: `1px solid ${paletteTokens.hairline}`,
          }}
        >
          <Typography variant="h1" sx={{ fontSize: { xs: "2.25rem", sm: "3rem" }, maxWidth: "18ch" }}>
            Không tìm thấy hồ sơ phòng lab
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5, maxWidth: "54ch" }}>
            Đường dẫn đã thay đổi hoặc mã phòng lab không có trong danh bạ HUST. Quay lại danh sách
            36 phòng lab hoặc mở bảng so sánh.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
            <Button component={Link} href="/#danh-ba-lab" variant="contained" color="primary" size="large">
              Về danh bạ lab
            </Button>
            <Button component={Link} href="/compare" variant="outlined" color="primary" size="large">
              Mở bảng so sánh
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
