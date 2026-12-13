"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import type { EmailTemplate } from "@/lib/labs";
import { paletteTokens } from "@/theme/theme";

export default function EmailTemplateComposer({
  templates,
  contactEmail,
  contactChannel,
}: {
  templates: EmailTemplate[];
  contactEmail: string;
  contactChannel: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drafts, setDrafts] = useState(() =>
    templates.map((tpl) => ({
      subject: tpl.subject,
      body: tpl.body,
    })),
  );
  const [snackbar, setSnackbar] = useState("");

  const currentTemplate = templates[activeIndex] ?? templates[0];
  const currentDraft = drafts[activeIndex] ?? {
    subject: currentTemplate?.subject ?? "",
    body: currentTemplate?.body ?? "",
  };

  const trimmedEmail = contactEmail.trim();
  const hasVerifiedEmail = trimmedEmail.length > 0;
  const mailtoHref = hasVerifiedEmail
    ? `mailto:${trimmedEmail}?subject=${encodeURIComponent(currentDraft.subject)}&body=${encodeURIComponent(currentDraft.body)}`
    : "";

  function updateDraft(field: "subject" | "body", value: string) {
    setDrafts((prev) =>
      prev.map((item, idx) => (idx === activeIndex ? { ...item, [field]: value } : item)),
    );
  }

  function resetCurrentDraft() {
    if (!currentTemplate) return;
    setDrafts((prev) =>
      prev.map((item, idx) =>
        idx === activeIndex
          ? { subject: currentTemplate.subject, body: currentTemplate.body }
          : item,
      ),
    );
    setSnackbar("Đã khôi phục mẫu email gốc.");
  }

  async function copyDraft() {
    const fullText = `Tiêu đề: ${currentDraft.subject}\n\n${currentDraft.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setSnackbar("Đã sao chép tiêu đề và nội dung email.");
    } catch {
      setSnackbar("Trình duyệt chưa cấp quyền sao chép tự động. Bạn có thể chọn và copy trực tiếp.");
    }
  }

  return (
    <Box
      component="section"
      id="mau-email"
      aria-labelledby="email-composer-title"
      sx={{ mt: 5, pt: 4, borderTop: `1px solid ${paletteTokens.hairline}`, scrollMarginTop: 90 }}
    >
      <Stack spacing={1} sx={{ mb: 2.5 }}>
        <Typography id="email-composer-title" variant="h4" sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" } }}>
          Mẫu email liên hệ phòng lab
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Chọn mục đích liên hệ, điền thông tin cá nhân vào các phần trong ngoặc vuông rồi sao chép hoặc mở ứng dụng email.
        </Typography>
      </Stack>

      <Paper variant="outlined" sx={{ borderRadius: 4, overflow: "hidden", bgcolor: paletteTokens.card }}>
        <Box sx={{ borderBottom: `1px solid ${paletteTokens.hairline}`, bgcolor: paletteTokens.tonal, px: 1 }}>
          <Tabs
            value={activeIndex}
            onChange={(_event, newValue: number) => setActiveIndex(newValue)}
            aria-label="Chọn loại mẫu email"
            variant="scrollable"
            scrollButtons="auto"
          >
            {templates.map((tpl) => (
              <Tab key={tpl.id} label={tpl.label} />
            ))}
          </Tabs>
        </Box>

        <Stack spacing={2.5} sx={{ p: { xs: 2.25, sm: 3 } }}>
          {!hasVerifiedEmail ? (
            <Alert severity="warning">
              Email trực tiếp của lab này đang ở trạng thái <strong>Chưa xác minh</strong>. Bạn hãy sao chép mẫu bên dưới và liên hệ qua kênh: {contactChannel}.
            </Alert>
          ) : (
            <Alert severity="info">
              Người nhận dự kiến: <strong>{trimmedEmail}</strong> ({contactChannel}).
            </Alert>
          )}

          <TextField
            label="Tiêu đề email"
            value={currentDraft.subject}
            onChange={(event) => updateDraft("subject", event.target.value)}
            fullWidth
            size="small"
          />

          <TextField
            label="Nội dung email"
            value={currentDraft.body}
            onChange={(event) => updateDraft("body", event.target.value)}
            fullWidth
            multiline
            minRows={10}
          />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "stretch", sm: "center" },
            }}
          >
            <Button
              size="small"
              variant="text"
              startIcon={<RestartAltRoundedIcon fontSize="small" />}
              onClick={resetCurrentDraft}
              sx={{ alignSelf: { xs: "flex-start", sm: "center" } }}
            >
              Khôi phục mẫu gốc
            </Button>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
              <Button
                variant="outlined"
                startIcon={<ContentCopyRoundedIcon fontSize="small" />}
                onClick={() => void copyDraft()}
              >
                Sao chép mẫu
              </Button>

              {hasVerifiedEmail ? (
                <Button
                  component="a"
                  href={mailtoHref}
                  variant="contained"
                  color="primary"
                  startIcon={<MailOutlineRoundedIcon fontSize="small" />}
                >
                  Mở ứng dụng email
                </Button>
              ) : (
                <Tooltip
                  title="Email liên hệ chưa xác minh, hãy sao chép nội dung để gửi qua kênh khác."
                  arrow
                >
                  <Box component="span" sx={{ display: "inline-flex" }}>
                    <Button
                      variant="contained"
                      disabled
                      startIcon={<MailOutlineRoundedIcon fontSize="small" />}
                      sx={{ width: "100%" }}
                    >
                      Mở ứng dụng email
                    </Button>
                  </Box>
                </Tooltip>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Paper>

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={3500}
        onClose={() => setSnackbar("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setSnackbar("")}
          sx={{ borderRadius: 3 }}
        >
          {snackbar}
        </Alert>
      </Snackbar>
    </Box>
  );
}
