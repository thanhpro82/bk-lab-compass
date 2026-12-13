import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  getLabBySlug,
  getLabCatalogData,
  getLabs,
  getLabsBySlugs,
  getLabSummaries,
} from "@/lib/catalog";
import {
  anonymousQuestionInputSchema,
  anonymousQuestionSchema,
  buildEmailTemplates,
  filterLabs,
  generateReferenceCode,
  memberReplyInputSchema,
} from "@/lib/labs";

describe("data.json Phase 2 catalog", () => {
  it("loads 24 unique enriched lab profiles with Phase 2 metadata", async () => {
    const catalog = await getLabCatalogData();
    const labs = await getLabs();

    expect(catalog.site.name).toBe("labhust");
    expect(catalog.hero.image).toBe("/images/lab-students.jpg");
    expect(catalog.process).toHaveLength(3);
    expect(labs).toHaveLength(24);
    expect(new Set(labs.map((lab) => lab.slug)).size).toBe(24);
    expect(labs.every((lab) => catalog.categories.includes(lab.category))).toBe(true);

    for (const lab of labs) {
      expect(lab.source.length).toBeGreaterThan(3);
      expect(lab.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(lab.sampleTasks.length).toBeGreaterThanOrEqual(2);
      expect(lab.verifiedQa.length).toBeGreaterThanOrEqual(1);
      expect(lab.contactChannel.length).toBeGreaterThan(3);
    }

    const partialLabs = labs.filter((lab) => lab.verificationStatus === "partial");
    expect(partialLabs.length).toBeGreaterThanOrEqual(6);
    expect(partialLabs.every((lab) => lab.unverifiedFields.length >= 1)).toBe(true);

    const unverifiedRecruitment = labs.filter(
      (lab) => lab.recruitmentStatus === "Chưa xác minh",
    );
    const openRecruitment = labs.filter((lab) => lab.recruitmentStatus === "Đang mở");
    const contactRecruitment = labs.filter(
      (lab) => lab.recruitmentStatus === "Liên hệ hỏi lịch",
    );
    expect(openRecruitment.length).toBeGreaterThanOrEqual(8);
    expect(contactRecruitment.length).toBeGreaterThanOrEqual(6);
    expect(unverifiedRecruitment.length).toBeGreaterThanOrEqual(5);
  });

  it("contains zero em dashes or en dashes in data.json", () => {
    const raw = readFileSync(resolve(process.cwd(), "data.json"), "utf8");
    expect(raw).not.toContain("—");
    expect(raw).not.toContain("–");
  });

  it("returns card fields including verification and recruitment metadata in summaries", async () => {
    const summaries = await getLabSummaries();
    expect(summaries).toHaveLength(24);
    expect(summaries[0]).toHaveProperty("verificationStatus");
    expect(summaries[0]).toHaveProperty("recruitmentStatus");
    expect(summaries[0]).toHaveProperty("updatedAt");
    expect(summaries[0]).toHaveProperty("unverifiedFields");
    expect(summaries[0]).not.toHaveProperty("story");
    expect(summaries[0]).not.toHaveProperty("faq");
    expect(summaries[0]).not.toHaveProperty("sampleTasks");
  });

  it("finds a lab by slug and returns undefined for unknown routes", async () => {
    expect((await getLabBySlug("robotics"))?.name).toBe("Lab Robot thông minh");
    expect(await getLabBySlug("non-existent")).toBeUndefined();
  });
});

describe("getLabsBySlugs for /compare", () => {
  it("preserves order, deduplicates, skips invalid slugs, and caps at 3 labs", async () => {
    const selected = await getLabsBySlugs([
      "ai-data",
      "unknown-slug",
      "robotics",
      "ai-data",
      "cyber-security",
      "iot-embedded",
    ]);

    expect(selected.map((lab) => lab.slug)).toEqual(["ai-data", "robotics", "cyber-security"]);
  });
});

describe("lab discovery filters", () => {
  it("finds robotics labs by category and Vietnamese keywords", async () => {
    expect(
      filterLabs("cảm biến", "Robot", await getLabSummaries()).map((lab) => lab.slug),
    ).toEqual(["robotics"]);
  });

  it("finds Vietnamese topics without diacritics", async () => {
    expect(
      filterLabs("cam bien", "Robot", await getLabSummaries()).some(
        (lab) => lab.slug === "robotics",
      ),
    ).toBe(true);
  });

  it("filters by recruitmentStatus alongside query and category", async () => {
    const summaries = await getLabSummaries();
    const openRobotLabs = filterLabs("", "Robot", summaries, "Đang mở");
    expect(openRobotLabs.length).toBeGreaterThan(0);
    expect(openRobotLabs.every((lab) => lab.recruitmentStatus === "Đang mở")).toBe(true);

    const unverifiedRobotLabs = filterLabs("", "Robot", summaries, "Chưa xác minh");
    expect(unverifiedRobotLabs.map((lab) => lab.slug)).toEqual(["human-robot-interaction"]);
  });

  it("returns no labs when filters do not match", async () => {
    expect(filterLabs("robot", "Y sinh", await getLabSummaries())).toEqual([]);
  });
});

describe("buildEmailTemplates", () => {
  it("builds inquiry and application templates with mailto links for verified email", async () => {
    const robotics = await getLabBySlug("robotics");
    expect(robotics).toBeDefined();
    const templates = buildEmailTemplates(robotics!);

    expect(templates).toHaveLength(2);
    expect(templates.map((item) => item.id)).toEqual(["inquiry", "application"]);

    for (const template of templates) {
      expect(template.subject).toContain(robotics!.name);
      expect(template.body).toContain(robotics!.name);
      expect(template.subject).not.toContain("—");
      expect(template.body).not.toContain("—");
      expect(template.mailtoHref).toMatch(/^mailto:robotics\.seee@hust\.edu\.vn\?subject=/);
    }
  });

  it("returns empty mailtoHref when lab contactEmail is unverified", async () => {
    const partialLab = await getLabBySlug("human-robot-interaction");
    expect(partialLab).toBeDefined();
    expect(partialLab!.contactEmail).toBe("");

    const templates = buildEmailTemplates(partialLab!);
    expect(templates.every((template) => template.mailtoHref === "")).toBe(true);
  });
});

describe("anonymous question & member reply validation", () => {
  it("accepts and trims a question between 15 and 1000 characters", () => {
    expect(anonymousQuestionSchema.parse("  Câu hỏi rất ngắn  ")).toBe("Câu hỏi rất ngắn");
    expect(anonymousQuestionSchema.safeParse("Chào lab nhé").success).toBe(false);
    expect(anonymousQuestionSchema.safeParse("x".repeat(1000)).success).toBe(true);
    expect(anonymousQuestionSchema.safeParse("x".repeat(1001)).success).toBe(false);
  });

  it("accepts anonymous question input and rejects identity fields", () => {
    const valid = anonymousQuestionInputSchema.safeParse({
      labSlug: "robotics",
      question: "Sinh viên năm 2 cần chuẩn bị kiến thức gì cho bài tập ROS 2 đầu tiên?",
    });
    expect(valid.success).toBe(true);

    const withIdentity = anonymousQuestionInputSchema.safeParse({
      labSlug: "robotics",
      question: "Sinh viên năm 2 cần chuẩn bị kiến thức gì cho bài tập ROS 2 đầu tiên?",
      email: "student@sis.hust.edu.vn",
    });
    expect(withIdentity.success).toBe(false);
  });

  it("validates member reply bounds cleanly", () => {
    expect(
      memberReplyInputSchema.safeParse({
        answer: "Bạn chỉ cần nắm C++ cơ bản và cài Ubuntu trước buổi đầu tiên.",
        answeredBy: "SV K66 SEEE",
      }).success,
    ).toBe(true);

    expect(
      memberReplyInputSchema.safeParse({
        answer: "Ngắn quá",
        answeredBy: "SV K66 SEEE",
      }).success,
    ).toBe(false);

    expect(
      memberReplyInputSchema.safeParse({
        answer: "Câu trả lời đủ dài để hợp lệ theo quy tắc kiểm tra.",
        answeredBy: "AB",
      }).success,
    ).toBe(false);
  });

  it("generates reference codes in HLF-XXXX format", () => {
    expect(generateReferenceCode()).toMatch(/^HLF-[A-Z0-9]{4}$/);
  });
});
