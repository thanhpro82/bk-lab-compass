import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  anonymousQuestionInputSchema,
  anonymousQuestionSchema,
  buildEmailTemplates,
  filterLabs,
  generateReferenceCode,
  labCategories,
  labSchema,
  memberReplyInputSchema,
  pickLabsBySlugs,
  siteConfigSchema,
  toLabSummary,
} from "@/lib/labs";
import { HUST_REAL_LABS, SEED_SITE_CONFIG } from "../../scripts/hust-labs-seed";

describe("MongoDB seed dataset (100% real official HUST labs)", () => {
  it("keeps legacy static JSON catalog removed from workspace root", () => {
    const legacyCatalogFile = ["data", "json"].join(".");
    expect(existsSync(resolve(process.cwd(), legacyCatalogFile))).toBe(false);
  });

  it("validates 36 unique real official HUST labs spanning all 9 units", () => {
    const config = siteConfigSchema.parse(SEED_SITE_CONFIG);
    expect(config.site.name).toBe("labhust");
    expect(config.process).toHaveLength(3);
    expect(config.generalFaq.length).toBeGreaterThanOrEqual(5);

    expect(HUST_REAL_LABS).toHaveLength(36);
    expect(new Set(HUST_REAL_LABS.map((lab) => lab.slug)).size).toBe(36);

    for (const rawLab of HUST_REAL_LABS) {
      const lab = labSchema.parse(rawLab);
      expect(labCategories.includes(lab.category)).toBe(true);
      expect(lab.sourceUrl).toMatch(/^https:\/\/([a-z0-9-]+\.)?hust\.edu\.vn\//);
      expect(lab.sampleTasks.length).toBeGreaterThanOrEqual(2);
      expect(lab.verifiedQa.length).toBeGreaterThanOrEqual(1);

      if (lab.verificationStatus === "partial") {
        expect(lab.unverifiedFields.length).toBeGreaterThanOrEqual(1);
      } else {
        expect(lab.unverifiedFields).toEqual([]);
        expect(lab.contactEmail).toMatch(/@([a-z0-9-]+\.)?hust\.edu\.vn$/);
      }
    }

    const faculties = HUST_REAL_LABS.map((lab) => lab.faculty);
    const expectedUnits = [
      "SoICT",
      "SEEE",
      "SME",
      "SCLS",
      "SMSE",
      "FaMI",
      "SEP",
      "SEM",
      "Viện nghiên cứu trực thuộc ĐHBK Hà Nội",
    ];
    for (const unit of expectedUnits) {
      expect(faculties.some((faculty) => faculty.includes(unit))).toBe(true);
    }

    const partialLabs = HUST_REAL_LABS.filter((lab) => lab.verificationStatus === "partial");
    const verifiedLabs = HUST_REAL_LABS.filter((lab) => lab.verificationStatus === "verified");
    expect(partialLabs.length).toBe(18);
    expect(verifiedLabs.length).toBe(18);
    expect(partialLabs.every((lab) => lab.contactEmail === "")).toBe(true);
  });

  it("contains zero em dashes or en dashes in seed dataset and domain module", () => {
    const seedRaw = readFileSync(resolve(process.cwd(), "scripts/hust-labs-seed.ts"), "utf8");
    const labsRaw = readFileSync(resolve(process.cwd(), "src/lib/labs.ts"), "utf8");
    expect(seedRaw).not.toContain("—");
    expect(seedRaw).not.toContain("–");
    expect(labsRaw).not.toContain("—");
    expect(labsRaw).not.toContain("–");
  });

  it("projects card summaries without detail-only fields", () => {
    const summaries = HUST_REAL_LABS.map(toLabSummary);
    expect(summaries).toHaveLength(36);
    expect(summaries[0]).toHaveProperty("verificationStatus");
    expect(summaries[0]).toHaveProperty("recruitmentStatus");
    expect(summaries[0]).toHaveProperty("updatedAt");
    expect(summaries[0]).toHaveProperty("unverifiedFields");
    expect(summaries[0]).not.toHaveProperty("story");
    expect(summaries[0]).not.toHaveProperty("faq");
    expect(summaries[0]).not.toHaveProperty("sampleTasks");
  });
});

describe("pickLabsBySlugs for /compare", () => {
  it("preserves order, deduplicates, skips invalid slugs, and caps at 3 labs", () => {
    const selected = pickLabsBySlugs(
      ["bk-ai", "unknown-slug", "sensor-lab", "bk-ai", "mnc-lab", "bkcs"],
      HUST_REAL_LABS,
      3,
    );

    expect(selected.map((lab) => lab.slug)).toEqual(["bk-ai", "sensor-lab", "mnc-lab"]);
  });
});

describe("lab discovery filters", () => {
  const summaries = HUST_REAL_LABS.map(toLabSummary);

  it("finds real HUST labs by Vietnamese keywords with and without diacritics", () => {
    const withDiacritics = filterLabs("cảm biến", "Hệ thống nhúng & IoT", summaries);
    const withoutDiacritics = filterLabs("cam bien", "Hệ thống nhúng & IoT", summaries);

    expect(withDiacritics.map((lab) => lab.slug)).toEqual(
      withoutDiacritics.map((lab) => lab.slug),
    );
    expect(withoutDiacritics.some((lab) => lab.slug === "sensor-lab")).toBe(true);
    expect(withoutDiacritics.some((lab) => lab.slug === "cam-bien-thong-minh-smse")).toBe(true);
  });

  it("matches by real lab head name and recruitment status filter", () => {
    const byHead = filterLabs("dinh viet sang", "Tất cả", summaries);
    expect(byHead.map((lab) => lab.slug)).toEqual(["bk-ai"]);

    const openAiLabs = filterLabs("", "AI & dữ liệu", summaries, "Đang mở");
    expect(openAiLabs.length).toBeGreaterThanOrEqual(4);
    expect(openAiLabs.every((lab) => lab.recruitmentStatus === "Đang mở")).toBe(true);

    const unverifiedAiLabs = filterLabs("", "AI & dữ liệu", summaries, "Chưa xác minh");
    expect(unverifiedAiLabs.map((lab) => lab.slug)).toEqual(["edtech-soict"]);
  });

  it("returns no labs when filters do not match", () => {
    expect(filterLabs("fintech", "Y sinh & Thực phẩm", summaries)).toEqual([]);
  });
});

describe("buildEmailTemplates", () => {
  it("builds inquiry and application templates with mailto links for published HUST emails", () => {
    const bkai = HUST_REAL_LABS.find((lab) => lab.slug === "bk-ai");
    expect(bkai).toBeDefined();

    const templates = buildEmailTemplates(bkai!);
    expect(templates).toHaveLength(2);
    expect(templates.map((item) => item.id)).toEqual(["inquiry", "application"]);

    for (const template of templates) {
      expect(template.subject).toContain(bkai!.name);
      expect(template.body).toContain(bkai!.name);
      expect(template.subject).not.toContain("—");
      expect(template.body).not.toContain("—");
      expect(template.mailtoHref).toMatch(/^mailto:bkai@soict\.hust\.edu\.vn\?subject=/);
    }
  });

  it("returns empty mailtoHref when official page did not publish a direct email", () => {
    const sensorLab = HUST_REAL_LABS.find((lab) => lab.slug === "sensor-lab");
    expect(sensorLab).toBeDefined();
    expect(sensorLab!.contactEmail).toBe("");

    const templates = buildEmailTemplates(sensorLab!);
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
      labSlug: "bk-ai",
      question: "Sinh viên năm 2 cần chuẩn bị kiến thức gì trước khi liên hệ BK.AI?",
    });
    expect(valid.success).toBe(true);

    const withIdentity = anonymousQuestionInputSchema.safeParse({
      labSlug: "bk-ai",
      question: "Sinh viên năm 2 cần chuẩn bị kiến thức gì trước khi liên hệ BK.AI?",
      email: "student@sis.hust.edu.vn",
    });
    expect(withIdentity.success).toBe(false);
  });

  it("validates member reply bounds cleanly", () => {
    expect(
      memberReplyInputSchema.safeParse({
        answer: "Bạn chỉ cần nắm Python cơ bản và đọc trước tài liệu nhập môn của nhóm.",
        answeredBy: "Thành viên xác minh",
      }).success,
    ).toBe(true);

    expect(
      memberReplyInputSchema.safeParse({
        answer: "Ngắn quá",
        answeredBy: "Thành viên xác minh",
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
