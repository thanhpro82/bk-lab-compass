"use client";

import Link from "next/link";
import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import CircularProgress from "@mui/material/CircularProgress";
import {
  memberReplyInputSchema,
  type AnonymousQuestionRecord,
  type VerifiedQaItem,
} from "@/lib/labs";
import { useCachedQuestions } from "@/lib/use-cached-data";
import { formatDateVi } from "@/components/LabBadges";
import { paletteTokens } from "@/theme/theme";

function formatDateTimeVi(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return formatDateVi(iso);
  return date.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function buildDefaultAnsweredBy(labName: string): string {
  const candidate = `Thành viên / đại diện (${labName})`;
  return candidate.length <= 80 ? candidate : "Thành viên / đại diện phòng lab";
}

export default function LabQaSection({
  labSlug,
  labName,
  seededQa,
  initialLiveQuestions,
}: {
  labSlug: string;
  labName: string;
  seededQa: VerifiedQaItem[];
  initialLiveQuestions: AnonymousQuestionRecord[];
}) {
  const {
    data: liveQuestions,
    isRefreshing,
    refresh,
    mutateLocal,
  } = useCachedQuestions(labSlug, initialLiveQuestions);

  const [replyTarget, setReplyTarget] = useState<AnonymousQuestionRecord | null>(null);
  const [answeredBy, setAnsweredBy] = useState("");
  const [answer, setAnswer] = useState("");
  const [replyError, setReplyError] = useState("");
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);

  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "warning" | "error">("success");

  async function handleRefreshQuestions() {
    try {
      await refresh();
      setSnackbarSeverity("success");
      setSnackbarMessage("Đã cập nhật danh sách câu hỏi mới nhất.");
    } catch {
      setSnackbarSeverity("warning");
      setSnackbarMessage("Không thể tải lại câu hỏi lúc này. Đang giữ dữ liệu hiện có.");
    }
  }

  function openReplyDialog(record: AnonymousQuestionRecord) {
    setReplyTarget(record);
    setAnsweredBy(buildDefaultAnsweredBy(labName));
    setAnswer(record.answer ?? "");
    setReplyError("");
  }

  function closeReplyDialog() {
    if (isSubmittingReply) return;
    setReplyTarget(null);
    setReplyError("");
  }

  async function handleSubmitReply() {
    if (!replyTarget) return;

    const parsed = memberReplyInputSchema.safeParse({
      answer,
      answeredBy,
    });

    if (!parsed.success) {
      setReplyError(parsed.error.issues[0]?.message ?? "Kiểm tra lại nội dung phản hồi.");
      return;
    }

    setIsSubmittingReply(true);
    setReplyError("");

    try {
      const response = await fetch(`/api/questions/${encodeURIComponent(replyTarget.id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        question?: AnonymousQuestionRecord;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.question) {
        setReplyError(payload.error ?? "Chưa lưu được câu trả lời. Thử lại sau.");
        return;
      }

      const updatedRecord = payload.question;
      mutateLocal((prev) =>
        prev.map((item) => (item.id === updatedRecord.id ? updatedRecord : item)),
      );
      setReplyTarget(null);
      setSnackbarSeverity("success");
      setSnackbarMessage(`Đã lưu câu trả lời công khai cho mã ${updatedRecord.referenceCode}.`);
    } catch {
      setReplyError("Không kết nối được tới máy chủ để lưu phản hồi.");
    } finally {
      setIsSubmittingReply(false);
    }
  }

  const totalCount = liveQuestions.length + seededQa.length;

  return (
    <Box
      component="section"
      id="qa"
      aria-labelledby="lab-qa-title"
      sx={{ mt: 7, scrollMarginTop: 90 }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          mb: 3,
        }}
      >
        <Box>
          <Typography id="lab-qa-title" variant="h2" className="hlf-tabular">
            Hỏi đáp ẩn danh ({totalCount})
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: "56ch" }}>
            Câu hỏi gửi lên nhận mã theo dõi HLF-XXXX và hiển thị công khai tại mục này. Hiện hệ
            thống chưa bật đăng nhập xác thực tài khoản đại diện lab.
          </Typography>
        </Box>

        <Stack direction="row" useFlexGap spacing={1.25} sx={{ flexWrap: "wrap" }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={isRefreshing ? <CircularProgress size={14} color="inherit" /> : undefined}
            onClick={() => void handleRefreshQuestions()}
            disabled={isRefreshing}
          >
            Làm mới
          </Button>
          <Button component={Link} href={`/labs/${labSlug}/ask`} size="small" variant="contained">
            Đặt câu hỏi ẩn danh
          </Button>
        </Stack>
      </Stack>

      <Stack spacing={2.5}>
        {liveQuestions.map((item) => {
          const isAnswered = item.status === "answered" && Boolean(item.answer);

          return (
            <Box
              key={item.id}
              sx={{
                p: { xs: 2.5, sm: 3.5 },
                bgcolor: paletteTokens.card,
                borderRadius: "20px",
                border: `1px solid ${paletteTokens.hairline}`,
              }}
            >
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                sx={{
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", alignItems: "center" }}>
                  <Chip
                    size="small"
                    label={`Mã: ${item.referenceCode}`}
                    className="hlf-tabular"
                    sx={{ bgcolor: paletteTokens.tonal, color: paletteTokens.navy }}
                  />
                  {isAnswered ? (
                    <Chip
                      size="small"
                      label="Đã trả lời (công khai)"
                      sx={{ bgcolor: paletteTokens.successBg, color: paletteTokens.successMain }}
                    />
                  ) : (
                    <Chip
                      size="small"
                      label="Đang chờ phản hồi"
                      sx={{ bgcolor: paletteTokens.warningBg, color: paletteTokens.warningMain }}
                    />
                  )}
                </Stack>

                <Typography variant="caption" color="text.secondary" className="hlf-tabular">
                  Gửi lúc {formatDateTimeVi(item.createdAt)}
                </Typography>
              </Stack>

              <Typography variant="h3" sx={{ color: paletteTokens.navy }}>
                {item.question}
              </Typography>

              {isAnswered ? (
                <Box
                  sx={{
                    mt: 2.5,
                    p: 2.5,
                    bgcolor: paletteTokens.paper,
                    borderRadius: "14px",
                  }}
                >
                  <Typography variant="body1" sx={{ color: paletteTokens.navy, whiteSpace: "pre-line", maxWidth: "60ch" }}>
                    {item.answer}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    className="hlf-tabular"
                    sx={{ display: "block", mt: 1.5, fontWeight: 600 }}
                  >
                    Trả lời bởi {item.answeredBy}
                    {item.answeredAt ? `, lúc ${formatDateTimeVi(item.answeredAt)}` : ""}
                  </Typography>
                </Box>
              ) : (
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    mt: 2.5,
                    p: 2,
                    bgcolor: paletteTokens.paper,
                    borderRadius: "14px",
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    Chưa có câu trả lời công khai.
                  </Typography>
                  <Button size="small" variant="outlined" onClick={() => openReplyDialog(item)}>
                    Ghi câu trả lời (chế độ mở)
                  </Button>
                </Stack>
              )}
            </Box>
          );
        })}

        {liveQuestions.length > 0 && seededQa.length > 0 && (
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, pt: 1 }}>
            Hỏi đáp tổng hợp từ nguồn công khai
          </Typography>
        )}

        {seededQa.map((item) => (
          <Box
            key={item.id}
            sx={{
              p: { xs: 2.5, sm: 3.5 },
              bgcolor: paletteTokens.card,
              borderRadius: "20px",
              border: `1px solid ${paletteTokens.hairline}`,
            }}
          >
            <Stack
              direction="row"
              useFlexGap
              spacing={1}
              sx={{
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Chip
                size="small"
                label="Tổng hợp từ nguồn HUST"
                sx={{ bgcolor: paletteTokens.tonal, color: paletteTokens.navy }}
              />
              <Typography variant="caption" color="text.secondary" className="hlf-tabular">
                Cập nhật {formatDateVi(item.answeredAt)}
              </Typography>
            </Stack>

            <Typography variant="h3" sx={{ color: paletteTokens.navy }}>
              {item.question}
            </Typography>

            <Box sx={{ mt: 2.5, p: 2.5, bgcolor: paletteTokens.paper }}>
              <Typography variant="body1" sx={{ color: paletteTokens.navy, maxWidth: "60ch" }}>
                {item.answer}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                className="hlf-tabular"
                sx={{ display: "block", mt: 1.5, fontWeight: 600 }}
              >
                {item.answeredBy}, ngày {formatDateVi(item.answeredAt)}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>

      <Dialog
        open={Boolean(replyTarget)}
        onClose={closeReplyDialog}
        fullWidth
        maxWidth="sm"
        aria-labelledby="member-reply-dialog-title"
      >
        <DialogTitle id="member-reply-dialog-title" sx={{ fontWeight: 700 }}>
          Ghi câu trả lời công khai (chế độ mở)
        </DialogTitle>
        <DialogContent>
          {replyTarget && (
            <Stack spacing={2.5} sx={{ pt: 1 }}>
              <Alert severity="info">
                Hệ thống chưa bật đăng nhập xác thực đại diện lab. Nội dung bạn gửi sẽ hiển thị
                công khai ngay trên trang hồ sơ lab.
              </Alert>

              <Box
                sx={{
                  p: 2.5,
                  bgcolor: paletteTokens.paper,
                  borderRadius: "14px",
                }}
              >
                <Typography variant="caption" color="text.secondary" className="hlf-tabular" sx={{ fontWeight: 700 }}>
                  Mã: {replyTarget.referenceCode}
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, mt: 0.75 }}>
                  {replyTarget.question}
                </Typography>
              </Box>

              {replyError && <Alert severity="error">{replyError}</Alert>}

              <TextField
                label="Vai trò người trả lời"
                value={answeredBy}
                onChange={(event) => {
                  setAnsweredBy(event.target.value);
                  if (replyError) setReplyError("");
                }}
                fullWidth
                size="small"
                helperText="Từ 3 đến 80 ký tự. Ví dụ: Sinh viên K66, nhóm nghiên cứu."
                slotProps={{ htmlInput: { maxLength: 80 } }}
              />

              <TextField
                label="Nội dung câu trả lời"
                value={answer}
                onChange={(event) => {
                  setAnswer(event.target.value);
                  if (replyError) setReplyError("");
                }}
                fullWidth
                multiline
                minRows={4}
                placeholder="Ghi cụ thể lộ trình học, lịch sinh hoạt hoặc đầu việc cho sinh viên mới"
                helperText={`${answer.trim().length}/1.500 ký tự (tối thiểu 10 ký tự).`}
                slotProps={{ htmlInput: { maxLength: 1500 } }}
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2.5 }}>
          <Button onClick={closeReplyDialog} disabled={isSubmittingReply}>
            Hủy
          </Button>
          <Button
            variant="contained"
            onClick={() => void handleSubmitReply()}
            disabled={isSubmittingReply}
            startIcon={isSubmittingReply ? <CircularProgress size={16} color="inherit" /> : undefined}
          >
            {isSubmittingReply ? "Đang lưu..." : "Lưu câu trả lời"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackbarMessage)}
        autoHideDuration={4000}
        onClose={() => setSnackbarMessage("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbarSeverity} variant="filled" onClose={() => setSnackbarMessage("")}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
