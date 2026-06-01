import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1400&h=500&fit=crop",
    title: "Mega Electronics Sale",
    subtitle: "Up to 70% off on top brands",
    cta: "Shop Now",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&h=500&fit=crop",
    title: "Fashion Week Deals",
    subtitle: "New arrivals from top designers",
    cta: "Explore",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&h=500&fit=crop",
    title: "Home & Kitchen Essentials",
    subtitle: "Upgrade your home today",
    cta: "Discover",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-banner">
      <div className="hero-slides" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide) => (
          <div key={slide.id} className="hero-slide">
            <img src={slide.image} alt={slide.title} className="hero-img" />
            <div className="hero-overlay">
              <div className="hero-content">
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>
                <button className="hero-cta">{slide.cta} →</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="hero-dots">
        {slides.map((_, i) => (
          <button key={i} className={`hero-dot ${i === current ? "active" : ""}`} onClick={() => setCurrent(i)} />
        ))}
      </div>

      {/* Arrows */}
      <button className="hero-arrow left" onClick={() => setCurrent((p) => (p - 1 + slides.length) % slides.length)}>‹</button>
      <button className="hero-arrow right" onClick={() => setCurrent((p) => (p + 1) % slides.length)}>›</button>
    </div>
  );
}