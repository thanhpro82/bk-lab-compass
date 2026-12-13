import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import MuiProvider from "@/components/MuiProvider";
import AnonymousQuestionForm from "@/components/editorial/AnonymousQuestionForm";
import { RecruitmentBadge, VerificationBadge } from "@/components/LabBadges";
import { filterCompareOptions } from "@/components/LabCompareView";
import { buildDefaultAnsweredBy } from "@/components/LabQaSection";
import { memberReplyInputSchema } from "@/lib/labs";
import {
  CACHE_KEYS,
  CACHE_TTL_MS,
  clearClientCache,
  getCached,
  setCached,
} from "@/lib/client-cache";
import { HUST_REAL_LABS } from "../../scripts/hust-labs-seed";

const sampleLab = HUST_REAL_LABS[0];

describe("anonymous question submission form (MUI)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    clearClientCache();
  });

  it("validates short input before calling the API", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(
      createElement(
        MuiProvider,
        null,
        createElement(AnonymousQuestionForm, {
          lab: sampleLab,
          suggestions: ["Em học năm 2 chưa có kinh nghiệm cần chuẩn bị môn nào?"],
        }),
      ),
    );

    fireEvent.change(screen.getByLabelText(/nội dung câu hỏi của bạn/i), {
      target: { value: "Quá ngắn" },
    });
    fireEvent.click(screen.getByRole("button", { name: /gửi câu hỏi ẩn danh/i }));

    await waitFor(() => {
      expect(screen.getByText(/ít nhất 15 ký tự/i)).toBeInTheDocument();
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("submits anonymously via POST /api/questions, invalidates question cache, and renders receipt", async () => {
    const submittedText =
      "Em đang học năm 2 ngành Khoa học máy tính và muốn hỏi lộ trình làm quen đề tài AI tại BK.AI ạ?";

    setCached(CACHE_KEYS.questions(sampleLab.slug), [], CACHE_TTL_MS.questions);
    expect(getCached(CACHE_KEYS.questions(sampleLab.slug))).not.toBeNull();

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          question: {
            id: "675a1234567890abcdef1234",
            labSlug: sampleLab.slug,
            question: submittedText,
            referenceCode: "HLF-7K2M",
            createdAt: "2026-12-13T10:00:00.000Z",
            status: "pending",
          },
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      ),
    );

    render(
      createElement(
        MuiProvider,
        null,
        createElement(AnonymousQuestionForm, {
          lab: sampleLab,
          suggestions: [submittedText],
        }),
      ),
    );

    fireEvent.click(screen.getByText(submittedText));
    fireEvent.click(screen.getByRole("button", { name: /gửi câu hỏi ẩn danh/i }));

    await waitFor(() => {
      expect(screen.getByText("Biên nhận câu hỏi ẩn danh")).toBeInTheDocument();
    });

    expect(screen.getAllByText("HLF-7K2M").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/hiển thị công khai tại mục Hỏi đáp/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /xem câu hỏi trên trang lab/i })).toHaveAttribute(
      "href",
      `/labs/${sampleLab.slug}#qa`,
    );

    expect(getCached(CACHE_KEYS.questions(sampleLab.slug))).toBeNull();

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("/api/questions");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({
      labSlug: sampleLab.slug,
      question: submittedText,
    });
  });

  it("filters compare autocomplete options by faculty, head, and Vietnamese accent-insensitive keywords", () => {
    const byFaculty = filterCompareOptions(HUST_REAL_LABS, "SoICT");
    expect(byFaculty.some((lab) => lab.slug === "bk-ai")).toBe(true);
    expect(byFaculty.some((lab) => lab.slug === "bkcs")).toBe(true);

    const byTopicWithoutAccents = filterCompareOptions(HUST_REAL_LABS, "cam bien");
    expect(byTopicWithoutAccents.some((lab) => lab.slug === "sensor-lab")).toBe(true);
  });

  it("keeps default reply attribution within 80-char schema limits for every HUST lab", () => {
    for (const lab of HUST_REAL_LABS) {
      const answeredBy = buildDefaultAnsweredBy(lab.name);
      expect(answeredBy.length).toBeLessThanOrEqual(80);
      expect(
        memberReplyInputSchema.safeParse({
          answeredBy,
          answer: "Nhóm mở đợt trao đổi đầu kỳ và gửi bài tập làm quen sau buổi gặp.",
        }).success,
      ).toBe(true);
    }
  });

  it("disambiguates recruitment and verification badges on partial labs", () => {
    render(
      createElement(
        MuiProvider,
        null,
        createElement("div", null, [
          createElement(RecruitmentBadge, { key: "rec", status: "Chưa xác minh" }),
          createElement(VerificationBadge, {
            key: "ver",
            status: "partial",
            unverifiedFields: ["Email liên hệ", "Lịch tuyển"],
          }),
        ]),
      ),
    );

    expect(screen.getByText("Lịch tuyển: Chưa rõ")).toBeInTheDocument();
    expect(screen.getByText("Thiếu 2 mục")).toBeInTheDocument();
  });
});
