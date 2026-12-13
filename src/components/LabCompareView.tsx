"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Table from "@mui/material/Table";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import JourneyStepper from "@/components/JourneyStepper";
import { formatDateVi, RecruitmentBadge, VerificationBadge } from "@/components/LabBadges";
import { filterLabs, type Lab } from "@/lib/labs";
import { useCachedCatalog, type CachedCatalogPayload } from "@/lib/use-cached-data";
import { paletteTokens } from "@/theme/theme";

const MAX_LABS = 3;

const COMPARE_PRESETS = [
  { label: "BK.AI, SIGM và AI4LIFE", slugs: ["bk-ai", "sigm", "ai4life-hust"] },
  { label: "MOCAR, Robot SME và BK-IAV", slugs: ["mocar", "robot-thong-minh-sme", "bk-iav"] },
  { label: "BKCS, Sensor Lab và MNC Lab", slugs: ["bkcs", "sensor-lab", "mnc-lab"] },
] as const;

export function filterCompareOptions(options: Lab[], inputValue: string): Lab[] {
  const trimmed = inputValue.trim();
  if (!trimmed) return options;
  const matchedSlugs = new Set(filterLabs(trimmed, "Tất cả", options).map((lab) => lab.slug));
  return options.filter((lab) => matchedSlugs.has(lab.slug));
}

