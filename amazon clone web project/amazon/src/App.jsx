import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import { useCart } from "../context/CartContext";

import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import CategoryGrid from "./components/CategoryGrid";
import ProductSection from "./components/ProductSection";
import DealsBanner from "./components/DealsBanner";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import products from "../data/products";
import "./styles/global.css";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="app">
        <Navbar onCartClick={() => setCartOpen(true)} />

        <main>
          <HeroBanner />
          <CategoryGrid />
          <ProductSection title="Today's Deals" filter="deal" />
          <DealsBanner />
          <ProductSection
            title="Best Sellers in Electronics"
            filter="electronics"
          />
          <ProductSection
            title="Top Picks for You"
            filter="top"
          />
        </main>

        <Footer />

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
        />
      </div>
    </CartProvider>
  );
}