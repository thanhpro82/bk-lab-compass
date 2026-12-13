import { z } from "zod";

export const labCategories = [
  "Tất cả",
  "AI & dữ liệu",
  "An toàn thông tin",
  "Robot & Tự động hóa",
  "Hệ thống nhúng & IoT",
  "Bán dẫn & Vi mạch",
  "Năng lượng & Môi trường",
  "Vật liệu & Cơ khí",
  "Y sinh & Thực phẩm",
  "Toán, Vật lý & Kinh tế",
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
  labHead: z.string().optional(),
  location: z.string().optional(),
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
  | "labHead"
  | "location"
  | "verificationStatus"
  | "unverifiedFields"
  | "recruitmentStatus"
  | "updatedAt"
>;

export const siteConfigSchema = z.object({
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
  categories: z.array(z.enum(labCategories)),
  questionSuggestions: z.array(z.string().min(1)).min(3),
  generalFaq: z.array(questionAnswerSchema).min(1),
});

export type SiteConfigData = z.infer<typeof siteConfigSchema>;

export type LabCatalogData = SiteConfigData & {
  labs: Lab[];
};

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  site: {
    name: "labhust",
    title: "HUST Lab Finder | Tra cứu phòng lab ĐHBK Hà Nội",
    description:
      "Tra cứu 36 phòng thí nghiệm và trung tâm nghiên cứu tại Đại học Bách khoa Hà Nội, so sánh tối đa 3 phòng và đặt câu hỏi ẩn danh.",
    privacyNote:
      "Biểu mẫu hỏi đáp không yêu cầu đăng nhập và không lưu họ tên, email hay mã số sinh viên trong cơ sở dữ liệu câu hỏi. Câu hỏi hiển thị công khai trên trang hồ sơ lab nên tránh ghi thông tin cá nhân vào nội dung.",
    illustrativeDisclaimer:
      "Thông tin phòng lab tổng hợp từ các cổng thông tin chính thức của ĐHBK Hà Nội (SoICT, SEEE, SME, SCLS, SMSE, FaMI, SEP, SEM và các viện nghiên cứu). Mục chưa công bố công khai đều gắn nhãn Chưa xác minh kèm đường dẫn nguồn.",
  },
  hero: {
    title: "Phòng lab Bách khoa",
    description:
      "Tra cứu 36 phòng thí nghiệm và trung tâm nghiên cứu thuộc 9 đơn vị ĐHBK Hà Nội. Đọc nhiệm vụ cho sinh viên mới, so sánh tối đa 3 phòng và đặt câu hỏi ẩn danh trước khi gửi mail.",
    primaryCta: {
      label: "Xem danh bạ lab",
      href: "#danh-ba-lab",
    },
    secondaryCta: {
      label: "Cách dùng danh bạ",
      href: "#quy-trinh",
    },
    highlights: [
      "36 phòng lab từ 9 đơn vị HUST",
      "Gắn nhãn rõ mục chưa xác minh kèm đường dẫn nguồn",
      "Hỏi ẩn danh không cần đăng nhập, theo dõi bằng mã HLF-XXXX",
    ],
    image: "/images/lab-students.jpg",
    imageAlt: "Sinh viên Bách khoa thảo luận quanh cánh tay robot trong phòng thí nghiệm",
  },
  process: [
    {
      step: "1",
      title: "Lọc và so sánh lab",
      description:
        "Tìm theo từ khóa, trường, khoa, lĩnh vực và trạng thái tuyển. Chọn tối đa 3 phòng lab để đối chiếu cạnh nhau theo cùng 8 tiêu chí.",
    },
    {
      step: "2",
      title: "Đọc hồ sơ chính thức",
      description:
        "Xem trưởng phòng, địa điểm, bài tập làm quen cho sinh viên mới, đường dẫn nguồn HUST và các mục còn thiếu công bố.",
    },
    {
      step: "3",
      title: "Hỏi ẩn danh và liên hệ",
      description:
        "Gửi câu hỏi ẩn danh không cần đăng nhập để nhận mã theo dõi HLF-XXXX công khai trên trang lab, rồi chỉnh sửa mẫu email có sẵn khi muốn liên hệ giảng viên.",
    },
  ],
  categories: [...labCategories],
  questionSuggestions: [
    "Sinh viên năm 2 chưa có kinh nghiệm nghiên cứu cần chuẩn bị môn học hoặc kỹ năng nào trước khi xin vào lab?",
    "Trong 4 tuần đầu làm quen, thành viên mới thường nhận bài tập nhỏ hoặc bài đọc như thế nào?",
    "Lab họp nhóm mấy buổi mỗi tuần và có linh hoạt theo lịch thi cuối kỳ của sinh viên không?",
    "Sinh viên ngoài trường/viện có thể đăng ký tham gia đề tài liên ngành của nhóm không?",
    "Đợt tiếp nhận sinh viên mới gần nhất của lab mở vào thời điểm nào và quy trình trao đổi gồm những bước gì?",
    "Lab có hướng dẫn Đồ án 1, Đồ án 2, Đồ án tốt nghiệp hoặc đề tài nghiên cứu khoa học sinh viên không?",
  ],
  generalFaq: [
    {
      question: "Dữ liệu phòng lab lấy từ đâu?",
      answer:
        "Danh sách phòng thí nghiệm, trung tâm, trưởng phòng, địa chỉ phòng và email liên hệ (nếu có) tổng hợp từ cổng thông tin chính thức của 9 trường, khoa và viện thuộc ĐHBK Hà Nội.",
    },
    {
      question: "Câu hỏi ẩn danh có cần đăng nhập hoặc lưu thông tin cá nhân không?",
      answer:
        "Không cần đăng nhập. Cơ sở dữ liệu chỉ lưu mã phòng lab, nội dung câu hỏi, mã theo dõi (HLF-XXXX) và thời điểm gửi. Vì nội dung hiển thị công khai trên trang hồ sơ lab, bạn không nên ghi họ tên, MSSV hay email trong câu hỏi.",
    },
    {
      question: "Nhãn Chưa xác minh nghĩa là gì?",
      answer:
        "Nhiều trang giới thiệu lab của trường không đăng email trưởng phòng hoặc lịch tuyển kỳ tới. Thay vì tự đoán, trang gắn nhãn Chưa xác minh để bạn kiểm tra qua đường dẫn nguồn hoặc gửi câu hỏi ẩn danh.",
    },
    {
      question: "Bảng so sánh có chấm điểm hay xếp hạng không?",
      answer:
        "Không. Bảng đặt tối đa 3 phòng lab cạnh nhau theo cùng bộ tiêu chí (hướng nghiên cứu, nhiệm vụ mẫu, điều kiện, nhịp hoạt động, nguồn cập nhật) để bạn tự cân nhắc.",
    },
    {
      question: "Sinh viên năm 1 hoặc năm 2 chưa từng nghiên cứu có nên hỏi lab không?",
      answer:
        "Có. Nhiều lab nhận sinh viên từ năm 2 qua bài tập làm quen 3-4 tuần hoặc seminar mở. Bạn hãy xem mục Ví dụ nhiệm vụ rồi gửi câu hỏi ẩn danh trước.",
    },
    {
      question: "Cần chú ý gì trước khi gửi email cho lab?",
      answer:
        "Mở mục Mẫu email trên trang chi tiết lab. Nếu trang trường có đăng email chính thức, bạn mở thẳng ứng dụng email; nếu chưa có email, hãy xem mục Kênh liên hệ hoặc gửi câu hỏi ẩn danh.",
    },
  ],
};

