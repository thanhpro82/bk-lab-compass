import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnonymousQuestionForm from "@/components/editorial/AnonymousQuestionForm";
import { getLabBySlug, getLabCatalogData, getLabs } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getLabs()).map((lab) => ({ slug: lab.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lab = await getLabBySlug(slug);
  if (!lab) return { title: "Không tìm thấy hồ sơ · labhust" };
  const title = `Hỏi ẩn danh ${lab.name} · labhust`;
  const description = `Gửi câu hỏi ẩn danh tới thành viên ${lab.name} không cần đăng nhập, nhận mã theo dõi HLF-XXXX và phản hồi trong 24-48 giờ.`;
  return {
    title,
    description,
    alternates: { canonical: `/labs/${slug}/ask` },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "vi_VN",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `Hỏi đáp ẩn danh ${lab.name} trên HUST Lab Finder`,
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export default async function AskLabPage({ params }: Props) {
  const { slug } = await params;
  const [lab, catalog] = await Promise.all([getLabBySlug(slug), getLabCatalogData()]);
  if (!lab) notFound();
  return <AnonymousQuestionForm lab={lab} suggestions={catalog.questionSuggestions} />;
}
