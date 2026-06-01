import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductSection({ title, filter }) {
  const filtered = products.filter((p) => p.filter === filter);

  return (
    <section className="section product-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
          <a href="#" className="see-all">See all deals →</a>
        </div>
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}