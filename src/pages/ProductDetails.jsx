import { useEffect, useRef, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Heart, Share2, Star, Shuffle, Truck, RotateCcw, ShieldCheck, ChevronRight } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => String(p.id) === id);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product?.sizes?.[0]);
  const [color, setColor] = useState(product?.colors?.[0]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const [zoomStyle, setZoomStyle] = useState({});
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const galleryRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(0);
    setSize(product?.sizes?.[0]);
    setColor(product?.colors?.[0]);
    setQty(1);
  }, [id]);

  // Recently viewed tracking
  useEffect(() => {
    if (!product) return;
    try {
      const stored = JSON.parse(window.localStorage.getItem("emart-recently-viewed") || "[]");
      const updated = [product.id, ...stored.filter((x) => x !== product.id)].slice(0, 8);
      window.localStorage.setItem("emart-recently-viewed", JSON.stringify(updated));
    } catch { /* noop */ }
  }, [product]);

  if (!product) {
    return (
      <div className="container-xl section text-center">
        <h2 className="font-display">Product not found</h2>
        <Link to="/shop" className="btn-lux mt-3">Back to Shop</Link>
      </div>
    );
  }

  const images = [product.image, product.image2];
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const recentlyViewedIds = (() => {
    try {
      return JSON.parse(window.localStorage.getItem("emart-recently-viewed") || "[]").filter((x) => x !== product.id);
    } catch { return []; }
  })();
  const recentlyViewed = recentlyViewedIds.map((rid) => products.find((p) => p.id === rid)).filter(Boolean).slice(0, 4);

  const handleMouseMove = (e) => {
    const rect = galleryRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%`, transform: "scale(1.8)" });
  };

  const handleAddToCart = () => {
    addToCart(product, { size, color, qty });
    showToast(`${product.name} added to cart`, "success");
  };

  const handleBuyNow = () => {
    addToCart(product, { size, color, qty });
    navigate("/checkout");
  };

  return (
    <div className="section" style={{ paddingTop: 24 }}>
      <Helmet>
        <title>{product.name} | e-Mart by Sufyan</title>
        <meta name="description" content={`${product.name} by ${product.brand} — ${product.description.slice(0, 140)}`} />
        <link rel="canonical" href={`https://emartbysufyan.com/product/${product.id}`} />
        <meta property="og:title" content={product.name} />
        <meta property="og:type" content="product" />
      </Helmet>

      <div className="container-xl">
        <nav className="breadcrumb-nav">
          <Link to="/">Home</Link><ChevronRight size={13} />
          <Link to="/shop">Shop</Link><ChevronRight size={13} />
          <Link to={`/shop?category=${product.category}`}>{product.category}</Link><ChevronRight size={13} />
          <span>{product.name}</span>
        </nav>

        <div className="row g-5 mt-2">
          {/* Gallery */}
          <div className="col-lg-6">
            <div className="pd-gallery">
              <div className="pd-main-image" ref={galleryRef} onMouseMove={handleMouseMove} onMouseLeave={() => setZoomStyle({})}>
                <img src={images[activeImage]} alt={product.name} style={zoomStyle} />
              </div>
              <div className="pd-thumbs">
                {images.map((img, i) => (
                  <button key={i} className={`pd-thumb ${activeImage === i ? "pd-thumb-active" : ""}`} onClick={() => setActiveImage(i)}>
                    <img src={img} alt="" />
                  </button>
                ))}
              </div>
              <p className="text-muted-lux mt-2" style={{ fontSize: "0.78rem" }}>Hover image to zoom</p>
            </div>
          </div>

          {/* Details */}
          <div className="col-lg-6">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="product-brand">{product.brand}</p>
              <h1 className="font-display mb-2" style={{ fontSize: "2rem" }}>{product.name}</h1>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="product-rating">
                  <Star size={15} fill="var(--c-gold)" color="var(--c-gold)" />
                  <span>{product.rating}</span>
                  <span className="text-muted-lux">({product.reviewsCount} reviews)</span>
                </div>
                <span className={product.stock > 0 ? "stock-badge stock-in" : "stock-badge stock-out"}>
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </span>
              </div>

              <div className="product-price-row mb-4">
                <span className="product-price fs-3">${product.price}</span>
                {product.oldPrice && <span className="product-price-old fs-5">${product.oldPrice}</span>}
              </div>

              <p className="text-muted-lux">{product.description}</p>

              <div className="mb-3">
                <label className="option-label">Colour: {color}</label>
                <div className="d-flex gap-2 mt-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      className={`swatch ${color === c ? "swatch-active" : ""}`}
                      style={{ background: { Black: "#0b0b0d", Ivory: "#f2ede1", "Royal Blue": "#24399b", Camel: "#b98a52", Charcoal: "#3a3a3d", Gold: "#c6a15b" }[c] }}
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
                    <button key={s} className={`size-pill ${size === s ? "size-pill-active" : ""}`} onClick={() => setSize(s)}>{s}</button>
                  ))}
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
                <div className="qty-stepper">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)}>+</button>
                </div>
                <button className="btn-lux" onClick={handleAddToCart} disabled={product.stock === 0}>
                  {product.stock === 0 ? "Sold Out" : "Add to Cart"}
                </button>
                <button className="btn-gold" onClick={handleBuyNow} disabled={product.stock === 0}>Buy Now</button>
                <button className="icon-btn" onClick={() => { toggleWishlist(product.id); showToast(isWishlisted(product.id) ? "Removed from wishlist" : "Added to wishlist", "info"); }}>
                  <Heart size={17} fill={isWishlisted(product.id) ? "currentColor" : "none"} />
                </button>
                <button className="icon-btn" onClick={() => { navigator.clipboard?.writeText(window.location.href); showToast("Link copied to clipboard", "info"); }}>
                  <Share2 size={16} />
                </button>
                <button className="icon-btn"><Shuffle size={16} /></button>
              </div>

              <div className="pd-trust-row">
                <div><Truck size={16} /> Free shipping over $150</div>
                <div><RotateCcw size={16} /> 30-day returns</div>
                <div><ShieldCheck size={16} /> Secure checkout</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs mt-5">
          <div className="pd-tab-nav">
            {["description", "specifications", "reviews"].map((t) => (
              <button key={t} className={`pd-tab-btn ${tab === t ? "pd-tab-active" : ""}`} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="pd-tab-content">
            {tab === "description" && <p className="text-muted-lux" style={{ maxWidth: 700 }}>{product.description} Every stitch is checked by hand before it leaves the atelier, and packaging is fully recyclable.</p>}
            {tab === "specifications" && (
              <table className="pd-spec-table">
                <tbody>
                  {Object.entries(product.specs).map(([k, v]) => (
                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {tab === "reviews" && (
              <p className="text-muted-lux">
                {product.rating} out of 5 stars, based on {product.reviewsCount} reviews. Full review threads coming soon — in the meantime, check the Customer Reviews section on our homepage for real feedback across the collection.
              </p>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-5">
            <h3 className="font-display mb-4">You May Also Like</h3>
            <div className="row g-4">
              {related.map((p, i) => (
                <div className="col-6 col-md-3" key={p.id}>
                  <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
                </div>
              ))}
            </div>
          </div>
        )}

        {recentlyViewed.length > 0 && (
          <div className="mt-5">
            <h3 className="font-display mb-4">Recently Viewed</h3>
            <div className="row g-4">
              {recentlyViewed.map((p, i) => (
                <div className="col-6 col-md-3" key={p.id}>
                  <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </div>
  );
}
