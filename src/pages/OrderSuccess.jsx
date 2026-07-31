import { Link, useLocation, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Package } from "lucide-react";

export default function OrderSuccess() {
  const { state } = useLocation();
  if (!state) return <Navigate to="/" replace />;

  return (
    <div className="section text-center">
      <div className="container-xl" style={{ maxWidth: 560 }}>
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <CheckCircle2 size={64} color="var(--c-gold)" />
        </motion.div>
        <h1 className="font-display mt-4" style={{ fontSize: "2.2rem" }}>Order Confirmed</h1>
        <p className="text-muted-lux">Thank you — your order has been placed successfully.</p>
        <div className="card-surface p-4 mt-4 d-inline-block">
          <p className="text-muted-lux mb-1">Order Number</p>
          <p className="font-display fs-4 mb-3">#{state.orderId}</p>
          <p className="text-muted-lux mb-1">Total Paid</p>
          <p className="font-display fs-4 mb-0">${state.total}</p>
        </div>
        <p className="text-muted-lux mt-4">A confirmation email with tracking details is on its way to your inbox.</p>
        <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
          <Link to="/track-order" className="btn-lux-outline"><Package size={15} /> Track Order</Link>
          <Link to="/shop" className="btn-lux">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
