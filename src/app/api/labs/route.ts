import { NextResponse } from "next/server";
import { getLabCatalogData } from "@/lib/catalog";
import { isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const CACHE_CONTROL_HEADER = "public, s-maxage=300, stale-while-revalidate=600";

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Hệ thống chưa cấu hình kết nối cơ sở dữ liệu phòng lab." },
      { status: 503 },
    );
  }

  try {
    const catalog = await getLabCatalogData();
    return NextResponse.json(
      {
        ok: true,
        labs: catalog.labs,
        process: catalog.process,
        generalFaqs: catalog.generalFaq,
        site: catalog.site,
        hero: catalog.hero,
        categories: catalog.categories,
        questionSuggestions: catalog.questionSuggestions,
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
      { ok: false, error: "Không thể tải danh bạ phòng lab từ cơ sở dữ liệu." },
      { status: 500 },
    );
  }
}
