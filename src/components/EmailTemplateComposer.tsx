"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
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
  const templatesSignature = templates.map((tpl) => `${tpl.id}:${tpl.subject}`).join("|");
  const [drafts, setDrafts] = useState(() =>
    templates.map((tpl) => ({
      subject: tpl.subject,
      body: tpl.body,
    })),
  );
  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "warning";
  } | null>(null);

  useEffect(() => {
    setDrafts(
      templates.map((tpl) => ({
        subject: tpl.subject,
        body: tpl.body,
      })),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templatesSignature]);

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
    setSnackbar({
      message: "Đã khôi phục mẫu email gốc.",
      severity: "success",
    });
  }

  async function copyDraft() {
    const fullText = `Tiêu đề: ${currentDraft.subject}\n\n${currentDraft.body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setSnackbar({
        message: "Đã sao chép tiêu đề và nội dung email.",
        severity: "success",
      });
    } catch {
      setSnackbar({
        message: "Trình duyệt chưa cấp quyền sao chép tự động. Hãy chọn văn bản và copy thủ công.",
        severity: "warning",
      });
    }
  }

  return (
    <Box
      component="section"
      id="mau-email"
      aria-labelledby="email-composer-title"
      sx={{ mt: 7, scrollMarginTop: 90 }}
    >
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography id="email-composer-title" variant="h2">
          Mẫu email liên hệ
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "60ch" }}>
          Chọn mục đích liên hệ, điền thông tin cá nhân vào phần trong ngoặc vuông rồi sao chép hoặc
          mở ứng dụng email.
        </Typography>
      </Stack>

      <Box
        sx={{
          bgcolor: paletteTokens.card,
          borderRadius: "20px",
          border: `1px solid ${paletteTokens.hairline}`,
          overflow: "hidden",
        }}
      >
        <Box sx={{ bgcolor: paletteTokens.tonal, px: 1.5, borderBottom: `1px solid ${paletteTokens.hairline}` }}>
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

        <Stack spacing={2.5} sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          {!hasVerifiedEmail ? (
            <Alert severity="warning">
              Trang chính thức chưa công bố email của lab này. Hãy sao chép mẫu bên dưới và liên hệ
              qua kênh: {contactChannel}.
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
              onClick={resetCurrentDraft}
              sx={{ alignSelf: { xs: "flex-start", sm: "center" } }}
            >
              Khôi phục mẫu gốc
            </Button>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button variant="outlined" onClick={() => void copyDraft()}>
                Sao chép mẫu
              </Button>

              {hasVerifiedEmail ? (
                <Button component="a" href={mailtoHref} variant="contained" color="primary">
                  Mở ứng dụng email
                </Button>
              ) : (
                <Tooltip
                  title="Chưa có email xác minh, hãy sao chép nội dung để gửi qua kênh khác."
                  arrow
                >
                  <Box component="span" sx={{ display: "inline-flex" }}>
                    <Button variant="contained" disabled sx={{ width: "100%" }}>
                      Mở ứng dụng email
                    </Button>
                  </Box>
                </Tooltip>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Box>

      <Snackbar
        open={Boolean(snackbar)}
        autoHideDuration={3500}
        onClose={() => setSnackbar(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar?.severity ?? "success"}
          variant="filled"
          onClose={() => setSnackbar(null)}
        >
          {snackbar?.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
