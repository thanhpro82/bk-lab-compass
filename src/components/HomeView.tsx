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
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import LabFitQuiz from "@/components/LabFitQuiz";
import LabCatalogExplorer from "@/components/editorial/LabCatalogExplorer";
import { toLabSummary, type LabCatalogData } from "@/lib/labs";
import { useCachedCatalog } from "@/lib/use-cached-data";
import { paletteTokens } from "@/theme/theme";

const RESEARCH_SCENES = [
  {
    index: "01",
    tag: "AI & DỮ LIỆU",
    src: "/images/bkcompass/scene-ai.jpg",
    alt: "Không gian nghiên cứu trí tuệ nhân tạo và khoa học dữ liệu tại phòng lab kỹ thuật",
    place: "AI, Dữ liệu & An toàn thông tin",
    detail: "Các nhóm nghiên cứu mô hình học máy, thị giác máy tính, NLP và an ninh mạng tại Nhà B1 và Thư viện.",
  },
  {
    index: "02",
    tag: "ROBOT & NHÚNG",
    src: "/images/bkcompass/scene-robotics.jpg",
    alt: "Bàn thực nghiệm cánh tay robot, mạch nhúng và thiết bị đo trong phòng lab",
    place: "Robot, Nhúng & Tự động hóa",
    detail: "Thực nghiệm điều khiển thời gian thực, cảm biến thông minh, IoT công nghiệp và hệ thống cơ điện tử.",
  },
  {
    index: "03",
    tag: "VI MẠCH & VẬT LIỆU",
    src: "/images/bkcompass/scene-semiconductor.jpg",
    alt: "Phòng thí nghiệm bán dẫn, vi mạch và phân tích vật liệu kỹ thuật",
    place: "Bán dẫn, Vi mạch & Vật liệu mới",
    detail: "Thiết kế vi mạch, đo kiểm linh kiện điện tử và nghiên cứu vật liệu tiên tiến, năng lượng sạch.",
  },
  {
    index: "04",
    tag: "HỌC THUẬT & CỘNG ĐỒNG",
    src: "/images/bkcompass/scene-library.jpg",
    alt: "Không gian thảo luận học thuật và đọc tài liệu nghiên cứu của sinh viên kỹ thuật",
    place: "Seminar mở & Hướng dẫn Đồ án",
    detail: "Sinh viên năm 2 đến năm 4 làm quen nghiên cứu qua bài tập 3-4 tuần, Đồ án 1-3 và Đồ án tốt nghiệp.",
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

      {/* Editorial Centered Masthead Hero with subtle blueprint dot-grid */}
      <Box
        component="section"
        aria-labelledby="home-title"
        className="hlf-dot-grid"
        sx={{
          pt: { xs: 5, md: 8 },
          pb: { xs: 5, md: 7 },
          borderBottom: `1px solid ${paletteTokens.hairline}`,
        }}
      >
        <Container maxWidth="lg">
          <Stack
            spacing={3}
            sx={{
              alignItems: "center",
              textAlign: "center",
              maxWidth: 820,
              mx: "auto",
            }}
          >
            <Box
              className="hlf-mono hlf-hero-rise"
              style={{ "--i": 0 } as CSSProperties}
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.25,
                px: 1.75,
                py: 0.75,
                bgcolor: paletteTokens.card,
                border: `1px solid ${paletteTokens.hairline}`,
                borderRadius: "6px",
                fontSize: "0.78rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: paletteTokens.goldDark,
                fontWeight: 600,
              }}
            >
              BK COMPASS · CỔNG TRA CỨU PHÒNG LAB ĐHBK HÀ NỘI
            </Box>

            <Typography
              id="home-title"
              variant="h1"
              sx={{
                color: paletteTokens.navy,
                maxWidth: "18ch",
              }}
            >
              <span className="hlf-line-mask">
                <span className="hlf-line-inner" style={{ "--i": 0 } as CSSProperties}>
                  Tìm đúng phòng lab,
                </span>
              </span>
              <span className="hlf-line-mask">
                <span className="hlf-line-inner" style={{ "--i": 1 } as CSSProperties}>
                  đi đúng hướng{" "}
                  <Box component="span" sx={{ color: paletteTokens.goldDark, fontStyle: "italic" }}>
                    nghiên cứu.
                  </Box>
                </span>
              </span>
            </Typography>

            <Typography
              variant="body1"
              className="hlf-hero-rise"
              style={{ "--i": 1 } as CSSProperties}
              sx={{
                maxWidth: "58ch",
                color: paletteTokens.textSecondary,
                fontSize: { xs: "1rem", md: "1.1rem" },
              }}
            >
              {hero.description}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              className="hlf-hero-rise"
              style={{ "--i": 2 } as CSSProperties}
              sx={{ pt: 1 }}
            >
              <Button
                component={Link}
                href="/#goi-y-lab"
                variant="contained"
                size="large"
                startIcon={<AutoAwesomeRoundedIcon />}
                sx={{
                  bgcolor: paletteTokens.goldDark,
                  color: "#FFFDF9",
                  "&:hover": { bgcolor: "#9C4225" },
                }}
              >
                Gợi ý lab trong 15 giây
              </Button>
              <Button
                component={Link}
                href={hero.primaryCta.href}
                variant="outlined"
                color="primary"
                size="large"
                endIcon={<ArrowForwardRoundedIcon />}
              >
                {hero.primaryCta.label}
              </Button>
            </Stack>

            {/* Hairline monospace telemetry bar */}
            <Grid
              container
              className="hlf-hero-rise hlf-tabular"
              style={{ "--i": 3 } as CSSProperties}
              sx={{
                width: "100%",
                maxWidth: 680,
                mt: 2,
                bgcolor: paletteTokens.card,
                border: `1px solid ${paletteTokens.hairline}`,
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <Grid
                size={{ xs: 4 }}
                sx={{ py: 2, px: 1.5, borderRight: `1px solid ${paletteTokens.hairline}` }}
              >
                <Typography className="hlf-mono" sx={{ fontSize: "1.45rem", fontWeight: 600, color: paletteTokens.navy }}>
                  {labSummaries.length}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  phòng lab HUST
                </Typography>
              </Grid>
              <Grid
                size={{ xs: 4 }}
                sx={{ py: 2, px: 1.5, borderRight: `1px solid ${paletteTokens.hairline}` }}
              >
                <Typography className="hlf-mono" sx={{ fontSize: "1.45rem", fontWeight: 600, color: paletteTokens.navy }}>
                  09
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  trường & viện
                </Typography>
              </Grid>
              <Grid size={{ xs: 4 }} sx={{ py: 2, px: 1.5 }}>
                <Typography className="hlf-mono" sx={{ fontSize: "1.45rem", fontWeight: 600, color: paletteTokens.goldDark }}>
                  {verifiedCount}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  hồ sơ đủ liên hệ
                </Typography>
              </Grid>
            </Grid>
          </Stack>

          {/* Framed full-width editorial showcase image */}
          <Box
            className="hlf-shutter"
            sx={{
              mt: { xs: 4.5, md: 6 },
              p: { xs: 1, sm: 1.5 },
              bgcolor: paletteTokens.card,
              border: `1px solid ${paletteTokens.hairline}`,
              borderRadius: "14px",
            }}
          >
            <Box
              sx={{
                position: "relative",
                aspectRatio: { xs: "16 / 10", md: "21 / 9" },
                bgcolor: paletteTokens.tonal,
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/bkcompass/hero-lab.jpg"
                alt="Sinh viên kỹ thuật thảo luận quanh bàn thực nghiệm AI và robot trong phòng lab"
                fill
                priority
                className="hlf-drift"
                sizes="(max-width: 900px) 100vw, 1150px"
                style={{ objectFit: "cover" }}
              />
            </Box>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{
                pt: 1.25,
                px: 1,
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Tổng hợp từ cổng thông tin chính thức của 9 trường, khoa và viện thuộc ĐHBK Hà Nội.
              </Typography>
              <Typography
                component={Link}
                href="/compare"
                variant="caption"
                className="hlf-mono"
                sx={{
                  color: paletteTokens.goldDark,
                  fontWeight: 600,
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                MỞ BẢNG SO SÁNH 3 LAB →
              </Typography>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Quick 15-second Lab Fit Quiz */}
      <LabFitQuiz labs={labSummaries} />

      {/* Live interactive catalog explorer */}
      <LabCatalogExplorer
        initialLabs={labSummaries}
        categories={categories}
        disclaimer={site.illustrativeDisclaimer}
        isRefreshing={isRefreshing}
        isFromCache={isFromCache}
        cachedAt={cachedAt}
        onRefresh={refresh}
      />

      {/* Warm Clay 2x2 Editorial Bento Showcase */}
      <Box
        component="section"
        aria-labelledby="campus-title"
        sx={{
          bgcolor: paletteTokens.tonal,
          borderTop: `1px solid ${paletteTokens.hairline}`,
          borderBottom: `1px solid ${paletteTokens.hairline}`,
          py: { xs: 7, md: 11 },
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={3}
            sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", md: "flex-end" }, mb: { xs: 4, md: 6 } }}
          >
            <Box>
              <Typography
                className="hlf-mono"
                variant="caption"
                sx={{ color: paletteTokens.goldDark, fontWeight: 600, letterSpacing: "0.08em", display: "block", mb: 1 }}
              >
                BỨC TRANH LĨNH VỰC
              </Typography>
              <Typography
                id="campus-title"
                variant="h2"
                className="hlf-reveal"
                sx={{ color: paletteTokens.navy, maxWidth: "22ch" }}
              >
                Bốn không gian nghiên cứu trọng tâm tại Bách khoa
              </Typography>
            </Box>
            <Typography
              variant="body1"
              className="hlf-reveal"
              style={{ "--i": 1 } as CSSProperties}
              sx={{ color: paletteTokens.textSecondary, maxWidth: "46ch" }}
            >
              Mỗi hồ sơ phòng lab đều trình bày rõ hướng đề tài, bài tập làm quen cho sinh viên mới
              và đường dẫn kiểm chứng trực tiếp từ trang trường.
            </Typography>
          </Stack>

          <Grid container spacing={3}>
            {RESEARCH_SCENES.map((scene, index) => (
              <Grid key={scene.src} size={{ xs: 12, md: 6 }}>
                <Box
                  component="figure"
                  className="hlf-reveal"
                  style={{ "--i": index } as CSSProperties}
                  sx={{
                    m: 0,
                    p: 2,
                    bgcolor: paletteTokens.card,
                    border: `1px solid ${paletteTokens.hairline}`,
                    borderRadius: "12px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "16 / 10",
                      overflow: "hidden",
                      borderRadius: "8px",
                      bgcolor: paletteTokens.paper,
                    }}
                  >
                    <Image
                      src={scene.src}
                      alt={scene.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box component="figcaption" sx={{ pt: 2.25, px: 0.75, pb: 0.75 }}>
                    <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", mb: 0.75 }}>
                      <Typography className="hlf-mono" variant="caption" sx={{ color: paletteTokens.goldDark, fontWeight: 600 }}>
                        {scene.index}
                      </Typography>
                      <Typography className="hlf-mono" variant="caption" color="text.secondary" sx={{ letterSpacing: "0.05em" }}>
                        {scene.tag}
                      </Typography>
                    </Stack>
                    <Typography component="p" variant="h3" sx={{ color: paletteTokens.navy }}>
                      {scene.place}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.75, color: paletteTokens.textSecondary }}>
                      {scene.detail}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Horizontal 3-Column Editorial Process Guide */}
      <Box
        component="section"
        id="quy-trinh"
        aria-labelledby="process-title"
        sx={{
          bgcolor: paletteTokens.card,
          borderBottom: `1px solid ${paletteTokens.hairline}`,
          py: { xs: 7, md: 10 },
          scrollMarginTop: 84,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ mb: { xs: 4, md: 6 } }}>
            <Typography
              className="hlf-mono"
              variant="caption"
              sx={{ color: paletteTokens.goldDark, fontWeight: 600, letterSpacing: "0.08em", display: "block", mb: 1 }}
            >
              QUY TRÌNH 3 BƯỚC
            </Typography>
            <Typography id="process-title" variant="h2" className="hlf-reveal">
              Từ lúc tìm hiểu đến khi gửi email cho lab
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {processSteps.map((item, index) => (
              <Grid key={item.step} size={{ xs: 12, md: 4 }}>
                <Box
                  className="hlf-reveal"
                  style={{ "--i": index } as CSSProperties}
                  sx={{
                    height: "100%",
                    p: 3.5,
                    bgcolor: paletteTokens.paper,
                    borderRadius: "12px",
                    border: `1px solid ${paletteTokens.hairline}`,
                    borderTop: `3px solid ${index === 0 ? paletteTokens.goldDark : paletteTokens.navy}`,
                  }}
                >
                  <Typography
                    className="hlf-mono"
                    sx={{ fontSize: "0.875rem", fontWeight: 600, color: paletteTokens.goldDark, mb: 1.5 }}
                  >
                    0{item.step}
                  </Typography>
                  <Typography variant="h3" sx={{ color: paletteTokens.navy }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 1.25, color: paletteTokens.textSecondary }}>
                    {item.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ section on warm parchment */}
      <Box
        component="section"
        id="faq"
        aria-labelledby="faq-title"
        sx={{
          bgcolor: paletteTokens.paper,
          py: { xs: 7, md: 11 },
          scrollMarginTop: 84,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 8 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, md: 4 }} sx={{ position: { md: "sticky" }, top: { md: 104 } }}>
              <Typography
                className="hlf-mono"
                variant="caption"
                sx={{ color: paletteTokens.goldDark, fontWeight: 600, letterSpacing: "0.08em", display: "block", mb: 1 }}
              >
                GIẢI ĐÁP NHANH
              </Typography>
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
                      <Typography variant="body1" sx={{ maxWidth: "60ch", color: paletteTokens.textSecondary }}>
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
