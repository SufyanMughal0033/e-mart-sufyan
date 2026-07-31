import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function ReviewCard({ review, index = 0 }) {
  return (
    <motion.div
      className="review-card card-surface"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Quote size={22} className="review-quote-icon" />
      <div className="d-flex mb-2 gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill={i < review.rating ? "var(--c-gold)" : "none"} color="var(--c-gold)" />
        ))}
      </div>
      <p className="review-text">"{review.text}"</p>
      <div className="d-flex align-items-center gap-2 mt-3">
        <img src={`https://picsum.photos/seed/${review.avatarSeed}/64/64`} alt="" className="review-avatar" />
        <span className="fw-bold">{review.name}</span>
      </div>
    </motion.div>
  );
}
