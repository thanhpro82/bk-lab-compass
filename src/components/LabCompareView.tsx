"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Table from "@mui/material/Table";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";
import CircularProgress from "@mui/material/CircularProgress";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import BalanceRoundedIcon from "@mui/icons-material/BalanceRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import JourneyStepper from "@/components/JourneyStepper";
import { formatDateVi, RecruitmentBadge, VerificationBadge } from "@/components/LabBadges";
import type { Lab } from "@/lib/labs";
import { useCachedCatalog, type CachedCatalogPayload } from "@/lib/use-cached-data";
import { paletteTokens } from "@/theme/theme";

const MAX_LABS = 3;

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
    isFromCache,
    refresh,
  } = useCachedCatalog(initialCatalog);

  const allLabs = catalog.labs;
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(
    initialSelectedSlugs.slice(0, MAX_LABS),
  );

  const selectedLabs = useMemo(
    () =>
      selectedSlugs
        .map((slug) => allLabs.find((lab) => lab.slug === slug))
        .filter((lab): lab is Lab => Boolean(lab)),
    [selectedSlugs, allLabs],
  );

  function updateSelection(nextSlugs: string[]) {
    const uniqueLimited = Array.from(new Set(nextSlugs)).slice(0, MAX_LABS);
    setSelectedSlugs(uniqueLimited);
    const queryString = uniqueLimited.length > 0 ? `?labs=${uniqueLimited.join(",")}` : "";
    router.replace(`/compare${queryString}`, { scroll: false });
  }

  function removeLab(slug: string) {
    updateSelection(selectedSlugs.filter((item) => item !== slug));
  }

  const quickPresets = useMemo(
    () => [
      { label: "BK.AI + SIGM + AI4LIFE", slugs: ["bk-ai", "sigm", "ai4life-hust"] },
      { label: "MOCAR + Robot SME + BK-IAV", slugs: ["mocar", "robot-thong-minh-sme", "bk-iav"] },
      { label: "BKCS + Sensor Lab + MNC Lab", slugs: ["bkcs", "sensor-lab", "mnc-lab"] },
    ],
    [],
  );

  return (
    <Box component="main">
      <JourneyStepper activeStep={0} />

      <Container maxWidth="lg" sx={{ pt: { xs: 2.5, md: 3.5 } }}>
        <Button
          component={Link}
          href="/#danh-ba-lab"
          size="small"
          startIcon={<ArrowBackRoundedIcon fontSize="small" />}
          sx={{ mb: 2.5, color: paletteTokens.textSecondary }}
        >
          Quay lại danh bạ {allLabs.length} lab
        </Button>

        <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: 5, bgcolor: paletteTokens.card, mb: 3 }}>
          <Stack spacing={2.25}>
            <Box>
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                sx={{ flexWrap: "wrap", alignItems: "center", mb: 1.5 }}
              >
                <Chip
                  size="small"
                  icon={<CompareArrowsRoundedIcon sx={{ fontSize: "16px !important" }} />}
                  label="So sánh trung lập tối đa 3 phòng lab"
                  sx={{ bgcolor: paletteTokens.tonal, color: paletteTokens.navy }}
                />
                <Tooltip
                  title={
                    isFromCache
                      ? "Đang dùng danh bạ lưu đệm trình duyệt (10 phút)."
                      : "Đã đồng bộ trực tiếp từ MongoDB Atlas."
                  }
                  arrow
                >
                  <Chip
                    size="small"
                    icon={<BoltRoundedIcon sx={{ fontSize: "15px !important" }} />}
                    label={isFromCache ? "Cache trình duyệt" : "MongoDB trực tiếp"}
                    variant="outlined"
                    sx={{ fontSize: "0.75rem" }}
                  />
                </Tooltip>
                <Tooltip title="Làm mới danh sách lab từ MongoDB" arrow>
                  <IconButton
                    size="small"
                    aria-label="Làm mới dữ liệu so sánh"
                    onClick={() => void refresh()}
                    disabled={isRefreshing}
                    sx={{ border: `1px solid ${paletteTokens.hairline}` }}
                  >
                    {isRefreshing ? (
                      <CircularProgress size={15} color="inherit" />
                    ) : (
                      <RefreshRoundedIcon fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
              </Stack>

              <Typography variant="h1" sx={{ fontSize: { xs: "1.75rem", sm: "2.35rem" } }}>
                So sánh phòng lab cạnh nhau
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Chọn tối đa 3 phòng lab HUST trong số {allLabs.length} đơn vị để đối chiếu cùng bộ 8 tiêu chí thực tế trước khi đặt câu hỏi hoặc nộp hồ sơ.
              </Typography>
            </Box>

            <Alert severity="info" icon={<BalanceRoundedIcon />}>
              Bảng so sánh chỉ trình bày dữ liệu trung lập từ hồ sơ lab. Hệ thống không tự chấm điểm, không gắn nhãn lab tốt nhất và không xếp hạng.
            </Alert>

            <Autocomplete
              multiple
              options={allLabs}
              value={selectedLabs}
              getOptionLabel={(option) => `${option.name} (${option.category})`}
              isOptionEqualToValue={(option, value) => option.slug === value.slug}
              getOptionDisabled={(option) =>
                selectedSlugs.length >= MAX_LABS && !selectedSlugs.includes(option.slug)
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
                      : "Gõ tên lab, viện hoặc lĩnh vực để thêm vào bảng..."
                  }
                />
              )}
              renderOption={(props, option) => {
                const { key, ...rest } = props;
                return (
                  <Box component="li" key={key} {...rest}>
                    <Stack sx={{ width: "100%" }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                        {option.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {option.faculty} · {option.category} · {option.recruitmentStatus}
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
                  variant="outlined"
                  onClick={() => updateSelection(preset.slugs)}
                  sx={{ "&:hover": { bgcolor: paletteTokens.tonal } }}
                />
              ))}
              {selectedLabs.length > 0 && (
                <Button size="small" onClick={() => updateSelection([])}>
                  Xóa hết
                </Button>
              )}
            </Stack>
          </Stack>
        </Paper>

        {selectedLabs.length === 0 ? (
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 4, sm: 6 },
              borderRadius: 5,
              textAlign: "center",
              bgcolor: paletteTokens.card,
              borderStyle: "dashed",
            }}
          >
            <Typography variant="h5" gutterBottom>
              Bạn chưa chọn phòng lab nào để đối chiếu.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 480, mx: "auto" }}>
              Chọn 2 hoặc 3 phòng lab ở ô tìm kiếm phía trên hoặc bấm một bộ gợi ý để xem bảng so sánh chi tiết.
            </Typography>
            <Button
              variant="contained"
              onClick={() => updateSelection(["bk-ai", "sensor-lab", "mnc-lab"])}
            >
              Xem thử BK.AI, Sensor Lab và MNC Lab
            </Button>
          </Paper>
        ) : (
          <TableContainer
            component={Paper}
            variant="outlined"
            sx={{ borderRadius: 5, bgcolor: paletteTokens.card, overflowX: "auto" }}
          >
            <Table aria-label="Bảng so sánh phòng lab HUST" sx={{ minWidth: 680 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 200, minWidth: 175 }}>Tiêu chí đối chiếu</TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug} sx={{ minWidth: 250 }}>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
                      >
                        <Box>
                          <Chip
                            size="small"
                            label={lab.category}
                            sx={{ bgcolor: paletteTokens.card, color: paletteTokens.navy, mb: 0.75 }}
                          />
                          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: paletteTokens.navy }}>
                            <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                            {lab.faculty}
                          </Typography>
                          {lab.labHead && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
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
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Hướng nghiên cứu
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body2" sx={{ mb: 1.5 }}>
                        {lab.summary}
                      </Typography>
                      <Stack direction="row" useFlexGap spacing={0.75} sx={{ flexWrap: "wrap" }}>
                        {lab.topics.map((topic) => (
                          <Chip
                            key={topic}
                            label={topic}
                            size="small"
                            sx={{
                              borderRadius: "8px",
                              bgcolor: paletteTokens.tonal,
                              color: paletteTokens.navy,
                              fontSize: "0.75rem",
                              height: 25,
                            }}
                          />
                        ))}
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Trạng thái tuyển
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Box sx={{ mb: 1 }}>
                        <RecruitmentBadge status={lab.recruitmentStatus} />
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {lab.recruitment}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Ví dụ nhiệm vụ
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Stack spacing={1.5} divider={<Divider flexItem />}>
                        {lab.sampleTasks.map((task) => (
                          <Box key={task.title}>
                            <Typography variant="body2" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                              {task.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
                              Thời lượng: {task.duration} · Kỹ năng: {task.skills.join(", ")}
                            </Typography>
                            <Typography variant="caption" sx={{ display: "block", mt: 0.5, color: paletteTokens.navy }}>
                              Đầu ra: {task.output}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Điều kiện & kiến thức nền
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body2">{lab.eligibility}</Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Nhịp hoạt động
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body2">{lab.rhythm}</Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Kênh liên hệ
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Typography variant="body2">{lab.contactChannel}</Typography>
                      {lab.location && (
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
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
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Nguồn & cập nhật
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Box sx={{ mb: 1 }}>
                        <VerificationBadge
                          status={lab.verificationStatus}
                          unverifiedFields={lab.unverifiedFields}
                        />
                      </Box>
                      <Typography variant="body2">{lab.source}</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                        Cập nhật: {formatDateVi(lab.updatedAt)}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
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
                              icon={<WarningAmberRoundedIcon sx={{ fontSize: "15px !important" }} />}
                              label={field}
                              sx={{
                                bgcolor: paletteTokens.warningBg,
                                color: paletteTokens.warningMain,
                                "& .MuiChip-icon": { color: paletteTokens.warningMain },
                              }}
                            />
                          ))}
                        </Stack>
                      ) : (
                        <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                          <CheckCircleOutlineRoundedIcon
                            sx={{ fontSize: 17, color: paletteTokens.successMain }}
                          />
                          <Typography variant="body2" sx={{ color: paletteTokens.successMain, fontWeight: 600 }}>
                            Đã xác minh các mục chính
                          </Typography>
                        </Stack>
                      )}
                    </TableCell>
                  ))}
                </TableRow>

                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: paletteTokens.paper }}>
                    Bước tiếp theo
                  </TableCell>
                  {selectedLabs.map((lab) => (
                    <TableCell key={lab.slug}>
                      <Stack spacing={1}>
                        <Button
                          component={Link}
                          href={`/labs/${lab.slug}`}
                          size="small"
                          variant="contained"
                          endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                        >
                          Xem hồ sơ chi tiết
                        </Button>
                        <Button
                          component={Link}
                          href={`/labs/${lab.slug}/ask`}
                          size="small"
                          variant="outlined"
                        >
                          Hỏi ẩn danh lab này
                        </Button>
                      </Stack>
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </Box>
  );
}
