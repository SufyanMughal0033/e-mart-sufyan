import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Star, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [size, setSize] = useState(product?.sizes?.[0]);
  const [color, setColor] = useState(product?.colors?.[0]);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product, { size, color, qty });
    showToast(`${product.name} added to cart`, "success");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div className="quickview-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div
          className="quickview-panel"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="icon-btn quickview-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
          <div className="row g-0">
            <div className="col-md-6">
              <img src={product.image} alt={product.name} className="quickview-img" />
            </div>
            <div className="col-md-6 p-4 p-md-5">
              <p className="product-brand">{product.brand}</p>
              <h3 className="font-display mb-2">{product.name}</h3>
              <div className="product-rating mb-3">
                <Star size={14} fill="var(--c-gold)" color="var(--c-gold)" />
                <span>{product.rating}</span>
                <span className="text-muted-lux">({product.reviewsCount} reviews)</span>
              </div>
              <div className="product-price-row mb-3">
                <span className="product-price fs-4">${product.price}</span>
                {product.oldPrice && <span className="product-price-old">${product.oldPrice}</span>}
              </div>
              <p className="text-muted-lux">{product.description}</p>

              <div className="mb-3">
                <label className="option-label">Colour: {color}</label>
                <div className="d-flex gap-2 mt-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      className={`swatch ${color === c ? "swatch-active" : ""}`}
                      style={{ background: swatchColor(c) }}
                      onClick={() => setColor(c)}
                      aria-label={c}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <label className="option-label">Size: {size}</label>
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {product.sizes.map((s) => (
                    <button key={s} className={`size-pill ${size === s ? "size-pill-active" : ""}`} onClick={() => setSize(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="d-flex gap-3 align-items-center">
                <div className="qty-stepper">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)}>+</button>
                </div>
                <button className="btn-lux flex-fill justify-content-center" onClick={handleAdd} disabled={product.stock === 0}>
                  {product.stock === 0 ? "Sold Out" : "Add to Cart"}
                </button>
                <button className="icon-btn" onClick={() => toggleWishlist(product.id)} aria-label="Wishlist">
                  <Heart size={17} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
                </button>
              </div>

              <Link to={`/product/${product.id}`} className="d-inline-block mt-4 text-decoration-underline" onClick={onClose}>
                View full details
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function swatchColor(name) {
  const map = {
    Black: "#0b0b0d", Ivory: "#f2ede1", "Royal Blue": "#24399b",
    Camel: "#b98a52", Charcoal: "#3a3a3d", Gold: "#c6a15b",
  };
  return map[name] || "#ccc";
}
