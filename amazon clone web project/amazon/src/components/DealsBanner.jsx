export default function DealsBanner() {
  return (
    <section className="deals-banner">
      <div className="container">
        <div className="deals-grid">
          <div className="deal-card deal-card-lg" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=400&fit=crop)" }}>
            <div className="deal-overlay">
              <span className="deal-tag">Prime Deal</span>
              <h3>Up to 60% Off<br/>Smart Devices</h3>
              <a href="#" className="deal-btn">Shop Devices</a>
            </div>
          </div>
          <div className="deal-card" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=400&fit=crop)" }}>
            <div className="deal-overlay">
              <span className="deal-tag">Flash Sale</span>
              <h3>Premium Watches<br/>from ₹999</h3>
              <a href="#" className="deal-btn">Explore</a>
            </div>
          </div>
          <div className="deal-card" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=400&fit=crop)" }}>
            <div className="deal-overlay">
              <span className="deal-tag">Weekend Special</span>
              <h3>Sports Gear<br/>40% Off</h3>
              <a href="#" className="deal-btn">Get Active</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}