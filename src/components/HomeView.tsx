"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import JourneyStepper from "@/components/JourneyStepper";
import LabCatalogExplorer from "@/components/editorial/LabCatalogExplorer";
import { toLabSummary, type LabCatalogData } from "@/lib/labs";
import { useCachedCatalog } from "@/lib/use-cached-data";
import { paletteTokens } from "@/theme/theme";

export default function HomeView({ data }: { data: LabCatalogData }) {
  const initialCatalog = useMemo(
    () => ({
      labs: data.labs,
      process: data.process,
      generalFaqs: data.generalFaq,
      site: data.site,
      hero: data.hero,
      categories: data.categories,
      questionSuggestions: data.questionSuggestions,
    }),
    [data],
  );

  const {
    data: catalog,
    isRefreshing,
    isFromCache,
    cachedAt,
    refresh,
  } = useCachedCatalog(initialCatalog);

  const labSummaries = useMemo(
    () => catalog.labs.map(toLabSummary),
    [catalog.labs],
  );

  const hero = catalog.hero ?? data.hero;
  const site = catalog.site ?? data.site;
  const categories = catalog.categories ?? data.categories;
  const processSteps = catalog.process ?? data.process;
  const generalFaqs = catalog.generalFaqs ?? data.generalFaq;

  return (
    <Box component="main">
      <JourneyStepper activeStep={0} />

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 4.5 } }}>
        <Paper
          variant="outlined"
          sx={{
            borderRadius: 6,
            overflow: "hidden",
            bgcolor: paletteTokens.card,
          }}
        >
          <Grid container>
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                p: { xs: 3, sm: 4.5, md: 5.5 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Chip
                label="Cổng tra cứu lab sinh viên HUST"
                size="small"
                sx={{
                  alignSelf: "flex-start",
                  mb: 2,
                  bgcolor: paletteTokens.tonal,
                  color: paletteTokens.navy,
                }}
              />
              <Typography
                id="home-title"
                variant="h1"
                sx={{ fontSize: { xs: "2rem", sm: "2.5rem", md: "2.9rem" } }}
              >
                {hero.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mt: 2.25 }}>
                {hero.description}
              </Typography>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 3.5 }}>
                <Button
                  component={Link}
                  href={hero.primaryCta.href}
                  variant="contained"
                  color="primary"
                  size="large"
                  endIcon={<ArrowForwardRoundedIcon />}
                >
                  {hero.primaryCta.label}
                </Button>
                <Button
                  component={Link}
                  href="/compare"
                  variant="outlined"
                  color="primary"
                  size="large"
                  startIcon={<CompareArrowsRoundedIcon />}
                >
                  So sánh tối đa 3 lab
                </Button>
              </Stack>

              <Stack
                direction="row"
                useFlexGap
                spacing={1.5}
                sx={{
                  flexWrap: "wrap",
                  mt: 4,
                  pt: 2.5,
                  borderTop: `1px solid ${paletteTokens.hairline}`,
                }}
              >
                {hero.highlights.map((item) => (
                  <Stack key={item} direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                    <CheckCircleOutlineRoundedIcon
                      sx={{ fontSize: 16, color: paletteTokens.goldDark }}
                    />
                    <Typography variant="caption" sx={{ fontWeight: 600, color: paletteTokens.textSecondary }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: "relative",
                  minHeight: { xs: 260, sm: 340, md: "100%" },
                  height: "100%",
                  bgcolor: paletteTokens.navy,
                }}
              >
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    insetInline: 0,
                    bottom: 0,
                    p: 2.5,
                    background: "linear-gradient(transparent, rgba(11, 37, 55, 0.82))",
                    color: "#FFFFFF",
                  }}
                >
                  <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.92)", fontWeight: 500 }}>
                    HUST Lab Finder · {labSummaries.length} hồ sơ phòng lab HUST kèm hỏi đáp ẩn danh
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      <Box
        component="section"
        id="quy-trinh"
        aria-labelledby="process-title"
        sx={{
          mt: { xs: 5, md: 6 },
          py: { xs: 5, md: 6 },
          bgcolor: paletteTokens.card,
          borderTop: `1px solid ${paletteTokens.hairline}`,
          borderBottom: `1px solid ${paletteTokens.hairline}`,
          scrollMarginTop: 84,
        }}
      >
        <Container maxWidth="lg">
          <Stack spacing={1} sx={{ maxWidth: 680, mb: 4 }}>
            <Typography id="process-title" variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2rem" } }}>
              3 bước tìm phòng lab phù hợp
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Mọi hồ sơ tuân theo cùng định dạng để bạn tự đối chiếu thông tin và hỏi thẳng thành viên lab.
            </Typography>
          </Stack>

          <Stepper
            activeStep={-1}
            alternativeLabel
            sx={{
              display: { xs: "none", md: "flex" },
              mb: 3.5,
              "& .MuiStepIcon-root": { color: paletteTokens.navy },
              "& .MuiStepConnector-line": { borderColor: paletteTokens.hairline },
            }}
          >
            {processSteps.map((item) => (
              <Step key={item.step} active>
                <StepLabel>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: paletteTokens.navy }}>
                    {item.title}
                  </Typography>
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          <Grid container spacing={2.5}>
            {processSteps.map((item) => (
              <Grid key={item.step} size={{ xs: 12, md: 4 }}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 3,
                    height: "100%",
                    borderRadius: 4,
                    bgcolor: paletteTokens.tonal,
                    borderColor: paletteTokens.hairline,
                  }}
                >
                  <Chip
                    label={`Bước ${item.step}`}
                    size="small"
                    sx={{
                      bgcolor: paletteTokens.goldContainer,
                      color: paletteTokens.goldDark,
                      fontWeight: 700,
                      mb: 1.5,
                    }}
                  />
                  <Typography variant="h6" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <LabCatalogExplorer
        initialLabs={labSummaries}
        categories={categories}
        disclaimer={site.illustrativeDisclaimer}
        isRefreshing={isRefreshing}
        isFromCache={isFromCache}
        cachedAt={cachedAt}
        onRefresh={refresh}
      />

      <Box
        component="section"
        id="faq"
        aria-labelledby="faq-title"
        sx={{ py: { xs: 5, md: 7 }, scrollMarginTop: 84 }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 6 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Typography id="faq-title" variant="h2" sx={{ fontSize: { xs: "1.6rem", md: "2rem" } }}>
                Câu hỏi thường gặp
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                Quyền riêng tư khi hỏi ẩn danh, cách đọc nhãn Chưa xác minh và quy trình liên hệ phòng lab.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              {generalFaqs.map((item) => (
                <Accordion key={item.question}>
                  <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                    <Typography variant="subtitle1" sx={{ fontSize: "0.975rem" }}>
                      {item.question}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      {item.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Paper
          sx={{
            p: { xs: 3.5, md: 5 },
            borderRadius: 6,
            bgcolor: paletteTokens.navy,
            color: "#FFFFFF",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={3}
            sx={{
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ maxWidth: 620 }}>
              <Typography variant="h2" sx={{ fontSize: { xs: "1.55rem", md: "2rem" }, color: "#FFFFFF" }}>
                Chọn 2 đến 3 phòng lab và tự so sánh ngay.
              </Typography>
              <Typography variant="body2" sx={{ mt: 1.25, color: "rgba(255,255,255,0.8)" }}>
                Đối chiếu nhiệm vụ mẫu, nhịp họp và trạng thái tuyển trên cùng một bảng, không tự xếp hạng.
              </Typography>
            </Box>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button
                component={Link}
                href="/compare"
                variant="contained"
                size="large"
                startIcon={<CompareArrowsRoundedIcon />}
                sx={{
                  bgcolor: paletteTokens.gold,
                  color: paletteTokens.navy,
                  "&:hover": { bgcolor: "#F1CD98" },
                }}
              >
                Mở bảng so sánh
              </Button>
              <Button
                component={Link}
                href="/#danh-ba-lab"
                variant="outlined"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  color: "#FFFFFF",
                  borderColor: "rgba(255,255,255,0.35)",
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    bgcolor: "rgba(255,255,255,0.1)",
                  },
                }}
              >
                Quay lại danh bạ
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
