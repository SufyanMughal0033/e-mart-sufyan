import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="section text-center">
      <div className="container-xl">
        <motion.h1
          className="font-display"
          style={{ fontSize: "clamp(4rem, 12vw, 8rem)", color: "var(--c-gold)", lineHeight: 1 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          404
        </motion.h1>
        <h2 className="font-display mt-2">This page has left the collection</h2>
        <p className="text-muted-lux">The page you're looking for doesn't exist or may have been moved.</p>
        <Link to="/" className="btn-lux mt-3">Back to Home</Link>
      </div>
    </div>
  );
}
