import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { faqs } from "../data/products";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>FAQ | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl" style={{ maxWidth: 820 }}>
        <h1 className="font-display mb-4" style={{ fontSize: "2rem" }}>Frequently Asked Questions</h1>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className="faq-item" key={i}>
              <button className="faq-question" onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="faq-plus">+</motion.span>
              </button>
              <motion.div initial={false} animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }} transition={{ duration: 0.3 }} style={{ overflow: "hidden" }}>
                <p className="faq-answer">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
