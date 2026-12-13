import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { memberReplyInputSchema } from "@/lib/labs";
import {
  getQuestionsCollection,
  isMongoConfigured,
  serializeQuestionDoc,
} from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Hệ thống chưa cấu hình kết nối cơ sở dữ liệu câu hỏi." },
      { status: 503 },
    );
  }

  const { id } = await context.params;
  if (!ObjectId.isValid(id)) {
    return NextResponse.json(
      { ok: false, error: "Mã câu hỏi không hợp lệ." },
      { status: 400 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu phản hồi không đúng định dạng JSON." },
      { status: 400 },
    );
  }

  const parsed = memberReplyInputSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { ok: false, error: firstIssue?.message ?? "Nội dung trả lời không hợp lệ." },
      { status: 400 },
    );
  }

  const answeredAt = new Date().toISOString();

  try {
    const collection = await getQuestionsCollection();
    const updated = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $set: {
          answer: parsed.data.answer,
          answeredBy: parsed.data.answeredBy,
          answeredAt,
          status: "answered",
        },
      },
      { returnDocument: "after" },
    );

    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy câu hỏi cần phản hồi." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { ok: true, question: serializeQuestionDoc(updated) },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Không thể cập nhật câu trả lời. Vui lòng thử lại sau." },
      { status: 500 },
    );
  }
}
