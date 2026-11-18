import Link from "next/link";
import ArrowIcon from "@/components/editorial/ArrowIcon";
import HeroVisualSlider from "@/components/editorial/HeroVisualSlider";
import LabCatalogExplorer from "@/components/editorial/LabCatalogExplorer";
import Magnet from "@/components/editorial/Magnet";
import QASection from "@/components/editorial/QASection";
import { getLabCatalogData } from "@/lib/labs";

export default async function HomePage() {
  const data = await getLabCatalogData();

  return (
    <main className="home-main">
      {/* Navy Editorial Hero */}
      <section className="hero-editorial" data-hero>
        <div className="editorial-shell">
          <div className="hero-grid">
            <div className="hero-copy" data-motion>
              <h1>{data.hero.title}</h1>
              <p>{data.hero.description}</p>
              <div className="hero-actions">
                <Magnet>
                  <a
                    className="editorial-button"
                    href={data.hero.primaryCta.href}
                  >
                    <span>{data.hero.primaryCta.label}</span>
                    <ArrowIcon />
                  </a>
                </Magnet>
                <a className="text-link" href={data.hero.secondaryCta.href}>
                  <span>{data.hero.secondaryCta.label}</span>
                  <ArrowIcon direction="right" />
                </a>
              </div>
            </div>

            <HeroVisualSlider slides={data.hero.slides} />
          </div>

          <ol className="hero-highlights">
            {data.hero.highlights.map((text, index) => (
              <li key={text}>
                <span className="index-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4-Step Progress Strip (Step 01 Active) */}
      <nav className="step-strip" aria-label="Tiến trình tìm hiểu phòng lab">
        <div className="editorial-shell">
          <ol className="step-strip-inner">
            <li className="step-strip-item" data-active="true">
              <span className="index-number">01</span>
              <span>Khám phá danh bạ lab</span>
            </li>
            <li className="step-strip-item">
              <span className="index-number">02</span>
              <span>Xem góc nhìn tiền bối &amp; Q&amp;A</span>
            </li>
            <li className="step-strip-item">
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

      {/* Section 1: Interactive Lab Catalog Explorer (SCR-01) */}
      <LabCatalogExplorer
        initialLabs={data.labs}
        disclaimer={data.site.illustrativeDisclaimer}
      />

      {/* Section 2: 4-Step Process Section */}
      <section
        id="quy-trinh-tim-hieu"
        className="editorial-section"
        data-antigravity-surface
      >
        <div className="editorial-shell section-grid">
          <div className="section-intro lg:top-28">
            <h2>Bốn bước làm quen với nghiên cứu khoa học tại HUST</h2>
            <p>
              Từ việc chọn đúng lĩnh vực đến khi gửi câu hỏi đầu tiên cho anh
              chị trong lab, mọi bước đều được thiết kế minh bạch và không yêu
              cầu định danh.
            </p>
            <Magnet>
              <Link className="editorial-button" href="/labs/robotics">
                <span>Xem hồ sơ lab mẫu</span>
                <ArrowIcon />
              </Link>
            </Magnet>
          </div>

          <ol className="process-rows">
            {data.process.map((item) => (
              <li key={item.step}>
                <span className="index-number">{item.step}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="process-mark" aria-hidden="true">
                  ↗
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 3: General FAQ Accordion */}
      <QASection
        id="faq"
        title="Giải đáp thắc mắc khi mới tìm hiểu phòng lab"
        desc="Những câu hỏi phổ biến nhất từ sinh viên năm nhất, năm hai khi bắt đầu tiếp cận các nhóm nghiên cứu tại Bách khoa."
        items={data.generalFaq}
      />

      {/* Navy CTA Banner */}
      <section className="site-cta">
        <div className="editorial-shell site-cta-inner">
          <div>
            <h2>Bạn đã sẵn sàng gửi câu hỏi đầu tiên?</h2>
            <p>
              Chọn một phòng lab phù hợp với mối quan tâm của bạn và đặt câu hỏi
              ẩn danh ngay hôm nay — không cần chuẩn bị CV hay bảng điểm.
            </p>
          </div>
          <Magnet>
            <a className="editorial-button" href="#danh-ba-lab">
              <span>Chọn phòng lab ngay</span>
              <ArrowIcon />
            </a>
          </Magnet>
        </div>
      </section>
    </main>
  );
}