export default function LabCompareView({
  initialCatalog,
  initialSelectedSlugs,
}: {
  initialCatalog: CachedCatalogPayload;
  initialSelectedSlugs: string[];
}) {
  const router = useRouter();
  const {
    data: catalog,
    isRefreshing,
    refresh,
  } = useCachedCatalog(initialCatalog);

  const allLabs = catalog.labs;
  const initialSelectionKey = initialSelectedSlugs.join(",");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(
    initialSelectedSlugs.slice(0, MAX_LABS),
  );
  const [refreshNotice, setRefreshNotice] = useState<{
    message: string;
    severity: "info" | "warning";
  } | null>(null);

  useEffect(() => {
    setSelectedSlugs(
      initialSelectionKey
        ? initialSelectionKey.split(",").filter(Boolean).slice(0, MAX_LABS)
        : [],
    );
  }, [initialSelectionKey]);

  const selectedLabs = useMemo(
    () =>
      selectedSlugs
        .map((slug) => allLabs.find((lab) => lab.slug === slug))
        .filter((lab): lab is Lab => Boolean(lab)),
    [selectedSlugs, allLabs],
  );

  const selectedValidSlugs = useMemo(
    () => selectedLabs.map((lab) => lab.slug),
    [selectedLabs],
  );

  function updateSelection(nextSlugs: string[]) {
    const validLookup = new Set(allLabs.map((lab) => lab.slug));
    const uniqueLimited = Array.from(new Set(nextSlugs))
      .filter((slug) => validLookup.has(slug))
      .slice(0, MAX_LABS);
    setSelectedSlugs(uniqueLimited);
    const queryString = uniqueLimited.length > 0 ? `?labs=${uniqueLimited.join(",")}` : "";
    router.replace(`/compare${queryString}`, { scroll: false });
  }

  function removeLab(slug: string) {
    updateSelection(selectedValidSlugs.filter((item) => item !== slug));
  }

  async function handleRefresh() {
    try {
      await refresh();
      setRefreshNotice({
        message: "Đã cập nhật dữ liệu danh bạ so sánh.",
        severity: "info",
      });
    } catch {
      setRefreshNotice({
        message: "Không thể làm mới danh bạ lúc này. Đang giữ dữ liệu hiện có.",
        severity: "warning",
      });
    }
  }

  const quickPresets = useMemo(() => {
    const validLookup = new Set(allLabs.map((lab) => lab.slug));
    return COMPARE_PRESETS.map((preset) => ({
      label: preset.label,
      slugs: preset.slugs.filter((slug) => validLookup.has(slug)),
    })).filter((preset) => preset.slugs.length >= 2);
  }, [allLabs]);

  const starterSlugs = useMemo(() => {
    const preferred = ["bk-ai", "sensor-lab", "mnc-lab"].filter((slug) =>
      allLabs.some((lab) => lab.slug === slug),
    );
    if (preferred.length >= 2) return preferred;
    return allLabs.slice(0, MAX_LABS).map((lab) => lab.slug);
  }, [allLabs]);

  return (
    <Box component="main" id="main-content">
      <JourneyStepper activeStep={0} />

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 4.5 }, pb: { xs: 8, md: 12 } }}>
        <Button
          component={Link}
          href="/#danh-ba-lab"
          size="small"
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          sx={{ mb: 3, px: 0, color: paletteTokens.textSecondary }}
        >
          Quay lại danh bạ {allLabs.length} lab
        </Button>

        <Box
          sx={{
            p: { xs: 3, sm: 4.5 },
            bgcolor: paletteTokens.card,
            borderRadius: "20px",
            border: `1px solid ${paletteTokens.hairline}`,
            mb: 4,
          }}
        >
          <Stack spacing={3}>
            <Box>
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
              >
                <Typography variant="h1" sx={{ fontSize: { xs: "2rem", sm: "2.75rem" } }}>
                  So sánh phòng lab cạnh nhau
                </Typography>

                <Tooltip title="Cập nhật danh sách lab mới nhất" arrow>
                  <IconButton
                    size="small"
                    aria-label="Làm mới dữ liệu so sánh"
                    onClick={() => void handleRefresh()}
                    disabled={isRefreshing}
                    sx={{
                      bgcolor: paletteTokens.paper,
                      border: `1px solid ${paletteTokens.hairline}`,
                      mt: 0.5,
                    }}
                  >
                    {isRefreshing ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <RefreshRoundedIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
              </Stack>

              <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, maxWidth: "60ch" }}>
                Chọn tối đa 3 trong số {allLabs.length} phòng lab HUST để đối chiếu 8 tiêu chí thực
                tế trước khi đặt câu hỏi hoặc gửi mail.
              </Typography>
            </Box>

            <Alert severity="info">
              Bảng đặt tối đa 3 phòng lab cạnh nhau theo cùng tiêu chí. Trang không chấm điểm hay
              xếp hạng.
            </Alert>

            <Autocomplete
              multiple
              options={allLabs}
              value={selectedLabs}
              getOptionLabel={(option) => `${option.name} (${option.category})`}
              filterOptions={(options, state) => filterCompareOptions(options, state.inputValue)}
              isOptionEqualToValue={(option, value) => option.slug === value.slug}
              getOptionDisabled={(option) =>
                selectedLabs.length >= MAX_LABS && !selectedValidSlugs.includes(option.slug)
              }
              onChange={(_event, newValue) => {
                updateSelection(newValue.slice(0, MAX_LABS).map((lab) => lab.slug));
              }}
              noOptionsText="Không tìm thấy phòng lab phù hợp"
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={`Chọn tối đa ${MAX_LABS} phòng lab (${selectedLabs.length}/${MAX_LABS})`}
                  placeholder={
                    selectedLabs.length >= MAX_LABS
                      ? "Đã chọn đủ 3 phòng lab"
                      : "Gõ tên lab, viện hoặc lĩnh vực để thêm vào bảng"
                  }
                />
              )}
              renderOption={(props, option) => {
                const { key, ...rest } = props;
                return (
                  <Box component="li" key={key} {...rest}>
                    <Stack sx={{ width: "100%" }}>
                      <Typography variant="body1" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                        {option.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {option.faculty}, {option.category} ({option.recruitmentStatus})
                      </Typography>
                    </Stack>
                  </Box>
                );
              }}
            />

            <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap", alignItems: "center" }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                Gợi ý so sánh nhanh:
              </Typography>
              {quickPresets.map((preset) => (
                <Chip
                  key={preset.label}
                  label={preset.label}
                  size="small"
                  clickable
                  onClick={() => updateSelection(preset.slugs)}
                  sx={{
                    bgcolor: paletteTokens.paper,
                    color: paletteTokens.navy,
                    "&:hover": { bgcolor: paletteTokens.tonal },
                  }}
                />
              ))}
              {selectedLabs.length > 0 && (
                <Button size="small" onClick={() => updateSelection([])}>
                  Xóa hết
                </Button>
              )}
            </Stack>
          </Stack>
        </Box>

        {selectedLabs.length === 0 ? (
          <Box
            sx={{
              p: { xs: 4, sm: 6 },
              bgcolor: paletteTokens.card,
              borderRadius: "20px",
              border: `1px solid ${paletteTokens.hairline}`,
            }}
          >
            <Typography variant="h2" gutterBottom>
              Bạn chưa chọn phòng lab nào
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: "54ch" }}>
              Chọn 2 hoặc 3 phòng lab ở ô tìm kiếm phía trên, hoặc chọn một tổ hợp gợi ý để mở bảng
              đối chiếu.
            </Typography>
            <Button
              variant="contained"
              onClick={() => updateSelection(starterSlugs)}
              disabled={starterSlugs.length === 0}
            >
              Xem thử BK.AI, Sensor Lab và MNC Lab
            </Button>
          </Box>
        ) : (
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: { xs: "block", md: "none" }, mb: 1.5 }}
            >
              Vuốt ngang bảng để xem đầy đủ các cột so sánh.
            </Typography>
            <TableContainer
              sx={{
                bgcolor: paletteTokens.card,
                borderRadius: "20px",
                border: `1px solid ${paletteTokens.hairline}`,
                overflowX: "auto",
              }}
            >
              <Table
                aria-label="Bảng so sánh phòng lab HUST"
                sx={{ minWidth: { xs: 680, lg: "100%" }, tableLayout: { lg: "fixed" } }}
              >
                <TableHead>
                  <TableRow>
                    <TableCell
                      scope="col"
                      sx={{
                        width: { lg: 190 },
                        minWidth: 160,
                        position: { sm: "sticky" },
                        left: 0,
                        zIndex: 2,
                      }}
                    >
                      Tiêu chí đối chiếu
                    </TableCell>
                    {selectedLabs.map((lab) => (
                      <TableCell
                        key={lab.slug}
                        scope="col"
                        sx={{ minWidth: 210, overflowWrap: "anywhere" }}
                      >
                        <Stack
                          direction="row"
                          spacing={1}
                          sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
                        >
                          <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                              {lab.category}
                            </Typography>
                            <Typography component="h2" variant="h3" sx={{ color: paletteTokens.navy }}>
                              <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
                            </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                            {lab.faculty}
                          </Typography>
                          {lab.labHead && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                              Phụ trách: {lab.labHead}
                            </Typography>
                          )}
                        </Box>
                        <IconButton
                          size="small"
                          aria-label={`Bỏ ${lab.name} khỏi bảng so sánh`}
                          onClick={() => removeLab(lab.slug)}
                        >
                          <CloseRoundedIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Hướng nghiên cứu
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body1" sx={{ mb: 1.5 }}>
                        {lab.summary}
                      </Typography>
                      <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
                        {lab.topics.map((topic) => (
                          <Chip
                            key={topic}
                            label={topic}
                            size="small"
                            sx={{ bgcolor: paletteTokens.paper, color: paletteTokens.navy, fontWeight: 500 }}
                          />
                        ))}
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Trạng thái tuyển
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Box sx={{ mb: 1 }}>
                        <RecruitmentBadge status={lab.recruitmentStatus} />
                      </Box>
                      <Typography variant="body1">{lab.recruitment}</Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Ví dụ nhiệm vụ
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Stack spacing={2}>
                        {lab.sampleTasks.map((task) => (
                          <Box
                            key={task.title}
                            sx={{
                              p: 2,
                              bgcolor: paletteTokens.paper,
                              borderRadius: "14px",
                            }}
                          >
                            <Typography variant="subtitle1" sx={{ color: paletteTokens.navy }}>
                              {task.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                              Thời lượng: {task.duration}. Kỹ năng: {task.skills.join(", ")}.
                            </Typography>
                            <Typography variant="caption" sx={{ display: "block", mt: 0.75, color: paletteTokens.navy }}>
                              Đầu ra: {task.output}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Điều kiện và kiến thức nền
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body1">{lab.eligibility}</Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Nhịp hoạt động
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body1">{lab.rhythm}</Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Kênh liên hệ
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body1">{lab.contactChannel}</Typography>
                      {lab.location && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.75 }}>
                          Địa điểm: {lab.location}
                        </Typography>
                      )}
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                        Email: {lab.contactEmail || "Chưa xác minh"}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Nguồn và cập nhật
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Box sx={{ mb: 1 }}>
                        <VerificationBadge
                          status={lab.verificationStatus}
                          unverifiedFields={lab.unverifiedFields}
                        />
                      </Box>
                      {lab.sourceUrl ? (
                        <Box
                          component="a"
                          href={lab.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: paletteTokens.navy,
                            fontWeight: 600,
                            textDecoration: "underline",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          {lab.source}
                          <OpenInNewRoundedIcon sx={{ fontSize: 14, flexShrink: 0 }} />
                        </Box>
                      ) : (
                        <Typography variant="body1">{lab.source}</Typography>
                      )}
                      <Typography variant="caption" color="text.secondary" className="hlf-tabular" sx={{ display: "block", mt: 0.5 }}>
                        Cập nhật: {formatDateVi(lab.updatedAt)}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Mục chưa xác minh
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      {lab.unverifiedFields.length > 0 ? (
                        <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
                          {lab.unverifiedFields.map((field) => (
                            <Chip
                              key={field}
                              size="small"
                              label={field}
                              sx={{
                                bgcolor: paletteTokens.warningBg,
                                color: paletteTokens.warningMain,
                              }}
                            />
                          ))}
                        </Stack>
                      ) : (
                        <Typography variant="body1" sx={{ color: paletteTokens.successMain, fontWeight: 600 }}>
                          Đã xác minh các mục chính
                        </Typography>
                      )}
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Hành động
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Stack spacing={1.25}>
                        <Button component={Link} href={`/labs/${lab.slug}`} size="small" variant="contained">
                          Xem hồ sơ chi tiết
                        </Button>
                        <Button component={Link} href={`/labs/${lab.slug}/ask`} size="small" variant="outlined">
                          Hỏi ẩn danh lab này
                        </Button>
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          </Box>
        )}
      </Container>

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
