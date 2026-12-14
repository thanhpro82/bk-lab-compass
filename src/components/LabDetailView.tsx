"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Snackbar from "@mui/material/Snackbar";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import {
  readStudentWorkspace,
  toggleShortlistLab,
  WORKSPACE_UPDATED_EVENT,
} from "@/lib/student-workspace";
import JourneyStepper from "@/components/JourneyStepper";
import LabQaSection from "@/components/LabQaSection";
import EmailTemplateComposer from "@/components/EmailTemplateComposer";
import { formatDateVi, RecruitmentBadge, VerificationBadge } from "@/components/LabBadges";
import { buildEmailTemplates, type AnonymousQuestionRecord, type Lab } from "@/lib/labs";
import { useCachedLab } from "@/lib/use-cached-data";
import { paletteTokens } from "@/theme/theme";

export default function LabDetailView({
  lab: initialLab,
  initialQuestions,
}: {
  lab: Lab;
  initialQuestions: AnonymousQuestionRecord[];
}) {
  const {
    data: lab,
    isRefreshing,
    refresh,
  } = useCachedLab(initialLab.slug, initialLab);
  const [refreshNotice, setRefreshNotice] = useState<{
    message: string;
    severity: "info" | "warning";
  } | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsSaved(readStudentWorkspace().shortlist.some((item) => item.slug === lab.slug));
    };
    sync();
    window.addEventListener(WORKSPACE_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(WORKSPACE_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [lab.slug]);

  const emailTemplates = useMemo(() => buildEmailTemplates(lab), [lab]);

  async function handleRefresh() {
    try {
      await refresh();
      setRefreshNotice({
        message: "Đã cập nhật hồ sơ phòng lab mới nhất.",
        severity: "info",
      });
    } catch {
      setRefreshNotice({
        message: "Không thể tải lại hồ sơ lúc này. Đang giữ dữ liệu hiện có.",
        severity: "warning",
      });
    }
  }

  return (
    <Box component="main" id="main-content">
      <JourneyStepper activeStep={1} />

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 4.5 }, pb: { xs: 8, md: 12 } }}>
        <Button
          component={Link}
          href="/#danh-ba-lab"
          size="small"
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          sx={{ mb: 3, px: 0, color: paletteTokens.textSecondary }}
        >
          Quay lại danh bạ phòng lab
        </Button>

        <Grid container spacing={{ xs: 4, md: 5 }} sx={{ alignItems: "flex-start" }}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Box
              sx={{
                p: { xs: 3, sm: 4.5 },
                bgcolor: paletteTokens.card,
                borderRadius: "20px",
                border: `1px solid ${paletteTokens.hairline}`,
              }}
            >
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                sx={{ flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}
              >
                <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                  <Chip
                    size="small"
                    label={lab.category}
                    sx={{ bgcolor: paletteTokens.tonal, color: paletteTokens.navy }}
                  />
                  <VerificationBadge
                    status={lab.verificationStatus}
                    unverifiedFields={lab.unverifiedFields}
                  />
                  <RecruitmentBadge status={lab.recruitmentStatus} />
                </Stack>

                <Tooltip title="Cập nhật hồ sơ mới nhất" arrow>
                  <IconButton
                    size="small"
                    aria-label="Làm mới hồ sơ phòng lab"
                    onClick={() => void handleRefresh()}
                    disabled={isRefreshing}
                    sx={{
                      bgcolor: paletteTokens.paper,
                      border: `1px solid ${paletteTokens.hairline}`,
                    }}
                  >
                    {isRefreshing ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <RefreshRoundedIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
              </Stack>

              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: "block" }}>
                {lab.faculty}
              </Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: "2rem", sm: "2.75rem" }, mt: 0.75 }}>
                {lab.name}
              </Typography>

              {(lab.labHead || lab.location) && (
                <Stack spacing={0.75} sx={{ mt: 2.5 }}>
                  {lab.labHead && (
                    <Typography variant="body1" color="text.secondary">
                      Phụ trách:{" "}
                      <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                        {lab.labHead}
                      </Box>
                    </Typography>
                  )}
                  {lab.location && (
                    <Typography variant="body1" color="text.secondary">
                      Địa điểm:{" "}
                      <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                        {lab.location}
                      </Box>
                    </Typography>
                  )}
                </Stack>
              )}

              <Typography variant="body1" sx={{ mt: 3, maxWidth: "62ch", color: paletteTokens.navy }}>
                {lab.summary}
              </Typography>

              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", mt: 3 }}>
                {lab.topics.map((topic) => (
                  <Chip
                    key={topic}
                    label={topic}
                    size="small"
                    sx={{
                      bgcolor: paletteTokens.paper,
                      color: paletteTokens.navy,
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Stack>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 1, sm: 4 }}
                sx={{
                  mt: 3.5,
                  bgcolor: paletteTokens.paper,
                  borderRadius: "14px",
                  p: 2,
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  Nguồn:{" "}
                  {lab.sourceUrl ? (
                    <Box
                      component="a"
                      href={lab.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: paletteTokens.navy,
                        fontWeight: 600,
                        textDecoration: "underline",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      {lab.source}
                      <OpenInNewRoundedIcon sx={{ fontSize: 14 }} />
                    </Box>
                  ) : (
                    <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                      {lab.source}
                    </Box>
                  )}
                </Typography>

                <Typography variant="caption" color="text.secondary" className="hlf-tabular">
                  Cập nhật:{" "}
                  <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                    {formatDateVi(lab.updatedAt)}
                  </Box>
                </Typography>
              </Stack>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ display: { xs: "flex", lg: "none" }, mt: 3 }}
              >
                <Button
                  component={Link}
                  href={`/labs/${lab.slug}/ask`}
                  variant="contained"
                  color="primary"
                >
                  Đặt câu hỏi ẩn danh
                </Button>
                <Button
                  component={Link}
                  href={`/compare?labs=${lab.slug}`}
                  variant="outlined"
                  color="primary"
                >
                  So sánh với lab khác
                </Button>
                <Button
                  component="a"
                  href="#mau-email"
                  variant="text"
                  sx={{ color: paletteTokens.navy }}
                >
                  Mẫu email liên hệ
                </Button>
              </Stack>

              {lab.unverifiedFields.length > 0 && (
                <Alert severity="warning" sx={{ mt: 3 }}>
                  <AlertTitle sx={{ fontWeight: 700 }}>
                    Thông tin chưa có công bố đầy đủ từ phòng lab
                  </AlertTitle>
                  <Typography variant="body1" sx={{ mb: 1.5, color: "#5C3408" }}>
                    Hồ sơ còn thiếu công bố mới nhất ở các mục bên dưới. Bạn có thể hỏi thành viên
                    lab qua mục Hỏi đáp ẩn danh.
                  </Typography>
                  <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                    {lab.unverifiedFields.map((field) => (
                      <Chip
                        key={field}
                        size="small"
                        label={`Chưa xác minh: ${field}`}
                        sx={{
                          bgcolor: paletteTokens.card,
                          color: paletteTokens.warningMain,
                        }}
                      />
                    ))}
                  </Stack>
                </Alert>
              )}
            </Box>

            <Box component="section" aria-labelledby="sample-tasks-title" sx={{ mt: 6 }}>
              <Typography id="sample-tasks-title" variant="h2">
                Ví dụ nhiệm vụ cho sinh viên mới
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 1, mb: 3, maxWidth: "58ch" }}>
                Các đầu việc làm quen trong vài tuần đầu để bạn hình dung công việc thực tế của nhóm.
              </Typography>

              <Grid container spacing={3}>
                {lab.sampleTasks.map((task) => (
                  <Grid key={task.title} size={{ xs: 12, md: 6 }}>
                    <Box
                      sx={{
                        height: "100%",
                        p: 3.5,
                        bgcolor: paletteTokens.card,
                        borderRadius: "20px",
                        border: `1px solid ${paletteTokens.hairline}`,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
                      >
                        <Typography variant="h3" sx={{ color: paletteTokens.navy }}>
                          {task.title}
                        </Typography>
                        <Chip
                          size="small"
                          label={task.duration}
                          className="hlf-tabular"
                          sx={{
                            bgcolor: paletteTokens.tonal,
                            color: paletteTokens.navy,
                            flexShrink: 0,
                          }}
                        />
                      </Stack>

                      <Box sx={{ mt: 2.5 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary }}>
                          Kỹ năng cần dùng
                        </Typography>
                        <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap", mt: 1 }}>
                          {task.skills.map((skill) => (
                            <Chip
                              key={skill}
                              label={skill}
                              size="small"
                              sx={{ bgcolor: paletteTokens.paper, color: paletteTokens.navy, fontWeight: 500 }}
                            />
                          ))}
                        </Stack>
                      </Box>

                      <Box sx={{ mt: "auto", pt: 3 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary }}>
                          Kết quả đầu ra
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 0.75, color: paletteTokens.navy }}>
                          {task.output}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Box component="section" aria-labelledby="story-title" sx={{ mt: 6 }}>
              <Typography id="story-title" variant="h2" sx={{ mb: 2.5 }}>
                Nhịp làm quen và hướng triển khai
              </Typography>

              <Box
                sx={{
                  p: { xs: 3, sm: 4 },
                  bgcolor: paletteTokens.tonal,
                  borderRadius: "20px",
                  border: `1px solid ${paletteTokens.hairline}`,
                }}
              >
                <Typography variant="body1" sx={{ color: paletteTokens.navy, maxWidth: "60ch", lineHeight: 1.72 }}>
                  {lab.story}
                </Typography>
              </Box>
            </Box>

            <Box component="section" aria-labelledby="lab-faq-title" sx={{ mt: 6 }}>
              <Typography id="lab-faq-title" variant="h2" sx={{ mb: 2.5 }}>
                Câu hỏi thường gặp về {lab.name}
              </Typography>
              {lab.faq.map((item) => (
                <Accordion key={item.question} sx={{ bgcolor: paletteTokens.card }}>
                  <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                    <Typography component="span" variant="subtitle1" sx={{ color: paletteTokens.navy }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" sx={{ maxWidth: "60ch", color: paletteTokens.navy }}>
                      {item.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            <LabQaSection
              labSlug={lab.slug}
              labName={lab.name}
              seededQa={lab.verifiedQa}
              initialLiveQuestions={initialQuestions}
            />

            <EmailTemplateComposer
              templates={emailTemplates}
              contactEmail={lab.contactEmail}
              contactChannel={lab.contactChannel}
            />
          </Grid>

          <Grid
            size={{ xs: 12, lg: 4 }}
            sx={{ position: { lg: "sticky" }, top: { lg: 92 } }}
          >
            <Box
              component="aside"
              aria-label="Thông tin nhanh trước khi liên hệ"
              sx={{
                p: 3.5,
                bgcolor: paletteTokens.card,
                borderRadius: "20px",
                border: `1px solid ${paletteTokens.hairline}`,
              }}
            >
              <Typography component="h2" variant="h3" gutterBottom>
                Thông tin trước khi liên hệ
              </Typography>

              <Stack spacing={3} sx={{ mt: 2.5 }}>
                <Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary, display: "block", mb: 0.75 }}>
                    Điều kiện và kiến thức nền
                  </Typography>
                  <Typography variant="body1" sx={{ color: paletteTokens.navy }}>
                    {lab.eligibility}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary, display: "block", mb: 0.75 }}>
                    Nhịp hoạt động
                  </Typography>
                  <Typography variant="body1" sx={{ color: paletteTokens.navy }}>
                    {lab.rhythm}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary, display: "block", mb: 1 }}>
                    Tình hình tuyển thành viên
                  </Typography>
                  <Box sx={{ mb: 1 }}>
                    <RecruitmentBadge status={lab.recruitmentStatus} />
                  </Box>
                  <Typography variant="body1" sx={{ color: paletteTokens.navy }}>
                    {lab.recruitment}
                  </Typography>
                </Box>

                <Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary, display: "block", mb: 0.75 }}>
                    Kênh liên hệ
                  </Typography>
                  <Typography variant="body1" sx={{ color: paletteTokens.navy }}>
                    {lab.contactChannel}
                  </Typography>
                  {lab.location && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.75 }}>
                      Phòng, địa điểm: {lab.location}
                    </Typography>
                  )}
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                    Email: {lab.contactEmail || "Chưa xác minh"}
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={1.5} sx={{ mt: 4 }}>
                <Button
                  component={Link}
                  href={`/labs/${lab.slug}/ask`}
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                >
                  Đặt câu hỏi ẩn danh
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  fullWidth
                  startIcon={
                    isSaved ? (
                      <BookmarkRoundedIcon sx={{ color: paletteTokens.goldDark }} />
                    ) : (
                      <BookmarkBorderRoundedIcon />
                    )
                  }
                  onClick={() => toggleShortlistLab(lab)}
                >
                  {isSaved ? "Đã lưu vào nhật ký" : "Lưu vào nhật ký xin lab"}
                </Button>

                <Button
                  component={Link}
                  href={`/compare?labs=${lab.slug}`}
                  variant="outlined"
                  color="primary"
                  size="large"
                  fullWidth
                >
                  So sánh với lab khác
                </Button>

                <Button
                  component="a"
                  href="#mau-email"
                  variant="text"
                  size="small"
                  fullWidth
                  sx={{ color: paletteTokens.navy }}
                >
                  Mở mẫu email liên hệ
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={Boolean(refreshNotice)}
        autoHideDuration={3500}
        onClose={() => setRefreshNotice(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={refreshNotice?.severity ?? "info"}
          variant="filled"
          onClose={() => setRefreshNotice(null)}
        >
          {refreshNotice?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
