"use client";

import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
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
        icon={<VerifiedRoundedIcon sx={{ fontSize: "16px !important" }} />}
        label="Đã xác minh"
        sx={{
          bgcolor: paletteTokens.successBg,
          color: paletteTokens.successMain,
          "& .MuiChip-icon": { color: paletteTokens.successMain },
        }}
      />
    );
  }

  const tooltipText =
    unverifiedFields.length > 0
      ? `Mục chưa xác minh: ${unverifiedFields.join(", ")}`
      : "Một số thông tin cần xác minh lại với phòng lab.";

  return (
    <Tooltip title={tooltipText} arrow>
      <Chip
        size="small"
        icon={<WarningAmberRoundedIcon sx={{ fontSize: "16px !important" }} />}
        label={`Chưa xác minh (${unverifiedFields.length})`}
        sx={{
          bgcolor: paletteTokens.warningBg,
          color: paletteTokens.warningMain,
          "& .MuiChip-icon": { color: paletteTokens.warningMain },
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
        icon={<EventAvailableRoundedIcon sx={{ fontSize: "16px !important" }} />}
        label={status}
        sx={{
          bgcolor: paletteTokens.successBg,
          color: paletteTokens.successMain,
          "& .MuiChip-icon": { color: paletteTokens.successMain },
        }}
      />
    );
  }

  if (status === "Liên hệ hỏi lịch") {
    return (
      <Chip
        size="small"
        icon={<MailOutlineRoundedIcon sx={{ fontSize: "16px !important" }} />}
        label={status}
        sx={{
          bgcolor: paletteTokens.tonal,
          color: paletteTokens.navy,
          "& .MuiChip-icon": { color: paletteTokens.navyLight },
        }}
      />
    );
  }

  return (
    <Chip
      size="small"
      icon={<HelpOutlineRoundedIcon sx={{ fontSize: "16px !important" }} />}
      label={status}
      sx={{
        bgcolor: paletteTokens.warningBg,
        color: paletteTokens.warningMain,
        "& .MuiChip-icon": { color: paletteTokens.warningMain },
      }}
    />
  );
}
