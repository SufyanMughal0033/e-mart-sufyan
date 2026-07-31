import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { SlidersHorizontal, Grid3x3, List, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import QuickViewModal from "../components/QuickViewModal";
import { products, categories } from "../data/products";

const PAGE_SIZE = 9;
const brands = [...new Set(products.map((p) => p.brand))];
const colorsAll = [...new Set(products.flatMap((p) => p.colors))];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [maxPrice, setMaxPrice] = useState(400);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("popularity");
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const tagFilter = searchParams.get("tag");

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "");
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory) list = list.filter((p) => p.category === selectedCategory);
    if (tagFilter) list = list.filter((p) => p.tags.includes(tagFilter));
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.includes(p.brand));
    if (selectedColors.length) list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c)));
    list = list.filter((p) => p.price <= maxPrice);
    list = list.filter((p) => p.rating >= minRating);

    switch (sortBy) {
      case "newest": list.sort((a, b) => b.id - a.id); break;
      case "oldest": list.sort((a, b) => a.id - b.id); break;
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "discount": list.sort((a, b) => (b.oldPrice ? b.oldPrice - b.price : 0) - (a.oldPrice ? a.oldPrice - a.price : 0)); break;
      default: list.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }
    return list;
  }, [selectedCategory, tagFilter, search, selectedBrands, selectedColors, maxPrice, minRating, sortBy]);

  const visible = filtered.slice(0, visibleCount);

  const toggleFrom = (arr, setArr, value) =>
    setArr(arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value]);

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedBrands([]);
    setSelectedColors([]);
    setMaxPrice(400);
    setMinRating(0);
    setSearch("");
    setSearchParams({});
  };

  return (
    <div className="shop-page section" style={{ paddingTop: 32 }}>
      <Helmet>
        <title>Shop All Products | e-Mart by Sufyan</title>
        <meta name="description" content="Browse men's, women's and kids' fashion, shoes, and luxury bags — filter by category, brand, size, colour, and price." />
        <link rel="canonical" href="https://emartbysufyan.com/shop" />
      </Helmet>

      <div className="container-xl">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
          <div>
            <span className="eyebrow">Shop</span>
            <h1 className="font-display" style={{ fontSize: "2rem", margin: "8px 0 0" }}>
              {selectedCategory ? categories.find((c) => c.id === selectedCategory)?.name : tagFilter ? `${tagFilter[0].toUpperCase()}${tagFilter.slice(1)}` : "All Products"}
            </h1>
          </div>
          <button className="btn-lux-outline d-lg-none" onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal size={15} /> Filters
          </button>
        </div>

        <div className="shop-layout">
          {/* Sidebar filters (desktop) */}
          <aside className="shop-filters d-none d-lg-block">
            <FiltersPanel {...{ selectedCategory, setSelectedCategory, selectedBrands, setSelectedBrands, toggleFrom, selectedColors, setSelectedColors, maxPrice, setMaxPrice, minRating, setMinRating, clearFilters }} />
          </aside>

          <div className="shop-main">
            <div className="shop-toolbar">
              <input
                className="shop-search-input"
                placeholder="Search within results…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="d-flex align-items-center gap-2 flex-shrink-0">
                <select className="shop-sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="popularity">Popularity</option>
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Discount</option>
                </select>
                <button className={`icon-btn ${view === "grid" ? "view-active" : ""}`} onClick={() => setView("grid")} aria-label="Grid view"><Grid3x3 size={16} /></button>
                <button className={`icon-btn ${view === "list" ? "view-active" : ""}`} onClick={() => setView("list")} aria-label="List view"><List size={16} /></button>
              </div>
            </div>

            <p className="text-muted-lux mb-3">{filtered.length} products found</p>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <p className="font-display fs-3">No products match your filters</p>
                <p className="text-muted-lux">Try adjusting or clearing your filters to see more results.</p>
                <button className="btn-lux" onClick={clearFilters}>Clear Filters</button>
              </div>
            ) : (
              <div className={view === "grid" ? "row g-4" : "d-flex flex-column gap-3"}>
                {visible.map((p, i) =>
                  view === "grid" ? (
                    <div className="col-6 col-md-4" key={p.id}>
                      <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
                    </div>
                  ) : (
                    <ProductListRow key={p.id} product={p} onQuickView={setQuickViewProduct} />
                  )
                )}
              </div>
            )}

            {visibleCount < filtered.length && (
              <div className="text-center mt-5">
                <button className="btn-lux-outline" onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}>
                  Load More ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="mobile-filter-overlay" onClick={() => setFiltersOpen(false)}>
          <motion.div
            className="mobile-filter-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="font-display mb-0">Filters</h5>
              <button className="icon-btn" onClick={() => setFiltersOpen(false)}><X size={18} /></button>
            </div>
            <FiltersPanel {...{ selectedCategory, setSelectedCategory, selectedBrands, setSelectedBrands, toggleFrom, selectedColors, setSelectedColors, maxPrice, setMaxPrice, minRating, setMinRating, clearFilters }} />
            <button className="btn-lux w-100 justify-content-center mt-3" onClick={() => setFiltersOpen(false)}>Show {filtered.length} Results</button>
          </motion.div>
        </div>
      )}

      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </div>
  );
}

