import { motion } from "framer-motion";

// Signature motif: a hand-stitched gold thread, referencing tailoring —
// draws itself across the section boundary as it scrolls into view.
export default function StitchDivider({ className = "" }) {
  return (
    <svg
      className={`stitch-divider ${className}`}
      viewBox="0 0 1200 20"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M0,10 Q50,2 100,10 T200,10 T300,10 T400,10 T500,10 T600,10 T700,10 T800,10 T900,10 T1000,10 T1100,10 T1200,10"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
