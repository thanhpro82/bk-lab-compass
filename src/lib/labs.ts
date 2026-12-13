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
export type SpecificLabCategory = Exclude<LabCategory, "Tất cả">;

export const recruitmentStatuses = [
  "Tất cả",
  "Đang mở",
  "Liên hệ hỏi lịch",
  "Chưa xác minh",
] as const;

export type RecruitmentStatusFilter = (typeof recruitmentStatuses)[number];
export type RecruitmentStatus = Exclude<RecruitmentStatusFilter, "Tất cả">;

export const verificationStatuses = ["verified", "partial"] as const;
export type VerificationStatus = (typeof verificationStatuses)[number];

export const questionAnswerSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
});
export type QuestionAnswer = z.infer<typeof questionAnswerSchema>;

export const sampleTaskSchema = z.object({
  title: z.string().min(1),
  duration: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  output: z.string().min(1),
});
export type SampleTask = z.infer<typeof sampleTaskSchema>;

export const verifiedQaItemSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
  answeredBy: z.string().min(1),
  answeredAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export type VerifiedQaItem = z.infer<typeof verifiedQaItemSchema>;

const specificLabCategories = labCategories.filter(
  (item): item is SpecificLabCategory => item !== "Tất cả",
) as [SpecificLabCategory, ...SpecificLabCategory[]];

const concreteRecruitmentStatuses = [
  "Đang mở",
  "Liên hệ hỏi lịch",
  "Chưa xác minh",
] as const;

export const labSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  faculty: z.string().min(1),
  category: z.enum(specificLabCategories),
  summary: z.string().min(1),
  topics: z.array(z.string().min(1)).min(2),
  initials: z.string().min(1),
  eligibility: z.string().min(1),
  recruitment: z.string().min(1),
  rhythm: z.string().min(1),
  story: z.string().min(1),
  source: z.string().min(1),
  sourceUrl: z.string(),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  verificationStatus: z.enum(verificationStatuses),
  unverifiedFields: z.array(z.string().min(1)),
  recruitmentStatus: z.enum(concreteRecruitmentStatuses),
  sampleTasks: z.array(sampleTaskSchema).min(2),
  contactChannel: z.string().min(1),
  contactEmail: z.string(),
  faq: z.array(questionAnswerSchema).min(2),
  verifiedQa: z.array(verifiedQaItemSchema).min(1),
});

export type Lab = z.infer<typeof labSchema>;

export type LabSummary = Pick<
  Lab,
  | "slug"
  | "name"
  | "faculty"
  | "category"
  | "summary"
  | "topics"
  | "initials"
  | "verificationStatus"
  | "unverifiedFields"
  | "recruitmentStatus"
  | "updatedAt"
>;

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
  .min(15, "Câu hỏi cần có ít nhất 15 ký tự để thành viên lab hiểu rõ bối cảnh.")
  .max(1000, "Câu hỏi có thể dài tối đa 1.000 ký tự.");

export const anonymousQuestionInputSchema = z
  .object({
    labSlug: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Mã phòng lab không hợp lệ."),
    question: anonymousQuestionSchema,
  })
  .strict();

export type AnonymousQuestionInput = z.infer<typeof anonymousQuestionInputSchema>;

export const memberReplyInputSchema = z
  .object({
    answer: z
      .string()
      .trim()
      .min(10, "Câu trả lời cần có ít nhất 10 ký tự.")
      .max(1500, "Câu trả lời có thể dài tối đa 1.500 ký tự."),
    answeredBy: z
      .string()
      .trim()
      .min(3, "Vai trò người trả lời cần có ít nhất 3 ký tự.")
      .max(80, "Vai trò người trả lời tối đa 80 ký tự."),
  })
  .strict();

export type MemberReplyInput = z.infer<typeof memberReplyInputSchema>;

export const anonymousQuestionRecordSchema = z.object({
  id: z.string().min(1),
  labSlug: z.string().min(1),
  question: anonymousQuestionSchema,
  referenceCode: z.string().regex(/^HLF-[A-Z0-9]{4,8}$/),
  createdAt: z.string().min(1),
  status: z.enum(["pending", "answered"]),
  answer: z.string().min(10).max(1500).optional(),
  answeredBy: z.string().min(3).max(80).optional(),
  answeredAt: z.string().min(1).optional(),
});

export type AnonymousQuestionRecord = z.infer<typeof anonymousQuestionRecordSchema>;

export type EmailTemplate = {
  id: "inquiry" | "application";
  label: string;
  subject: string;
  body: string;
  mailtoHref: string;
};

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
  recruitmentStatus: RecruitmentStatusFilter = "Tất cả",
): T[] {
  const normalizedQuery = normalize(query.trim());
  return sourceLabs.filter((lab) => {
    const matchesCategory = category === "Tất cả" || lab.category === category;
    const matchesRecruitment =
      recruitmentStatus === "Tất cả" || lab.recruitmentStatus === recruitmentStatus;
    const searchText = normalize(
      [lab.name, lab.faculty, lab.summary, lab.recruitmentStatus, ...lab.topics].join(" "),
    );
    return (
      matchesCategory &&
      matchesRecruitment &&
      (!normalizedQuery || searchText.includes(normalizedQuery))
    );
  });
}

