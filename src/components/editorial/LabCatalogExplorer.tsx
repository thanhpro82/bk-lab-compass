"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { filterLabs, type LabCategory, type LabSummary } from "@/lib/labs";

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

  useEffect(() => {
    try {
      const saved = new URLSearchParams(sessionStorage.getItem("labhust-filters") ?? "");
      const savedCategory = categories.find((item) => item === saved.get("category"));
      setQuery(saved.get("query") ?? "");
      setCategory(savedCategory ?? "Tất cả");
    } catch {
      // The catalog still works when browser storage is disabled.
    }
  }, [categories]);

  function updateFilters(nextQuery: string, nextCategory: LabCategory) {
    setQuery(nextQuery);
    setCategory(nextCategory);
    try {
      const filters = new URLSearchParams({ query: nextQuery, category: nextCategory });
      sessionStorage.setItem("labhust-filters", filters.toString());
    } catch {
      // Keep the current filters in memory.
    }
  }

  const visibleLabs = useMemo(
    () => filterLabs(query, category, initialLabs),
    [query, category, initialLabs],
  );

  return (
    <section id="danh-ba-lab" className="catalog-section shell" aria-labelledby="catalog-title">
      <div className="catalog-heading">
        <div>
          <h2 id="catalog-title">Danh bạ lab mẫu</h2>
          <p role="status">
            {visibleLabs.length}/{initialLabs.length} hồ sơ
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
              onChange={(event) => updateFilters(event.target.value, category)}
              placeholder="Ví dụ: cảm biến, vật liệu..."
            />
          </span>
        </label>
      </div>
      <p className="catalog-disclaimer">{disclaimer}</p>
      <div className="category-list" role="group" aria-label="Lọc theo lĩnh vực">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "is-active" : ""}
            aria-pressed={category === item}
            onClick={() => updateFilters(query, item)}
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
                <span className="card-category">{lab.category}</span>
              </div>
              <h3>
                <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
              </h3>
              <p className="card-summary">{lab.summary}</p>
              <ul className="topic-list">
                {lab.topics.slice(0, 2).map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <h3>Không tìm thấy hồ sơ</h3>
          <p>Thử đổi từ khóa hoặc xóa bộ lọc.</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => updateFilters("", "Tất cả")}
          >
            Xóa bộ lọc
          </button>
        </div>
      )}
    </section>
  );
}
