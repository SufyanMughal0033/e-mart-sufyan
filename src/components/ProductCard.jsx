import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star, Shuffle } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function ProductCard({ product, onQuickView, index = 0 }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;
  const discountPct = product.oldPrice
    ? Math.round(100 - (product.price / product.oldPrice) * 100)
    : null;

  const handleAdd = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, { qty: 1 });
    showToast(`${product.name} added to cart`, "success");
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product.id);
    showToast(wishlisted ? "Removed from wishlist" : "Added to wishlist", "info");
  };

  return (
    <motion.div
      className="product-card card-surface"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link to={`/product/${product.id}`} className="product-card-media">
        <img src={product.image} alt={product.name} loading="lazy" className="product-img-primary" />
        <img src={product.image2} alt="" loading="lazy" className="product-img-secondary" aria-hidden="true" />

        <div className="product-badges">
          {product.tags.includes("new") && <span className="pbadge pbadge-new">New</span>}
          {discountPct && <span className="pbadge pbadge-sale">-{discountPct}%</span>}
          {outOfStock && <span className="pbadge pbadge-out">Sold Out</span>}
        </div>

        <div className="product-hover-actions">
          <button className="pcircle" onClick={handleWishlist} aria-label="Wishlist" title="Wishlist">
            <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
          </button>
          <button
            className="pcircle"
            onClick={(e) => { e.preventDefault(); onQuickView?.(product); }}
            aria-label="Quick view"
            title="Quick view"
          >
            <Eye size={16} />
          </button>
          <button className="pcircle" aria-label="Compare" title="Compare" onClick={(e) => e.preventDefault()}>
            <Shuffle size={16} />
          </button>
        </div>

        {!outOfStock && (
          <button className="product-add-strip" onClick={handleAdd}>
            <ShoppingBag size={15} /> Add to Cart
          </button>
        )}
      </Link>

      <div className="product-card-body">
        <p className="product-brand">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-rating">
          <Star size={13} fill="var(--c-gold)" color="var(--c-gold)" />
          <span>{product.rating}</span>
          <span className="text-muted-lux">({product.reviewsCount})</span>
        </div>
        <div className="product-price-row">
          <span className="product-price">${product.price}</span>
          {product.oldPrice && <span className="product-price-old">${product.oldPrice}</span>}
        </div>
      </div>
    </motion.div>
  );
}
