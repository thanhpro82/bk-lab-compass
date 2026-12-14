import type { Metadata } from "next";
import { JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import MuiProvider from "@/components/MuiProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { DEFAULT_SITE_CONFIG } from "@/lib/labs";
import "@/styles/local-fonts.css";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = productionHost ? `https://${productionHost}` : "http://localhost:3000";
const defaultSite = DEFAULT_SITE_CONFIG.site;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BK Compass | Tra cứu & Gợi ý phòng lab ĐHBK Hà Nội",
  description: defaultSite.description,
  robots: { index: false, follow: false },
  openGraph: {
    title: "BK Compass | Tra cứu & Gợi ý phòng lab ĐHBK Hà Nội",
    description: defaultSite.description,
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/bkcompass/hero-lab.jpg",
        width: 1200,
        height: 675,
        alt: "BK Compass, cổng tra cứu và gợi ý phòng lab Đại học Bách khoa Hà Nội",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BK Compass | Tra cứu & Gợi ý phòng lab ĐHBK Hà Nội",
    description: defaultSite.description,
    images: ["/images/bkcompass/hero-lab.jpg"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${sourceSerif.variable} ${jetbrainsMono.variable}`}>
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
