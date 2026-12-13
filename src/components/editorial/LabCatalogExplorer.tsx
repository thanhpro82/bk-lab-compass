"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import UpdateRoundedIcon from "@mui/icons-material/UpdateRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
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

function formatCacheTime(timestamp: number | null): string {
  if (!timestamp) return "";
  return new Date(timestamp).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function LabCatalogExplorer({
  initialLabs,
  categories,
  disclaimer,
  isRefreshing = false,
  isFromCache = false,
  cachedAt = null,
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
  const [refreshNotice, setRefreshNotice] = useState("");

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
      setRefreshNotice("Đã cập nhật danh bạ phòng lab mới nhất từ MongoDB.");
    } catch {
      setRefreshNotice("Không thể tải lại lúc này, đang dùng dữ liệu đã lưu trên trình duyệt.");
    }
  }

  const cacheTimeLabel = formatCacheTime(cachedAt);
  const cacheTooltip = isFromCache
    ? `Đọc tức thì từ bộ nhớ đệm trình duyệt${cacheTimeLabel ? ` (lưu lúc ${cacheTimeLabel})` : ""}. Bấm nút làm mới để tải lại từ MongoDB.`
    : `Đã đồng bộ trực tiếp từ MongoDB Atlas${cacheTimeLabel ? ` lúc ${cacheTimeLabel}` : ""} và lưu đệm 10 phút.`;

  return (
    <Box
      component="section"
      id="danh-ba-lab"
      aria-labelledby="catalog-title"
      sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: 84 }}
    >
      <Container maxWidth="lg">
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 5,
            bgcolor: paletteTokens.card,
            mb: 3.5,
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2.5}
            sx={{
              justifyContent: "space-between",
              alignItems: { xs: "stretch", md: "flex-end" },
            }}
          >
            <Box>
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                sx={{ flexWrap: "wrap", alignItems: "center" }}
              >
                <Typography
                  id="catalog-title"
                  variant="h2"
                  sx={{ fontSize: { xs: "1.65rem", md: "2.1rem" } }}
                >
                  Danh bạ {initialLabs.length} phòng lab HUST
                </Typography>

                <Tooltip title={cacheTooltip} arrow>
                  <Chip
                    size="small"
                    icon={<BoltRoundedIcon sx={{ fontSize: "15px !important" }} />}
                    label={
                      isRefreshing
                        ? "Đang đồng bộ..."
                        : isFromCache
                          ? "Cache trình duyệt"
                          : "MongoDB trực tiếp"
                    }
                    sx={{
                      bgcolor: paletteTokens.tonal,
                      color: paletteTokens.navy,
                      fontSize: "0.75rem",
                      "& .MuiChip-icon": { color: paletteTokens.goldDark },
                    }}
                  />
                </Tooltip>

                {onRefresh && (
                  <Tooltip title="Làm mới danh bạ từ MongoDB" arrow>
                    <IconButton
                      size="small"
                      aria-label="Làm mới danh bạ phòng lab"
                      onClick={() => void handleManualRefresh()}
                      disabled={isRefreshing}
                      sx={{
                        border: `1px solid ${paletteTokens.hairline}`,
                        bgcolor: paletteTokens.paper,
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

              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                Hiển thị{" "}
                <Box component="span" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                  {visibleLabs.length} / {initialLabs.length}
                </Box>{" "}
                phòng lab khớp bộ lọc. Chọn tối đa 3 lab để so sánh cạnh nhau.
              </Typography>
            </Box>

            <TextField
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              label="Tìm theo tên lab, chủ đề hoặc viện"
              placeholder="Ví dụ: BK.AI, cảm biến, bán dẫn..."
              size="small"
              sx={{ width: { xs: "100%", md: 360 } }}
              slotProps={{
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

          <Divider sx={{ my: 2.5 }} />

          <Stack spacing={2}>
            <Box>
              <Typography
                variant="caption"
                sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1 }}
              >
                Lĩnh vực nghiên cứu ({categories.length})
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
                      onClick={() => setCategory(item)}
                      variant={active ? "filled" : "outlined"}
                      color={active ? "primary" : "default"}
                      sx={{
                        bgcolor: active ? paletteTokens.navy : paletteTokens.card,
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
              spacing={1.5}
              sx={{
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
              }}
            >
              <Box>
                <Typography
                  variant="caption"
                  sx={{ display: "block", fontWeight: 700, color: paletteTokens.textSecondary, mb: 1 }}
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
                        size="small"
                        onClick={() => setRecruitmentStatus(status)}
                        variant={active ? "filled" : "outlined"}
                        sx={{
                          bgcolor: active ? paletteTokens.goldDark : paletteTokens.paper,
                          color: active ? "#FFFFFF" : paletteTokens.navy,
                          borderColor: active ? paletteTokens.goldDark : paletteTokens.hairline,
                          "&:hover": {
                            bgcolor: active ? "#6E3F0B" : paletteTokens.goldContainer,
                          },
                        }}
                      />
                    );
                  })}
                </Stack>
              </Box>

              {hasActiveFilters && (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<RestartAltRoundedIcon fontSize="small" />}
                  onClick={resetFilters}
                >
                  Đặt lại bộ lọc
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>

        {visibleLabs.length > 0 ? (
          <Grid container spacing={2.5}>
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
                      borderColor: isSelected ? paletteTokens.navy : paletteTokens.hairline,
                      boxShadow: isSelected ? `0 0 0 1px ${paletteTokens.navy}` : "none",
                      "&:hover": {
                        borderColor: paletteTokens.navyLight,
                        transform: "translateY(-2px)",
                        boxShadow: "0 10px 24px rgba(11, 37, 55, 0.08)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2.75, pb: 2, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
                      >
                        <Box
                          aria-hidden="true"
                          sx={{
                            width: 44,
                            height: 44,
                            borderRadius: "14px",
                            display: "grid",
                            placeItems: "center",
                            bgcolor: paletteTokens.navy,
                            color: "#FFFFFF",
                            fontFamily: 'var(--font-heading, "Plus Jakarta Sans"), sans-serif',
                            fontWeight: 800,
                            fontSize: "0.8rem",
                            flexShrink: 0,
                          }}
                        >
                          {lab.initials}
                        </Box>

                        <Stack
                          direction="row"
                          useFlexGap
                          spacing={0.75}
                          sx={{ flexWrap: "wrap", justifyContent: "flex-end" }}
                        >
                          <VerificationBadge
                            status={lab.verificationStatus}
                            unverifiedFields={lab.unverifiedFields}
                          />
                        </Stack>
                      </Stack>

                      <Typography variant="caption" color="text.secondary" sx={{ mt: 2, fontWeight: 500 }}>
                        {lab.faculty}
                      </Typography>

                      <Typography
                        component={Link}
                        href={`/labs/${lab.slug}`}
                        variant="h6"
                        sx={{
                          mt: 0.5,
                          color: paletteTokens.navy,
                          textDecoration: "none",
                          "&:hover": { textDecoration: "underline", textUnderlineOffset: "4px" },
                        }}
                      >
                        {lab.name}
                      </Typography>

                      <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap", mt: 1.25 }}>
                        <RecruitmentBadge status={lab.recruitmentStatus} />
                        <Chip
                          size="small"
                          label={lab.category}
                          variant="outlined"
                          sx={{ bgcolor: paletteTokens.paper, color: paletteTokens.textSecondary }}
                        />
                      </Stack>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mt: 1.5,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {lab.summary}
                      </Typography>

                      <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap", mt: 2 }}>
                        {lab.topics.slice(0, 2).map((topic) => (
                          <Chip
                            key={topic}
                            label={topic}
                            size="small"
                            sx={{
                              borderRadius: "8px",
                              bgcolor: paletteTokens.tonal,
                              color: paletteTokens.navy,
                              fontWeight: 500,
                              fontSize: "0.75rem",
                              height: 26,
                            }}
                          />
                        ))}
                      </Stack>

                      <Stack spacing={0.5} sx={{ mt: "auto", pt: 2, color: paletteTokens.textSecondary }}>
                        {lab.labHead && (
                          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                            <PersonOutlineRoundedIcon sx={{ fontSize: 15, flexShrink: 0 }} />
                            <Typography variant="caption" color="text.secondary" noWrap>
                              {lab.labHead}
                            </Typography>
                          </Stack>
                        )}
                        {lab.location && (
                          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                            <PlaceOutlinedIcon sx={{ fontSize: 15, flexShrink: 0 }} />
                            <Typography variant="caption" color="text.secondary" noWrap>
                              {lab.location}
                            </Typography>
                          </Stack>
                        )}
                        <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                          <UpdateRoundedIcon sx={{ fontSize: 15, flexShrink: 0 }} />
                          <Typography variant="caption" color="text.secondary">
                            Cập nhật: {formatDateVi(lab.updatedAt)}
                          </Typography>
                        </Stack>
                      </Stack>
                    </CardContent>

                    <Divider />

                    <CardActions
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        justifyContent: "space-between",
                        bgcolor: paletteTokens.paper,
                      }}
                    >
                      <Tooltip
                        title={
                          compareDisabled
                            ? "Bạn chỉ có thể chọn tối đa 3 phòng lab để so sánh cùng lúc."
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
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>
                              So sánh
                            </Typography>
                          }
                        />
                      </Tooltip>

                      <Button
                        component={Link}
                        href={`/labs/${lab.slug}`}
                        size="small"
                        variant="contained"
                        color="primary"
                        endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                      >
                        Xem hồ sơ
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 5,
              textAlign: "center",
              bgcolor: paletteTokens.card,
              borderStyle: "dashed",
            }}
          >
            <Typography variant="h5" gutterBottom>
              Chưa tìm thấy phòng lab khớp bộ lọc.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 460, mx: "auto" }}>
              Thử rút ngắn từ khóa hoặc chuyển trạng thái tuyển và lĩnh vực về Tất cả.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<RestartAltRoundedIcon />}
              onClick={resetFilters}
            >
              Đặt lại bộ lọc
            </Button>
          </Paper>
        )}

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 3, maxWidth: 860, lineHeight: 1.7 }}
        >
          {disclaimer}
        </Typography>
      </Container>

      {selectedLabs.length > 0 && (
        <Paper
          elevation={6}
          sx={{
            position: "fixed",
            bottom: { xs: 12, sm: 20 },
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: (muiTheme) => muiTheme.zIndex.appBar + 10,
            width: { xs: "calc(100% - 24px)", md: "min(960px, calc(100% - 48px))" },
            p: { xs: 1.75, sm: 2 },
            borderRadius: 4,
            bgcolor: paletteTokens.navy,
            color: "#FFFFFF",
            border: `1px solid ${paletteTokens.navyLight}`,
            boxShadow: "0 18px 40px rgba(6, 24, 36, 0.32)",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            sx={{
              alignItems: { xs: "stretch", md: "center" },
              justifyContent: "space-between",
            }}
          >
            <Stack spacing={1} sx={{ minWidth: 0 }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <CompareArrowsRoundedIcon sx={{ color: paletteTokens.gold }} fontSize="small" />
                <Typography variant="subtitle2" sx={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Đã chọn {selectedLabs.length} / {MAX_COMPARE_LABS} lab để so sánh
                </Typography>
              </Stack>

              <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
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
                        color: "rgba(255,255,255,0.75)",
                        "&:hover": { color: "#FFFFFF" },
                      },
                    }}
                  />
                ))}
              </Stack>
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              sx={{ justifyContent: "flex-end", flexShrink: 0 }}
            >
              <Button
                size="small"
                variant="outlined"
                onClick={() => setSelectedSlugs([])}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255,255,255,0.3)",
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    bgcolor: "rgba(255,255,255,0.1)",
                  },
                }}
              >
                Bỏ chọn
              </Button>
              <Button
                component={Link}
                href={`/compare?labs=${selectedSlugs.join(",")}`}
                size="small"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                sx={{
                  bgcolor: paletteTokens.gold,
                  color: paletteTokens.navy,
                  "&:hover": { bgcolor: "#F1CD98" },
                }}
              >
                So sánh ngay
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}

      <Snackbar
        open={Boolean(refreshNotice)}
        autoHideDuration={3000}
        onClose={() => setRefreshNotice("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="info"
          variant="filled"
          onClose={() => setRefreshNotice("")}
          sx={{ borderRadius: 3 }}
        >
          {refreshNotice}
        </Alert>
      </Snackbar>
    </Box>
  );
}
