import { useState } from "react";
import { useCart } from "../context/CartContext";

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={`star ${star <= Math.round(rating) ? "filled" : star - 0.5 <= rating ? "half" : ""}`}>★</span>
      ))}
      <span className="rating-num">{rating}</span>
    </div>
  );
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card">
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <div className="product-img-wrap">
        <img src={product.image} alt={product.title} className="product-img" loading="lazy" />
      </div>
      <div className="product-info">
        <p className="product-title">{product.title}</p>
        <StarRating rating={product.rating} />
        <p className="product-reviews">{product.reviews.toLocaleString()} ratings</p>
        <div className="product-price-wrap">
          <span className="product-price">₹{(product.price * 83).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
          {product.originalPrice && (
            <>
              <span className="product-original">₹{(product.originalPrice * 83).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
              <span className="product-discount">({discount}% off)</span>
            </>
          )}
        </div>
        <p className="product-delivery">🚚 FREE delivery by <strong>Tomorrow</strong></p>
        <button className={`add-to-cart-btn ${added ? "added" : ""}`} onClick={handleAdd}>
          {added ? "✓ Added to Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}