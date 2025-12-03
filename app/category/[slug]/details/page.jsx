import CategoryView from "../../../../components/CategoryView";
import { categories, allCategoriesSummary } from "../../../../lib/productsData";

export default function Page({ params }) {
  const slug = params.slug;
  const category = categories.find((c) => c.slug === slug) || categories[0];
  return <CategoryView category={category} categories={allCategoriesSummary} />;
}
