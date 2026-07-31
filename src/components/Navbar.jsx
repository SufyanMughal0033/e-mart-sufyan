import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Sun, Moon, Menu, X, User } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

const NAV_LINKS = [
  { to: "/shop", label: "Shop" },
  { to: "/shop?category=women", label: "Women" },
  { to: "/shop?category=men", label: "Men" },
  { to: "/shop?category=bags", label: "Ladies Bags" },
  { to: "/blog", label: "Journal" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { count } = useCart();
  const { wishlist } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 200);
  }, [searchOpen]);

  const suggestions = query.length > 1
    ? products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : [];

  const submitSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  };

  return (
    <>
      <header className={`site-navbar ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container-xl navbar-inner">
          <button className="mobile-menu-btn d-lg-none" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>

          <Link to="/" className="brand-mark">
            <span className="font-display">e-Mart</span>
            <span className="brand-sub">by Sufyan</span>
          </Link>

          <nav className="nav-links d-none d-lg-flex">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} to={l.to} className="nav-link">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="navbar-actions">
            <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={18} />
            </button>
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link to="/dashboard" className="icon-btn d-none d-md-inline-flex" aria-label="Account">
              <User size={18} />
            </Link>
            <Link to="/wishlist" className="icon-btn position-relative" aria-label="Wishlist">
              <Heart size={18} />
              {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
            </Link>
            <Link to="/cart" className="icon-btn position-relative" aria-label="Cart">
              <ShoppingBag size={18} />
              {count > 0 && <span className="badge-count">{count}</span>}
            </Link>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="search-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              className="search-panel"
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={submitSearch} className="d-flex align-items-center gap-3">
                <Search size={20} className="text-muted-lux flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for coats, dresses, bags…"
                  className="search-input"
                />
                <button type="button" className="icon-btn flex-shrink-0" onClick={() => setSearchOpen(false)}>
                  <X size={18} />
                </button>
              </form>
              {suggestions.length > 0 && (
                <ul className="search-suggestions">
                  {suggestions.map((p) => (
                    <li key={p.id}>
                      <Link to={`/product/${p.id}`} onClick={() => setSearchOpen(false)}>
                        <img src={p.image} alt="" />
                        <span>{p.name}</span>
                        <span className="ms-auto text-muted-lux">${p.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {query.length > 1 && suggestions.length === 0 && (
                <p className="text-muted-lux mt-3 mb-0">No products found for "{query}"</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="mobile-menu-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="font-display fs-4">e-Mart</span>
                <button className="icon-btn" onClick={() => setMobileOpen(false)}>
                  <X size={18} />
                </button>
              </div>
              <nav className="d-flex flex-column gap-1">
                {NAV_LINKS.map((l) => (
                  <Link key={l.label} to={l.to} className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                    {l.label}
                  </Link>
                ))}
                <Link to="/wishlist" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Wishlist</Link>
                <Link to="/dashboard" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>My Account</Link>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
