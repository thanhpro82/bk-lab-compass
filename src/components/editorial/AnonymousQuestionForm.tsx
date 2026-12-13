"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import JourneyStepper from "@/components/JourneyStepper";
import { CACHE_KEYS, invalidateCache } from "@/lib/client-cache";
import {
  anonymousQuestionSchema,
  type AnonymousQuestionRecord,
  type Lab,
} from "@/lib/labs";
import { paletteTokens } from "@/theme/theme";

export default function AnonymousQuestionForm({
  lab,
  suggestions,
}: {
  lab: Lab;
  suggestions: string[];
}) {
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<AnonymousQuestionRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const trimmedLength = question.trim().length;
  const isLengthValid = trimmedLength >= 15 && trimmedLength <= 1000;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = anonymousQuestionSchema.safeParse(question);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Vui lòng kiểm tra lại nội dung câu hỏi.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          labSlug: lab.slug,
          question: parsed.data,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        question?: AnonymousQuestionRecord;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.question) {
        setError(payload.error ?? "Không thể gửi câu hỏi lúc này. Vui lòng thử lại sau.");
        return;
      }

      invalidateCache(CACHE_KEYS.questions(lab.slug));
      setSubmittedRecord(payload.question);
      setQuestion("");
    } catch {
      setError("Không thể kết nối máy chủ. Vui lòng kiểm tra mạng và thử gửi lại.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyReference(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
    } catch {
      setCopiedCode(false);
    }
  }

  return (
    <Box component="main">
      <JourneyStepper activeStep={2} />

      <Container maxWidth="md" sx={{ pt: { xs: 2.5, md: 3.5 } }}>
        <Button
          component={Link}
          href={`/labs/${lab.slug}`}
          size="small"
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          sx={{ mb: 2.5, color: paletteTokens.textSecondary }}
        >
          Quay lại hồ sơ {lab.name}
        </Button>

        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 5, bgcolor: paletteTokens.card, mb: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <Box>
              <Chip
                size="small"
                label={`${lab.category} · Hỏi đáp ẩn danh`}
                sx={{ bgcolor: paletteTokens.tonal, color: paletteTokens.navy, mb: 1.5 }}
              />
              <Typography variant="h1" sx={{ fontSize: { xs: "1.7rem", sm: "2.2rem" } }}>
                Đặt câu hỏi ẩn danh cho {lab.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {lab.faculty}
              </Typography>
            </Box>

            <Box
              aria-hidden="true"
              sx={{
                width: 56,
                height: 56,
                borderRadius: "16px",
                display: "grid",
                placeItems: "center",
                bgcolor: paletteTokens.navy,
                color: "#FFFFFF",
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), sans-serif',
                fontWeight: 800,
                fontSize: "1rem",
                flexShrink: 0,
              }}
            >
              {lab.initials}
            </Box>
          </Stack>
        </Paper>

        {submittedRecord ? (
          <Card sx={{ borderRadius: 5, borderColor: paletteTokens.successMain }}>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              <Stack spacing={2.5} aria-live="polite">
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                  <CheckCircleRoundedIcon sx={{ fontSize: 34, color: paletteTokens.successMain }} />
                  <Box>
                    <Chip
                      size="small"
                      label="Đã gửi ẩn danh thành công"
                      sx={{
                        bgcolor: paletteTokens.successBg,
                        color: paletteTokens.successMain,
                        mb: 0.75,
                      }}
                    />
                    <Typography variant="h4" sx={{ fontSize: { xs: "1.35rem", sm: "1.6rem" } }}>
                      Biên nhận câu hỏi ẩn danh
                    </Typography>
                  </Box>
                </Stack>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: 4,
                    bgcolor: paletteTokens.tonal,
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                      Mã theo dõi câu hỏi
                    </Typography>
                    <Typography
                      variant="h4"
                      sx={{
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), sans-serif',
                        fontWeight: 800,
                        letterSpacing: "0.04em",
                        color: paletteTokens.navy,
                      }}
                    >
                      {submittedRecord.referenceCode}
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<ContentCopyRoundedIcon fontSize="small" />}
                    onClick={() => void handleCopyReference(submittedRecord.referenceCode)}
                  >
                    Sao chép mã
                  </Button>
                </Paper>

                <Alert severity="info" icon={<ScheduleRoundedIcon />}>
                  <AlertTitle sx={{ fontWeight: 700 }}>Dự kiến phản hồi trong 24-48 giờ</AlertTitle>
                  Thành viên xác minh của {lab.name} sẽ trả lời công khai ngay trên mục Hỏi đáp của trang hồ sơ lab. Hãy lưu lại mã{" "}
                  <strong>{submittedRecord.referenceCode}</strong> để tiện đối chiếu.
                </Alert>

                <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 4, bgcolor: paletteTokens.paper }}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: "block", mb: 0.75 }}>
                    Nội dung bạn đã gửi
                  </Typography>
                  <Typography variant="body1" sx={{ color: paletteTokens.navy, whiteSpace: "pre-line" }}>
                    {submittedRecord.question}
                  </Typography>
                </Paper>

                <Divider />

                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                  <Button
                    component={Link}
                    href={`/labs/${lab.slug}#qa`}
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={<ArrowForwardRoundedIcon />}
                  >
                    Xem câu hỏi trên trang lab
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    onClick={() => setSubmittedRecord(null)}
                  >
                    Đặt câu hỏi khác
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ) : (
          <Stack spacing={3}>
            <Alert severity="info" icon={<ShieldOutlinedIcon />}>
              <AlertTitle sx={{ fontWeight: 700 }}>Cam kết ẩn danh tuyệt đối</AlertTitle>
              Hệ thống không yêu cầu đăng nhập và không lưu họ tên, email, mã số sinh viên hay địa chỉ IP. Chỉ mã phòng lab, nội dung câu hỏi và mã theo dõi ngẫu nhiên được lưu để thành viên lab giải đáp.
            </Alert>

            <Paper
              component="form"
              onSubmit={(event) => void handleSubmit(event)}
              noValidate
              variant="outlined"
              sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 5, bgcolor: paletteTokens.card }}
            >
              <Stack spacing={2.5}>
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Viết câu hỏi của bạn
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Nêu rõ năm học hoặc môn nền hiện có để thành viên {lab.name} tư vấn sát thực tế nhất.
                  </Typography>
                </Box>

                {error && (
                  <Alert severity="error" role="alert">
                    {error}
                  </Alert>
                )}

                <TextField
                  id="lab-question"
                  label="Nội dung câu hỏi của bạn"
                  placeholder="Ví dụ: Em học năm 2 ngành Kỹ thuật máy tính, mới biết C++ cơ bản. Em cần chuẩn bị thêm gì để tham gia bài tập thử việc 3 tuần đầu của lab ạ?"
                  value={question}
                  onChange={(event) => {
                    setQuestion(event.target.value);
                    if (error) setError("");
                  }}
                  multiline
                  minRows={6}
                  fullWidth
                  error={Boolean(error)}
                  disabled={submitting}
                  slotProps={{
                    htmlInput: {
                      maxLength: 1000,
                    },
                  }}
                  helperText={
                    <Stack
                      component="span"
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                        mt: 0.5,
                      }}
                    >
                      <span>Độ dài hợp lệ: 15 đến 1.000 ký tự.</span>
                      <Box
                        component="span"
                        sx={{
                          fontWeight: 700,
                          color: isLengthValid
                            ? paletteTokens.successMain
                            : trimmedLength > 0
                              ? paletteTokens.warningMain
                              : paletteTokens.textSecondary,
                        }}
                      >
                        {trimmedLength}/1.000 ký tự
                      </Box>
                    </Stack>
                  }
                />

                <Box>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", mb: 1.25 }}>
                    <AutoAwesomeRoundedIcon sx={{ fontSize: 18, color: paletteTokens.goldDark }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      Gợi ý câu hỏi nhanh (chọn để điền sẵn)
                    </Typography>
                  </Stack>
                  <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                    {suggestions.map((suggestion) => (
                      <Chip
                        key={suggestion}
                        label={suggestion}
                        clickable
                        variant="outlined"
                        onClick={() => {
                          setQuestion(suggestion);
                          setError("");
                        }}
                        sx={{
                          height: "auto",
                          py: 0.75,
                          px: 0.5,
                          borderRadius: "12px",
                          "& .MuiChip-label": {
                            whiteSpace: "normal",
                            lineHeight: 1.4,
                          },
                          "&:hover": {
                            bgcolor: paletteTokens.tonal,
                            borderColor: paletteTokens.navy,
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Divider />

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "stretch", sm: "center" },
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    Câu hỏi sau khi gửi sẽ nhận mã HLF-XXXX và hiển thị ở mục Hỏi đáp của lab.
                  </Typography>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    disabled={submitting}
                    endIcon={
                      submitting ? (
                        <CircularProgress size={18} color="inherit" />
                      ) : (
                        <SendRoundedIcon fontSize="small" />
                      )
                    }
                    sx={{ flexShrink: 0 }}
                  >
                    {submitting ? "Đang gửi..." : "Gửi câu hỏi ẩn danh"}
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </Stack>
        )}
      </Container>

      <Snackbar
        open={copiedCode}
        autoHideDuration={2500}
        onClose={() => setCopiedCode(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setCopiedCode(false)}>
          Đã sao chép mã theo dõi.
        </Alert>
      </Snackbar>
    </Box>
  );
}
