import HomeView from "@/components/HomeView";
import { getLabCatalogData, getLabSummaries } from "@/lib/catalog";

export default async function HomePage() {
  const [data, labs] = await Promise.all([getLabCatalogData(), getLabSummaries()]);
  return <HomeView data={data} labs={labs} />;
}
