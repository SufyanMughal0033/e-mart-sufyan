import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    showToast("You're subscribed — welcome to the list!", "success");
    setEmail("");
  };

  return (
    <section className="section newsletter-section">
      <div className="container-xl">
        <motion.div
          className="newsletter-panel"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="newsletter-text">
            <span className="eyebrow">Stay Tailored</span>
            <h2 className="font-display">Join the list for early access</h2>
            <p className="text-muted-lux mb-0">New arrivals, private sales, and styling notes — straight to your inbox, once a week at most.</p>
          </div>
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              required
            />
            <button type="submit" className="btn-gold">
              Subscribe <Send size={15} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
