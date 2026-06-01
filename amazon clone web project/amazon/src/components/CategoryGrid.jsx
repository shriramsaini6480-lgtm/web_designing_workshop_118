import { categories } from "../data/products";

export default function CategoryGrid() {
  return (
    <section className="section category-section">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <div className="category-img-wrap">
                <img src={cat.image} alt={cat.name} className="category-img" />
              </div>
              <p className="category-name">{cat.name}</p>
              <a href="#" className="category-link">Shop now</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}