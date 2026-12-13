"use client";

import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import type { RecruitmentStatus, VerificationStatus } from "@/lib/labs";
import { paletteTokens } from "@/theme/theme";

export function formatDateVi(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate);
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export function VerificationBadge({
  status,
  unverifiedFields = [],
}: {
  status: VerificationStatus;
  unverifiedFields?: string[];
}) {
  if (status === "verified") {
    return (
      <Chip
        size="small"
        label="Hồ sơ đủ mục"
        sx={{
          bgcolor: paletteTokens.successBg,
          color: paletteTokens.successMain,
        }}
      />
    );
  }

  const tooltipText =
    unverifiedFields.length > 0
      ? `Chưa xác minh: ${unverifiedFields.join(", ")}`
      : "Một số thông tin cần xác minh lại với phòng lab.";

  return (
    <Tooltip title={tooltipText} arrow>
      <Chip
        size="small"
        label={
          unverifiedFields.length > 0
            ? `Thiếu ${unverifiedFields.length} mục`
            : "Cần xác minh thêm"
        }
        sx={{
          bgcolor: paletteTokens.warningBg,
          color: paletteTokens.warningMain,
        }}
      />
    </Tooltip>
  );
}

export function RecruitmentBadge({ status }: { status: RecruitmentStatus }) {
  if (status === "Đang mở") {
    return (
      <Chip
        size="small"
        label="Tuyển: Đang mở"
        sx={{
          bgcolor: paletteTokens.successBg,
          color: paletteTokens.successMain,
        }}
      />
    );
  }

  if (status === "Liên hệ hỏi lịch") {
    return (
      <Chip
        size="small"
        label="Tuyển: Hỏi lịch"
        sx={{
          bgcolor: paletteTokens.tonal,
          color: paletteTokens.navy,
        }}
      />
    );
  }

  return (
    <Chip
      size="small"
      label="Lịch tuyển: Chưa rõ"
      sx={{
        bgcolor: paletteTokens.warningBg,
        color: paletteTokens.warningMain,
      }}
    />
  );
}