export function toLabSummary(lab: Lab): LabSummary {
  return {
    slug: lab.slug,
    name: lab.name,
    faculty: lab.faculty,
    category: lab.category,
    summary: lab.summary,
    topics: lab.topics,
    initials: lab.initials,
    ...(lab.labHead ? { labHead: lab.labHead } : {}),
    ...(lab.location ? { location: lab.location } : {}),
    verificationStatus: lab.verificationStatus,
    unverifiedFields: lab.unverifiedFields,
    recruitmentStatus: lab.recruitmentStatus,
    updatedAt: lab.updatedAt,
  };
}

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
      [
        lab.name,
        lab.faculty,
        lab.summary,
        lab.recruitmentStatus,
        lab.labHead ?? "",
        lab.location ?? "",
        ...lab.topics,
      ].join(" "),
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
  const recipientLine = lab.labHead
    ? `Kính gửi ${lab.labHead} cùng các thầy/cô và anh/chị tại ${lab.name},`
    : `Kính gửi quý thầy/cô và anh/chị tại ${lab.name},`;

  const inquirySubject = `[Tìm hiểu lab] Sinh viên HUST hỏi thêm về ${lab.name}`;
  const inquiryBody = [
    recipientLine,
    "",
    "Em là [Họ và tên], sinh viên khóa [K6X], ngành [Tên ngành] tại Đại học Bách khoa Hà Nội.",
    "",
    `Em đọc thông tin về ${lab.name} và quan tâm tới hướng ${topicPreview}. Hiện em đã học các môn nền tảng về [môn học hoặc kỹ năng liên quan] và muốn chuẩn bị sớm để tham gia nghiên cứu.`,
    "",
    "Cho em hỏi nhóm có tài liệu nhập môn hoặc lịch seminar mở nào để sinh viên mới đọc trước và tham dự không ạ?",
    "",
    "Em cảm ơn thầy/cô và anh/chị đã dành thời gian phản hồi.",
    "",
    "Trân trọng,",
    "[Họ và tên]",
    "MSSV: [Mã số sinh viên]",
    "Liên hệ / GitHub (nếu có): [Thông tin liên hệ]",
  ].join("\n");

  const applicationSubject = `[Xin tham gia lab] [Họ tên - Khóa] đăng ký ${lab.name}`;
  const applicationBody = [
    recipientLine,
    "",
    `Em là [Họ và tên], sinh viên năm [2/3/4] ngành [Tên ngành], Đại học Bách khoa Hà Nội. Em viết email này để xin đăng ký tìm hiểu và tham gia nghiên cứu tại ${lab.name}.`,
    "",
    "Thông tin ngắn gọn về em:",
    `- Hướng quan tâm: ${lab.topics[0]} và bài toán "${firstTaskTitle}".`,
    "- Kỹ năng hiện có: [liệt kê 2-3 kỹ năng như Python, C++, CAD, xử lý thí nghiệm hoặc Git].",
    "- Thời gian có thể dành cho lab: khoảng [8-10] giờ mỗi tuần.",
    "",
    "Em đính kèm CV ngắn và đường dẫn dự án cá nhân [link GitHub hoặc Portfolio] để nhóm xem trước. Em mong nhận được thông tin về lịch tiếp nhận sinh viên hoặc bài tập làm quen gần nhất của lab.",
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
