import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import MuiProvider from "@/components/MuiProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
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
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "HUST Lab Finder, cổng tra cứu phòng lab Đại học Bách khoa Hà Nội",
        },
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
  const { site, labs } = await getLabCatalogData();
  return (
    <html lang="vi">
      <body>
        <AppRouterCacheProvider>
          <MuiProvider>
            <SiteHeader labCount={labs.length} />
            {children}
            <SiteFooter
              labCount={labs.length}
              illustrativeDisclaimer={site.illustrativeDisclaimer}
              privacyNote={site.privacyNote}
            />
          </MuiProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
