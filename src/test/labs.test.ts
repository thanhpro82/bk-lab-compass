import { describe, expect, it } from "vitest";
import { submitAnonymousQuestion } from "@/app/actions/questions";
import {
  anonymousQuestionSchema,
  filterLabs,
  getLabBySlug,
  getLabCatalogData,
  getLabs,
} from "@/lib/labs";

describe("data.json Server Component loaders", () => {
  it("loads the full HUST lab catalog from data.json", async () => {
    const catalog = await getLabCatalogData();
    const allLabs = await getLabs();

    expect(catalog.site.name).toBe("labhust");
    expect(allLabs.length).toBe(5);
    expect(catalog.categories).toContain("Robot");
  });

  it("fetches an individual lab by slug", async () => {
    const robotics = await getLabBySlug("robotics");
    expect(robotics?.name).toBe("Lab Robot thông minh");

    const missing = await getLabBySlug("non-existent");
    expect(missing).toBeUndefined();
  });
});

describe("anonymous question validation & server action", () => {
  it("accepts and trims a question with 15 characters", () => {
    expect(anonymousQuestionSchema.parse("  Câu hỏi rất ngắn  ")).toBe(
      "Câu hỏi rất ngắn",
    );
  });

  it("rejects a question shorter than 15 characters", () => {
    expect(anonymousQuestionSchema.safeParse("Chào lab nhé").success).toBe(
      false,
    );
  });

  it("accepts a question with 1,000 characters", () => {
    expect(anonymousQuestionSchema.safeParse("x".repeat(1000)).success).toBe(
      true,
    );
  });

  it("rejects a question longer than 1,000 characters", () => {
    expect(anonymousQuestionSchema.safeParse("x".repeat(1001)).success).toBe(
      false,
    );
  });

  it("submits a valid anonymous question via the Server Action", async () => {
    const result = await submitAnonymousQuestion({
      labSlug: "robotics",
      question: "Em chưa biết lập trình thì nên bắt đầu học từ đâu trước ạ?",
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.labSlug).toBe("robotics");
      expect(result.referenceCode).toMatch(/^HUST-R-\d{5}$/);
    }
  });
});

describe("lab discovery filters", () => {
  it("finds robotics labs by category and Vietnamese keywords", () => {
    expect(filterLabs("cảm biến", "Robot").map((lab) => lab.slug)).toEqual([
      "robotics",
    ]);
  });

  it("returns no labs when filters do not match", () => {
    expect(filterLabs("robot", "Y sinh")).toEqual([]);
  });
});
