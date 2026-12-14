import type { LabCategory, LabSummary } from "@/lib/labs";

export type ShortlistStage = "watching" | "asked" | "emailed" | "interviewing";

export const SHORTLIST_STAGE_LABELS: Record<ShortlistStage, string> = {
  watching: "Đang xem",
  asked: "Đã hỏi ẩn danh",
  emailed: "Đã gửi mail",
  interviewing: "Chờ trao đổi",
};

export type ShortlistEntry = {
  slug: string;
  name: string;
  faculty: string;
  stage: ShortlistStage;
  updatedAt: string;
};

export type SavedQuestionCode = {
  code: string;
  labSlug: string;
  labName: string;
  questionPreview: string;
  createdAt: string;
};

export type StudentWorkspaceState = {
  shortlist: ShortlistEntry[];
  savedCodes: SavedQuestionCode[];
};

const STORAGE_KEY = "bkcompass:workspace:v1";
export const WORKSPACE_UPDATED_EVENT = "bkcompass:workspace-updated";

const EMPTY_WORKSPACE: StudentWorkspaceState = {
  shortlist: [],
  savedCodes: [],
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readStudentWorkspace(): StudentWorkspaceState {
  if (!canUseStorage()) return EMPTY_WORKSPACE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_WORKSPACE;
    const parsed = JSON.parse(raw) as Partial<StudentWorkspaceState>;
    return {
      shortlist: Array.isArray(parsed.shortlist) ? parsed.shortlist : [],
      savedCodes: Array.isArray(parsed.savedCodes) ? parsed.savedCodes : [],
    };
  } catch {
    return EMPTY_WORKSPACE;
  }
}

function writeStudentWorkspace(next: StudentWorkspaceState): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(WORKSPACE_UPDATED_EVENT));
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
}

export function toggleShortlistLab(lab: Pick<LabSummary, "slug" | "name" | "faculty">): {
  saved: boolean;
  state: StudentWorkspaceState;
} {
  const current = readStudentWorkspace();
  const exists = current.shortlist.some((item) => item.slug === lab.slug);
  const nextShortlist = exists
    ? current.shortlist.filter((item) => item.slug !== lab.slug)
    : [
        {
          slug: lab.slug,
          name: lab.name,
          faculty: lab.faculty,
          stage: "watching" as ShortlistStage,
          updatedAt: new Date().toISOString(),
        },
        ...current.shortlist,
      ];

  const next = { ...current, shortlist: nextShortlist };
  writeStudentWorkspace(next);
  return { saved: !exists, state: next };
}

export function updateShortlistStage(slug: string, stage: ShortlistStage): StudentWorkspaceState {
  const current = readStudentWorkspace();
  const next: StudentWorkspaceState = {
    ...current,
    shortlist: current.shortlist.map((item) =>
      item.slug === slug ? { ...item, stage, updatedAt: new Date().toISOString() } : item,
    ),
  };
  writeStudentWorkspace(next);
  return next;
}

export function saveSubmittedQuestionCode(entry: SavedQuestionCode): StudentWorkspaceState {
  const current = readStudentWorkspace();
  const deduped = current.savedCodes.filter((item) => item.code !== entry.code);
  const nextCodes = [entry, ...deduped].slice(0, 30);

  const hasLab = current.shortlist.some((item) => item.slug === entry.labSlug);
  const nextShortlist = hasLab
    ? current.shortlist.map((item) =>
        item.slug === entry.labSlug && item.stage === "watching"
          ? { ...item, stage: "asked" as ShortlistStage, updatedAt: entry.createdAt }
          : item,
      )
    : current.shortlist;

  const next: StudentWorkspaceState = {
    shortlist: nextShortlist,
    savedCodes: nextCodes,
  };
  writeStudentWorkspace(next);
  return next;
}

export function removeSavedQuestionCode(code: string): StudentWorkspaceState {
  const current = readStudentWorkspace();
  const next: StudentWorkspaceState = {
    ...current,
    savedCodes: current.savedCodes.filter((item) => item.code !== code),
  };
  writeStudentWorkspace(next);
  return next;
}

