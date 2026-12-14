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
import Grid from "@mui/material/Grid";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import type { EmailTemplate } from "@/lib/labs";
import { paletteTokens } from "@/theme/theme";

const EMAIL_CHECKLIST_ITEMS = [
  "Đính kèm CV ngắn (1 trang PDF, ghi rõ môn nền tảng & dự án)",
  "Gắn link GitHub / Portfolio hoặc bài tập lớn tiêu biểu",
  "Đọc kỹ lại tên thầy/cô và tên phòng lab trước khi bấm gửi",
] as const;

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
  const [studentName, setStudentName] = useState("");
  const [studentMajor, setStudentMajor] = useState("");
  const [studentSkills, setStudentSkills] = useState("");
  const [checkedItems, setCheckedItems] = useState<boolean[]>(() =>
    EMAIL_CHECKLIST_ITEMS.map(() => false),
  );

  function applyQuickProfile() {
    if (!currentTemplate) return;
    let subject = currentTemplate.subject;
    let body = currentTemplate.body;

    const name = studentName.trim();
    const major = studentMajor.trim();
    const skills = studentSkills.trim();

    if (name) {
      subject = subject.replaceAll("[Họ tên - Khóa]", major ? `${name} - ${major}` : name);
      body = body.replaceAll("[Họ và tên]", name);
    }
    if (major) {
      body = body
        .replaceAll("[Tên ngành]", major)
        .replaceAll("khóa [K6X], ngành ", "ngành ")
        .replaceAll("năm [2/3/4] ngành ", "ngành ");
    }
    if (skills) {
      body = body
        .replaceAll("[môn học hoặc kỹ năng liên quan]", skills)
        .replaceAll(
          "[liệt kê 2-3 kỹ năng như Python, C++, CAD, xử lý thí nghiệm hoặc Git]",
          skills,
        );
    }

    setDrafts((prev) =>
      prev.map((item, idx) => (idx === activeIndex ? { subject, body } : item)),
    );
    setSnackbar({
      message: "Đã điền thông tin cá nhân vào mẫu email.",
      severity: "success",
    });
  }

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

          <Box
            sx={{
              p: 2.25,
              bgcolor: paletteTokens.paper,
              borderRadius: "14px",
              border: `1px solid ${paletteTokens.hairline}`,
            }}
          >
            <Typography variant="subtitle2" sx={{ color: paletteTokens.navy, mb: 1.5 }}>
              Điền nhanh thông tin của bạn (tùy chọn)
            </Typography>
            <Grid container spacing={1.5}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  label="Họ và tên"
                  placeholder="Nguyễn Văn A"
                  size="small"
                  fullWidth
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  label="Khóa / Ngành học"
                  placeholder="K68 - Khoa học máy tính"
                  size="small"
                  fullWidth
                  value={studentMajor}
                  onChange={(e) => setStudentMajor(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  label="Kỹ năng / Môn nổi bật"
                  placeholder="Python, C++, Git, PyTorch"
                  size="small"
                  fullWidth
                  value={studentSkills}
                  onChange={(e) => setStudentSkills(e.target.value)}
                />
              </Grid>
            </Grid>
            <Button
              size="small"
              variant="outlined"
              color="primary"
              onClick={applyQuickProfile}
              disabled={!studentName.trim() && !studentMajor.trim() && !studentSkills.trim()}
              sx={{ mt: 1.5 }}
            >
              Điền tự động vào mẫu email
            </Button>
          </Box>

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

          <Box
            sx={{
              p: 2,
              bgcolor: paletteTokens.tonal,
              borderRadius: "14px",
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.navy, display: "block", mb: 0.75 }}>
              Checklist trước khi bấm gửi
            </Typography>
            <Stack spacing={0.25}>
              {EMAIL_CHECKLIST_ITEMS.map((label, idx) => (
                <FormControlLabel
                  key={label}
                  sx={{ m: 0 }}
                  control={
                    <Checkbox
                      size="small"
                      checked={checkedItems[idx] ?? false}
                      onChange={() =>
                        setCheckedItems((prev) =>
                          prev.map((val, itemIdx) => (itemIdx === idx ? !val : val)),
                        )
                      }
                    />
                  }
                  label={<Typography variant="caption" sx={{ color: paletteTokens.navy }}>{label}</Typography>}
                />
              ))}
            </Stack>
          </Box>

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
