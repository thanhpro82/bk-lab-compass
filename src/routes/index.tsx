import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  FlaskConical,
  GraduationCap,
  LockKeyhole,
  MessageCircle,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import labStudents from "@/assets/lab-students.jpg";
import { anonymousQuestionSchema, filterLabs, labCategories, labs, type Lab, type LabCategory } from "@/lib/labs";
import { supabase } from "@/integrations/supabase/client";

type Stage = "explore" | "lab" | "ask" | "sent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Khám phá phòng lab HUST · Lab HUST" },
      {
        name: "description",
        content:
          "Khám phá phòng nghiên cứu theo lĩnh vực, xem trải nghiệm từ tiền bối và gửi câu hỏi ẩn danh cho lab tại HUST.",
      },
      { property: "og:title", content: "Khám phá phòng lab HUST · Lab HUST" },
      {
        property: "og:description",
        content:
          "Tìm hiểu các hướng nghiên cứu và hỏi anh chị trong lab — không cần để lại tên hay email.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [stage, setStage] = useState<Stage>("explore");
  const [selectedLab, setSelectedLab] = useState<Lab>(labs[0]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LabCategory>("Tất cả");
  const [question, setQuestion] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sentAt, setSentAt] = useState("");

  const visibleLabs = useMemo(() => filterLabs(query, category), [query, category]);

  function openLab(lab: Lab) {
    setSelectedLab(lab);
    setStage("lab");
    setErrorMessage("");
  }

  function startQuestion() {
    setQuestion("");
    setErrorMessage("");
    setStage("ask");
  }

  async function submitQuestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const parsed = anonymousQuestionSchema.safeParse(question);
    if (!parsed.success) {
      setErrorMessage(parsed.error.issues[0]?.message ?? "Vui lòng kiểm tra lại nội dung.");
      return;
    }

    setIsSending(true);
    const { error } = await supabase.from("lab_questions").insert({
      lab_slug: selectedLab.slug,
      question: parsed.data,
    });
    setIsSending(false);

    if (error) {
      setErrorMessage("Chưa gửi được câu hỏi. Bạn thử lại sau nhé.");
      return;
    }

    setSentAt(
      new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()),
    );
    setStage("sent");
  }

  const progress = [
    { label: "Khám phá", active: stage === "explore" },
    { label: "Tìm hiểu lab", active: stage === "lab" },
    { label: "Đặt câu hỏi", active: stage === "ask" },
    { label: "Hoàn tất", active: stage === "sent" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-[70px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
          <button
            aria-label="Về trang khám phá"
            className="flex shrink-0 items-center gap-2.5 text-left"
            onClick={() => setStage("explore")}
            type="button"
          >
            <span className="flex size-9 items-center justify-center bg-primary text-primary-foreground">
              <FlaskConical className="size-[19px]" strokeWidth={1.7} />
            </span>
            <span className="text-[15px] font-bold">lab<span className="font-normal">hust</span></span>
          </button>

          <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <button className={stage === "explore" ? "font-semibold text-foreground" : "hover:text-foreground"} onClick={() => setStage("explore")} type="button">Khám phá lab</button>
            <button className="hover:text-foreground" onClick={() => setStage("explore")} type="button">Lĩnh vực</button>
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-lab-green" />
              Góc nhìn từ tiền bối
            </span>
          </nav>

          <div className="flex items-center gap-2 text-xs text-muted-foreground sm:gap-2.5">
            <ShieldCheck className="size-4 text-primary" />
            <span className="hidden sm:inline">Không cần tài khoản</span>
            <span aria-hidden className="text-border">|</span>
            <span>HUST</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-8">
        <div aria-label="Tiến trình tìm hiểu" className="flex items-center gap-1 overflow-x-auto border-b border-border py-3.5 sm:gap-3">
          {progress.map((item, index) => (
            <div className="flex shrink-0 items-center gap-2 text-xs" key={item.label}>
              <span className={`flex size-[21px] items-center justify-center rounded-full text-[10px] ${item.active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {stage === "sent" && index < 3 ? <Check className="size-3" /> : String(index + 1).padStart(2, "0")}
              </span>
              <span className={item.active ? "font-semibold text-foreground" : "text-muted-foreground"}>{item.label}</span>
              {index < progress.length - 1 && <ChevronRight aria-hidden className="ml-1 size-3 text-border" />}
            </div>
          ))}
        </div>

        {stage === "explore" && (
          <ExploreScreen
            category={category}
            onCategoryChange={setCategory}
            onLabSelect={openLab}
            onQueryChange={setQuery}
            query={query}
            visibleLabs={visibleLabs}
          />
        )}

        {stage === "lab" && (
          <LabScreen lab={selectedLab} onAsk={startQuestion} onBack={() => setStage("explore")} />
        )}

        {stage === "ask" && (
          <QuestionScreen
            errorMessage={errorMessage}
            isSending={isSending}
            lab={selectedLab}
            onBack={() => setStage("lab")}
            onSubmit={submitQuestion}
            onTextChange={(text) => {
              setQuestion(text);
              setErrorMessage("");
            }}
            question={question}
          />
        )}

        {stage === "sent" && (
          <SentScreen lab={selectedLab} sentAt={sentAt} onExplore={() => setStage("explore")} />
        )}
      </main>

      <footer className="border-t border-border bg-lab-paper">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-medium text-foreground">labhust <span className="font-normal text-muted-foreground">· Khám phá nghiên cứu, theo cách của bạn.</span></span>
          <span>Hồ sơ và nội dung đang ở giai đoạn minh họa.</span>
        </div>
      </footer>
    </div>
  );
}

function ExploreScreen({
  category,
  onCategoryChange,
  onLabSelect,
  onQueryChange,
  query,
  visibleLabs,
}: {
  category: LabCategory;
  onCategoryChange: (category: LabCategory) => void;
  onLabSelect: (lab: Lab) => void;
  onQueryChange: (query: string) => void;
  query: string;
  visibleLabs: Lab[];
}) {
  return (
    <section aria-labelledby="explore-title" className="lab-arrive">
      <div className="mt-7 grid overflow-hidden border border-border bg-card md:mt-10 md:grid-cols-[0.92fr_1.08fr]">
        <div className="flex flex-col justify-between px-6 py-7 sm:px-9 sm:py-9 lg:px-12 lg:py-12">
          <div>
            <div className="mb-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              <span className="inline-block size-2 bg-lab-red" />
              Cẩm nang phòng nghiên cứu · HUST
            </div>
            <h1 className="max-w-[540px] text-[38px] leading-[1.12] sm:text-[46px] lg:text-[52px]" id="explore-title">
              Tìm đúng lab.<br /><span className="text-primary">Bắt đầu bằng câu hỏi.</span>
            </h1>
            <p className="mt-5 max-w-[470px] text-sm leading-7 text-muted-foreground sm:text-base">
              Tìm hiểu hướng nghiên cứu và nhịp hoạt động — rồi hỏi anh chị trong lab, không cần ghi tên.
            </p>
          </div>

          <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
            <div className="flex -space-x-2" aria-hidden="true">
              {[
                "bg-primary text-primary-foreground",
                "bg-lab-red text-destructive-foreground",
                "bg-lab-yellow text-foreground",
              ].map((classes, index) => (
                <span className={`flex size-8 items-center justify-center rounded-full border-2 border-card text-[10px] font-semibold ${classes}`} key={index}>
                  {index === 0 ? "12" : index === 1 ? "A" : "H"}
                </span>
              ))}
            </div>
            <div className="text-xs leading-5 text-muted-foreground">
              <span className="font-semibold text-foreground">12 sinh viên</span> đã chia sẻ hành trình tìm lab.
              <span className="ml-1.5 underline decoration-border underline-offset-4">Nội dung mẫu</span>
            </div>
          </div>
        </div>

        <div className="relative min-h-[245px] overflow-hidden bg-muted md:min-h-[388px]">
          <img alt="Sinh viên cùng khám phá dự án robot trong phòng thí nghiệm đại học" className="absolute inset-0 size-full object-cover object-center" height={1024} src={labStudents} width={1536} />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 flex w-full items-end justify-between gap-3 px-5 pb-5 pt-14 text-background sm:px-7 sm:pb-6">
            <p className="max-w-[245px] text-xs leading-5 sm:text-sm">Một câu hỏi nhỏ cũng có thể mở ra một hướng đi mới.</p>
            <span className="shrink-0 text-[10px] uppercase tracking-[0.12em]">Hà Nội · HUST</span>
          </div>
        </div>
      </div>

      <div className="mt-9 flex flex-col gap-5 md:mt-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.13em] text-lab-red">Danh bạ nghiên cứu</p>
          <h2 className="mt-2 text-[30px] leading-tight sm:text-[36px]">Gặp gỡ các phòng lab</h2>
          <p className="mt-2 text-sm text-muted-foreground">{visibleLabs.length} gợi ý để bạn bắt đầu tìm hiểu.</p>
        </div>
        <label className="flex h-11 w-full items-center gap-2.5 border border-input bg-card px-3.5 focus-within:ring-1 focus-within:ring-ring md:max-w-[335px]">
          <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          <span className="sr-only">Tìm theo tên lab hoặc chủ đề</span>
          <input
            className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Tìm tên lab, chủ đề…"
            value={query}
          />
          <kbd className="hidden border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline">⌕</kbd>
        </label>
      </div>

      <div aria-label="Lọc theo lĩnh vực" className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {labCategories.map((item) => (
          <Button
            className="h-8 shrink-0 rounded-full px-3.5 text-xs"
            key={item}
            onClick={() => onCategoryChange(item)}
            size="sm"
            type="button"
            variant={category === item ? "default" : "outline"}
          >
            {item}
          </Button>
        ))}
      </div>

      {visibleLabs.length ? (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visibleLabs.map((lab, index) => (
            <LabCard lab={lab} key={lab.slug} index={index} onSelect={() => onLabSelect(lab)} />
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-dashed border-border px-5 py-12 text-center">
          <Search aria-hidden className="mx-auto size-5 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">Chưa tìm thấy lab phù hợp với từ khóa này.</p>
          <Button className="mt-4" onClick={() => { onQueryChange(""); onCategoryChange("Tất cả"); }} type="button" variant="outline">Xóa bộ lọc</Button>
        </div>
      )}
      <div className="mt-6 flex items-start gap-2 border-l-2 border-lab-yellow pl-3 text-xs leading-5 text-muted-foreground">
        <CircleHelp aria-hidden className="mt-0.5 size-3.5 shrink-0 text-lab-red" />
        Thông tin phòng lab và câu trả lời dưới đây là nội dung minh họa; trạng thái, lịch tuyển và điều kiện cần được từng lab xác nhận.
      </div>
    </section>
  );
}

function LabCard({ lab, index, onSelect }: { lab: Lab; index: number; onSelect: () => void }) {
  return (
    <article className="group border border-border bg-card p-4 transition-colors hover:border-primary/50 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <span className={`flex size-[42px] items-center justify-center text-xs font-bold ${labColorClass(lab)}`}>
          {lab.initials}
        </span>
        <span className="flex items-center gap-1.5 border border-border px-2 py-1 text-[10px] text-muted-foreground">
          <span className={`size-1.5 rounded-full ${lab.slug === "materials" ? "bg-lab-yellow" : "bg-lab-green"}`} />
          {index === 0 ? "Gợi ý cho bạn" : "Khám phá"}
        </span>
      </div>
      <p className="mt-4 text-[11px] font-medium text-muted-foreground">{lab.faculty}</p>
      <h3 className="mt-1.5 text-[21px] leading-snug group-hover:text-primary">{lab.name}</h3>
      <p className="mt-2.5 line-clamp-2 min-h-[42px] text-xs leading-[1.7] text-muted-foreground sm:text-[13px]">{lab.summary}</p>
      <div className="mt-4 flex min-h-[25px] flex-wrap gap-1.5">
        {lab.topics.slice(0, 3).map((topic) => (
          <span className="border border-border px-2 py-1 text-[10px] text-secondary-foreground" key={topic}>{topic}</span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
        <span className="text-[11px] text-muted-foreground">{lab.category}</span>
        <Button aria-label={`Xem Q&A và đặt câu hỏi cho ${lab.name}`} className="h-8 px-2.5 text-xs" onClick={onSelect} size="sm" type="button" variant="ghost">
          Xem Q&A <ArrowUpRight aria-hidden className="size-3.5" />
        </Button>
      </div>
    </article>
  );
}

function LabScreen({ lab, onAsk, onBack }: { lab: Lab; onAsk: () => void; onBack: () => void }) {
  return (
    <section aria-labelledby="lab-title" className="lab-arrive">
      <Button className="mt-5 gap-2 px-0 text-xs" onClick={onBack} type="button" variant="ghost"><ArrowLeft aria-hidden className="size-3.5" /> Khám phá lab khác</Button>

      <div className="mt-3 grid items-start gap-8 lg:grid-cols-[1fr_350px] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 border border-border px-2.5 py-1.5"><GraduationCap aria-hidden className="size-3.5" /> {lab.category}</span>
            <span className="flex items-center gap-1.5 border border-border px-2.5 py-1.5"><FlaskConical aria-hidden className="size-3.5" /> HUST</span>
            <span className="border border-lab-yellow/60 bg-lab-yellow/10 px-2.5 py-1.5 text-foreground">Hồ sơ minh họa</span>
          </div>
          <div className="mt-6 flex items-start gap-4 sm:gap-5">
            <span className={`flex size-[54px] shrink-0 items-center justify-center text-sm font-bold sm:size-[62px] ${labColorClass(lab)}`}>{lab.initials}</span>
            <div className="min-w-0">
              <p className="text-xs leading-5 text-muted-foreground">{lab.faculty}</p>
              <h1 className="mt-2 text-[34px] leading-tight sm:text-[42px]" id="lab-title">{lab.name}</h1>
            </div>
          </div>
          <p className="mt-5 max-w-[680px] text-sm leading-7 text-muted-foreground">{lab.summary}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {lab.topics.map((topic) => <span className="border border-border bg-card px-3 py-1.5 text-xs" key={topic}>{topic}</span>)}
          </div>

          <div className="mt-9 border-t border-border pt-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-lab-red">Từ người đi trước</p>
                <h2 className="mt-2 text-[27px]">“Lúc đầu mình cũng chưa biết gì.”</h2>
              </div>
              <span className="hidden shrink-0 items-center gap-1 text-xs text-primary sm:flex"><BadgeCheck aria-hidden className="size-4" /> Chia sẻ mẫu</span>
            </div>
            <blockquote className="mt-4 border-l-2 border-primary bg-lab-paper px-5 py-4 text-sm leading-7 text-muted-foreground sm:px-6">{lab.story}</blockquote>
          </div>

          <div className="mt-9 border-t border-border pt-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">Góc hỏi nhanh</p>
                <h2 className="mt-2 text-[27px]">Điều nhiều bạn băn khoăn</h2>
              </div>
              <span className="hidden text-[10px] text-muted-foreground sm:inline">Câu trả lời minh họa</span>
            </div>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {lab.faq.map((item, index) => (
                <details className="group py-4" key={item.question} open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                    <span className="flex items-center gap-3"><span className="text-xs text-lab-red">0{index + 1}</span>{item.question}</span>
                    <ChevronRight aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" />
                  </summary>
                  <p className="ml-8 mt-3 max-w-[700px] text-sm leading-6 text-muted-foreground">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <aside className="border border-border bg-card lg:sticky lg:top-6">
          <div className="flex items-center gap-2 border-b border-border px-5 py-4 text-sm font-semibold"><CircleHelp aria-hidden className="size-4 text-primary" /> Trước khi bạn hỏi</div>
          <dl className="divide-y divide-border px-5">
            <div className="py-4">
              <dt className="flex items-center gap-2 text-xs font-semibold"><Sparkles aria-hidden className="size-3.5 text-lab-red" /> Điều kiện tìm hiểu</dt>
              <dd className="mt-2 text-xs leading-5 text-muted-foreground">{lab.eligibility}</dd>
            </div>
            <div className="py-4">
              <dt className="flex items-center gap-2 text-xs font-semibold"><Clock3 aria-hidden className="size-3.5 text-primary" /> Nhịp hoạt động</dt>
              <dd className="mt-2 text-xs leading-5 text-muted-foreground">{lab.rhythm}</dd>
            </div>
            <div className="py-4">
              <dt className="flex items-center gap-2 text-xs font-semibold"><MessageCircle aria-hidden className="size-3.5 text-lab-red" /> Tuyển thành viên</dt>
              <dd className="mt-2 text-xs leading-5 text-muted-foreground">{lab.recruitment}</dd>
            </div>
          </dl>
          <div className="px-5 pb-5">
            <div className="mb-4 flex gap-2 bg-lab-paper px-3 py-3 text-[11px] leading-[1.6] text-muted-foreground"><LockKeyhole aria-hidden className="mt-0.5 size-3.5 shrink-0 text-primary" /> Không yêu cầu tên hay email khi gửi câu hỏi. Hồ sơ này là nội dung minh họa.</div>
            <Button className="h-11 w-full justify-between px-4" onClick={onAsk} type="button">Hỏi ẩn danh lab này <ArrowRight aria-hidden className="size-4" /></Button>
          </div>
        </aside>
      </div>
    </section>
  );
}

function QuestionScreen({
  errorMessage,
  isSending,
  lab,
  onBack,
  onSubmit,
  onTextChange,
  question,
}: {
  errorMessage: string;
  isSending: boolean;
  lab: Lab;
  onBack: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onTextChange: (text: string) => void;
  question: string;
}) {
  const suggestions = [
    "Mình chưa có kinh nghiệm, nên chuẩn bị gì trước?",
    "Một ngày làm việc trong lab thường diễn ra thế nào?",
    "Làm sao biết hướng nghiên cứu này có hợp với mình?",
  ];
  const count = question.trim().length;

  return (
    <section aria-labelledby="ask-title" className="lab-arrive mx-auto max-w-[760px]">
      <Button className="mt-5 gap-2 px-0 text-xs" onClick={onBack} type="button" variant="ghost"><ArrowLeft aria-hidden className="size-3.5" /> Quay lại {lab.name}</Button>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6 sm:mt-11">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-lab-red">Hộp thư riêng của lab</p>
          <h1 className="mt-2 text-[34px] sm:text-[40px]" id="ask-title">Điều bạn muốn hỏi?</h1>
          <p className="mt-2 max-w-[540px] text-sm leading-6 text-muted-foreground">Cứ hỏi tự nhiên nhé. Không cần biết trước thuật ngữ, cũng không cần giới thiệu bản thân.</p>
        </div>
        <span className={`flex size-12 items-center justify-center text-xs font-bold ${labColorClass(lab)}`}>{lab.initials}</span>
      </div>

      <div className="mt-6 flex items-center gap-2.5 border border-border bg-card px-4 py-3">
        <LockKeyhole aria-hidden className="size-4 shrink-0 text-primary" />
        <p className="text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">Gửi ẩn danh.</span> Biểu mẫu không hỏi tên hay email; chỉ lưu nội dung câu hỏi và lab bạn chọn.</p>
      </div>

      <form className="mt-7" onSubmit={onSubmit}>
        <label className="block text-sm font-semibold" htmlFor="lab-question">Câu hỏi của bạn</label>
        <p className="mt-1.5 text-xs text-muted-foreground">Đến: {lab.name}</p>
        <Textarea
          aria-describedby={errorMessage ? "question-error" : "question-count"}
          className="mt-3 min-h-[175px] resize-y rounded-none border-border bg-card p-4 text-sm leading-6"
          id="lab-question"
          maxLength={1000}
          onChange={(event) => onTextChange(event.target.value)}
          placeholder="Ví dụ: Em đang học năm nhất và chưa từng tham gia nghiên cứu. Em có thể bắt đầu tìm hiểu từ đâu ạ?"
          value={question}
        />
        <div className="mt-2 flex items-center justify-between gap-3 text-[11px]">
          {errorMessage ? <p className="text-destructive" id="question-error">{errorMessage}</p> : <p className="text-muted-foreground" id="question-count">Viết ít nhất 15 ký tự để lab hiểu câu hỏi của bạn.</p>}
          <span className={count > 1000 ? "text-destructive" : "text-muted-foreground"}>{count}/1.000</span>
        </div>

        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">Một vài gợi ý</p>
          <div className="mt-3 flex flex-col gap-2">
            {suggestions.map((suggestion) => (
              <button
                className="group flex items-start justify-between gap-3 border border-border bg-card px-3.5 py-3 text-left text-xs leading-5 text-secondary-foreground transition-colors hover:border-primary/50 hover:bg-secondary sm:px-4"
                key={suggestion}
                onClick={() => onTextChange(suggestion)}
                type="button"
              >
                {suggestion}<ArrowUpRight aria-hidden className="mt-0.5 size-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[11px] text-muted-foreground"><ShieldCheck aria-hidden className="size-4 shrink-0 text-primary" /> Không thu thập thông tin nhận dạng.</p>
          <Button className="h-11 w-full sm:w-auto" disabled={isSending} type="submit">
            {isSending ? "Đang gửi…" : "Gửi câu hỏi ẩn danh"}
            {!isSending && <Send aria-hidden className="size-4" />}
          </Button>
        </div>
      </form>
    </section>
  );
}

function SentScreen({ lab, sentAt, onExplore }: { lab: Lab; sentAt: string; onExplore: () => void }) {
  return (
    <section aria-labelledby="sent-title" className="lab-arrive mx-auto max-w-[760px]">
      <div className="mt-11 border border-border bg-card sm:mt-16">
        <div className="border-b border-border px-5 py-4 text-xs text-muted-foreground sm:px-8">
          <span className="font-semibold text-foreground">ĐÃ GỬI</span><span className="mx-2 text-border">/</span>{sentAt}
        </div>
        <div className="px-6 py-8 sm:px-12 sm:py-11">
          <div className="flex size-12 items-center justify-center bg-secondary text-primary"><Check aria-hidden className="size-6" /></div>
          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.13em] text-primary">Cảm ơn bạn đã lên tiếng</p>
          <h1 className="mt-2 max-w-[520px] text-[36px] leading-tight sm:text-[44px]" id="sent-title">Câu hỏi đã đến với lab.</h1>
          <p className="mt-4 max-w-[510px] text-sm leading-7 text-muted-foreground">Bạn đã gửi câu hỏi ẩn danh đến <span className="font-semibold text-foreground">{lab.name}</span>. Lab dự kiến phản hồi trong 24–48 giờ; thời gian có thể thay đổi theo hoạt động của nhóm.</p>

          <div className="mt-7 grid gap-3 border-y border-border py-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 text-xs"><span className="flex size-8 items-center justify-center bg-lab-paper"><LockKeyhole aria-hidden className="size-4 text-primary" /></span><span><strong className="block">Không cần để lại tên</strong><span className="mt-0.5 block text-muted-foreground">Câu hỏi được gửi ẩn danh.</span></span></div>
            <div className="flex items-center gap-3 text-xs"><span className="flex size-8 items-center justify-center bg-lab-paper"><Clock3 aria-hidden className="size-4 text-lab-red" /></span><span><strong className="block">Thời gian dự kiến</strong><span className="mt-0.5 block text-muted-foreground">24–48 giờ, tùy hoạt động lab.</span></span></div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="h-11 justify-between px-4" onClick={onExplore} type="button">Khám phá thêm lab khác <ArrowRight aria-hidden className="size-4" /></Button>
            <Button className="h-11" onClick={onExplore} type="button" variant="outline">Về danh sách lab <X aria-hidden className="size-4" /></Button>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-start gap-2 px-1 text-xs leading-5 text-muted-foreground"><MessageCircle aria-hidden className="mt-0.5 size-3.5 shrink-0" /> Hộp thư hiện lưu câu hỏi ẩn danh; phản hồi trực tiếp và thông báo khi có trả lời chưa được thiết lập.</div>
    </section>
  );
}

function labColorClass(lab: Lab): string {
  const colorClasses: Record<Lab["color"], string> = {
    green: "bg-primary text-primary-foreground",
    red: "bg-lab-red text-destructive-foreground",
    blue: "bg-secondary text-secondary-foreground",
    gold: "bg-lab-yellow text-foreground",
    rose: "border border-lab-red/30 bg-lab-red/10 text-lab-red",
  };
  return colorClasses[lab.color];
}
