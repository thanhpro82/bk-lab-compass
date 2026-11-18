"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import ProgressStrip from "@/components/ProgressStrip";
import { anonymousQuestionSchema, type LabSummary } from "@/lib/labs";
import ArrowIcon from "./ArrowIcon";

type QuestionLab = Pick<LabSummary, "slug" | "name" | "category" | "initials">;

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

function QuestionFrame({
  lab,
  active,
  children,
}: {
  lab: QuestionLab;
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
            <h1>Soạn câu hỏi</h1>
            <p>{lab.name}</p>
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
  lab: QuestionLab;
  suggestions: string[];
}) {
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  const [copyStatus, setCopyStatus] = useState("");
  const questionField = useRef<HTMLTextAreaElement>(null);
  const returnToEditor = useRef(false);

  async function copyDraft(draft: string) {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Đã sao chép.");
    } catch {
      setCopyStatus("Bạn có thể bôi đen và sao chép nội dung.");
    }
  }

  function showPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = anonymousQuestionSchema.safeParse(question);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Kiểm tra lại câu hỏi.");
      questionField.current?.focus();
      return;
    }
    setError("");
    setPreview(parsed.data);
  }

  if (preview !== null) {
    return (
      <QuestionFrame lab={lab} active={4}>
        <section className="draft-preview" aria-labelledby="draft-title">
          <h2 id="draft-title" tabIndex={-1} ref={focusHeading}>
            Bản nháp · chưa được gửi
          </h2>
          <div className="draft-paper">
            <blockquote>{preview}</blockquote>
          </div>
          <div className="draft-actions">
            <button
              className="button button-primary"
              type="button"
              onClick={() => void copyDraft(preview)}
            >
              Sao chép câu hỏi
            </button>
            <button
              className="button button-outline"
              type="button"
              onClick={() => {
                returnToEditor.current = true;
                setCopyStatus("");
                setPreview(null);
              }}
            >
              Sửa câu hỏi
            </button>
          </div>
          <p role="status">{copyStatus}</p>
        </section>
      </QuestionFrame>
    );
  }

  return (
    <QuestionFrame lab={lab} active={3}>
      <form className="question-form" onSubmit={showPreview} noValidate>
        <label htmlFor="lab-question">Nội dung câu hỏi của bạn</label>
        <textarea
          id="lab-question"
          ref={(field) => {
            questionField.current = field;
            if (field && returnToEditor.current) {
              returnToEditor.current = false;
              field.focus();
            }
          }}
          rows={7}
          maxLength={1000}
          value={question}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "question-error" : "question-help"}
          placeholder="Ví dụ: Em nên học gì trước khi tìm hiểu đề tài này ạ?"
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
            <p id="question-help">15–1.000 ký tự</p>
          )}
          <span>{question.trim().length}/1.000</span>
        </div>
        <div className="suggestions">
          <h2>Gợi ý câu hỏi</h2>
          <ul>
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => {
                    setQuestion(suggestion);
                    setError("");
                    questionField.current?.focus();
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
          <p>Bản nháp sẽ không được gửi và sẽ mất khi tải lại trang.</p>
          <button className="button button-primary" type="submit">
            Xem lại bản nháp <ArrowIcon direction="right" />
          </button>
        </div>
      </form>
    </QuestionFrame>
  );
}
