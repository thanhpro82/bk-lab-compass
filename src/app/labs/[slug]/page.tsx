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
  const title = `${lab.name} · labhust`;
  const description = lab.summary;
  return {
    title,
    description,
    alternates: { canonical: `/labs/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "vi_VN",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Tìm lab theo lĩnh vực" }],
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
          Về danh bạ
        </Link>
        <div className="detail-grid">
          <article className="detail-main">
            <div className="detail-meta">
              <span>{lab.category}</span>
            </div>
            <div className="detail-title-row">
              <span className="lab-initials lab-initials-large" aria-hidden="true">
                {lab.initials}
              </span>
              <div>
                <h1>{lab.name}</h1>
              </div>
            </div>
            <p className="detail-lead">{lab.summary}</p>
            <ul className="detail-topics">
              {lab.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
            <section className="detail-faq" aria-labelledby="detail-faq-title">
              <h2 id="detail-faq-title">Câu hỏi nhập môn</h2>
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
              <h2>Dành cho người mới</h2>
            </div>
            <dl>
              <div>
                <dt>Kiến thức nền</dt>
                <dd>{lab.eligibility}</dd>
              </div>
            </dl>
            <Link className="button button-primary aside-cta" href={`/labs/${lab.slug}/ask`}>
              Soạn câu hỏi <ArrowIcon direction="right" />
            </Link>
            <p className="aside-note">Bản nháp sẽ không được gửi.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
