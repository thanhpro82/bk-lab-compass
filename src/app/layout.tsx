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
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Tìm lab theo lĩnh vực" }],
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <header className="site-header">
          <div className="shell header-inner">
            <Brand />
            <nav className="header-nav" aria-label="Điều hướng chính">
              <Link href="/#danh-ba-lab">Khám phá lab</Link>
              <Link href="/#quy-trinh">Cách tìm lab</Link>
              <Link href="/#faq">Câu hỏi thường gặp</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell footer-main">
            <div>
              <Brand footer />
            </div>
            <nav aria-label="Liên kết chân trang">
              <Link href="/#danh-ba-lab">Danh bạ</Link>
              <Link href="/#quy-trinh">Cách tìm lab</Link>
              <Link href="/#faq">Câu hỏi thường gặp</Link>
            </nav>
          </div>
          <div className="shell footer-bottom">
            <a href="https://hust.edu.vn/">Trang chính thức của HUST</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
