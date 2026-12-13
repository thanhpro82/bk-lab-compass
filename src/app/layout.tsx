import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import MuiProvider from "@/components/MuiProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { DEFAULT_SITE_CONFIG } from "@/lib/labs";
import "@/styles/local-fonts.css";
import "./globals.css";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : "http://localhost:3000";
const defaultSite = DEFAULT_SITE_CONFIG.site;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: defaultSite.title,
  description: defaultSite.description,
  robots: { index: false, follow: false },
  openGraph: {
    title: defaultSite.title,
    description: defaultSite.description,
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HUST Lab Finder, danh bạ phòng lab Đại học Bách khoa Hà Nội",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultSite.title,
    description: defaultSite.description,
    images: ["/og-image.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <AppRouterCacheProvider>
          <MuiProvider>
            <a href="#main-content" className="hlf-skip-link">
              Bỏ qua điều hướng
            </a>
            <SiteHeader />
            {children}
            <SiteFooter
              illustrativeDisclaimer={defaultSite.illustrativeDisclaimer}
              privacyNote={defaultSite.privacyNote}
            />
          </MuiProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
