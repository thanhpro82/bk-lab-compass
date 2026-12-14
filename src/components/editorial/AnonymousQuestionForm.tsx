"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import JourneyStepper from "@/components/JourneyStepper";
import { CACHE_KEYS, invalidateCache } from "@/lib/client-cache";
import { saveSubmittedQuestionCode } from "@/lib/student-workspace";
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
  const [copyNotice, setCopyNotice] = useState<{
    message: string;
    severity: "success" | "warning";
  } | null>(null);
  const questionInputRef = useRef<HTMLTextAreaElement | null>(null);

  const trimmedLength = question.trim().length;
  const isLengthValid = trimmedLength >= 15 && trimmedLength <= 1000;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = anonymousQuestionSchema.safeParse(question);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Kiểm tra lại nội dung câu hỏi trước khi gửi.");
      questionInputRef.current?.focus();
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
        setError(payload.error ?? "Chưa gửi được câu hỏi lúc này. Thử lại sau vài phút.");
        return;
      }

      invalidateCache(CACHE_KEYS.questions(lab.slug));
      saveSubmittedQuestionCode({
        code: payload.question.referenceCode,
        labSlug: lab.slug,
        labName: lab.name,
        questionPreview:
          payload.question.question.length > 110
            ? `${payload.question.question.slice(0, 107)}...`
            : payload.question.question,
        createdAt: payload.question.createdAt,
      });
      setSubmittedRecord(payload.question);
      setQuestion("");
    } catch {
      setError("Không kết nối được tới máy chủ. Kiểm tra mạng rồi thử gửi lại.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyReference(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopyNotice({
        message: "Đã sao chép mã theo dõi.",
        severity: "success",
      });
    } catch {
      setCopyNotice({
        message: "Trình duyệt chưa cấp quyền sao chép tự động. Hãy bôi đen mã để copy thủ công.",
        severity: "warning",
      });
    }
  }

  return (
    <Box component="main" id="main-content">
      <JourneyStepper activeStep={2} />

      <Container maxWidth="md" sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 8, md: 12 } }}>
        <Button
          component={Link}
          href={`/labs/${lab.slug}`}
          size="small"
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          sx={{ mb: 3, px: 0, color: paletteTokens.textSecondary }}
        >
          Quay lại hồ sơ {lab.name}
        </Button>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: "2rem", sm: "2.75rem" } }}>
            Đặt câu hỏi ẩn danh cho {lab.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5 }}>
            {lab.faculty}, lĩnh vực {lab.category}.
          </Typography>
        </Box>

        {submittedRecord ? (
          <Box
            sx={{
              p: { xs: 3, sm: 4.5 },
              bgcolor: paletteTokens.card,
              borderRadius: "20px",
              border: `1px solid ${paletteTokens.hairline}`,
            }}
          >
            <Stack spacing={3} aria-live="polite">
              <Box>
                <Typography variant="h2">Biên nhận câu hỏi ẩn danh</Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: "56ch" }}>
                  Câu hỏi đã hiển thị công khai tại mục Hỏi đáp trên trang hồ sơ {lab.name}. Mã theo
                  dõi đã được tự động lưu vào mục Nhật ký trên trình duyệt của bạn.
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: paletteTokens.tonal,
                  borderRadius: "16px",
                  border: `1px solid ${paletteTokens.hairline}`,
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
                    variant="h2"
                    className="hlf-tabular"
                    sx={{ letterSpacing: "0.04em", color: paletteTokens.navy, mt: 0.5 }}
                  >
                    {submittedRecord.referenceCode}
                  </Typography>
                </Box>

                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => void handleCopyReference(submittedRecord.referenceCode)}
                >
                  Sao chép mã
                </Button>
              </Box>

              <Box
                sx={{
                  p: 3,
                  bgcolor: paletteTokens.paper,
                  borderRadius: "14px",
                }}
              >
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, display: "block", mb: 1 }}>
                  Nội dung bạn đã gửi
                </Typography>
                <Typography variant="body1" sx={{ color: paletteTokens.navy, whiteSpace: "pre-line" }}>
                  {submittedRecord.question}
                </Typography>
              </Box>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  component={Link}
                  href={`/labs/${lab.slug}#qa`}
                  variant="contained"
                  color="primary"
                  size="large"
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
          </Box>
        ) : (
          <Stack spacing={3}>
            <Alert severity="info">
              <AlertTitle sx={{ fontWeight: 700 }}>Không cần đăng nhập, câu hỏi hiển thị công khai</AlertTitle>
              Biểu mẫu không thu thập họ tên, email hay mã số sinh viên; cơ sở dữ liệu chỉ lưu mã
              phòng lab, nội dung câu hỏi, mã theo dõi ngẫu nhiên và thời điểm gửi. Vì câu hỏi sẽ
              hiển thị công khai trên trang hồ sơ lab, bạn không nên ghi tên thật, MSSV, số điện
              thoại hay email trong nội dung.
            </Alert>

            <Box
              component="form"
              onSubmit={(event) => void handleSubmit(event)}
              noValidate
              sx={{
                p: { xs: 3, sm: 4 },
                bgcolor: paletteTokens.card,
                borderRadius: "20px",
                border: `1px solid ${paletteTokens.hairline}`,
              }}
            >
              <Stack spacing={3}>
                <Box>
                  <Typography variant="h2" gutterBottom>
                    Viết câu hỏi của bạn
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "56ch" }}>
                    Ghi rõ năm học và các môn bạn đã học để thành viên {lab.name} trả lời sát với
                    trình độ hiện tại.
                  </Typography>
                </Box>

                {error && (
                  <Alert severity="error" role="alert">
                    {error}
                  </Alert>
                )}

                <TextField
                  id="lab-question"
                  name="question"
                  label="Nội dung câu hỏi của bạn"
                  placeholder="Ví dụ: Em học năm 2 ngành Kỹ thuật máy tính, mới biết C++ cơ bản. Em cần chuẩn bị thêm gì cho bài tập làm quen 3 tuần đầu của lab ạ?"
                  value={question}
                  inputRef={questionInputRef}
                  required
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
                        mt: 0.75,
                      }}
                    >
                      <span>Độ dài hợp lệ: 15 đến 1.000 ký tự.</span>
                      <Box
                        component="span"
                        className="hlf-tabular"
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
                  <Typography component="h3" variant="subtitle2" sx={{ mb: 1.5, color: paletteTokens.navy }}>
                    Câu hỏi gợi ý (chọn để điền nhanh)
                  </Typography>
                  <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                    {suggestions.map((suggestion) => (
                      <Chip
                        key={suggestion}
                        label={suggestion}
                        clickable
                        onClick={() => {
                          setQuestion(suggestion);
                          setError("");
                        }}
                        sx={{
                          py: 1,
                          px: 0.5,
                          borderRadius: "14px",
                          bgcolor: paletteTokens.paper,
                          border: `1px solid ${paletteTokens.hairline}`,
                          color: paletteTokens.navy,
                          fontWeight: 500,
                          "& .MuiChip-label": {
                            whiteSpace: "normal",
                            lineHeight: 1.45,
                          },
                          "&:hover": {
                            bgcolor: paletteTokens.tonal,
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "stretch", sm: "center" },
                    pt: 1,
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ maxWidth: "42ch" }}>
                    Sau khi gửi, câu hỏi nhận mã HLF-XXXX và hiển thị ở mục Hỏi đáp của trang lab.
                  </Typography>

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    disabled={submitting}
                    startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : undefined}
                    sx={{ flexShrink: 0 }}
                  >
                    {submitting ? "Đang gửi..." : "Gửi câu hỏi ẩn danh"}
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </Stack>
        )}
      </Container>

      <Snackbar
        open={Boolean(copyNotice)}
        autoHideDuration={3000}
        onClose={() => setCopyNotice(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={copyNotice?.severity ?? "success"}
          variant="filled"
          onClose={() => setCopyNotice(null)}
        >
          {copyNotice?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
