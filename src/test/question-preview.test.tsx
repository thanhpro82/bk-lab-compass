import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import MuiProvider from "@/components/MuiProvider";
import AnonymousQuestionForm from "@/components/editorial/AnonymousQuestionForm";
import { getLabs } from "@/lib/catalog";

describe("anonymous question submission form (MUI)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("validates short input before calling the API", async () => {
    const labs = await getLabs();
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    render(
      createElement(
        MuiProvider,
        null,
        createElement(AnonymousQuestionForm, {
          lab: labs[0],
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

  it("submits anonymously via POST /api/questions and renders confirmation receipt", async () => {
    const labs = await getLabs();
    const lab = labs[0];
    const submittedText =
      "Em đang học năm 2 ngành Kỹ thuật máy tính và muốn hỏi lộ trình làm quen ROS 2 trong 3 tuần đầu ạ?";

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          question: {
            id: "675a1234567890abcdef1234",
            labSlug: lab.slug,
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
          lab,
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
      `/labs/${lab.slug}#qa`,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("/api/questions");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual({
      labSlug: lab.slug,
      question: submittedText,
    });
  });
});
