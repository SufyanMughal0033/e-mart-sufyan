import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/shop?category=${category.id}`} className="category-card">
        <img src={category.image} alt={category.name} loading="lazy" />
        <div className="category-overlay" />
        <div className="category-content">
          <span className="category-count">{category.count} Items</span>
          <h3 className="font-display">{category.name}</h3>
          <span className="category-cta">Explore <ArrowUpRight size={15} /></span>
        </div>
      </Link>
    </motion.div>
  );
}
