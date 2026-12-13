import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LabDetailView from "@/components/LabDetailView";
import { getLabBySlug } from "@/lib/catalog";
import { buildEmailTemplates } from "@/lib/labs";
import { listQuestionsByLabSlugSafe } from "@/lib/mongodb";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lab = await getLabBySlug(slug);
  if (!lab) return { title: "Không tìm thấy hồ sơ · labhust" };
  const title = `${lab.name} · Hồ sơ phòng lab HUST`;
  const description = `${lab.summary} Nguồn: ${lab.source}. Cập nhật: ${lab.updatedAt}.`;
  return {
    title,
    description,
    alternates: { canonical: `/labs/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "vi_VN",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `Hồ sơ ${lab.name} trên HUST Lab Finder`,
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

export default async function LabDetailPage({ params }: Props) {
  const { slug } = await params;
  const lab = await getLabBySlug(slug);
  if (!lab) notFound();

  const initialQuestions = await listQuestionsByLabSlugSafe(lab.slug);
  const emailTemplates = buildEmailTemplates(lab);

  return (
    <LabDetailView
      lab={lab}
      initialQuestions={initialQuestions}
      emailTemplates={emailTemplates}
    />
  );
}
