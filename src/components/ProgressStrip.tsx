import Link from "next/link";
import type { LabSummary } from "@/lib/labs";

const labels = ["Khám phá", "Tìm hiểu lab", "Soạn câu hỏi", "Xem lại bản nháp"];

export default function ProgressStrip({
  active,
  lab,
}: {
  active: 1 | 2 | 3 | 4;
  lab?: Pick<LabSummary, "slug">;
}) {
  return (
    <nav className="progress-strip" aria-label="Tiến trình tìm hiểu">
      <ol className="shell progress-list">
        {labels.map((label, index) => {
          const number = (index + 1) as 1 | 2 | 3 | 4;
          const href =
            number === 1 ? "/#danh-ba-lab" : number === 2 && lab ? `/labs/${lab.slug}` : null;
          return (
            <li
              key={label}
              className={number === active ? "is-active" : number < active ? "is-done" : ""}
              aria-current={number === active ? "step" : undefined}
            >
              <span className="progress-number" aria-hidden="true">
                {String(number).padStart(2, "0")}
              </span>
              {href && number < active ? <Link href={href}>{label}</Link> : <span>{label}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
