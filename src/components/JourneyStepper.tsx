"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Typography from "@mui/material/Typography";
import { paletteTokens } from "@/theme/theme";

const DEFAULT_STEPS = [
  "Lọc & So sánh lab",
  "Đọc hồ sơ & Nhiệm vụ mẫu",
  "Hỏi ẩn danh & Liên hệ",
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
      sx={{
        bgcolor: paletteTokens.card,
        borderBottom: `1px solid ${paletteTokens.hairline}`,
        py: 1.75,
      }}
    >
      <Container maxWidth="lg">
        <Stepper
          activeStep={activeStep}
          sx={{
            "& .MuiStepIcon-root": {
              color: paletteTokens.hairline,
            },
            "& .MuiStepIcon-root.Mui-active": {
              color: paletteTokens.navy,
            },
            "& .MuiStepIcon-root.Mui-completed": {
              color: paletteTokens.goldDark,
            },
            "& .MuiStepConnector-line": {
              borderColor: paletteTokens.hairline,
            },
          }}
        >
          {steps.map((label, index) => (
            <Step key={label} completed={index < activeStep}>
              <StepLabel>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: index === activeStep ? 700 : 500,
                    color: index <= activeStep ? paletteTokens.navy : paletteTokens.textSecondary,
                    fontSize: { xs: "0.72rem", sm: "0.82rem" },
                    display: "block",
                  }}
                >
                  {label}
                </Typography>
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Container>
    </Box>
  );
}
