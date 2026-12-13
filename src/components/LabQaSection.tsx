"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import CircularProgress from "@mui/material/CircularProgress";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";
import ReplyRoundedIcon from "@mui/icons-material/ReplyRounded";
import AddCommentRoundedIcon from "@mui/icons-material/AddCommentRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import {
  memberReplyInputSchema,
  type AnonymousQuestionRecord,
  type VerifiedQaItem,
} from "@/lib/labs";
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
  const [liveQuestions, setLiveQuestions] =
    useState<AnonymousQuestionRecord[]>(initialLiveQuestions);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [replyTarget, setReplyTarget] = useState<AnonymousQuestionRecord | null>(null);
  const [answeredBy, setAnsweredBy] = useState("");
  const [answer, setAnswer] = useState("");
  const [replyError, setReplyError] = useState("");
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);

  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("success");

  async function fetchLiveQuestions() {
    setIsRefreshing(true);
    try {
      const response = await fetch(`/api/questions?labSlug=${encodeURIComponent(labSlug)}`, {
        cache: "no-store",
      });
      if (!response.ok) return;
      const payload = (await response.json()) as {
        ok?: boolean;
        questions?: AnonymousQuestionRecord[];
      };
      if (payload.ok && Array.isArray(payload.questions)) {
        setLiveQuestions(payload.questions);
      }
    } catch {
      // Keep SSR initial questions if client refresh is unreachable
    } finally {
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    void fetchLiveQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labSlug]);

  function openReplyDialog(record: AnonymousQuestionRecord) {
    setReplyTarget(record);
    setAnsweredBy(`Thành viên xác minh · ${labName}`);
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
      setReplyError(parsed.error.issues[0]?.message ?? "Vui lòng kiểm tra lại nội dung phản hồi.");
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
        setReplyError(payload.error ?? "Không thể lưu câu trả lời. Vui lòng thử lại.");
        return;
      }

      const updatedRecord = payload.question;
      setLiveQuestions((prev) =>
        prev.map((item) => (item.id === updatedRecord.id ? updatedRecord : item)),
      );
      setReplyTarget(null);
      setSnackbarSeverity("success");
      setSnackbarMessage(`Đã lưu phản hồi xác minh cho mã ${updatedRecord.referenceCode}.`);
    } catch {
      setReplyError("Không thể kết nối máy chủ để lưu phản hồi.");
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
      sx={{ mt: 5, pt: 4, borderTop: `1px solid ${paletteTokens.hairline}`, scrollMarginTop: 90 }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 2.5,
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <QuestionAnswerRoundedIcon sx={{ color: paletteTokens.navy }} />
            <Typography id="lab-qa-title" variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" } }}>
              Hỏi đáp ẩn danh ({totalCount})
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            Câu hỏi mới được lưu ẩn danh theo mã theo dõi và chờ thành viên lab xác minh trả lời trong 24-48 giờ.
          </Typography>
        </Box>

        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={
              isRefreshing ? <CircularProgress size={14} color="inherit" /> : <RefreshRoundedIcon fontSize="small" />
            }
            onClick={() => void fetchLiveQuestions()}
            disabled={isRefreshing}
          >
            Làm mới
          </Button>
          <Button
            component={Link}
            href={`/labs/${labSlug}/ask`}
            size="small"
            variant="contained"
            startIcon={<AddCommentRoundedIcon fontSize="small" />}
          >
            Đặt câu hỏi ẩn danh
          </Button>
        </Stack>
      </Stack>

      <Stack spacing={2}>
        {liveQuestions.map((item) => {
          const isAnswered = item.status === "answered" && Boolean(item.answer);

          return (
            <Paper
              key={item.id}
              variant="outlined"
              sx={{
                p: { xs: 2.25, sm: 2.75 },
                borderRadius: 4,
                bgcolor: paletteTokens.card,
                borderColor: isAnswered ? paletteTokens.hairline : paletteTokens.gold,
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
                  mb: 1.5,
                }}
              >
                <Stack
                  direction="row"
                  useFlexGap
                  spacing={1}
                  sx={{ flexWrap: "wrap", alignItems: "center" }}
                >
                  <Chip
                    size="small"
                    label={`Mã: ${item.referenceCode}`}
                    sx={{
                      bgcolor: paletteTokens.tonal,
                      color: paletteTokens.navy,
                      fontWeight: 700,
                    }}
                  />
                  {isAnswered ? (
                    <Chip
                      size="small"
                      icon={<VerifiedRoundedIcon sx={{ fontSize: "16px !important" }} />}
                      label="Thành viên lab đã xác minh"
                      sx={{
                        bgcolor: paletteTokens.successBg,
                        color: paletteTokens.successMain,
                        "& .MuiChip-icon": { color: paletteTokens.successMain },
                      }}
                    />
                  ) : (
                    <Chip
                      size="small"
                      icon={<ScheduleRoundedIcon sx={{ fontSize: "16px !important" }} />}
                      label="Chờ phản hồi (24-48h)"
                      sx={{
                        bgcolor: paletteTokens.warningBg,
                        color: paletteTokens.warningMain,
                        "& .MuiChip-icon": { color: paletteTokens.warningMain },
                      }}
                    />
                  )}
                </Stack>

                <Typography variant="caption" color="text.secondary">
                  Gửi lúc {formatDateTimeVi(item.createdAt)}
                </Typography>
              </Stack>

              <Typography variant="subtitle1" sx={{ color: paletteTokens.navy, fontWeight: 700 }}>
                {item.question}
              </Typography>

              {isAnswered ? (
                <Paper
                  sx={{
                    mt: 2,
                    p: 2,
                    borderRadius: 3,
                    bgcolor: paletteTokens.tonal,
                    borderLeft: `3px solid ${paletteTokens.successMain}`,
                  }}
                >
                  <Typography variant="body2" sx={{ color: paletteTokens.navy, whiteSpace: "pre-line" }}>
                    {item.answer}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 1.25, fontWeight: 600 }}
                  >
                    Trả lời bởi: {item.answeredBy}
                    {item.answeredAt ? ` · ${formatDateTimeVi(item.answeredAt)}` : ""}
                  </Typography>
                </Paper>
              ) : (
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  sx={{
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    mt: 2,
                    pt: 1.5,
                    borderTop: `1px dashed ${paletteTokens.hairline}`,
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    Câu hỏi đang ở hàng chờ phản hồi của thành viên lab.
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<ReplyRoundedIcon fontSize="small" />}
                    onClick={() => openReplyDialog(item)}
                  >
                    Trả lời (Demo thành viên lab)
                  </Button>
                </Stack>
              )}
            </Paper>
          );
        })}

        {liveQuestions.length > 0 && seededQa.length > 0 && (
          <Divider>
            <Chip size="small" label="Hỏi đáp đã xác minh trước đó" variant="outlined" />
          </Divider>
        )}

        {seededQa.map((item) => (
          <Paper
            key={item.id}
            variant="outlined"
            sx={{
              p: { xs: 2.25, sm: 2.75 },
              borderRadius: 4,
              bgcolor: paletteTokens.card,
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
                mb: 1.5,
              }}
            >
              <Chip
                size="small"
                icon={<VerifiedRoundedIcon sx={{ fontSize: "16px !important" }} />}
                label="Thành viên lab đã xác minh"
                sx={{
                  bgcolor: paletteTokens.successBg,
                  color: paletteTokens.successMain,
                  "& .MuiChip-icon": { color: paletteTokens.successMain },
                }}
              />
              <Typography variant="caption" color="text.secondary">
                Cập nhật {formatDateVi(item.answeredAt)}
              </Typography>
            </Stack>

            <Typography variant="subtitle1" sx={{ color: paletteTokens.navy, fontWeight: 700 }}>
              {item.question}
            </Typography>

            <Paper
              sx={{
                mt: 2,
                p: 2,
                borderRadius: 3,
                bgcolor: paletteTokens.tonal,
                borderLeft: `3px solid ${paletteTokens.navy}`,
              }}
            >
              <Typography variant="body2" sx={{ color: paletteTokens.navy }}>
                {item.answer}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 1.25, fontWeight: 600 }}
              >
                {item.answeredBy} · {formatDateVi(item.answeredAt)}
              </Typography>
            </Paper>
          </Paper>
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
          Trả lời câu hỏi (Demo thành viên lab)
        </DialogTitle>
        <DialogContent dividers>
          {replyTarget && (
            <Stack spacing={2.25}>
              <Paper sx={{ p: 2, borderRadius: 3, bgcolor: paletteTokens.tonal }}>
                <Chip
                  size="small"
                  label={`Mã: ${replyTarget.referenceCode}`}
                  sx={{ mb: 1, bgcolor: paletteTokens.card, fontWeight: 700 }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {replyTarget.question}
                </Typography>
              </Paper>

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
                helperText="Từ 3 đến 80 ký tự. Ví dụ: Anh Minh K65, nhóm ROS 2."
                slotProps={{ htmlInput: { maxLength: 80 } }}
              />

              <TextField
                label="Nội dung phản hồi xác minh"
                value={answer}
                onChange={(event) => {
                  setAnswer(event.target.value);
                  if (replyError) setReplyError("");
                }}
                fullWidth
                multiline
                minRows={4}
                placeholder="Chia sẻ cụ thể lộ trình học, thời gian sinh hoạt hoặc đầu việc cho sinh viên mới..."
                helperText={`${answer.trim().length}/1.500 ký tự (tối thiểu 10 ký tự).`}
                slotProps={{ htmlInput: { maxLength: 1500 } }}
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={closeReplyDialog} disabled={isSubmittingReply}>
            Hủy
          </Button>
          <Button
            variant="contained"
            onClick={() => void handleSubmitReply()}
            disabled={isSubmittingReply}
            startIcon={
              isSubmittingReply ? <CircularProgress size={16} color="inherit" /> : <ReplyRoundedIcon />
            }
          >
            {isSubmittingReply ? "Đang lưu..." : "Gửi phản hồi xác minh"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackbarMessage)}
        autoHideDuration={4000}
        onClose={() => setSnackbarMessage("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbarSeverity}
          variant="filled"
          onClose={() => setSnackbarMessage("")}
          sx={{ borderRadius: 3 }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
