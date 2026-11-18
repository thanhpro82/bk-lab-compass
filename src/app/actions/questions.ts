"use server";

import { anonymousQuestionSchema, getLabBySlug } from "@/lib/labs";

export type SubmitQuestionResult =
  | {
      ok: true;
      labSlug: string;
      labName: string;
      sentAt: string;
      referenceCode: string;
    }
  | {
      ok: false;
      error: string;
    };

export async function submitAnonymousQuestion(input: {
  labSlug: string;
  question: string;
}): Promise<SubmitQuestionResult> {
  const lab = await getLabBySlug(input.labSlug);
  if (!lab) {
    return {
      ok: false,
      error: "Không tìm thấy phòng lab bạn chọn. Vui lòng tải lại trang.",
    };
  }

  const parsed = anonymousQuestionSchema.safeParse(input.question);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ??
        "Vui lòng kiểm tra lại nội dung câu hỏi.",
    };
  }

  const now = new Date();
  const sentAt = new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(now);

  const codeSuffix = String(now.getTime()).slice(-5);
  const referenceCode = `HUST-${lab.initials.toUpperCase()}-${codeSuffix}`;

  return {
    ok: true,
    labSlug: lab.slug,
    labName: lab.name,
    sentAt,
    referenceCode,
  };
}
