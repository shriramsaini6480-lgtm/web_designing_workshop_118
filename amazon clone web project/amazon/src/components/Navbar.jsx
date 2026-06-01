import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar({ onCartClick }) {
  const { count } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="navbar">
      {/* Top bar */}
      <div className="navbar-top">
        {/* Logo */}
        <div className="navbar-logo">
          <svg viewBox="0 0 120 38" className="amazon-logo" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="2" y="28" fontFamily="'Amazon Ember', Arial, sans-serif" fontSize="26" fontWeight="bold" fill="white">amazon</text>
            <path d="M8 33 Q35 42 65 33" stroke="#FF9900" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <path d="M60 26 L68 33 L60 30" fill="#FF9900"/>
          </svg>
          <span className="navbar-dot-in">.in</span>
        </div>

        {/* Deliver to */}
        <div className="navbar-deliver">
          <span className="deliver-icon">📍</span>
          <div>
            <span className="deliver-label">Deliver to</span>
            <span className="deliver-location">India</span>
          </div>
        </div>

        {/* Search */}
        <div className="navbar-search">
          <select className="search-category">
            <option>All</option>
            <option>Electronics</option>
            <option>Books</option>
            <option>Fashion</option>
            <option>Kitchen</option>
          </select>
          <input
            type="text"
            placeholder="Search Amazon.in"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
        </div>

        {/* Right actions */}
        <div className="navbar-actions">
          <div className="navbar-action-item">
            <span className="action-label">Hello, sign in</span>
            <span className="action-main">Account & Lists ▾</span>
          </div>
          <div className="navbar-action-item">
            <span className="action-label">Returns</span>
            <span className="action-main">& Orders</span>
          </div>
          <button className="cart-btn" onClick={onCartClick}>
            <div className="cart-icon-wrap">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </div>
            <span className="action-main">Cart</span>
          </button>
        </div>
      </div>

      {/* Sub nav */}
      <div className="navbar-sub">
        <button className="subnav-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
          All
        </button>
        {["Today's Deals", "Customer Service", "Registry", "Gift Cards", "Sell", "Amazon Pay", "Prime"].map((item) => (
          <button key={item} className="subnav-link">{item}</button>
        ))}
        <button className="subnav-link highlight">🔥 New Releases</button>
      </div>
    </header>
  );
}