import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Package, CheckCircle2, Truck, Home as HomeIcon } from "lucide-react";
import { useToast } from "../context/ToastContext";

const STEPS = [
  { icon: CheckCircle2, label: "Order Confirmed" },
  { icon: Package, label: "Packed" },
  { icon: Truck, label: "Out for Delivery" },
  { icon: HomeIcon, label: "Delivered" },
];

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [tracked, setTracked] = useState(null);
  const { showToast } = useToast();

  const track = (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      showToast("Please enter an order number", "error");
      return;
    }
    setTracked({ id: orderId.trim(), step: 2 });
  };

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>Track Order | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl" style={{ maxWidth: 700 }}>
        <h1 className="font-display mb-2" style={{ fontSize: "2rem" }}>Track Your Order</h1>
        <p className="text-muted-lux">Enter your order number to see its current status.</p>

        <form onSubmit={track} className="d-flex gap-2 mt-4">
          <input className="checkout-input" placeholder="e.g. EMS482910" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
          <button className="btn-lux flex-shrink-0" type="submit">Track</button>
        </form>

        {tracked && (
          <div className="card-surface p-4 mt-5">
            <p className="text-muted-lux mb-4">Order #{tracked.id} — Estimated delivery: Aug 3, 2026</p>
            <div className="track-steps">
              {STEPS.map((s, i) => (
                <div key={s.label} className={`track-step ${i <= tracked.step ? "track-step-done" : ""}`}>
                  <span className="track-step-icon"><s.icon size={18} /></span>
                  <span>{s.label}</span>
                  {i < STEPS.length - 1 && <span className="track-step-line" />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
