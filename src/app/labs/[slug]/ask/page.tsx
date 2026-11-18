import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnonymousQuestionForm from "@/components/editorial/AnonymousQuestionForm";
import ArrowIcon from "@/components/editorial/ArrowIcon";
import { getLabBySlug, getLabCatalogData, getLabs } from "@/lib/labs";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const allLabs = await getLabs();
  return allLabs.map((lab) => ({ slug: lab.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lab = await getLabBySlug(slug);
  if (!lab) {
    return { title: "Không tìm thấy phòng lab · HUST Lab Finder" };
  }
  return {
    title: `Hỏi ẩn danh ${lab.name} · HUST Lab Finder`,
    description: `Gửi câu hỏi ẩn danh 100% tới ${lab.name} (${lab.faculty}) — không cần để lại tên hay email.`,
  };
}

export default async function AskLabPage({ params }: Props) {
  const { slug } = await params;
  const [lab, catalog] = await Promise.all([
    getLabBySlug(slug),
    getLabCatalogData(),
  ]);

  if (!lab) {
    notFound();
  }

  return (
    <main>
      {/* 4-Step Progress Strip (Step 03 Active) */}
      <nav className="step-strip" aria-label="Tiến trình tìm hiểu phòng lab">
        <div className="editorial-shell">
          <ol className="step-strip-inner">
            <li className="step-strip-item">
              <span className="index-number">01</span>
              <Link href="/" className="text-inherit no-underline hover:underline">
                Khám phá danh bạ lab
              </Link>
            </li>
            <li className="step-strip-item">
              <span className="index-number">02</span>
              <Link
                href={`/labs/${lab.slug}`}
                className="text-inherit no-underline hover:underline"
              >
                Hồ sơ: {lab.name}
              </Link>
            </li>
            <li className="step-strip-item" data-active="true">
              <span className="index-number">03</span>
              <span>Soạn câu hỏi ẩn danh</span>
            </li>
            <li className="step-strip-item">
              <span className="index-number">04</span>
              <span>Xác nhận gửi &amp; hẹn phản hồi</span>
            </li>
          </ol>
        </div>
      </nav>

      <section
        className="contact-editorial"
        data-antigravity-surface
        aria-labelledby="ask-page-title"
      >
        <div className="editorial-shell contact-grid">
          <div className="contact-intro">
            <div className="mb-4">
              <Link className="text-link" href={`/labs/${lab.slug}`}>
                <ArrowIcon direction="left" />
                <span>Quay lại {lab.name}</span>
              </Link>
            </div>

            <h1 id="ask-page-title">Điều bạn muốn hỏi {lab.name}?</h1>
            <p className="mb-6">
              Hộp thư ẩn danh dành riêng cho sinh viên muốn tìm hiểu thực tế về{" "}
              <strong className="text-[#0B2537]">{lab.name}</strong> (
              {lab.faculty}) trước khi quyết định đăng ký tham gia.
            </p>

            <ul className="editorial-points">
              <li>
                <span>
                  <strong>Bảo chứng ẩn danh 100%:</strong> Không thu thập họ
                  tên, email, IP định danh hay mã số sinh viên.
                </span>
              </li>
              <li>
                <span>
                  <strong>Chủ đề nghiên cứu:</strong> {lab.topics.join(", ")}.
                </span>
              </li>
              <li>
                <span>
                  <strong>Thời gian phản hồi:</strong> Dự kiến 24–48 giờ làm
                  việc tùy theo lịch sinh hoạt của nhóm.
                </span>
              </li>
            </ul>
          </div>

          <div className="contact-form-column">
            <AnonymousQuestionForm
              lab={lab}
              suggestions={catalog.questionSuggestions}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
