import { z } from "zod";
import rawCatalogData from "../../data.json";

export const labCategories = [
  "Tất cả",
  "AI & dữ liệu",
  "Robot",
  "Vật liệu",
  "Năng lượng",
  "Y sinh",
] as const;

export type LabCategory = (typeof labCategories)[number];

export type Lab = {
  slug: string;
  name: string;
  faculty: string;
  category: Exclude<LabCategory, "Tất cả">;
  summary: string;
  topics: string[];
  eligibility: string;
  recruitment: string;
  rhythm: string;
  color: "green" | "red" | "blue" | "gold" | "rose";
  initials: string;
  story: string;
  faq: { question: string; answer: string }[];
};

export type HeroSlide = {
  id: number;
  image: string;
  imageMobile: string;
  alt: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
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
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlights: string[];
    slides: HeroSlide[];
  };
  process: ProcessStep[];
  categories: LabCategory[];
  questionSuggestions: string[];
  generalFaq: { question: string; answer: string }[];
  labs: Lab[];
};

const catalogData = rawCatalogData as unknown as LabCatalogData;

// Shared synchronous export for unit tests and client filtering
export const labs: Lab[] = catalogData.labs;

export const anonymousQuestionSchema = z
  .string()
  .trim()
  .min(15, "Câu hỏi cần có ít nhất 15 ký tự để lab hiểu bạn đang cần gì.")
  .max(1000, "Câu hỏi có thể dài tối đa 1.000 ký tự.");

export function filterLabs(
  query: string,
  category: LabCategory,
  sourceLabs: Lab[] = labs,
): Lab[] {
  const normalizedQuery = query.trim().toLocaleLowerCase("vi");
  return sourceLabs.filter((lab) => {
    const matchesCategory = category === "Tất cả" || lab.category === category;
    const searchText = [lab.name, lab.faculty, lab.summary, ...lab.topics]
      .join(" ")
      .toLocaleLowerCase("vi");
    return (
      matchesCategory &&
      (!normalizedQuery || searchText.includes(normalizedQuery))
    );
  });
}

/**
 * Server Component data loaders that read from `data.json`.
 */
export async function getLabCatalogData(): Promise<LabCatalogData> {
  return catalogData;
}

export async function getLabs(): Promise<Lab[]> {
  return catalogData.labs;
}

export async function getLabBySlug(slug: string): Promise<Lab | undefined> {
  return catalogData.labs.find((item) => item.slug === slug);
}
