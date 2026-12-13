import { NextRequest, NextResponse } from "next/server";
import { getLabBySlug } from "@/lib/catalog";
import { anonymousQuestionInputSchema, generateReferenceCode } from "@/lib/labs";
import {
  getQuestionsCollection,
  isMongoConfigured,
  listQuestionsByLabSlug,
  serializeQuestionDoc,
  type LabQuestionDocument,
} from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const labSlug = request.nextUrl.searchParams.get("labSlug")?.trim() ?? "";

  if (!labSlug) {
    return NextResponse.json(
      { ok: false, error: "Thiếu tham số labSlug để tải danh sách câu hỏi." },
      { status: 400 },
    );
  }

  const lab = await getLabBySlug(labSlug);
  if (!lab) {
    return NextResponse.json(
      { ok: false, error: "Không tìm thấy phòng lab tương ứng." },
      { status: 404 },
    );
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ ok: true, questions: [] }, { status: 200 });
  }

  try {
    const questions = await listQuestionsByLabSlug(labSlug);
    return NextResponse.json({ ok: true, questions }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Không thể tải danh sách câu hỏi từ cơ sở dữ liệu." },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Hệ thống chưa cấu hình kết nối cơ sở dữ liệu câu hỏi." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu gửi lên không đúng định dạng JSON." },
      { status: 400 },
    );
  }

  const parsed = anonymousQuestionInputSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    const message =
      firstIssue?.code === "unrecognized_keys"
        ? "Biểu mẫu ẩn danh không chấp nhận thông tin định danh cá nhân."
        : (firstIssue?.message ?? "Nội dung câu hỏi không hợp lệ.");
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  const lab = await getLabBySlug(parsed.data.labSlug);
  if (!lab) {
    return NextResponse.json(
      { ok: false, error: "Không tìm thấy phòng lab tương ứng." },
      { status: 404 },
    );
  }

  const newDoc: Omit<LabQuestionDocument, "_id"> = {
    labSlug: parsed.data.labSlug,
    question: parsed.data.question,
    referenceCode: generateReferenceCode(4),
    createdAt: new Date().toISOString(),
    status: "pending",
  };

  try {
    const collection = await getQuestionsCollection();
    const insertResult = await collection.insertOne(newDoc);
    const question = serializeQuestionDoc({
      _id: insertResult.insertedId,
      ...newDoc,
    });
    return NextResponse.json({ ok: true, question }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Không thể lưu câu hỏi ẩn danh. Vui lòng thử lại sau." },
      { status: 500 },
    );
  }
}
