"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import type { LabSummary } from "@/lib/labs";
import {
  recommendLabsForStudent,
  toggleShortlistLab,
  readStudentWorkspace,
  WORKSPACE_UPDATED_EVENT,
  type LabFitAnswers,
  type QuizGoal,
  type QuizTrack,
  type QuizWorkstyle,
} from "@/lib/student-workspace";
import { RecruitmentBadge } from "@/components/LabBadges";
import { paletteTokens } from "@/theme/theme";
import { useEffect } from "react";

const TRACK_OPTIONS: { value: QuizTrack; label: string }[] = [
  { value: "software-ai", label: "AI, Dữ liệu & An toàn TT" },
  { value: "hardware-iot", label: "Nhúng, IoT, Vi mạch & Robot" },
  { value: "mechanical-materials", label: "Cơ khí, Vật liệu & Tự động hóa" },
  { value: "bio-energy", label: "Y sinh, Thực phẩm & Năng lượng" },
  { value: "math-econ", label: "Toán, Vật lý & Kinh tế" },
];

const WORKSTYLE_OPTIONS: { value: QuizWorkstyle; label: string }[] = [
  { value: "software", label: "Thích code, mô phỏng, AI" },
  { value: "hardware", label: "Thích mạch, cảm biến, robot" },
  { value: "research", label: "Thích thí nghiệm, phân tích sâu" },
];

const GOAL_OPTIONS: { value: QuizGoal; label: string }[] = [
  { value: "open-now", label: "Ưu tiên lab đang mở tuyển" },
  { value: "verified-contact", label: "Ưu tiên lab có sẵn email chính thức" },
  { value: "explore-all", label: "Xem rộng mọi lựa chọn hợp gu" },
];

