import { describe, expect, it } from "vitest";
import { getLabBySlug, getLabCatalogData, getLabs, getLabSummaries } from "@/lib/catalog";
import { anonymousQuestionSchema, filterLabs } from "@/lib/labs";

describe("data.json catalog", () => {
  it("loads 24 unique illustrative lab profiles", async () => {
    const catalog = await getLabCatalogData();
    const labs = await getLabs();
    expect(catalog.site.name).toBe("labhust");
    expect(catalog.hero.image).toBe("/images/lab-students.jpg");
    expect(labs).toHaveLength(24);
    expect(new Set(labs.map((lab) => lab.slug)).size).toBe(24);
    expect(labs.every((lab) => catalog.categories.includes(lab.category))).toBe(true);
    expect(catalog.site.illustrativeDisclaimer).toContain("minh họa");
  });

  it("returns only card fields to the catalog client", async () => {
    const summaries = await getLabSummaries();
    expect(summaries).toHaveLength(24);
    expect(summaries[0]).not.toHaveProperty("eligibility");
    expect(summaries[0]).not.toHaveProperty("faq");
  });

  it("finds a lab by slug and leaves unknown routes missing", async () => {
    expect((await getLabBySlug("robotics"))?.name).toBe("Lab Robot thông minh");
    expect(await getLabBySlug("non-existent")).toBeUndefined();
  });
});

describe("question draft validation", () => {
  it("accepts and trims a question with at least 15 characters", () => {
    expect(anonymousQuestionSchema.parse("  Câu hỏi rất ngắn  ")).toBe("Câu hỏi rất ngắn");
  });

  it("rejects a question shorter than 15 characters", () => {
    expect(anonymousQuestionSchema.safeParse("Chào lab nhé").success).toBe(false);
  });

  it("accepts 1,000 characters and rejects 1,001", () => {
    expect(anonymousQuestionSchema.safeParse("x".repeat(1000)).success).toBe(true);
    expect(anonymousQuestionSchema.safeParse("x".repeat(1001)).success).toBe(false);
  });
});

describe("lab discovery filters", () => {
  it("finds robotics labs by category and Vietnamese keywords", async () => {
    expect(filterLabs("cảm biến", "Robot", await getLabSummaries()).map((lab) => lab.slug)).toEqual(
      ["robotics"],
    );
  });

  it("finds Vietnamese topics without diacritics", async () => {
    expect(
      filterLabs("cam bien", "Robot", await getLabSummaries()).some(
        (lab) => lab.slug === "robotics",
      ),
    ).toBe(true);
  });

  it("returns no labs when filters do not match", async () => {
    expect(filterLabs("robot", "Y sinh", await getLabSummaries())).toEqual([]);
  });
});
