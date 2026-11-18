import { z } from "zod";

export const labCategories = [
  "Tất cả",
  "AI & dữ liệu",
  "Robot",
  "An toàn thông tin",
  "Hệ thống nhúng & IoT",
  "Năng lượng",
  "Vật liệu",
  "Y sinh",
  "Bán dẫn & Vi mạch",
  "Toán tin ứng dụng",
] as const;

export type LabCategory = (typeof labCategories)[number];
export type QuestionAnswer = { question: string; answer: string };

export type LabSummary = {
  slug: string;
  name: string;
  faculty: string;
  category: Exclude<LabCategory, "Tất cả">;
  summary: string;
  topics: string[];
  initials: string;
};

export type Lab = LabSummary & {
  eligibility: string;
  recruitment: string;
  rhythm: string;
  story: string;
  faq: QuestionAnswer[];
};

export type LabCatalogData = {
  site: {
    name: string;
    title: string;
    description: string;
    privacyNote: string;
    illustrativeDisclaimer: string;
  };
  hero: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
  };
  process: { step: string; title: string; description: string }[];
  categories: LabCategory[];
  questionSuggestions: string[];
  generalFaq: QuestionAnswer[];
  labs: Lab[];
};

export const anonymousQuestionSchema = z
  .string()
  .trim()
  .min(15, "Câu hỏi cần có ít nhất 15 ký tự để bạn xem lại nội dung.")
  .max(1000, "Câu hỏi có thể dài tối đa 1.000 ký tự.");

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLocaleLowerCase("vi");
}

export function filterLabs<T extends LabSummary>(
  query: string,
  category: LabCategory,
  sourceLabs: T[],
): T[] {
  const normalizedQuery = normalize(query.trim());
  return sourceLabs.filter((lab) => {
    const matchesCategory = category === "Tất cả" || lab.category === category;
    const searchText = normalize([lab.name, lab.faculty, lab.summary, ...lab.topics].join(" "));
    return matchesCategory && (!normalizedQuery || searchText.includes(normalizedQuery));
  });
}
