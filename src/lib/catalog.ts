import { z } from "zod";
import rawCatalogData from "../../data.json";
import {
  labCategories,
  labSchema,
  pickLabsBySlugs,
  questionAnswerSchema,
  type Lab,
  type LabCatalogData,
  type LabSummary,
} from "./labs";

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
    .min(3)
    .max(4),
  categories: z.array(z.string().min(1)),
  questionSuggestions: z.array(z.string().min(1)).min(3),
  generalFaq: z.array(questionAnswerSchema).min(1),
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
  if (lab.verificationStatus === "partial" && lab.unverifiedFields.length === 0) {
    throw new Error(`Partial lab ${lab.slug} must list at least one unverified field`);
  }
  if (lab.verificationStatus === "verified" && lab.unverifiedFields.length > 0) {
    throw new Error(`Verified lab ${lab.slug} should not list unverified fields`);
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

export async function getLabsBySlugs(slugsToCompare: string[]): Promise<Lab[]> {
  return pickLabsBySlugs(slugsToCompare, catalogData.labs, 3);
}

export async function getLabSummaries(): Promise<LabSummary[]> {
  return catalogData.labs.map(
    ({
      slug,
      name,
      faculty,
      category,
      summary,
      topics,
      initials,
      verificationStatus,
      unverifiedFields,
      recruitmentStatus,
      updatedAt,
    }) => ({
      slug,
      name,
      faculty,
      category,
      summary,
      topics,
      initials,
      verificationStatus,
      unverifiedFields,
      recruitmentStatus,
      updatedAt,
    }),
  );
}
