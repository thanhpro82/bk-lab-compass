import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowIcon from "@/components/editorial/ArrowIcon";
import Magnet from "@/components/editorial/Magnet";
import QASection from "@/components/editorial/QASection";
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
    title: `${lab.name} · HUST Lab Finder`,
    description: `${lab.summary} Xem chia sẻ từ tiền bối và đặt câu hỏi ẩn danh cho ${lab.name} (${lab.faculty}).`,
  };
}

export default async function LabDetailPage({ params }: Props) {
  const { slug } = await params;
  const [lab, catalog] = await Promise.all([
    getLabBySlug(slug),
    getLabCatalogData(),
  ]);

  if (!lab) {
    notFound();
  }

  const otherLabs = catalog.labs.filter((item) => item.slug !== lab.slug);

  return (
    <main>
      {/* 4-Step Progress Strip (Step 02 Active) */}
      <nav className="step-strip" aria-label="Tiến trình tìm hiểu phòng lab">
        <div className="editorial-shell">
          <ol className="step-strip-inner">
            <li className="step-strip-item">
              <span className="index-number">01</span>
              <Link href="/" className="text-inherit no-underline hover:underline">
                Khám phá danh bạ lab
              </Link>
            </li>
            <li className="step-strip-item" data-active="true">
              <span className="index-number">02</span>
              <span>Tìm hiểu: {lab.name}</span>
            </li>
            <li className="step-strip-item">
              <span className="index-number">03</span>
              <Link
                href={`/labs/${lab.slug}/ask`}
                className="text-inherit no-underline hover:underline"
              >
                Soạn câu hỏi ẩn danh
              </Link>
            </li>
            <li className="step-strip-item">
              <span className="index-number">04</span>
              <span>Xác nhận gửi &amp; hẹn phản hồi</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Paper Page Hero */}
      <section className="page-hero">
        <div className="editorial-shell">
          <div className="mb-4">
            <Link className="text-link" href="/">
              <ArrowIcon direction="left" />
              <span>Quay lại danh bạ phòng lab</span>
            </Link>
          </div>
          <div className="page-hero-grid">
            <div>
              <p className="text-sm font-semibold text-[#854D0E] mb-2">
                {lab.faculty} · Lĩnh vực {lab.category}
              </p>
              <h1 id="lab-title">{lab.name}</h1>
            </div>
            <div>
              <p>{lab.summary}</p>
              <div className="hero-actions">
                <Magnet>
                  <Link
                    className="editorial-button"
                    href={`/labs/${lab.slug}/ask`}
                  >
                    <span>Hỏi ẩn danh lab này</span>
                    <ArrowIcon />
                  </Link>
                </Magnet>
                <a className="text-link" href="#faq-lab">
                  <span>Xem câu hỏi thường gặp</span>
                  <ArrowIcon direction="right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Service Matrix — Trước khi bạn hỏi */}
      <section className="editorial-section" data-antigravity-surface>
        <div className="editorial-shell section-grid">
          <div className="section-intro lg:top-28">
            <h2>Thông tin thực tế trước khi bạn đặt câu hỏi</h2>
            <p>
              Tổng hợp các thông tin nền tảng về điều kiện tham gia, nhịp sinh
              hoạt hàng tuần và trạng thái tiếp nhận thành viên của {lab.name}.
            </p>
            <Magnet>
              <Link
                className="editorial-button"
                href={`/labs/${lab.slug}/ask`}
              >
                <span>Gửi câu hỏi cho {lab.initials}</span>
                <ArrowIcon />
              </Link>
            </Magnet>
          </div>

          <div>
            <dl className="service-matrix">
              <div>
                <dt>Điều kiện tìm hiểu</dt>
                <dd>{lab.eligibility}</dd>
              </div>
              <div>
                <dt>Nhịp hoạt động</dt>
                <dd>{lab.rhythm}</dd>
              </div>
              <div>
                <dt>Trạng thái tiếp nhận</dt>
                <dd>{lab.recruitment}</dd>
              </div>
              <div>
                <dt>Đơn vị chuyên môn</dt>
                <dd>{lab.faculty}</dd>
              </div>
            </dl>

            <div className="mt-10">
              <h3 className="text-2xl font-semibold mb-4">
                Các chủ đề nghiên cứu trọng tâm tại {lab.name}
              </h3>
              <ul className="editorial-points">
                {lab.topics.map((topic, index) => (
                  <li key={topic}>
                    <span>
                      <strong className="index-number mr-3">
                        0{index + 1}
                      </strong>
                      {topic} — Tìm hiểu bài toán thực tế, công cụ sử dụng và
                      hướng phát triển đề tài cùng các anh chị trong nhóm.
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Senior Student Story — Góc nhìn từ người đi trước */}
      <section className="editorial-section" data-antigravity-surface>
        <div className="editorial-shell section-grid">
          <div className="section-intro lg:top-28">
            <h2>Chia sẻ từ tiền bối: Lúc đầu mình cũng chưa biết gì</h2>
            <p>
              Góc nhìn thực tế từ thành viên đã trải qua giai đoạn bỡ ngỡ ban
              đầu khi mới bước chân vào phòng thí nghiệm.
            </p>
          </div>

          <div>
            <blockquote className="narrative-copy border-l-2 border-[#E7BB7C] pl-6">
              &ldquo;{lab.story}&rdquo;
            </blockquote>
            <p className="text-[#52616B] mb-8">
              {catalog.site.illustrativeDisclaimer}
            </p>
            <Link className="text-link" href={`/labs/${lab.slug}/ask`}>
              <span>Hỏi thêm anh chị trong {lab.name}</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Lab FAQ Accordion */}
      <QASection
        id="faq-lab"
        title="Điều nhiều bạn băn khoăn khi tìm hiểu lab"
        desc={`Các câu trả lời mẫu cho những thắc mắc thường gặp nhất về ${lab.name}.`}
        items={lab.faq}
      />

      {/* Section 4: Other HUST Labs to explore */}
      <section className="editorial-section" data-antigravity-surface>
        <div className="editorial-shell section-grid">
          <div className="section-intro lg:top-28">
            <h2>Khám phá các phòng lab khác tại HUST</h2>
            <p>
              So sánh thêm nhịp sinh hoạt và chủ đề nghiên cứu của các nhóm khác
              trước khi đưa ra lựa chọn.
            </p>
          </div>

          <ol className="process-rows">
            {otherLabs.map((item, idx) => (
              <li key={item.slug}>
                <span className="index-number">0{idx + 1}</span>
                <div>
                  <h3>
                    <Link
                      href={`/labs/${item.slug}`}
                      className="text-inherit no-underline hover:underline"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p>
                    {item.faculty} — {item.summary}
                  </p>
                </div>
                <Link
                  href={`/labs/${item.slug}`}
                  aria-label={`Xem ${item.name}`}
                  className="process-mark no-underline"
                >
                  ↗
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Navy Site CTA */}
      <section className="site-cta">
        <div className="editorial-shell site-cta-inner">
          <div>
            <h2>Bạn còn câu hỏi riêng cho {lab.name}?</h2>
            <p>
              Không cần để lại họ tên hay email. Hãy gửi câu hỏi ẩn danh để hiểu
              rõ hơn về lộ trình bắt đầu tại lab.
            </p>
          </div>
          <Magnet>
            <Link
              className="editorial-button"
              href={`/labs/${lab.slug}/ask`}
            >
              <span>Hỏi ẩn danh lab này</span>
              <ArrowIcon />
            </Link>
          </Magnet>
        </div>
      </section>
    </main>
  );
}
