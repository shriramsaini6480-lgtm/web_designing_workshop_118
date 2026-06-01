import { useCart } from "../context/CartContext";

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, total } = useCart();

  return (
    <>
      <div className={`cart-overlay ${open ? "visible" : ""}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Shopping Cart</h2>
          <button className="cart-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>Your cart is empty</p>
              <button className="continue-shopping" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-price">₹{(item.price * 83).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</p>
                  <div className="cart-qty">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>🗑</button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items):</span>
              <strong>₹{(total * 83).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</strong>
            </div>
            <button className="checkout-btn">Proceed to Buy</button>
          </div>
        )}
      </div>
    </>
  );
}