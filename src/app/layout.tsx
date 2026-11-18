import type { Metadata } from "next";
import Link from "next/link";
import "lenis/dist/lenis.css";
import "./globals.css";
import "@/styles/local-fonts.css";
import "@/styles/editorial.css";

import AntigravityBackground from "@/components/editorial/AntigravityBackground";
import MotionProvider from "@/components/editorial/MotionProvider";
import PillNav from "@/components/editorial/PillNav";
import { getLabCatalogData } from "@/lib/labs";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getLabCatalogData();
  return {
    title: data.site.title,
    description: data.site.description,
    openGraph: {
      title: data.site.title,
      description: data.site.description,
      type: "website",
      locale: "vi_VN",
    },
    twitter: {
      card: "summary_large_image",
      title: data.site.title,
      description: data.site.description,
    },
    icons: {
      icon: "/favicon.svg",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await getLabCatalogData();

  return (
    <html lang="vi">
      <head>
        <link
          rel="preload"
          href="/fonts/inter-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/plus-jakarta-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/inter-vietnamese.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/plus-jakarta-sans-vietnamese.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <AntigravityBackground />
        <PillNav />
        <MotionProvider />
        <div className="site-content flex-grow pt-[80px] flex flex-col">
          {children}
        </div>
        <footer className="site-footer editorial-footer">
          <div className="editorial-shell">
            <div className="footer-grid">
              <div>
                <img
                  src="/logo-light.svg"
                  alt="labhust"
                  width={156}
                  height={48}
                />
                <p>
                  Cổng thông tin khám phá phòng thí nghiệm và đặt câu hỏi ẩn
                  danh dành cho sinh viên Đại học Bách khoa Hà Nội (HUST).
                </p>
              </div>
              <div>
                <h3>Phòng thí nghiệm tiêu biểu</h3>
                <ul>
                  {data.labs.map((lab) => (
                    <li key={lab.slug}>
                      <Link href={`/labs/${lab.slug}`}>{lab.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Trải nghiệm tìm hiểu</h3>
                <ul>
                  <li>
                    <Link href="/#danh-ba-lab">Danh bạ nghiên cứu HUST</Link>
                  </li>
                  <li>
                    <Link href="/#quy-trinh-tim-hieu">
                      Quy trình hỏi ẩn danh 4 bước
                    </Link>
                  </li>
                  <li>
                    <Link href="/#faq">Câu hỏi thường gặp</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p>{data.site.privacyNote}</p>
              <p>{data.site.illustrativeDisclaimer}</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
