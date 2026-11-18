import Image from "next/image";
import ProgressStrip from "@/components/ProgressStrip";
import LabCatalogExplorer from "@/components/editorial/LabCatalogExplorer";
import ArrowIcon from "@/components/editorial/ArrowIcon";
import { getLabCatalogData, getLabSummaries } from "@/lib/catalog";

export default async function HomePage() {
  const [data, labs] = await Promise.all([getLabCatalogData(), getLabSummaries()]);
  return (
    <main>
      <ProgressStrip active={1} />
      <div className="shell">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <h1 id="home-title">{data.hero.title}</h1>
            <p>{data.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={data.hero.primaryCta.href}>
                {data.hero.primaryCta.label}
                <ArrowIcon direction="right" />
              </a>
              <a className="text-link" href={data.hero.secondaryCta.href}>
                {data.hero.secondaryCta.label}
                <ArrowIcon direction="right" />
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <Image
              src={data.hero.image}
              alt={data.hero.imageAlt}
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
            />
            <figcaption>Ảnh minh họa</figcaption>
          </figure>
        </section>
      </div>
      <LabCatalogExplorer
        initialLabs={labs}
        categories={data.categories}
        disclaimer={data.site.illustrativeDisclaimer}
      />
      <section className="process-section" id="quy-trinh" aria-labelledby="process-title">
        <div className="shell">
          <div className="section-heading">
            <div>
              <h2 id="process-title">Cách sử dụng</h2>
            </div>
          </div>
          <ol className="process-grid">
            {data.process.map((item) => (
              <li key={item.step}>
                <span className="process-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="faq-section shell" id="faq" aria-labelledby="faq-title">
        <div className="faq-intro">
          <h2 id="faq-title">Câu hỏi thường gặp</h2>
        </div>
        <div className="faq-list">
          {data.generalFaq.map((item) => (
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
    </main>
  );
}