export function pickLabsBySlugs<T extends Pick<Lab, "slug">>(
  slugs: string[],
  sourceLabs: T[],
  max = 3,
): T[] {
  const labMap = new Map(sourceLabs.map((lab) => [lab.slug, lab]));
  const result: T[] = [];
  const seen = new Set<string>();

  for (const rawSlug of slugs) {
    const slug = rawSlug.trim().toLowerCase();
    if (!slug || seen.has(slug)) continue;
    const found = labMap.get(slug);
    if (!found) continue;
    seen.add(slug);
    result.push(found);
    if (result.length >= max) break;
  }

  return result;
}

function buildMailtoHref(contactEmail: string, subject: string, body: string): string {
  const email = contactEmail.trim();
  if (!email) return "";
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildEmailTemplates(lab: Lab): EmailTemplate[] {
  const topicPreview = lab.topics.slice(0, 2).join(" và ");
  const firstTaskTitle = lab.sampleTasks[0]?.title ?? lab.topics[0];

  const inquirySubject = `[Tìm hiểu lab] Sinh viên HUST hỏi thêm về ${lab.name}`;
  const inquiryBody = [
    `Kính gửi anh/chị điều phối và quý thầy/cô ${lab.name},`,
    "",
    "Em là [Họ và tên], sinh viên khóa [K6X], ngành [Tên ngành] tại Đại học Bách khoa Hà Nội.",
    "",
    `Em đọc hồ sơ của nhóm và quan tâm tới hướng ${topicPreview}. Hiện em đã nắm kiến thức cơ bản về [môn học hoặc kỹ năng liên quan] và muốn chuẩn bị sớm để tìm hiểu nghiên cứu.`,
    "",
    "Cho em hỏi nhóm có tài liệu nhập môn hoặc lịch seminar mở nào để sinh viên mới đọc trước và tham dự không ạ?",
    "",
    "Em cảm ơn anh/chị đã dành thời gian đọc thư.",
    "",
    "Trân trọng,",
    "[Họ và tên]",
    "MSSV: [Mã số sinh viên]",
    "Liên hệ / GitHub (nếu có): [Thông tin liên hệ]",
  ].join("\n");

  const applicationSubject = `[Ứng tuyển thành viên] [Họ tên - Khóa] đăng ký ${lab.name}`;
  const applicationBody = [
    `Kính gửi quý thầy/cô và anh/chị thành viên ${lab.name},`,
    "",
    `Em là [Họ và tên], sinh viên năm [2/3/4] ngành [Tên ngành], Đại học Bách khoa Hà Nội. Em viết email này để xin đăng ký tìm hiểu và thử việc tại ${lab.name}.`,
    "",
    "Một số thông tin ngắn gọn của em:",
    `- Chủ đề quan tâm: ${lab.topics[0]} và bài toán "${firstTaskTitle}".`,
    "- Kỹ năng hiện có: [liệt kê 2-3 kỹ năng như Python, C++, Git hoặc xử lý số liệu].",
    "- Thời gian có thể tham gia: khoảng [8-10] giờ mỗi tuần.",
    "",
    "Em đính kèm CV ngắn và đường dẫn dự án cá nhân [link GitHub hoặc Portfolio] để nhóm xem trước. Em mong nhận được thông tin về đợt tuyển hoặc bài tập thử việc gần nhất của nhóm.",
    "",
    "Em xin cảm ơn.",
    "",
    "Trân trọng,",
    "[Họ và tên]",
    "MSSV: [Mã số sinh viên]",
    "Email sinh viên: [ten.mssv@sis.hust.edu.vn]",
  ].join("\n");

  return [
    {
      id: "inquiry",
      label: "Hỏi thăm hướng nghiên cứu",
      subject: inquirySubject,
      body: inquiryBody,
      mailtoHref: buildMailtoHref(lab.contactEmail, inquirySubject, inquiryBody),
    },
    {
      id: "application",
      label: "Xin tham gia / Ứng tuyển",
      subject: applicationSubject,
      body: applicationBody,
      mailtoHref: buildMailtoHref(lab.contactEmail, applicationSubject, applicationBody),
    },
  ];
}

const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateReferenceCode(length = 4): string {
  const bytes = new Uint8Array(length);
  if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let suffix = "";
  for (let i = 0; i < length; i += 1) {
    suffix += REFERENCE_ALPHABET[bytes[i] % REFERENCE_ALPHABET.length];
  }
  return `HLF-${suffix}`;
}
