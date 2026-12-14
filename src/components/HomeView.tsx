"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, type CSSProperties } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import LabFitQuiz from "@/components/LabFitQuiz";
import LabCatalogExplorer from "@/components/editorial/LabCatalogExplorer";
import { toLabSummary, type LabCatalogData } from "@/lib/labs";
import { useCachedCatalog } from "@/lib/use-cached-data";
import { paletteTokens } from "@/theme/theme";

const CAMPUS_SCENES = [
  {
    src: "/images/campus/hanoi-university-of-science-and-technology-dsc04501.jpg",
    alt: "Bia đá Đại học Bách khoa Hà Nội trước Nhà C1",
    place: "Khuôn viên chính, Nhà C1",
    detail: "Cổng Số 1 Đại Cồ Việt, khu vực hành chính trung tâm của Đại học Bách khoa Hà Nội.",
  },
  {
    src: "/images/campus/phongthuchanh-bachkhoahn-2021.jpg",
    alt: "Phòng thực hành an toàn thông tin tại Trường CNTT và Truyền thông SoICT",
    place: "Phòng thực hành SoICT",
    detail: "Không gian làm việc nhóm của các trung tâm AI, dữ liệu và an toàn thông tin tại Nhà B1.",
  },
  {
    src: "/images/campus/d5-ai-hoc-bach-khoa-ha-noi.jpg",
    alt: "Dãy nhà học D5 tại Đại học Bách khoa Hà Nội",
    place: "Tòa nhà D5",
    detail: "Khu giảng đường và thực hành quen thuộc của sinh viên kỹ thuật tại cơ sở chính.",
  },
  {
    src: "/images/campus/hust-library-inside-2022.jpg",
    alt: "Không gian bên trong Thư viện Tạ Quang Bửu, Đại học Bách khoa Hà Nội",
    place: "Thư viện Tạ Quang Bửu",
    detail: "Nơi đặt trung tâm định vị vệ tinh NAVIS (P.605) và Viện AI4LIFE (P.618).",
  },
] as const;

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

  const verifiedCount = useMemo(
    () => labSummaries.filter((lab) => lab.verificationStatus === "verified").length,
    [labSummaries],
  );

  return (
    <Box component="main" id="main-content">
      <ScrollRevealObserver />

      {/* Hero: asymmetric editorial split directly on stone ground */}
      <Box component="section" aria-labelledby="home-title" sx={{ pt: { xs: 3, md: 6 }, pb: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography
                id="home-title"
                variant="h1"
                sx={{
                  maxWidth: "12ch",
                  color: paletteTokens.navy,
                }}
              >
                <span className="hlf-line-mask">
                  <span className="hlf-line-inner" style={{ "--i": 0 } as CSSProperties}>
                    Phòng lab
                  </span>
                </span>
                <span className="hlf-line-mask">
                  <span className="hlf-line-inner" style={{ "--i": 1 } as CSSProperties}>
                    Bách khoa
                  </span>
                </span>
              </Typography>

              <Typography
                variant="body1"
                className="hlf-hero-rise"
                style={{ "--i": 1 } as CSSProperties}
                sx={{
                  mt: 3,
                  maxWidth: "44ch",
                  color: paletteTokens.navy,
                }}
              >
                {hero.description}
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2.5}
                className="hlf-hero-rise"
                style={{ "--i": 2 } as CSSProperties}
                sx={{ mt: 4, alignItems: { xs: "flex-start", sm: "center" } }}
              >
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
                <Box
                  component={Link}
                  href="/compare"
                  sx={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    color: paletteTokens.navy,
                    textDecoration: "underline",
                    textUnderlineOffset: "5px",
                    py: 1,
                    "&:hover": { color: paletteTokens.goldDark },
                  }}
                >
                  So sánh tối đa 3 lab
                </Box>
              </Stack>

              <Stack
                direction="row"
                spacing={{ xs: 3, sm: 4 }}
                className="hlf-hero-rise hlf-tabular"
                style={{ "--i": 3 } as CSSProperties}
                sx={{ mt: 5 }}
              >
                <Box>
                  <Typography component="p" variant="h3" sx={{ color: paletteTokens.navy }}>
                    {labSummaries.length}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    phòng lab HUST
                  </Typography>
                </Box>
                <Box>
                  <Typography component="p" variant="h3" sx={{ color: paletteTokens.navy }}>
                    9
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    trường, khoa, viện
                  </Typography>
                </Box>
                <Box>
                  <Typography component="p" variant="h3" sx={{ color: paletteTokens.navy }}>
                    {verifiedCount}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    hồ sơ đủ liên hệ
                  </Typography>
                </Box>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                className="hlf-shutter"
                sx={{
                  position: "relative",
                  aspectRatio: { xs: "4 / 3", md: "16 / 11" },
                  bgcolor: paletteTokens.navy,
                  borderRadius: "24px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  className="hlf-drift"
                  sizes="(max-width: 900px) 100vw, 58vw"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Quick 15-second Lab Fit Quiz */}
      <LabFitQuiz labs={labSummaries} />

      {/* Live interactive catalog explorer directly below quiz for fast discovery */}
      <LabCatalogExplorer
        initialLabs={labSummaries}
        categories={categories}
        disclaimer={site.illustrativeDisclaimer}
        isRefreshing={isRefreshing}
        isFromCache={isFromCache}
        cachedAt={cachedAt}
        onRefresh={refresh}
      />

      {/* Campus & lab reality band: full-bleed deep navy field with 4 real HUST photos */}
      <Box
        component="section"
        aria-labelledby="campus-title"
        sx={{
          bgcolor: paletteTokens.navy,
          color: "#FFFFFF",
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 5 }} sx={{ alignItems: "flex-end", mb: { xs: 4, md: 6 } }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                id="campus-title"
                variant="h2"
                className="hlf-reveal"
                sx={{ color: "#FFFFFF", maxWidth: "18ch" }}
              >
                Không gian nghiên cứu tại Bách khoa
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant="body1"
                className="hlf-reveal"
                style={{ "--i": 1 } as CSSProperties}
                sx={{ color: "rgba(255,255,255,0.84)", maxWidth: "52ch" }}
              >
                Các phòng thí nghiệm phân bố quanh Nhà B1, C10, Nhà T và Thư viện Tạ Quang Bửu.
                Mỗi hồ sơ ghi rõ địa điểm công bố, trưởng nhóm và đường dẫn nguồn từ cổng trường.
              </Typography>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            {CAMPUS_SCENES.map((scene, index) => (
              <Grid key={scene.src} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box
                  component="figure"
                  className="hlf-reveal"
                  style={{ "--i": index } as CSSProperties}
                  sx={{ m: 0 }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "4 / 3",
                      overflow: "hidden",
                      borderRadius: "16px",
                      bgcolor: paletteTokens.navyLight,
                    }}
                  >
                    <Image
                      src={scene.src}
                      alt={scene.alt}
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box component="figcaption" sx={{ mt: 2 }}>
                    <Typography component="p" variant="subtitle1" sx={{ color: "#FFFFFF" }}>
                      {scene.place}
                    </Typography>
                    <Typography variant="caption" sx={{ display: "block", mt: 0.75, color: "rgba(255,255,255,0.78)" }}>
                      {scene.detail}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Process band: white surface, sticky left heading + semantic ordered index (no cards, no 01/02/03) */}
      <Box
        component="section"
        id="quy-trinh"
        aria-labelledby="process-title"
        sx={{
          bgcolor: paletteTokens.card,
          py: { xs: 8, md: 12 },
          scrollMarginTop: 84,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, md: 4 }} sx={{ position: { md: "sticky" }, top: { md: 104 } }}>
              <Typography id="process-title" variant="h2" className="hlf-reveal" sx={{ maxWidth: "14ch" }}>
                Cách dùng danh bạ
              </Typography>
              <Typography
                variant="body1"
                className="hlf-reveal"
                style={{ "--i": 1 } as CSSProperties}
                sx={{ mt: 2, color: paletteTokens.textSecondary, maxWidth: "34ch" }}
              >
                Các hồ sơ theo cùng một cấu trúc để bạn tự đối chiếu trước khi đặt câu hỏi hoặc gửi mail.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              <Stack component="ol" spacing={2.5} sx={{ m: 0, p: 0, listStyle: "none" }}>
                {processSteps.map((item, index) => (
                  <Box
                    key={item.step}
                    component="li"
                    className="hlf-reveal"
                    style={{ "--i": index } as CSSProperties}
                    sx={{
                      p: { xs: 3, md: 4 },
                      bgcolor: paletteTokens.paper,
                      borderRadius: "20px",
                      border: `1px solid ${paletteTokens.hairline}`,
                    }}
                  >
                    <Typography variant="h3" sx={{ color: paletteTokens.navy }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1.25, maxWidth: "56ch", color: paletteTokens.navy }}>
                      {item.description}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FAQ section on stone ground with white accordions */}
      <Box
        component="section"
        id="faq"
        aria-labelledby="faq-title"
        sx={{
          bgcolor: paletteTokens.paper,
          py: { xs: 8, md: 12 },
          scrollMarginTop: 84,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, md: 4 }} sx={{ position: { md: "sticky" }, top: { md: 104 } }}>
              <Typography id="faq-title" variant="h2" className="hlf-reveal" sx={{ maxWidth: "14ch" }}>
                Câu hỏi thường gặp
              </Typography>
              <Typography
                variant="body1"
                className="hlf-reveal"
                style={{ "--i": 1 } as CSSProperties}
                sx={{ mt: 2, color: paletteTokens.textSecondary, maxWidth: "34ch" }}
              >
                Nguồn dữ liệu, cách hoạt động của hỏi đáp ẩn danh và ý nghĩa nhãn thiếu mục xác minh.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 8 }}>
              {generalFaqs.map((item, index) => (
                <Box
                  key={item.question}
                  className="hlf-reveal"
                  style={{ "--i": Math.min(index, 4) } as CSSProperties}
                >
                  <Accordion sx={{ bgcolor: paletteTokens.card }}>
                    <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                      <Typography component="span" variant="subtitle1" sx={{ color: paletteTokens.navy }}>
                        {item.question}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body1" sx={{ maxWidth: "60ch", color: paletteTokens.navy }}>
                        {item.answer}
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
