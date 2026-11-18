"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { filterLabs, type LabCategory, type LabSummary } from "@/lib/labs";
import ArrowIcon from "./ArrowIcon";

export default function LabCatalogExplorer({
  initialLabs,
  categories,
  disclaimer,
}: {
  initialLabs: LabSummary[];
  categories: LabCategory[];
  disclaimer: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LabCategory>("Tất cả");
  const visibleLabs = useMemo(
    () => filterLabs(query, category, initialLabs),
    [query, category, initialLabs],
  );

  return (
    <section id="danh-ba-lab" className="catalog-section shell" aria-labelledby="catalog-title">
      <div className="catalog-heading">
        <div>
          <h2 id="catalog-title">Gặp gỡ các hướng nghiên cứu</h2>
          <p>
            {visibleLabs.length} trong {initialLabs.length} hồ sơ minh họa phù hợp với bộ lọc.
          </p>
        </div>
        <label className="search-field">
          <span>Tìm theo tên hoặc chủ đề</span>
          <span className="search-input-wrap">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ví dụ: cảm biến, vật liệu..."
            />
          </span>
        </label>
      </div>
      <div className="category-list" role="group" aria-label="Lọc theo lĩnh vực">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "is-active" : ""}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {visibleLabs.length > 0 ? (
        <div className="lab-grid">
          {visibleLabs.map((lab) => (
            <article className="lab-card" key={lab.slug}>
              <div className="card-top">
                <span className="lab-initials" aria-hidden="true">
                  {lab.initials}
                </span>
                <span className="sample-badge">Hồ sơ mẫu</span>
              </div>
              <p className="card-faculty">{lab.faculty}</p>
              <h3>
                <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
              </h3>
              <p className="card-summary">{lab.summary}</p>
              <ul className="topic-list">
                {lab.topics.slice(0, 2).map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <div className="card-bottom">
                <span>{lab.category}</span>
                <Link href={`/labs/${lab.slug}`} aria-label={`Xem hồ sơ mẫu ${lab.name}`}>
                  Xem hồ sơ <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <h3>Chưa tìm thấy hướng phù hợp.</h3>
          <p>Thử một từ khóa ngắn hơn hoặc chọn lại tất cả lĩnh vực.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setQuery("");
              setCategory("Tất cả");
            }}
          >
            Xóa bộ lọc
          </button>
        </div>
      )}
      <p className="catalog-disclaimer">{disclaimer}</p>
    </section>
  );
}
