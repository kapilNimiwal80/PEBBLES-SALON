import { allCategoriesSummary } from "../../lib/productsData";

export const metadata = { title: "Categories" };

export default function Page() {
  return (
    <section className="container py-4">
      <h3 className="mb-3">Categories</h3>
      <div className="row g-3">
        {allCategoriesSummary.map((c) => (
          <div className="col-6 col-md-3" key={c.slug}>
            <a className="category-card d-block text-decoration-none" href={`/category/${c.slug}`}>
              <img className="w-100 rounded" src={c.image} alt="" />
              <div className="text-center mt-2 fw-bold">{c.name}</div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
