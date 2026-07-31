import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Heart } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";

export default function Wishlist() {
  const { wishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>Wishlist | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <h1 className="font-display mb-4" style={{ fontSize: "2rem" }}>My Wishlist</h1>

        {items.length === 0 ? (
          <div className="empty-state">
            <Heart size={48} color="var(--c-gold)" />
            <p className="font-display fs-3 mt-3">Your wishlist is empty</p>
            <p className="text-muted-lux">Tap the heart icon on any product to save it here.</p>
            <Link to="/shop" className="btn-lux">Browse Products</Link>
          </div>
        ) : (
          <div className="row g-4">
            {items.map((p, i) => (
              <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
              </div>
            ))}
          </div>
        )}
      </div>
      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </div>
  );
}
