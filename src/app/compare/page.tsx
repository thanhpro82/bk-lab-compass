import type { Metadata } from "next";
import LabCompareView from "@/components/LabCompareView";
import { getLabs, getLabsBySlugs } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "So sánh phòng lab · HUST Lab Finder",
  description:
    "Đối chiếu tối đa 3 phòng lab HUST cạnh nhau theo cùng bộ tiêu chí trung lập về hướng nghiên cứu, nhiệm vụ mẫu, nhịp hoạt động và trạng thái tuyển.",
};

type Props = {
  searchParams: Promise<{ labs?: string | string[] }>;
};

export default async function ComparePage({ searchParams }: Props) {
  const params = await searchParams;
  const rawLabs = Array.isArray(params.labs) ? params.labs.join(",") : (params.labs ?? "");
  const requestedSlugs = rawLabs
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const [allLabs, initialSelected] = await Promise.all([
    getLabs(),
    getLabsBySlugs(requestedSlugs),
  ]);

  return (
    <LabCompareView
      allLabs={allLabs}
      initialSelectedSlugs={initialSelected.map((lab) => lab.slug)}
    />
  );
}
