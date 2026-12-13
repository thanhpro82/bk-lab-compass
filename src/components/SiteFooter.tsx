"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import Brand from "@/components/Brand";
import { paletteTokens } from "@/theme/theme";

export default function SiteFooter({
  labCount = 0,
  illustrativeDisclaimer,
  privacyNote,
}: {
  labCount?: number;
  illustrativeDisclaimer: string;
  privacyNote: string;
}) {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: paletteTokens.card,
        borderTop: `1px solid ${paletteTokens.hairline}`,
        mt: 8,
        py: { xs: 5, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={3}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", md: "center" },
          }}
        >
          <Box sx={{ maxWidth: 460 }}>
            <Brand />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              Cổng tra cứu hồ sơ phòng lab HUST theo định dạng thống nhất, hỗ trợ so sánh trung lập
              và đặt câu hỏi ẩn danh trước khi ứng tuyển.
            </Typography>
          </Box>

          <Stack
            component="nav"
            aria-label="Liên kết chân trang"
            direction="row"
            useFlexGap
            spacing={1}
            sx={{ flexWrap: "wrap" }}
          >
            <Button component={Link} href="/#danh-ba-lab" size="small" color="primary">
              {labCount > 0 ? `Danh bạ ${labCount} lab` : "Danh bạ lab"}
            </Button>
            <Button component={Link} href="/compare" size="small" color="primary">
              So sánh lab
            </Button>
            <Button component={Link} href="/#quy-trinh" size="small" color="primary">
              Quy trình 3 bước
            </Button>
            <Button component={Link} href="/#faq" size="small" color="primary">
              Câu hỏi thường gặp
            </Button>
          </Stack>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Stack spacing={1.25}>
          <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.65 }}>
            {illustrativeDisclaimer}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
            <ShieldOutlinedIcon
              sx={{ fontSize: 16, color: paletteTokens.successMain, mt: "2px", flexShrink: 0 }}
            />
            <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.65 }}>
              {privacyNote}
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
