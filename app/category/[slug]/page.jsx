import CategoryProducts from "../../../components/CategoryProducts";
import { categories } from "../../../lib/productsData";

export default function Page({ params }) {
  const slug = params.slug;
  const category = categories.find((c) => c.slug === slug) || categories[0];
  return <CategoryProducts category={category} />;
}
