import HomeView from "@/components/HomeView";
import { getLabCatalogData } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getLabCatalogData();
  return <HomeView data={data} />;
}
