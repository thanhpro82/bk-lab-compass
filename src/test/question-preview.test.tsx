import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import AnonymousQuestionForm from "@/components/editorial/AnonymousQuestionForm";
import { getLabs } from "@/lib/catalog";

describe("anonymous question preview", () => {
  it("shows an unsent draft instead of a delivery receipt", async () => {
    const labs = await getLabs();
    render(
      createElement(AnonymousQuestionForm, {
        lab: labs[0],
        suggestions: ["Em nên bắt đầu từ đâu?"],
      }),
    );

    fireEvent.change(screen.getByLabelText(/nội dung câu hỏi/i), {
      target: { value: "Em muốn biết nên bắt đầu học những gì để tìm hiểu lab?" },
    });
    fireEvent.click(screen.getByRole("button", { name: /xem lại bản nháp/i }));

    await waitFor(() => {
      expect(screen.getByText("Bản nháp · chưa được gửi")).toBeInTheDocument();
    });
    expect(screen.queryByText(/mã biên nhận/i)).not.toBeInTheDocument();
  });
});
