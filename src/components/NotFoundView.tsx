"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import JourneyStepper from "@/components/JourneyStepper";
import { paletteTokens } from "@/theme/theme";

export default function NotFoundView() {
  return (
    <Box component="main">
      <JourneyStepper activeStep={0} />
      <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 3.5, sm: 5 },
            borderRadius: 6,
            textAlign: "center",
            bgcolor: paletteTokens.card,
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 60,
              height: 60,
              mx: "auto",
              mb: 2,
              borderRadius: "18px",
              display: "grid",
              placeItems: "center",
              bgcolor: paletteTokens.tonal,
              color: paletteTokens.navy,
            }}
          >
            <SearchOffRoundedIcon fontSize="large" />
          </Box>
          <Chip
            size="small"
            label="Lỗi 404 · Không tìm thấy trang"
            sx={{ bgcolor: paletteTokens.goldContainer, color: paletteTokens.goldDark, mb: 2 }}
          />
          <Typography variant="h3" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" } }} gutterBottom>
            Hồ sơ này chưa có trong danh bạ.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
            Đường dẫn có thể đã đổi hoặc mã phòng lab không tồn tại. Bạn có thể quay về danh bạ 24 phòng lab hoặc mở bảng so sánh.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ justifyContent: "center" }}
          >
            <Button
              component={Link}
              href="/#danh-ba-lab"
              variant="contained"
              color="primary"
              endIcon={<ArrowForwardRoundedIcon />}
            >
              Về danh bạ 24 lab
            </Button>
            <Button
              component={Link}
              href="/compare"
              variant="outlined"
              color="primary"
              startIcon={<CompareArrowsRoundedIcon />}
            >
              So sánh lab
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
