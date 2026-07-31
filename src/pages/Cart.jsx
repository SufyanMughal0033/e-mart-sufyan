import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Heart, ArrowRight, ShoppingBag, Tag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { products } from "../data/products";

const VALID_COUPONS = { SUFYAN10: 0.1, WELCOME15: 0.15 };

export default function Cart() {
  const { items, removeFromCart, updateQty, subtotal } = useCart();
  const { toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 12;
  const discount = appliedCoupon ? subtotal * appliedCoupon.rate : 0;
  const tax = (subtotal - discount) * 0.05;
  const total = subtotal - discount + tax + shipping;

  const applyCoupon = () => {
    const rate = VALID_COUPONS[coupon.trim().toUpperCase()];
    if (rate) {
      setAppliedCoupon({ code: coupon.trim().toUpperCase(), rate });
      showToast(`Coupon ${coupon.trim().toUpperCase()} applied`, "success");
    } else {
      showToast("Invalid coupon code", "error");
    }
  };

  const saveForLater = (item) => {
    const product = products.find((p) => p.id === item.id);
    if (product) toggleWishlist(product.id);
    removeFromCart(item.key);
    showToast("Saved for later", "info");
  };

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>Your Cart | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <h1 className="font-display mb-4" style={{ fontSize: "2rem" }}>Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="empty-state">
            <ShoppingBag size={48} color="var(--c-gold)" />
            <p className="font-display fs-3 mt-3">Your cart is empty</p>
            <p className="text-muted-lux">Looks like you haven't added anything yet.</p>
            <Link to="/shop" className="btn-lux">Continue Shopping <ArrowRight size={15} /></Link>
          </div>
        ) : (
          <div className="row g-5">
            <div className="col-lg-8">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.key}
                    className="cart-row card-surface"
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0, padding: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <img src={item.image} alt={item.name} />
                    <div className="flex-fill">
                      <h6 className="font-display mb-1">{item.name}</h6>
                      <p className="text-muted-lux mb-2" style={{ fontSize: "0.82rem" }}>Colour: {item.color} · Size: {item.size}</p>
                      <div className="d-flex align-items-center gap-3">
                        <div className="qty-stepper">
                          <button onClick={() => updateQty(item.key, item.qty - 1)}>-</button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                        </div>
                        <button className="cart-link-btn" onClick={() => saveForLater(item)}><Heart size={14} /> Save for later</button>
                        <button className="cart-link-btn text-danger" onClick={() => removeFromCart(item.key)}><Trash2 size={14} /> Remove</button>
                      </div>
                    </div>
                    <span className="cart-item-price">${(item.price * item.qty).toFixed(2)}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="col-lg-4">
              <div className="cart-summary card-surface">
                <h5 className="font-display mb-4">Order Summary</h5>
                <div className="coupon-row">
                  <Tag size={16} className="text-muted-lux" />
                  <input placeholder="Coupon code" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
                  <button className="btn-lux-outline" onClick={applyCoupon}>Apply</button>
                </div>
                <p className="text-muted-lux mt-2 mb-4" style={{ fontSize: "0.78rem" }}>Try <strong>SUFYAN10</strong> or <strong>WELCOME15</strong></p>

                <div className="summary-line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                {appliedCoupon && <div className="summary-line text-success"><span>Discount ({appliedCoupon.code})</span><span>-${discount.toFixed(2)}</span></div>}
                <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
                <div className="summary-line"><span>Tax (5%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="summary-line summary-total"><span>Grand Total</span><span>${total.toFixed(2)}</span></div>

                <button className="btn-gold w-100 justify-content-center mt-3" onClick={() => navigate("/checkout")}>
                  Proceed to Checkout <ArrowRight size={15} />
                </button>
                <Link to="/shop" className="d-block text-center mt-3 text-muted-lux">Continue Shopping</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
