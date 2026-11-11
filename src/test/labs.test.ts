import { describe, expect, it } from "vitest";

import { anonymousQuestionSchema, filterLabs } from "@/lib/labs";

describe("anonymous question validation", () => {
  it("accepts and trims a question with 15 characters", () => {
    expect(anonymousQuestionSchema.parse("  Câu hỏi rất ngắn  ")).toBe("Câu hỏi rất ngắn");
  });

  it("rejects a question shorter than 15 characters", () => {
    expect(anonymousQuestionSchema.safeParse("Chào lab nhé").success).toBe(false);
  });

  it("accepts a question with 1,000 characters", () => {
    expect(anonymousQuestionSchema.safeParse("x".repeat(1000)).success).toBe(true);
  });

  it("rejects a question longer than 1,000 characters", () => {
    expect(anonymousQuestionSchema.safeParse("x".repeat(1001)).success).toBe(false);
  });
});

describe("lab discovery filters", () => {
  it("finds robotics labs by category and Vietnamese keywords", () => {
    expect(filterLabs("cảm biến", "Robot").map((lab) => lab.slug)).toEqual(["robotics"]);
  });

  it("returns no labs when filters do not match", () => {
    expect(filterLabs("robot", "Y sinh")).toEqual([]);
  });
});