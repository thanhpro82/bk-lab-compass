import { z } from "zod";
import rawCatalogData from "../../data.json";
import { labCategories, type Lab, type LabCatalogData, type LabSummary } from "./labs";

const qaSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});

const labSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  faculty: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().min(1),
  topics: z.array(z.string().min(1)).min(2),
  initials: z.string().min(1),
  eligibility: z.string().min(1),
  recruitment: z.string().min(1),
  rhythm: z.string().min(1),
  story: z.string().min(1),
  faq: z.array(qaSchema).min(2),
});

const catalogSchema = z.object({
  site: z.object({
    name: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    privacyNote: z.string().min(1),
    illustrativeDisclaimer: z.string().min(1),
  }),
  hero: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    image: z.string().startsWith("/"),
    imageAlt: z.string().min(1),
    primaryCta: z.object({ label: z.string().min(1), href: z.string().startsWith("#") }),
    secondaryCta: z.object({ label: z.string().min(1), href: z.string().startsWith("#") }),
    highlights: z.array(z.string().min(1)).min(1),
  }),
  process: z
    .array(
      z.object({
        step: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
      }),
    )
    .length(4),
  categories: z.array(z.string().min(1)),
  questionSuggestions: z.array(z.string().min(1)).min(3),
  generalFaq: z.array(qaSchema).min(1),
  labs: z.array(labSchema).min(1),
});

const parsed = catalogSchema.parse(rawCatalogData);
const slugs = parsed.labs.map((lab) => lab.slug);
if (new Set(slugs).size !== slugs.length) {
  throw new Error("data.json contains duplicate lab slugs");
}
if (parsed.categories.join("|") !== labCategories.join("|")) {
  throw new Error("data.json categories do not match supported categories");
}
for (const lab of parsed.labs) {
  if (
    !labCategories.includes(lab.category as (typeof labCategories)[number]) ||
    lab.category === "Tất cả"
  ) {
    throw new Error("data.json contains an unsupported lab category: " + lab.category);
  }
}

const catalogData = parsed as LabCatalogData;

export async function getLabCatalogData(): Promise<LabCatalogData> {
  return catalogData;
}

export async function getLabs(): Promise<Lab[]> {
  return catalogData.labs;
}

export async function getLabBySlug(slug: string): Promise<Lab | undefined> {
  return catalogData.labs.find((lab) => lab.slug === slug);
}

export async function getLabSummaries(): Promise<LabSummary[]> {
  return catalogData.labs.map(({ slug, name, faculty, category, summary, topics, initials }) => ({
    slug,
    name,
    faculty,
    category,
    summary,
    topics,
    initials,
  }));
}