export default function LabFitQuiz({ labs }: { labs: LabSummary[] }) {
  const [answers, setAnswers] = useState<LabFitAnswers>({
    track: "software-ai",
    workstyle: "software",
    goal: "open-now",
  });
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      setSavedSlugs(readStudentWorkspace().shortlist.map((item) => item.slug));
    };
    sync();
    window.addEventListener(WORKSPACE_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(WORKSPACE_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const recommendations = useMemo(
    () => recommendLabsForStudent(labs, answers, 3),
    [labs, answers],
  );

  const compareHref = `/compare?labs=${recommendations.map((item) => item.lab.slug).join(",")}`;

  return (
    <Box
      component="section"
      id="goi-y-lab"
      aria-labelledby="quiz-title"
      sx={{ py: { xs: 4, md: 6 }, scrollMarginTop: 84 }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            p: { xs: 3, md: 4.5 },
            bgcolor: paletteTokens.tonal,
            borderRadius: "24px",
            border: `1px solid ${paletteTokens.hairline}`,
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", md: "flex-end" }, mb: 3.5 }}
          >
            <Box>
              <Chip
                icon={<AutoAwesomeRoundedIcon fontSize="small" />}
                label="Gợi ý nhanh trong 15 giây"
                size="small"
                sx={{
                  mb: 1.5,
                  bgcolor: paletteTokens.goldContainer,
                  color: paletteTokens.goldDark,
                  "& .MuiChip-icon": { color: paletteTokens.goldDark },
                }}
              />
              <Typography id="quiz-title" variant="h2" sx={{ color: paletteTokens.navy }}>
                Chưa biết chọn lab nào? Lọc nhanh theo gu
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: "56ch" }}>
                Chọn 3 tiêu chí dưới đây để nhận Top 3 phòng lab Bách khoa khớp nhất và đưa thẳng
                vào bảng so sánh.
              </Typography>
            </Box>

            {recommendations.length >= 2 && (
              <Button
                component={Link}
                href={compareHref}
                variant="contained"
                color="primary"
                startIcon={<CompareArrowsRoundedIcon />}
                sx={{ flexShrink: 0 }}
              >
                So sánh 3 lab gợi ý
              </Button>
            )}
          </Stack>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography variant="caption" sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1.25 }}>
                1. Hướng chuyên môn bạn muốn theo
              </Typography>
              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                {TRACK_OPTIONS.map((opt) => {
                  const active = answers.track === opt.value;
                  return (
                    <Chip
                      key={opt.value}
                      label={opt.label}
                      clickable
                      aria-pressed={active}
                      onClick={() => setAnswers((prev) => ({ ...prev, track: opt.value }))}
                      sx={{
                        bgcolor: active ? paletteTokens.navy : paletteTokens.card,
                        color: active ? "#FFFFFF" : paletteTokens.navy,
                        border: `1px solid ${active ? paletteTokens.navy : paletteTokens.hairline}`,
                        "&:hover": {
                          bgcolor: active ? paletteTokens.navyLight : paletteTokens.paper,
                        },
                      }}
                    />
                  );
                })}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
              <Typography variant="caption" sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1.25 }}>
                2. Phong cách làm việc
              </Typography>
              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                {WORKSTYLE_OPTIONS.map((opt) => {
                  const active = answers.workstyle === opt.value;
                  return (
                    <Chip
                      key={opt.value}
                      label={opt.label}
                      clickable
                      aria-pressed={active}
                      onClick={() => setAnswers((prev) => ({ ...prev, workstyle: opt.value }))}
                      sx={{
                        bgcolor: active ? paletteTokens.navy : paletteTokens.card,
                        color: active ? "#FFFFFF" : paletteTokens.navy,
                        border: `1px solid ${active ? paletteTokens.navy : paletteTokens.hairline}`,
                        "&:hover": {
                          bgcolor: active ? paletteTokens.navyLight : paletteTokens.paper,
                        },
                      }}
                    />
                  );
                })}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
              <Typography variant="caption" sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1.25 }}>
                3. Ưu tiên hiện tại
              </Typography>
              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                {GOAL_OPTIONS.map((opt) => {
                  const active = answers.goal === opt.value;
                  return (
                    <Chip
                      key={opt.value}
                      label={opt.label}
                      clickable
                      aria-pressed={active}
                      onClick={() => setAnswers((prev) => ({ ...prev, goal: opt.value }))}
                      sx={{
                        bgcolor: active ? paletteTokens.goldDark : paletteTokens.card,
                        color: active ? "#FFFFFF" : paletteTokens.navy,
                        border: `1px solid ${active ? paletteTokens.goldDark : paletteTokens.hairline}`,
                        "&:hover": {
                          bgcolor: active ? "#962D20" : paletteTokens.goldContainer,
                        },
                      }}
                    />
                  );
                })}
              </Stack>
            </Grid>
          </Grid>

          <Grid container spacing={2.5}>
            {recommendations.map((item) => {
              const isSaved = savedSlugs.includes(item.lab.slug);
              return (
                <Grid key={item.lab.slug} size={{ xs: 12, md: 4 }}>
                  <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                    <CardContent sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <Stack direction="row" spacing={1} sx={{ justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                        <Chip
                          size="small"
                          label={`Khớp ${item.matchPercent}%`}
                          className="hlf-tabular"
                          sx={{
                            bgcolor: paletteTokens.goldContainer,
                            color: paletteTokens.goldDark,
                            fontWeight: 700,
                          }}
                        />
                        <RecruitmentBadge status={item.lab.recruitmentStatus} />
                      </Stack>

                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                        {item.lab.faculty}
                      </Typography>
                      <Typography component="h3" variant="h3" sx={{ mt: 0.5, color: paletteTokens.navy }}>
                        <Link href={`/labs/${item.lab.slug}`}>{item.lab.name}</Link>
                      </Typography>

                      <Stack component="ul" spacing={0.5} sx={{ mt: 1.5, mb: 0, pl: 2.25, color: paletteTokens.textSecondary }}>
                        {item.reasons.map((reason) => (
                          <Typography key={reason} component="li" variant="caption" sx={{ color: paletteTokens.navy }}>
                            {reason}
                          </Typography>
                        ))}
                      </Stack>
                    </CardContent>

                    <CardActions sx={{ px: 3, pb: 2.5, pt: 0, justifyContent: "space-between" }}>
                      <Button
                        size="small"
                        variant="text"
                        startIcon={isSaved ? <BookmarkRoundedIcon fontSize="small" /> : <BookmarkBorderRoundedIcon fontSize="small" />}
                        onClick={() => toggleShortlistLab(item.lab)}
                        sx={{ color: isSaved ? paletteTokens.goldDark : paletteTokens.textSecondary }}
                      >
                        {isSaved ? "Đã lưu" : "Lưu lab"}
                      </Button>

                      <Button
                        component={Link}
                        href={`/labs/${item.lab.slug}`}
                        size="small"
                        variant="outlined"
                        color="primary"
                      >
                        Xem hồ sơ
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
