import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20 });
  const springY = useSpring(my, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(springY, [-40, 40], [4, -4]);
  const rotateY = useTransform(springX, [-40, 40], [-4, 4]);
  const floatX = useTransform(springX, [-40, 40], [-14, 14]);
  const floatY = useTransform(springY, [-40, 40], [-14, 14]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    mx.set(e.clientX - rect.left - rect.width / 2);
    my.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section className="hero-section" ref={ref} onMouseMove={handleMouseMove}>
      <div className="hero-bg-gradient" />
      <motion.div className="hero-float hero-float-1" style={{ x: floatX, y: floatY }} animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="hero-float hero-float-2" style={{ x: floatY, y: floatX }} animate={{ y: [0, 16, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} />

      <div className="container-xl hero-inner">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow"><Sparkles size={13} /> Autumn / Winter Collection</span>
          <h1 className="hero-title font-display">
            Tailored for the <span className="hero-title-accent">life you're building</span>
          </h1>
          <p className="hero-subtitle">
            Considered fashion for men, women, and kids — cut from premium materials, finished with quiet, deliberate detail.
          </p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link to="/shop" className="btn-gold">
              Shop the Collection <ArrowRight size={16} />
            </Link>
            <Link to="/shop?category=bags" className="btn-lux-outline">
              Discover Ladies Bags
            </Link>
          </div>
          <div className="hero-stats">
            <div><strong>12k+</strong><span>Happy Customers</span></div>
            <div><strong>4.8/5</strong><span>Average Rating</span></div>
            <div><strong>40+</strong><span>Countries Shipped</span></div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ rotateX, rotateY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        >
          <img src="https://picsum.photos/seed/emart-hero-main/760/920" alt="Model wearing e-Mart by Sufyan's latest collection" />
          <motion.div
            className="hero-floating-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <img src="https://picsum.photos/seed/emart-hero-mini/90/90" alt="" />
            <div>
              <strong>Tailored Wool Overcoat</strong>
              <span>$285</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="hero-scroll-cue" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
        Scroll
      </motion.div>
    </section>
  );
}
