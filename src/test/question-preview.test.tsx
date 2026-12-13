import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import MuiProvider from "@/components/MuiProvider";
import AnonymousQuestionForm from "@/components/editorial/AnonymousQuestionForm";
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
    expect(screen.getByText(/24-48 giờ/i)).toBeInTheDocument();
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
});
