"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Paper from "@mui/material/Paper";
import Tooltip from "@mui/material/Tooltip";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import {
  readStudentWorkspace,
  toggleShortlistLab,
  WORKSPACE_UPDATED_EVENT,
} from "@/lib/student-workspace";
import {
  filterLabs,
  recruitmentStatuses,
  type LabCategory,
  type LabSummary,
  type RecruitmentStatusFilter,
} from "@/lib/labs";
import { formatDateVi, RecruitmentBadge, VerificationBadge } from "@/components/LabBadges";
import { paletteTokens } from "@/theme/theme";

const MAX_COMPARE_LABS = 3;

export default function LabCatalogExplorer({
  initialLabs,
  categories,
  disclaimer,
  isRefreshing = false,
  onRefresh,
}: {
  initialLabs: LabSummary[];
  categories: LabCategory[];
  disclaimer: string;
  isRefreshing?: boolean;
  isFromCache?: boolean;
  cachedAt?: number | null;
  onRefresh?: () => Promise<void>;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LabCategory>("Tất cả");
  const [recruitmentStatus, setRecruitmentStatus] = useState<RecruitmentStatusFilter>("Tất cả");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setSavedSlugs(readStudentWorkspace().shortlist.map((item) => item.slug));
    sync();
    window.addEventListener(WORKSPACE_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(WORKSPACE_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const [refreshNotice, setRefreshNotice] = useState<{
    message: string;
    severity: "info" | "warning";
  } | null>(null);

  const visibleLabs = useMemo(
    () => filterLabs(query, category, initialLabs, recruitmentStatus),
    [query, category, initialLabs, recruitmentStatus],
  );

  const selectedLabs = useMemo(
    () =>
      selectedSlugs
        .map((slug) => initialLabs.find((lab) => lab.slug === slug))
        .filter((lab): lab is LabSummary => Boolean(lab)),
    [selectedSlugs, initialLabs],
  );

  const hasActiveFilters =
    query.trim().length > 0 || category !== "Tất cả" || recruitmentStatus !== "Tất cả";

  function toggleCompare(slug: string) {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= MAX_COMPARE_LABS) {
        return prev;
      }
      return [...prev, slug];
    });
  }

  function resetFilters() {
    setQuery("");
    setCategory("Tất cả");
    setRecruitmentStatus("Tất cả");
  }

  async function handleManualRefresh() {
    if (!onRefresh) return;
    try {
      await onRefresh();
      setRefreshNotice({
        message: "Đã cập nhật danh bạ phòng lab mới nhất.",
        severity: "info",
      });
    } catch {
      setRefreshNotice({
        message: "Không thể tải lại danh bạ lúc này. Đang giữ nguyên danh sách hiện có.",
        severity: "warning",
      });
    }
  }

  return (
    <Box
      component="section"
      id="danh-ba-lab"
      aria-labelledby="catalog-title"
      sx={{
        pt: { xs: 2, md: 3 },
        pb: selectedLabs.length > 0 ? { xs: 22, md: 16 } : { xs: 8, md: 12 },
        scrollMarginTop: 84,
      }}
    >
      <Container maxWidth="lg">
        <Box
          component="search"
          aria-label="Tìm kiếm và lọc phòng lab"
          sx={{
            display: "block",
            bgcolor: paletteTokens.card,
            borderRadius: "20px",
            border: `1px solid ${paletteTokens.hairline}`,
            p: { xs: 3, md: 4 },
            mb: 4,
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={3}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "stretch", md: "flex-end" },
            }}
          >
            <Box>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <Typography id="catalog-title" variant="h2" className="hlf-tabular">
                  Danh bạ {initialLabs.length} phòng lab HUST
                </Typography>

                {onRefresh && (
                  <Tooltip title="Cập nhật danh bạ mới nhất" arrow>
                    <IconButton
                      size="small"
                      aria-label="Cập nhật danh bạ phòng lab"
                      onClick={() => void handleManualRefresh()}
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
                )}
              </Stack>

              <Typography
                variant="body1"
                color="text.secondary"
                className="hlf-tabular"
                aria-live="polite"
                aria-atomic="true"
                sx={{ mt: 1, maxWidth: "56ch" }}
              >
                Đang hiển thị{" "}
                <Box component="span" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                  {visibleLabs.length} / {initialLabs.length}
                </Box>{" "}
                phòng lab. Đánh dấu tối đa 3 phòng để mở bảng so sánh.
              </Typography>
            </Box>

            <TextField
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              label="Tìm tên lab, chủ đề hoặc đơn vị"
              placeholder="Ví dụ: BK.AI, cảm biến, bán dẫn"
              size="small"
              sx={{ width: { xs: "100%", md: 360 } }}
              slotProps={{
                htmlInput: {
                  autoCorrect: "off",
                  autoCapitalize: "none",
                  spellCheck: false,
                },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: query ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        aria-label="Xóa từ khóa tìm kiếm"
                        onClick={() => setQuery("")}
                      >
                        <CloseRoundedIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : undefined,
                },
              }}
            />
          </Stack>

          <Stack spacing={3} sx={{ mt: 3.5 }}>
            <Box>
              <Typography
                variant="caption"
                sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1.25 }}
              >
                Lĩnh vực nghiên cứu
              </Typography>
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                role="group"
                aria-label="Lọc theo lĩnh vực nghiên cứu"
                sx={{ flexWrap: "wrap" }}
              >
                {categories.map((item) => {
                  const active = category === item;
                  return (
                    <Chip
                      key={item}
                      label={item}
                      clickable
                      aria-pressed={active}
                      onClick={() => setCategory(item)}
                      sx={{
                        bgcolor: active ? paletteTokens.navy : paletteTokens.paper,
                        color: active ? "#FFFFFF" : paletteTokens.navy,
                        "&:hover": {
                          bgcolor: active ? paletteTokens.navyLight : paletteTokens.tonal,
                        },
                      }}
                    />
                  );
                })}
              </Stack>
            </Box>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "flex-end" },
              }}
            >
              <Box>
                <Typography
                  variant="caption"
                  sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1.25 }}
                >
                  Trạng thái tuyển thành viên
                </Typography>
                <Stack
                  direction="row"
                  useFlexGap
                  spacing={1}
                  role="group"
                  aria-label="Lọc theo trạng thái tuyển"
                  sx={{ flexWrap: "wrap" }}
                >
                  {recruitmentStatuses.map((status) => {
                    const active = recruitmentStatus === status;
                    return (
                      <Chip
                        key={status}
                        label={status}
                        clickable
                        aria-pressed={active}
                        onClick={() => setRecruitmentStatus(status)}
                        sx={{
                          bgcolor: active ? paletteTokens.goldDark : paletteTokens.paper,
                          color: active ? "#FFFFFF" : paletteTokens.navy,
                          "&:hover": {
                            bgcolor: active ? "#962D20" : paletteTokens.goldContainer,
                          },
                        }}
                      />
                    );
                  })}
                </Stack>
              </Box>

              {hasActiveFilters && (
                <Button size="small" variant="outlined" onClick={resetFilters}>
                  Đặt lại bộ lọc
                </Button>
              )}
            </Stack>
          </Stack>
        </Box>

        {visibleLabs.length > 0 ? (
          <Grid container spacing={3}>
            {visibleLabs.map((lab) => {
              const isSelected = selectedSlugs.includes(lab.slug);
              const compareDisabled = !isSelected && selectedSlugs.length >= MAX_COMPARE_LABS;

              return (
                <Grid key={lab.slug} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      bgcolor: isSelected ? paletteTokens.tonal : paletteTokens.card,
                      borderColor: isSelected ? paletteTokens.navy : paletteTokens.hairline,
                      "&:hover": {
                        borderColor: paletteTokens.navyLight,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3.5, pb: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <Stack
                        direction="row"
                        useFlexGap
                        spacing={1}
                        sx={{ flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}
                      >
                        <RecruitmentBadge status={lab.recruitmentStatus} />
                        <VerificationBadge
                          status={lab.verificationStatus}
                          unverifiedFields={lab.unverifiedFields}
                        />
                      </Stack>

                      <Typography variant="caption" color="text.secondary" sx={{ mt: 2, fontWeight: 600 }}>
                        {lab.faculty}
                      </Typography>

                      <Typography
                        component="h3"
                        variant="h3"
                        sx={{
                          mt: 0.75,
                          color: paletteTokens.navy,
                          "& a": {
                            color: "inherit",
                            textDecoration: "none",
                          },
                          "& a:hover": {
                            textDecoration: "underline",
                            textUnderlineOffset: "4px",
                          },
                        }}
                      >
                        <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          mt: 1.5,
                          color: paletteTokens.navy,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {lab.summary}
                      </Typography>

                      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", mt: 2 }}>
                        {lab.topics.slice(0, 2).map((topic) => (
                          <Chip
                            key={topic}
                            label={topic}
                            size="small"
                            sx={{
                              bgcolor: isSelected ? paletteTokens.card : paletteTokens.paper,
                              color: paletteTokens.navy,
                              fontWeight: 500,
                            }}
                          />
                        ))}
                      </Stack>

                      <Stack spacing={0.5} sx={{ mt: "auto", pt: 2.5 }}>
                        {lab.labHead && (
                          <Typography variant="caption" color="text.secondary">
                            Phụ trách: {lab.labHead}
                          </Typography>
                        )}
                        {lab.location && (
                          <Typography variant="caption" color="text.secondary">
                            Địa điểm: {lab.location}
                          </Typography>
                        )}
                        <Typography variant="caption" color="text.secondary" className="hlf-tabular">
                          Cập nhật: {formatDateVi(lab.updatedAt)}
                        </Typography>
                      </Stack>
                    </CardContent>

                    <CardActions
                      sx={{
                        px: 3.5,
                        py: 2,
                        justifyContent: "space-between",
                        bgcolor: isSelected ? paletteTokens.tonalHover : paletteTokens.tonal,
                      }}
                    >
                      <Tooltip
                        title={
                          compareDisabled
                            ? "Bạn chỉ chọn được tối đa 3 phòng lab cùng lúc."
                            : ""
                        }
                        arrow
                      >
                        <FormControlLabel
                          sx={{ m: 0 }}
                          control={
                            <Checkbox
                              size="small"
                              checked={isSelected}
                              disabled={compareDisabled}
                              onChange={() => toggleCompare(lab.slug)}
                              slotProps={{ input: { "aria-label": `So sánh ${lab.name}` } }}
                            />
                          }
                          label={
                            <Typography variant="caption" sx={{ fontWeight: 600, color: paletteTokens.navy }}>
                              So sánh
                            </Typography>
                          }
                        />
                      </Tooltip>

                      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                        <Tooltip title={savedSlugs.includes(lab.slug) ? "Bỏ lưu khỏi nhật ký" : "Lưu vào nhật ký xin lab"} arrow>
                          <IconButton
                            size="small"
                            aria-label={savedSlugs.includes(lab.slug) ? `Bỏ lưu ${lab.name}` : `Lưu ${lab.name}`}
                            onClick={() => toggleShortlistLab(lab)}
                            sx={{
                              color: savedSlugs.includes(lab.slug)
                                ? paletteTokens.goldDark
                                : paletteTokens.textSecondary,
                            }}
                          >
                            {savedSlugs.includes(lab.slug) ? (
                              <BookmarkRoundedIcon fontSize="small" />
                            ) : (
                              <BookmarkBorderRoundedIcon fontSize="small" />
                            )}
                          </IconButton>
                        </Tooltip>

                        <Button
                          component={Link}
                          href={`/labs/${lab.slug}`}
                          size="small"
                          variant="contained"
                          color="primary"
                        >
                          Xem hồ sơ
                        </Button>
                      </Stack>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <Box
            sx={{
              p: { xs: 4, md: 6 },
              bgcolor: paletteTokens.card,
              borderRadius: "20px",
              border: `1px solid ${paletteTokens.hairline}`,
            }}
          >
            <Typography variant="h3" gutterBottom>
              Không tìm thấy phòng lab khớp bộ lọc
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: "52ch" }}>
              Rút ngắn từ khóa hoặc chuyển lĩnh vực và trạng thái tuyển về Tất cả.
            </Typography>
            <Button variant="contained" color="primary" onClick={resetFilters}>
              Đặt lại bộ lọc
            </Button>
          </Box>
        )}

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 4, maxWidth: "66ch" }}
        >
          {disclaimer}
        </Typography>
      </Container>

      {selectedLabs.length > 0 && (
        <Paper
          sx={{
            position: "fixed",
            bottom: { xs: 12, sm: 20 },
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: (muiTheme) => muiTheme.zIndex.appBar + 10,
            width: { xs: "calc(100% - 24px)", md: "min(960px, calc(100% - 48px))" },
            p: { xs: 2, sm: 2.5 },
            borderRadius: "20px",
            bgcolor: paletteTokens.navy,
            color: "#FFFFFF",
            boxShadow: "0 18px 40px rgba(8, 34, 29, 0.34)",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{
              alignItems: { xs: "stretch", md: "center" },
              justifyContent: "space-between",
            }}
          >
            <Stack spacing={1} sx={{ minWidth: 0 }}>
              <Typography component="p" variant="subtitle1" className="hlf-tabular" sx={{ color: "#FFFFFF" }}>
                Đã chọn {selectedLabs.length} / {MAX_COMPARE_LABS} phòng lab
              </Typography>

              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
                {selectedLabs.map((lab) => (
                  <Chip
                    key={lab.slug}
                    label={lab.name}
                    size="small"
                    onDelete={() => toggleCompare(lab.slug)}
                    sx={{
                      bgcolor: "rgba(255,255,255,0.14)",
                      color: "#FFFFFF",
                      "& .MuiChip-deleteIcon": {
                        color: "rgba(255,255,255,0.8)",
                        "&:hover": { color: "#FFFFFF" },
                      },
                    }}
                  />
                ))}
              </Stack>
            </Stack>

            <Stack direction="row" spacing={1.5} sx={{ justifyContent: "flex-end", flexShrink: 0 }}>
              <Button
                size="small"
                onClick={() => setSelectedSlugs([])}
                sx={{
                  color: "#FFFFFF",
                  bgcolor: "rgba(255,255,255,0.12)",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.2)" },
                }}
              >
                Bỏ chọn
              </Button>
              <Button
                component={Link}
                href={`/compare?labs=${selectedSlugs.join(",")}`}
                size="small"
                variant="contained"
                sx={{
                  bgcolor: paletteTokens.gold,
                  color: paletteTokens.navy,
                  "&:hover": { bgcolor: paletteTokens.goldHover },
                }}
              >
                Mở bảng so sánh
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}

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
