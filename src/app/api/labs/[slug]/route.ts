import { NextRequest, NextResponse } from "next/server";
import { getLabBySlug } from "@/lib/catalog";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const CACHE_CONTROL_HEADER = "public, s-maxage=300, stale-while-revalidate=600";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Hệ thống chưa cấu hình kết nối cơ sở dữ liệu phòng lab." },
      { status: 503 },
    );
  }

  const { slug } = await context.params;
  if (!slug?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Thiếu mã phòng lab cần tra cứu." },
      { status: 400 },
    );
  }

  try {
    const lab = await getLabBySlug(slug);
    if (!lab) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy phòng lab tương ứng." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        lab,
        fetchedAt: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": CACHE_CONTROL_HEADER,
        },
      },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Không thể tải hồ sơ phòng lab từ cơ sở dữ liệu." },
      { status: 500 },
    );
  }
}
