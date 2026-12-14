import { beforeEach, describe, expect, it } from "vitest";
import { toLabSummary } from "@/lib/labs";
import {
  readStudentWorkspace,
  recommendLabsForStudent,
  removeSavedQuestionCode,
  saveSubmittedQuestionCode,
  toggleShortlistLab,
  updateShortlistStage,
} from "@/lib/student-workspace";
import { HUST_REAL_LABS } from "../../scripts/hust-labs-seed";

describe("student workspace shortlist & HLF code tracker", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("toggles shortlist labs and updates application stage", () => {
    const lab = toLabSummary(HUST_REAL_LABS[0]);

    const added = toggleShortlistLab(lab);
    expect(added.saved).toBe(true);
    expect(readStudentWorkspace().shortlist).toHaveLength(1);
    expect(readStudentWorkspace().shortlist[0]?.stage).toBe("watching");

    updateShortlistStage(lab.slug, "emailed");
    expect(readStudentWorkspace().shortlist[0]?.stage).toBe("emailed");

    const removed = toggleShortlistLab(lab);
    expect(removed.saved).toBe(false);
    expect(readStudentWorkspace().shortlist).toHaveLength(0);
  });

  it("saves submitted HLF tracking codes and advances watching shortlist entry to asked", () => {
    const lab = toLabSummary(HUST_REAL_LABS[0]);
    toggleShortlistLab(lab);

    saveSubmittedQuestionCode({
      code: "HLF-9A2B",
      labSlug: lab.slug,
      labName: lab.name,
      questionPreview: "Em học năm 2 muốn hỏi lịch seminar mở ạ?",
      createdAt: "2026-12-14T12:00:00.000Z",
    });

    const state = readStudentWorkspace();
    expect(state.savedCodes).toHaveLength(1);
    expect(state.savedCodes[0]?.code).toBe("HLF-9A2B");
    expect(state.shortlist[0]?.stage).toBe("asked");

    removeSavedQuestionCode("HLF-9A2B");
    expect(readStudentWorkspace().savedCodes).toHaveLength(0);
  });
});

describe("Lab Fit Quiz recommendation engine", () => {
  const summaries = HUST_REAL_LABS.map(toLabSummary);

  it("recommends top 3 AI/software labs that are actively open when requested", () => {
    const matches = recommendLabsForStudent(
      summaries,
      { track: "software-ai", workstyle: "software", goal: "open-now" },
      3,
    );

    expect(matches).toHaveLength(3);
    expect(matches[0]!.matchPercent).toBeGreaterThanOrEqual(80);
    expect(matches.every((item) => item.lab.category === "AI & dữ liệu" || item.lab.category === "An toàn thông tin")).toBe(true);
    expect(matches[0]!.lab.recruitmentStatus).toBe("Đang mở");
  });

  it("prioritizes hardware/IoT labs for hardware-iot track", () => {
    const matches = recommendLabsForStudent(
      summaries,
      { track: "hardware-iot", workstyle: "hardware", goal: "verified-contact" },
      3,
    );

    expect(matches).toHaveLength(3);
    expect(
      matches.some(
        (item) =>
          item.lab.category === "Hệ thống nhúng & IoT" ||
          item.lab.category === "Bán dẫn & Vi mạch" ||
          item.lab.category === "Robot & Tự động hóa",
      ),
    ).toBe(true);
  });
});