export type QuizTrack =
  | "software-ai"
  | "hardware-iot"
  | "mechanical-materials"
  | "bio-energy"
  | "math-econ";

export type QuizGoal = "open-now" | "verified-contact" | "explore-all";

export type QuizWorkstyle = "software" | "hardware" | "research";

export type LabFitAnswers = {
  track: QuizTrack;
  goal: QuizGoal;
  workstyle: QuizWorkstyle;
};

export type LabFitMatch = {
  lab: LabSummary;
  score: number;
  matchPercent: number;
  reasons: string[];
};

const TRACK_CATEGORIES: Record<QuizTrack, LabCategory[]> = {
  "software-ai": ["AI & dữ liệu", "An toàn thông tin"],
  "hardware-iot": ["Hệ thống nhúng & IoT", "Bán dẫn & Vi mạch", "Robot & Tự động hóa"],
  "mechanical-materials": ["Vật liệu & Cơ khí", "Robot & Tự động hóa"],
  "bio-energy": ["Y sinh & Thực phẩm", "Năng lượng & Môi trường"],
  "math-econ": ["Toán, Vật lý & Kinh tế", "AI & dữ liệu"],
};

const WORKSTYLE_KEYWORDS: Record<QuizWorkstyle, string[]> = {
  software: ["ai", "dữ liệu", "phần mềm", "an toàn", "mạng", "mô phỏng", "tối ưu", "thị giác", "nlp"],
  hardware: ["robot", "iot", "nhúng", "cảm biến", "vi mạch", "bán dẫn", "điều khiển", "cơ điện tử", "tự động"],
  research: ["vật liệu", "năng lượng", "y sinh", "vật lý", "toán", "hóa", "thực phẩm", "môi trường"],
};

export function recommendLabsForStudent(
  labs: LabSummary[],
  answers: LabFitAnswers,
  limit = 3,
): LabFitMatch[] {
  const preferredCategories = TRACK_CATEGORIES[answers.track];
  const keywords = WORKSTYLE_KEYWORDS[answers.workstyle];

  const scored = labs.map((lab) => {
    let score = 20;
    const reasons: string[] = [];

    const categoryIndex = preferredCategories.indexOf(lab.category);
    if (categoryIndex === 0) {
      score += 45;
      reasons.push(`Đúng mảng chính ${lab.category}`);
    } else if (categoryIndex > 0) {
      score += 36;
      reasons.push(`Thuộc nhóm lĩnh vực gần (${lab.category})`);
    }

    const haystack = `${lab.name} ${lab.summary} ${lab.topics.join(" ")}`.toLowerCase();
    const matchedKeywords = keywords.filter((kw) => haystack.includes(kw));
    if (matchedKeywords.length > 0) {
      score += Math.min(18, matchedKeywords.length * 6);
      reasons.push(`Khớp phong cách làm việc (${lab.topics[0]})`);
    }

    if (answers.goal === "open-now") {
      if (lab.recruitmentStatus === "Đang mở") {
        score += 18;
        reasons.push("Đang mở tiếp nhận sinh viên");
      } else if (lab.recruitmentStatus === "Liên hệ hỏi lịch") {
        score += 8;
        reasons.push("Có thể chủ động liên hệ hỏi lịch");
      }
    } else if (answers.goal === "verified-contact") {
      if (lab.verificationStatus === "verified") {
        score += 18;
        reasons.push("Hồ sơ đã xác minh đủ email liên hệ");
      }
    } else {
      if (lab.recruitmentStatus === "Đang mở") {
        score += 10;
        reasons.push("Đang mở tuyển thành viên mới");
      }
      if (lab.verificationStatus === "verified") {
        score += 8;
        reasons.push("Đủ thông tin liên hệ chính thức");
      }
    }

    if (reasons.length === 0) {
      reasons.push(`Thuộc ${lab.faculty}`);
    }

    const matchPercent = Math.min(98, Math.max(62, score));
    return {
      lab,
      score,
      matchPercent,
      reasons: reasons.slice(0, 2),
    };
  });

  return scored
    .sort((a, b) => b.score - a.score || a.lab.name.localeCompare(b.lab.name, "vi"))
    .slice(0, limit);
}
