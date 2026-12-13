"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { paletteTokens } from "@/theme/theme";

const DEFAULT_STEPS = [
  "Lọc và so sánh lab",
  "Đọc hồ sơ và nhiệm vụ mẫu",
  "Hỏi ẩn danh và liên hệ",
];

export default function JourneyStepper({
  activeStep,
  steps = DEFAULT_STEPS,
}: {
  activeStep: 0 | 1 | 2;
  steps?: string[];
}) {
  return (
    <Box
      aria-label="Tiến trình tra cứu"
      sx={{
        bgcolor: paletteTokens.tonal,
        borderBottom: `1px solid ${paletteTokens.hairline}`,
        py: 1.75,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          component="ol"
          direction="row"
          spacing={{ xs: 2.5, sm: 4 }}
          sx={{
            m: 0,
            p: 0,
            listStyle: "none",
            overflowX: "auto",
            alignItems: "center",
          }}
        >
          {steps.map((label, index) => {
            const isCurrent = index === activeStep;
            const isDone = index < activeStep;
            return (
              <Box
                key={label}
                component="li"
                aria-current={isCurrent ? "step" : undefined}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  flexShrink: 0,
                }}
              >
                <Box
                  aria-hidden="true"
                  className="hlf-tabular"
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: "999px",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "0.875rem",
                    fontWeight: 700,
                    bgcolor: isCurrent
                      ? paletteTokens.navy
                      : isDone
                        ? paletteTokens.goldDark
                        : paletteTokens.card,
                    color: isCurrent || isDone ? "#FFFFFF" : paletteTokens.textSecondary,
                  }}
                >
                  {index + 1}
                </Box>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: isCurrent ? 700 : 500,
                    color: isCurrent ? paletteTokens.navy : paletteTokens.textSecondary,
                  }}
                >
                  {label}
                </Typography>
              </Box>
            );
          })}
        </Stack>
      </Container>
    </Box>
  );
}
