"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { anonymousQuestionSchema, type Lab } from "@/lib/labs";
import { submitAnonymousQuestion } from "@/app/actions/questions";
import ArrowIcon from "./ArrowIcon";
import Magnet from "./Magnet";

export default function AnonymousQuestionForm({
  lab,
  suggestions,
}: {
  lab: Lab;
  suggestions: string[];
}) {
  const [question, setQuestion] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [receipt, setReceipt] = useState<{
    sentAt: string;
    referenceCode: string;
    submittedQuestion: string;
  } | null>(null);

  const charCount = question.trim().length;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const parsed = anonymousQuestionSchema.safeParse(question);
    if (!parsed.success) {
      setErrorMessage(
        parsed.error.issues[0]?.message ??
          "Vui lòng kiểm tra lại nội dung câu hỏi.",
      );
      return;
    }

    setIsSending(true);
    try {
      const response = await submitAnonymousQuestion({
        labSlug: lab.slug,
        question: parsed.data,
      });

      if (!response.ok) {
        setErrorMessage(response.error);
        setIsSending(false);
        return;
      }

      setReceipt({
        sentAt: response.sentAt,
        referenceCode: response.referenceCode,
        submittedQuestion: parsed.data,
      });
    } catch {
      setErrorMessage("Chưa gửi được câu hỏi. Bạn thử lại sau nhé.");
    } finally {
      setIsSending(false);
    }
  }

  if (receipt) {
    return (
      <div aria-live="polite" className="py-2">
        <div className="flex items-center justify-between border-b border-[#D3DADD] pb-4 mb-6 text-sm text-[#52616B]">
          <span>
            <strong className="text-[#0B2537]">Đã tiếp nhận câu hỏi ẩn danh</strong>{" "}
            · Mã biên nhận{" "}
            <span className="index-number">{receipt.referenceCode}</span>
          </span>
          <span className="index-number">{receipt.sentAt}</span>
        </div>

        <h2>Câu hỏi đã đến với {lab.name}.</h2>
        <p className="text-[#52616B] mb-6">
          Bạn đã gửi câu hỏi ẩn danh tới{" "}
          <strong className="text-[#0B2537]">{lab.name}</strong> ({lab.faculty}).
          Ban điều phối của lab dự kiến tổng hợp và phản hồi trong vòng 24–48 giờ
          tùy theo nhịp hoạt động của nhóm.
        </p>

        <dl className="service-matrix mb-8">
          <div>
            <dt>Trạng thái định danh</dt>
            <dd>
              Ẩn danh 100% — Không lưu họ tên, địa chỉ email hay mã số sinh viên.
            </dd>
          </div>
          <div>
            <dt>Thời gian phản hồi dự kiến</dt>
            <dd>
              24–48 giờ làm việc; câu trả lời được cập nhật tại mục Góc hỏi nhanh
              của lab.
            </dd>
          </div>
          <div>
            <dt>Phòng nhận câu hỏi</dt>
            <dd>
              {lab.name} ({lab.category})
            </dd>
          </div>
          <div>
            <dt>Nội dung đã gửi</dt>
            <dd>&ldquo;{receipt.submittedQuestion}&rdquo;</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <Magnet>
            <Link className="editorial-button" href="/">
              Khám phá thêm lab khác
              <ArrowIcon />
            </Link>
          </Magnet>

          <Link className="text-link" href={`/labs/${lab.slug}`}>
            Quay về hồ sơ {lab.name}
            <ArrowIcon direction="right" />
          </Link>

          <button
            type="button"
            className="text-link"
            onClick={() => {
              setReceipt(null);
              setQuestion("");
              setErrorMessage("");
            }}
          >
            Đặt thêm một câu hỏi khác
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Soạn câu hỏi gửi tới {lab.name}</h2>
      <p className="text-[#52616B] mb-6">
        Cứ hỏi tự nhiên bằng chính lời của bạn. Bạn có thể bấm vào một trong các
        câu hỏi mẫu dưới đây để điền nhanh, sau đó chỉnh sửa thêm theo ý mình.
      </p>

      <div>
        <div className="text-xs font-semibold text-[#0B2537] mb-2">
          Chọn nhanh câu hỏi gợi ý
        </div>
        <ul className="prompt-suggestion-list">
          {suggestions.map((suggestion, index) => (
            <li key={suggestion}>
              <button
                type="button"
                className="prompt-suggestion-btn"
                onClick={() => {
                  setQuestion(suggestion);
                  setErrorMessage("");
                }}
              >
                <span className="index-number">0{index + 1}</span>
                <span>{suggestion}</span>
                <ArrowIcon />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <label
          htmlFor="lab-question"
          className="block text-sm font-semibold text-[#0B2537] mb-2"
        >
          Nội dung câu hỏi của bạn (tối thiểu 15 ký tự)
        </label>
        <textarea
          id="lab-question"
          rows={6}
          maxLength={1000}
          className="ds-input resize-y min-h-[168px]"
          placeholder="Ví dụ: Em đang học năm nhất và chưa từng tham gia nghiên cứu. Em có thể bắt đầu tìm hiểu những kiến thức nền nào để theo kịp nhóm ạ?"
          value={question}
          aria-describedby={
            errorMessage ? "question-error-msg" : "question-char-hint"
          }
          aria-invalid={Boolean(errorMessage)}
          onChange={(event) => {
            setQuestion(event.target.value);
            if (errorMessage) setErrorMessage("");
          }}
        />
        <div className="mt-2.5 flex items-center justify-between gap-4 text-xs">
          {errorMessage ? (
            <p id="question-error-msg" role="alert" className="font-semibold text-[#854D0E] m-0">
              {errorMessage}
            </p>
          ) : (
            <p id="question-char-hint" className="text-[#52616B] m-0">
              Viết từ 15 đến 1.000 ký tự để thành viên lab nắm rõ câu hỏi của bạn.
            </p>
          )}
          <span className="index-number">
            {charCount}/1.000
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#D3DADD] pt-6">
        <p className="text-xs text-[#52616B] m-0 max-w-[320px]">
          Biểu mẫu chỉ gửi nội dung câu hỏi và mã phòng lab ({lab.slug}), không
          thu thập dữ liệu nhận dạng cá nhân.
        </p>

        <Magnet>
          <button
            type="submit"
            className="editorial-button"
            disabled={isSending}
          >
            <span>
              {isSending ? "Đang gửi câu hỏi…" : "Gửi câu hỏi ẩn danh"}
            </span>
            <ArrowIcon />
          </button>
        </Magnet>
      </div>
    </form>
  );
}
