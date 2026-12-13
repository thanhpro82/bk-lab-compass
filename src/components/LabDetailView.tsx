"use client";

import Link from "next/link";
import { useMemo } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import ContactMailRoundedIcon from "@mui/icons-material/ContactMailRounded";
import SourceRoundedIcon from "@mui/icons-material/SourceRounded";
import UpdateRoundedIcon from "@mui/icons-material/UpdateRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import FormatQuoteRoundedIcon from "@mui/icons-material/FormatQuoteRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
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
    isFromCache,
    refresh,
  } = useCachedLab(initialLab.slug, initialLab);

  const emailTemplates = useMemo(() => buildEmailTemplates(lab), [lab]);

  return (
    <Box component="main">
      <JourneyStepper activeStep={1} />

      <Container maxWidth="lg" sx={{ pt: { xs: 2.5, md: 3.5 } }}>
        <Button
          component={Link}
          href="/#danh-ba-lab"
          size="small"
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          sx={{ mb: 2.5, color: paletteTokens.textSecondary }}
        >
          Quay lại danh bạ phòng lab
        </Button>

        <Grid container spacing={{ xs: 3, md: 4 }} sx={{ alignItems: "flex-start" }}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 5, bgcolor: paletteTokens.card }}>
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

                <Tooltip
                  title={
                    isFromCache
                      ? "Hồ sơ đang đọc từ bộ nhớ đệm trình duyệt. Bấm để tải mới từ MongoDB."
                      : "Tải lại hồ sơ từ MongoDB"
                  }
                  arrow
                >
                  <IconButton
                    size="small"
                    aria-label="Làm mới hồ sơ phòng lab"
                    onClick={() => void refresh()}
                    disabled={isRefreshing}
                    sx={{ border: `1px solid ${paletteTokens.hairline}` }}
                  >
                    {isRefreshing ? (
                      <CircularProgress size={15} color="inherit" />
                    ) : (
                      <RefreshRoundedIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
              </Stack>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ alignItems: { xs: "flex-start", sm: "center" } }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "18px",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: paletteTokens.navy,
                    color: "#FFFFFF",
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), sans-serif',
                    fontWeight: 800,
                    fontSize: "1.05rem",
                    flexShrink: 0,
                  }}
                >
                  {lab.initials}
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {lab.faculty}
                  </Typography>
                  <Typography variant="h1" sx={{ fontSize: { xs: "1.75rem", sm: "2.35rem" }, mt: 0.25 }}>
                    {lab.name}
                  </Typography>
                </Box>
              </Stack>

              {(lab.labHead || lab.location) && (
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={{ xs: 0.75, sm: 2.5 }}
                  sx={{ mt: 2, color: paletteTokens.textSecondary }}
                >
                  {lab.labHead && (
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                      <PersonOutlineRoundedIcon sx={{ fontSize: 17, color: paletteTokens.navyLight }} />
                      <Typography variant="body2" color="text.secondary">
                        Phụ trách:{" "}
                        <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                          {lab.labHead}
                        </Box>
                      </Typography>
                    </Stack>
                  )}
                  {lab.location && (
                    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                      <PlaceOutlinedIcon sx={{ fontSize: 17, color: paletteTokens.navyLight }} />
                      <Typography variant="body2" color="text.secondary">
                        Địa điểm:{" "}
                        <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                          {lab.location}
                        </Box>
                      </Typography>
                    </Stack>
                  )}
                </Stack>
              )}

              <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5 }}>
                {lab.summary}
              </Typography>

              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", mt: 2.5 }}>
                {lab.topics.map((topic) => (
                  <Chip
                    key={topic}
                    label={topic}
                    size="small"
                    sx={{
                      borderRadius: "10px",
                      bgcolor: paletteTokens.tonal,
                      color: paletteTokens.navy,
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Stack>

              <Divider sx={{ my: 2.5 }} />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={{ xs: 1, sm: 3 }}
                sx={{
                  alignItems: { xs: "flex-start", sm: "center" },
                  color: paletteTokens.textSecondary,
                }}
              >
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <SourceRoundedIcon sx={{ fontSize: 17 }} />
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
                          gap: 0.4,
                        }}
                      >
                        {lab.source}
                        <OpenInNewRoundedIcon sx={{ fontSize: 13 }} />
                      </Box>
                    ) : (
                      <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                        {lab.source}
                      </Box>
                    )}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <UpdateRoundedIcon sx={{ fontSize: 17 }} />
                  <Typography variant="caption" color="text.secondary">
                    Cập nhật:{" "}
                    <Box component="span" sx={{ color: paletteTokens.navy, fontWeight: 600 }}>
                      {formatDateVi(lab.updatedAt)}
                    </Box>
                  </Typography>
                </Stack>
              </Stack>

              {lab.unverifiedFields.length > 0 && (
                <Alert severity="warning" sx={{ mt: 2.5 }}>
                  <AlertTitle sx={{ fontWeight: 700 }}>
                    Một số thông tin chưa được xác minh đầy đủ
                  </AlertTitle>
                  <Typography variant="body2" sx={{ mb: 1.25 }}>
                    Hồ sơ này có mục chưa có công bố mới nhất từ nhóm nghiên cứu. Bạn nên hỏi trực tiếp qua mục Hỏi đáp ẩn danh bên dưới.
                  </Typography>
                  <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
                    {lab.unverifiedFields.map((field) => (
                      <Chip
                        key={field}
                        size="small"
                        icon={<WarningAmberRoundedIcon sx={{ fontSize: "15px !important" }} />}
                        label={`Chưa xác minh: ${field}`}
                        sx={{
                          bgcolor: "#FFFFFF",
                          color: paletteTokens.warningMain,
                          border: `1px solid ${paletteTokens.gold}`,
                          "& .MuiChip-icon": { color: paletteTokens.warningMain },
                        }}
                      />
                    ))}
                  </Stack>
                </Alert>
              )}
            </Paper>

            <Box component="section" aria-labelledby="sample-tasks-title" sx={{ mt: 4.5 }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
                <AssignmentTurnedInRoundedIcon sx={{ color: paletteTokens.navy }} />
                <Typography id="sample-tasks-title" variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" } }}>
                  Ví dụ nhiệm vụ cho sinh viên mới
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.25 }}>
                Các đầu việc làm quen trong giai đoạn đầu để bạn hình dung rõ lab đang làm gì hằng tuần.
              </Typography>

              <Grid container spacing={2.25}>
                {lab.sampleTasks.map((task) => (
                  <Grid key={task.title} size={{ xs: 12, md: 6 }}>
                    <Card sx={{ height: "100%", bgcolor: paletteTokens.tonal }}>
                      <CardContent sx={{ p: 2.75, display: "flex", flexDirection: "column", height: "100%" }}>
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
                        >
                          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                            {task.title}
                          </Typography>
                          <Chip
                            size="small"
                            icon={<ScheduleRoundedIcon sx={{ fontSize: "14px !important" }} />}
                            label={task.duration}
                            sx={{
                              bgcolor: paletteTokens.card,
                              color: paletteTokens.navy,
                              flexShrink: 0,
                            }}
                          />
                        </Stack>

                        <Box sx={{ mt: 2 }}>
                          <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary }}>
                            Kỹ năng cần dùng
                          </Typography>
                          <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap", mt: 0.75 }}>
                            {task.skills.map((skill) => (
                              <Chip
                                key={skill}
                                label={skill}
                                size="small"
                                variant="outlined"
                                sx={{ borderRadius: "8px", fontSize: "0.75rem", height: 26 }}
                              />
                            ))}
                          </Stack>
                        </Box>

                        <Box sx={{ mt: "auto", pt: 2 }}>
                          <Divider sx={{ mb: 1.5 }} />
                          <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textSecondary }}>
                            Kết quả đầu ra
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.5, color: paletteTokens.navy }}>
                            {task.output}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Box
              component="section"
              aria-labelledby="story-title"
              sx={{ mt: 4.5, pt: 4, borderTop: `1px solid ${paletteTokens.hairline}` }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
                <FormatQuoteRoundedIcon sx={{ color: paletteTokens.goldDark }} />
                <Typography id="story-title" variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" } }}>
                  Chia sẻ từ sinh viên trong lab
                </Typography>
              </Stack>

              <Paper
                variant="outlined"
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  borderRadius: 4,
                  bgcolor: paletteTokens.card,
                  borderLeft: `4px solid ${paletteTokens.goldDark}`,
                }}
              >
                <Typography variant="body1" sx={{ color: paletteTokens.navy, lineHeight: 1.8 }}>
                  &ldquo;{lab.story}&rdquo;
                </Typography>
              </Paper>
            </Box>

            <Box
              component="section"
              aria-labelledby="lab-faq-title"
              sx={{ mt: 4.5, pt: 4, borderTop: `1px solid ${paletteTokens.hairline}` }}
            >
              <Typography id="lab-faq-title" variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, mb: 2 }}>
                Câu hỏi thường gặp về {lab.name}
              </Typography>
              {lab.faq.map((item) => (
                <Accordion key={item.question}>
                  <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                    <Typography variant="subtitle1" sx={{ fontSize: "0.95rem" }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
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

          <Grid size={{ xs: 12, lg: 4 }}>
            <Paper
              variant="outlined"
              sx={{
                position: { lg: "sticky" },
                top: { lg: 88 },
                p: 3,
                borderRadius: 5,
                bgcolor: paletteTokens.card,
              }}
            >
              <Typography variant="h6" gutterBottom>
                Thông tin nhanh trước khi liên hệ
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
                Tóm tắt điều kiện đầu vào, lịch sinh hoạt và kênh trao đổi của nhóm.
              </Typography>

              <Stack spacing={2.25}>
                <Box>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 0.5 }}>
                    <SchoolRoundedIcon fontSize="small" sx={{ color: paletteTokens.navyLight }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                      Điều kiện & kiến thức nền
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {lab.eligibility}
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 0.5 }}>
                    <ScheduleRoundedIcon fontSize="small" sx={{ color: paletteTokens.navyLight }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                      Nhịp hoạt động
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {lab.rhythm}
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.navy, display: "block", mb: 0.75 }}>
                    Tình hình tuyển thành viên
                  </Typography>
                  <Box sx={{ mb: 1 }}>
                    <RecruitmentBadge status={lab.recruitmentStatus} />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {lab.recruitment}
                  </Typography>
                </Box>

                <Divider />

                <Box>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 0.5 }}>
                    <ContactMailRoundedIcon fontSize="small" sx={{ color: paletteTokens.navyLight }} />
                    <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                      Kênh liên hệ
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {lab.contactChannel}
                  </Typography>
                  {lab.location && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                      Phòng / Địa điểm: {lab.location}
                    </Typography>
                  )}
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                    Email: {lab.contactEmail || "Chưa xác minh"}
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={1.25} sx={{ mt: 3 }}>
                <Button
                  component={Link}
                  href={`/labs/${lab.slug}/ask`}
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  endIcon={<ArrowForwardRoundedIcon />}
                >
                  Đặt câu hỏi ẩn danh
                </Button>

                <Button
                  component={Link}
                  href={`/compare?labs=${lab.slug}`}
                  variant="outlined"
                  color="primary"
                  size="large"
                  fullWidth
                  startIcon={<CompareArrowsRoundedIcon />}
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
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
