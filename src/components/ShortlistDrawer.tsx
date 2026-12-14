"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import {
  readStudentWorkspace,
  removeSavedQuestionCode,
  SHORTLIST_STAGE_LABELS,
  toggleShortlistLab,
  updateShortlistStage,
  WORKSPACE_UPDATED_EVENT,
  type ShortlistStage,
  type StudentWorkspaceState,
} from "@/lib/student-workspace";
import { paletteTokens } from "@/theme/theme";

const STAGES: ShortlistStage[] = ["watching", "asked", "emailed", "interviewing"];

export default function ShortlistDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [tab, setTab] = useState(0);
  const [workspace, setWorkspace] = useState<StudentWorkspaceState>({
    shortlist: [],
    savedCodes: [],
  });
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setWorkspace(readStudentWorkspace());
    sync();
    window.addEventListener(WORKSPACE_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(WORKSPACE_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setNotice(`Đã sao chép mã ${code}.`);
    } catch {
      setNotice("Không sao chép tự động được, hãy bôi đen mã để copy.");
    }
  }

  const compareSlugs = workspace.shortlist.slice(0, 3).map((item) => item.slug);

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "100%", sm: 420 },
              bgcolor: paletteTokens.paper,
            },
          },
        }}
      >
        <Stack sx={{ height: "100%" }}>
          <Stack
            direction="row"
            sx={{
              p: 2.5,
              bgcolor: paletteTokens.card,
              borderBottom: `1px solid ${paletteTokens.hairline}`,
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="h3" sx={{ color: paletteTokens.navy }}>
                Nhật ký xin lab
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Lưu cục bộ trên trình duyệt, không cần đăng nhập
              </Typography>
            </Box>
            <IconButton aria-label="Đóng nhật ký xin lab" onClick={onClose}>
              <CloseRoundedIcon />
            </IconButton>
          </Stack>

          <Box sx={{ bgcolor: paletteTokens.card, borderBottom: `1px solid ${paletteTokens.hairline}` }}>
            <Tabs value={tab} onChange={(_e, v: number) => setTab(v)} variant="fullWidth">
              <Tab label={`Lab đã lưu (${workspace.shortlist.length})`} />
              <Tab label={`Mã HLF (${workspace.savedCodes.length})`} />
            </Tabs>
          </Box>

          <Box sx={{ p: 2.5, flexGrow: 1, overflowY: "auto" }}>
            {tab === 0 ? (
              workspace.shortlist.length > 0 ? (
                <Stack spacing={2}>
                  {compareSlugs.length >= 2 && (
                    <Button
                      component={Link}
                      href={`/compare?labs=${compareSlugs.join(",")}`}
                      onClick={onClose}
                      variant="contained"
                      color="primary"
                      startIcon={<CompareArrowsRoundedIcon />}
                      fullWidth
                    >
                      So sánh {compareSlugs.length} lab đầu tiên
                    </Button>
                  )}

                  {workspace.shortlist.map((entry) => (
                    <Box
                      key={entry.slug}
                      sx={{
                        p: 2.25,
                        bgcolor: paletteTokens.card,
                        borderRadius: "16px",
                        border: `1px solid ${paletteTokens.hairline}`,
                      }}
                    >
                      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                            {entry.faculty}
                          </Typography>
                          <Typography
                            component={Link}
                            href={`/labs/${entry.slug}`}
                            onClick={onClose}
                            variant="subtitle1"
                            sx={{
                              color: paletteTokens.navy,
                              "&:hover": { textDecoration: "underline" },
                            }}
                          >
                            {entry.name}
                          </Typography>
                        </Box>

                        <IconButton
                          size="small"
                          aria-label={`Bỏ lưu ${entry.name}`}
                          onClick={() => toggleShortlistLab(entry)}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </Stack>

                      <Stack direction="row" spacing={1.5} sx={{ mt: 2, alignItems: "center", justifyContent: "space-between" }}>
                        <Select
                          size="small"
                          value={entry.stage}
                          onChange={(e) => updateShortlistStage(entry.slug, e.target.value as ShortlistStage)}
                          aria-label={`Trạng thái của ${entry.name}`}
                          sx={{
                            minWidth: 165,
                            fontSize: "0.875rem",
                            bgcolor: paletteTokens.paper,
                            borderRadius: "10px",
                          }}
                        >
                          {STAGES.map((stage) => (
                            <MenuItem key={stage} value={stage}>
                              {SHORTLIST_STAGE_LABELS[stage]}
                            </MenuItem>
                          ))}
                        </Select>

                        <Button
                          component={Link}
                          href={`/labs/${entry.slug}`}
                          onClick={onClose}
                          size="small"
                          variant="text"
                          sx={{ color: paletteTokens.navy }}
                        >
                          Mở hồ sơ
                        </Button>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Box
                  sx={{
                    p: 3,
                    bgcolor: paletteTokens.card,
                    borderRadius: "16px",
                    border: `1px solid ${paletteTokens.hairline}`,
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom>
                    Chưa có phòng lab nào được lưu
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Bấm nút Lưu lab trên danh bạ hoặc mục Gợi ý nhanh để theo dõi tiến độ hỏi thăm
                    và gửi email cho từng phòng lab.
                  </Typography>
                </Box>
              )
            ) : workspace.savedCodes.length > 0 ? (
              <Stack spacing={2}>
                {workspace.savedCodes.map((item) => (
                  <Box
                    key={item.code}
                    sx={{
                      p: 2.25,
                      bgcolor: paletteTokens.card,
                      borderRadius: "16px",
                      border: `1px solid ${paletteTokens.hairline}`,
                    }}
                  >
                    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                      <Chip
                        label={item.code}
                        size="small"
                        className="hlf-tabular"
                        sx={{
                          bgcolor: paletteTokens.tonal,
                          color: paletteTokens.navy,
                          fontWeight: 700,
                        }}
                      />
                      <Stack direction="row" spacing={0.5}>
                        <IconButton
                          size="small"
                          aria-label={`Sao chép mã ${item.code}`}
                          onClick={() => void copyCode(item.code)}
                        >
                          <ContentCopyRoundedIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          aria-label={`Xóa mã ${item.code}`}
                          onClick={() => removeSavedQuestionCode(item.code)}
                        >
                          <DeleteOutlineRoundedIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </Stack>

                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, display: "block" }}>
                      {item.labName}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.75, color: paletteTokens.navy }}>
                      {item.questionPreview}
                    </Typography>
                    <Button
                      component={Link}
                      href={`/labs/${item.labSlug}#qa`}
                      onClick={onClose}
                      size="small"
                      variant="text"
                      sx={{ mt: 1, px: 0, color: paletteTokens.goldDark }}
                    >
                      Kiểm tra phản hồi trên trang lab
                    </Button>
                  </Box>
                ))}
              </Stack>
            ) : (
              <Box
                sx={{
                  p: 3,
                  bgcolor: paletteTokens.card,
                  borderRadius: "16px",
                  border: `1px solid ${paletteTokens.hairline}`,
                }}
              >
                <Typography variant="subtitle1" gutterBottom>
                  Chưa có mã theo dõi HLF nào
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Mỗi khi bạn gửi câu hỏi ẩn danh cho một phòng lab, mã HLF-XXXX sẽ tự động được
                  lưu tại đây để bạn quay lại kiểm tra phản hồi.
                </Typography>
              </Box>
            )}
          </Box>
        </Stack>
      </Drawer>

      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={2500}
        onClose={() => setNotice(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      </Snackbar>
    </>
  );
}
