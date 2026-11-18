"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import ProgressStrip from "@/components/ProgressStrip";
import { anonymousQuestionSchema, type Lab } from "@/lib/labs";
import ArrowIcon from "./ArrowIcon";

function QuestionFrame({
  lab,
  active,
  children,
}: {
  lab: Lab;
  active: 3 | 4;
  children: ReactNode;
}) {
  return (
    <>
      <ProgressStrip active={active} lab={lab} />
      <div className="shell ask-shell">
        <Link className="back-link" href={`/labs/${lab.slug}`}>
          <ArrowIcon direction="left" />
          Quay lại hồ sơ
        </Link>
        <div className="ask-heading">
          <div>
            <p className="sample-badge">Hồ sơ mẫu · {lab.category}</p>
            <h1>Điều bạn muốn hỏi?</h1>
            <p>Soạn một câu hỏi về {lab.name}. Nội dung chỉ để xem trước trong bản demo này.</p>
          </div>
          <span className="lab-initials lab-initials-large" aria-hidden="true">
            {lab.initials}
          </span>
        </div>
        {children}
      </div>
    </>
  );
}

export default function AnonymousQuestionForm({
  lab,
  suggestions,
}: {
  lab: Lab;
  suggestions: string[];
}) {
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  function showPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = anonymousQuestionSchema.safeParse(question);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Vui lòng kiểm tra câu hỏi.");
      return;
    }
    setError("");
    setPreview(parsed.data);
  }

  if (preview !== null) {
    return (
      <QuestionFrame lab={lab} active={4}>
        <section className="draft-preview" aria-live="polite">
          <p className="demo-label">Bản nháp · chưa được gửi</p>
          <h2>Đây là câu hỏi bạn đã soạn.</h2>
          <p>
            Trang này chỉ giúp bạn chuẩn bị nội dung. Câu hỏi chưa được gửi tới {lab.name} và không
            được lưu trên máy chủ.
          </p>
          <div className="draft-paper">
            <span>Gửi tới nhóm thực tế sau khi xác minh thông tin liên hệ</span>
            <blockquote>{preview}</blockquote>
          </div>
          <div className="draft-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => setPreview(null)}
            >
              Chỉnh sửa câu hỏi <ArrowIcon direction="right" />
            </button>
            <Link className="text-link" href="/">
              Khám phá thêm hồ sơ <ArrowIcon direction="right" />
            </Link>
          </div>
        </section>
      </QuestionFrame>
    );
  }

  return (
    <QuestionFrame lab={lab} active={3}>
      <form className="question-form" onSubmit={showPreview} noValidate>
        <label htmlFor="lab-question">Nội dung câu hỏi của bạn</label>
        <p className="form-intro">
          Thử viết điều bạn muốn hỏi về {lab.name}. Bản demo sẽ cho bạn xem lại nội dung trước khi
          tự liên hệ nhóm thực tế.
        </p>
        <textarea
          id="lab-question"
          rows={7}
          maxLength={1000}
          value={question}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "question-error" : "question-help"}
          placeholder="Ví dụ: Em đang học năm nhất và chưa từng tham gia nghiên cứu. Em nên bắt đầu tìm hiểu từ đâu ạ?"
          onChange={(event) => {
            setQuestion(event.target.value);
            if (error) setError("");
          }}
        />
        <div className="field-meta">
          {error ? (
            <p id="question-error" role="alert" className="form-error">
              {error}
            </p>
          ) : (
            <p id="question-help">Viết từ 15 đến 1.000 ký tự. Nội dung sẽ không được gửi.</p>
          )}
          <span>{question.trim().length}/1.000</span>
        </div>
        <div className="suggestions">
          <h2>Chưa biết bắt đầu từ đâu?</h2>
          <p>Chọn một gợi ý rồi sửa thành câu hỏi của bạn.</p>
          <ul>
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => {
                    setQuestion(suggestion);
                    setError("");
                  }}
                >
                  <span>{suggestion}</span>
                  <ArrowIcon />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="form-footer">
          <p>Không cần nhập tên hoặc email. Bản nháp sẽ mất khi bạn tải lại trang.</p>
          <button className="button button-primary" type="submit">
            Xem lại bản nháp <ArrowIcon direction="right" />
          </button>
        </div>
      </form>
    </QuestionFrame>
  );
}