function FiltersPanel({ selectedCategory, setSelectedCategory, selectedBrands, toggleFrom, setSelectedBrands, selectedColors, setSelectedColors, maxPrice, setMaxPrice, minRating, setMinRating, clearFilters }) {
  return (
    <div>
      <div className="filter-group">
        <h6>Category</h6>
        {categories.map((c) => (
          <label key={c.id} className="filter-radio">
            <input type="radio" name="cat" checked={selectedCategory === c.id} onChange={() => setSelectedCategory(c.id)} />
            {c.name}
          </label>
        ))}
        <label className="filter-radio">
          <input type="radio" name="cat" checked={selectedCategory === ""} onChange={() => setSelectedCategory("")} />
          All Categories
        </label>
      </div>

      <div className="filter-group">
        <h6>Brand</h6>
        {brands.map((b) => (
          <label key={b} className="filter-check">
            <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggleFrom(selectedBrands, setSelectedBrands, b)} />
            {b}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h6>Colour</h6>
        <div className="d-flex flex-wrap gap-2">
          {colorsAll.map((c) => (
            <button
              key={c}
              className={`swatch ${selectedColors.includes(c) ? "swatch-active" : ""}`}
              style={{ background: { Black: "#0b0b0d", Ivory: "#f2ede1", "Royal Blue": "#24399b", Camel: "#b98a52", Charcoal: "#3a3a3d", Gold: "#c6a15b" }[c] }}
              title={c}
              onClick={() => toggleFrom(selectedColors, setSelectedColors, c)}
            />
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h6>Max Price: ${maxPrice}</h6>
        <input type="range" min={20} max={400} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="form-range" />
      </div>

      <div className="filter-group">
        <h6>Minimum Rating</h6>
        {[4, 3, 2, 0].map((r) => (
          <label key={r} className="filter-radio">
            <input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)} />
            {r === 0 ? "Any rating" : `${r}+ stars`}
          </label>
        ))}
      </div>

      <button className="btn-lux-outline w-100 justify-content-center" onClick={clearFilters}>Clear All Filters</button>
    </div>
  );
}

function ProductListRow({ product, onQuickView }) {
  return (
    <div className="product-list-row card-surface">
      <img src={product.image} alt={product.name} />
      <div className="flex-fill">
        <p className="product-brand mb-1">{product.brand}</p>
        <h6 className="font-display mb-1">{product.name}</h6>
        <p className="text-muted-lux mb-2" style={{ fontSize: "0.85rem" }}>{product.description.slice(0, 90)}…</p>
        <div className="product-price-row">
          <span className="product-price">${product.price}</span>
          {product.oldPrice && <span className="product-price-old">${product.oldPrice}</span>}
        </div>
      </div>
      <button className="btn-lux-outline flex-shrink-0" onClick={() => onQuickView(product)}>Quick View</button>
    </div>
  );
}
