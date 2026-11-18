"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  filterLabs,
  labCategories,
  type Lab,
  type LabCategory,
} from "@/lib/labs";
import ArrowIcon from "./ArrowIcon";
import Magnet from "./Magnet";

export default function LabCatalogExplorer({
  initialLabs,
  disclaimer,
}: {
  initialLabs: Lab[];
  disclaimer: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LabCategory>("Tất cả");

  const visibleLabs = useMemo(
    () => filterLabs(query, category, initialLabs),
    [query, category, initialLabs],
  );

  return (
    <section
      id="danh-ba-lab"
      className="editorial-section"
      data-antigravity-surface
      aria-labelledby="catalog-heading"
    >
      <div className="editorial-shell section-grid">
        <div className="section-intro lg:top-28">
          <h2 id="catalog-heading">Gặp gỡ các phòng lab tại HUST</h2>
          <p>
            Tra cứu theo lĩnh vực hoặc gõ chủ đề bạn đang quan tâm. Hiện có{" "}
            <strong className="font-semibold text-[#0B2537]">
              {visibleLabs.length}/{initialLabs.length}
            </strong>{" "}
            nhóm nghiên cứu khớp với bộ lọc của bạn.
          </p>
          <p className="text-sm">{disclaimer}</p>
        </div>

        <div>
          <div className="catalog-toolbar">
            <div className="catalog-search-row">
              <label className="catalog-search-label" htmlFor="lab-search-input">
                Tìm theo tên phòng lab, trường/khoa hoặc chủ đề nghiên cứu
              </label>
              <input
                id="lab-search-input"
                type="search"
                className="ds-input"
                placeholder="Ví dụ: cảm biến, học máy, vật liệu nano, y sinh…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <div
              className="category-filter-group"
              role="group"
              aria-label="Lọc theo lĩnh vực nghiên cứu"
            >
              {labCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="category-pill"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {visibleLabs.length > 0 ? (
            <div>
              {visibleLabs.map((lab, index) => (
                <article className="scope-plan" key={lab.slug}>
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="index-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="plan-faculty">{lab.faculty}</span>
                    </div>

                    <h3>
                      <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
                    </h3>

                    <p>{lab.summary}</p>

                    <div className="plan-status">
                      {lab.category} — {lab.recruitment}
                    </div>
                  </div>

                  <div>
                    <ul className="editorial-points" aria-label="Chủ đề và nhịp hoạt động">
                      <li>
                        <span>
                          <strong>Hướng nghiên cứu:</strong>{" "}
                          {lab.topics.join(", ")}
                        </span>
                      </li>
                      <li>
                        <span>
                          <strong>Nhịp sinh hoạt:</strong> {lab.rhythm}
                        </span>
                      </li>
                      <li>
                        <span>
                          <strong>Điểm bắt đầu:</strong> {lab.eligibility}
                        </span>
                      </li>
                    </ul>

                    <div className="flex flex-wrap items-center gap-6 pt-2">
                      <Magnet>
                        <Link
                          className="editorial-button"
                          href={`/labs/${lab.slug}`}
                          aria-label={`Xem Q&A và đặt câu hỏi cho ${lab.name}`}
                        >
                          Xem Q&amp;A &amp; hồ sơ
                          <ArrowIcon />
                        </Link>
                      </Magnet>

                      <Link
                        className="text-link"
                        href={`/labs/${lab.slug}/ask`}
                      >
                        Hỏi ẩn danh ngay
                        <ArrowIcon direction="right" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-14 border-b border-[#D3DADD]">
              <h3 className="text-2xl font-medium mb-3">
                Chưa tìm thấy phòng lab khớp với từ khóa này
              </h3>
              <p className="text-[#52616B] mb-6">
                Bạn có thể thử từ khóa ngắn hơn (như &ldquo;AI&rdquo;, &ldquo;Robot&rdquo;,
                &ldquo;Pin&rdquo;) hoặc xóa bộ lọc hiện tại để xem toàn bộ danh bạ.
              </p>
              <button
                type="button"
                className="editorial-button"
                onClick={() => {
                  setQuery("");
                  setCategory("Tất cả");
                }}
              >
                Xóa bộ lọc tìm kiếm
                <ArrowIcon direction="right" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
