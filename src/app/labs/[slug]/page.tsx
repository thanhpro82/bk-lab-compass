import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProgressStrip from "@/components/ProgressStrip";
import ArrowIcon from "@/components/editorial/ArrowIcon";
import { getLabBySlug, getLabs } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getLabs()).map((lab) => ({ slug: lab.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lab = await getLabBySlug(slug);
  if (!lab) return { title: "Không tìm thấy hồ sơ · labhust" };
  const title = `Hồ sơ mẫu: ${lab.name} · labhust`;
  const description = `${lab.summary} Nội dung minh họa, cần xác minh với nhóm nghiên cứu thực tế.`;
  return {
    title,
    description,
    alternates: { canonical: `/labs/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "vi_VN",
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: "HUST Lab Finder — bản minh họa" },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export default async function LabDetailPage({ params }: Props) {
  const { slug } = await params;
  const lab = await getLabBySlug(slug);
  if (!lab) notFound();

  return (
    <main>
      <ProgressStrip active={2} lab={lab} />
      <div className="shell detail-shell">
        <Link className="back-link" href="/#danh-ba-lab">
          <ArrowIcon direction="left" />
          Khám phá hồ sơ khác
        </Link>
        <div className="detail-grid">
          <article className="detail-main">
            <div className="detail-meta">
              <span>{lab.category}</span>
              <span>Hồ sơ minh họa</span>
            </div>
            <div className="detail-title-row">
              <span className="lab-initials lab-initials-large" aria-hidden="true">
                {lab.initials}
              </span>
              <div>
                <p>{lab.faculty}</p>
                <h1>{lab.name}</h1>
              </div>
            </div>
            <p className="detail-lead">{lab.summary}</p>
            <ul className="detail-topics">
              {lab.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <section className="detail-story" aria-labelledby="story-title">
              <h2 id="story-title">Nếu bạn mới bắt đầu</h2>
              <p>{lab.story}</p>
            </section>
            <section className="detail-faq" aria-labelledby="detail-faq-title">
              <h2 id="detail-faq-title">Điều bạn có thể hỏi thêm</h2>
              <p>Câu trả lời dưới đây là gợi ý minh họa, không đại diện cho một lab cụ thể.</p>
              <div className="faq-list">
                {lab.faq.map((item) => (
                  <details key={item.question}>
                    <summary>
                      {item.question}
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>
          <aside className="detail-aside">
            <div className="aside-heading">
              <h2>Trước khi bạn liên hệ</h2>
              <p>Dùng hồ sơ này để chuẩn bị, rồi xác minh thông tin với nhóm thật.</p>
            </div>
            <dl>
              <div>
                <dt>Kiến thức khởi đầu</dt>
                <dd>{lab.eligibility}</dd>
              </div>
              <div>
                <dt>Nhịp hoạt động</dt>
                <dd>{lab.rhythm}</dd>
              </div>
              <div>
                <dt>Thông tin tuyển</dt>
                <dd>{lab.recruitment}</dd>
              </div>
            </dl>
            <Link className="button button-primary aside-cta" href={`/labs/${lab.slug}/ask`}>
              Thử soạn câu hỏi <ArrowIcon direction="right" />
            </Link>
            <p className="aside-note">Trang tiếp theo chỉ hiển thị bản nháp, không gửi câu hỏi.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
