import type { Metadata } from "next";
import Link from "next/link";
import Brand from "@/components/Brand";
import { getLabCatalogData } from "@/lib/catalog";
import "@/styles/local-fonts.css";
import "./globals.css";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getLabCatalogData();
  return {
    metadataBase: new URL(siteUrl),
    title: site.title,
    description: site.description,
    robots: { index: false, follow: false },
    openGraph: {
      title: site.title,
      description: site.description,
      type: "website",
      locale: "vi_VN",
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: "HUST Lab Finder — bản minh họa" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
      images: ["/og-image.png"],
    },
    icons: { icon: "/favicon.svg" },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { site } = await getLabCatalogData();
  return (
    <html lang="vi">
      <body>
        <header className="site-header">
          <div className="shell header-inner">
            <Brand />
            <nav className="header-nav" aria-label="Điều hướng chính">
              <Link href="/#danh-ba-lab">Khám phá lab</Link>
              <Link href="/#quy-trinh">Cách sử dụng</Link>
              <Link href="/#faq">Câu hỏi thường gặp</Link>
            </nav>
            <span className="header-note">
              <span aria-hidden="true" />
              Bản minh họa
            </span>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-main">
            <div>
              <Brand footer />
              <p>Khám phá hướng nghiên cứu và chuẩn bị câu hỏi đầu tiên theo cách của bạn.</p>
            </div>
            <nav aria-label="Liên kết chân trang">
              <Link href="/#danh-ba-lab">Danh bạ mẫu</Link>
              <Link href="/#quy-trinh">Bốn bước tìm hiểu</Link>
              <Link href="/#faq">Giải đáp</Link>
            </nav>
          </div>
          <div className="shell footer-bottom">
            <p>{site.illustrativeDisclaimer}</p>
            <p>{site.privacyNote}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
