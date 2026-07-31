import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Truck, CreditCard, FileCheck, ChevronLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

const STEPS = ["Shipping", "Billing", "Payment", "Review"];

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", address: "", city: "", zip: "", country: "Pakistan",
    billingDiffers: false, billingAddress: "",
    cardName: "", cardNumber: "", expiry: "", cvv: "", paymentMethod: "card",
  });

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const shipping = subtotal > 150 ? 0 : 12;
  const tax = subtotal * 0.05;
  const total = subtotal + tax + shipping;

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const placeOrder = () => {
    const orderId = "EMS" + Math.floor(100000 + Math.random() * 900000);
    clearCart();
    navigate("/order-success", { state: { orderId, total: total.toFixed(2) } });
  };

  if (items.length === 0) {
    return (
      <div className="container-xl section text-center">
        <h2 className="font-display">Your cart is empty</h2>
        <p className="text-muted-lux">Add something to your bag before checking out.</p>
        <Link to="/shop" className="btn-lux">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>Checkout | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <h1 className="font-display mb-4" style={{ fontSize: "2rem" }}>Checkout</h1>

        {/* Stepper */}
        <div className="checkout-stepper">
          {STEPS.map((s, i) => (
            <div key={s} className={`checkout-step ${i === step ? "step-active" : ""} ${i < step ? "step-done" : ""}`}>
              <span className="step-circle">{i < step ? <Check size={14} /> : i + 1}</span>
              <span className="step-label">{s}</span>
              {i < STEPS.length - 1 && <span className="step-line" />}
            </div>
          ))}
        </div>

        <div className="row g-5 mt-3">
          <div className="col-lg-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="card-surface checkout-panel"
              >
                {step === 0 && (
                  <>
                    <h5 className="font-display mb-4"><Truck size={18} className="me-2" />Shipping Information</h5>
                    <div className="row g-3">
                      <Field label="Full Name" value={form.fullName} onChange={(v) => update("fullName", v)} col={6} />
                      <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} col={6} />
                      <Field label="Phone Number" value={form.phone} onChange={(v) => update("phone", v)} col={6} />
                      <Field label="Country" value={form.country} onChange={(v) => update("country", v)} col={6} />
                      <Field label="Street Address" value={form.address} onChange={(v) => update("address", v)} col={12} />
                      <Field label="City" value={form.city} onChange={(v) => update("city", v)} col={6} />
                      <Field label="ZIP / Postal Code" value={form.zip} onChange={(v) => update("zip", v)} col={6} />
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h5 className="font-display mb-4"><FileCheck size={18} className="me-2" />Billing Information</h5>
                    <label className="filter-check mb-3">
                      <input type="checkbox" checked={form.billingDiffers} onChange={(e) => update("billingDiffers", e.target.checked)} />
                      Billing address is different from shipping
                    </label>
                    {form.billingDiffers ? (
                      <Field label="Billing Address" value={form.billingAddress} onChange={(v) => update("billingAddress", v)} col={12} />
                    ) : (
                      <p className="text-muted-lux">Using shipping address: {form.address || "—"}, {form.city || "—"}</p>
                    )}
                  </>
                )}

                {step === 2 && (
                  <>
                    <h5 className="font-display mb-4"><CreditCard size={18} className="me-2" />Payment</h5>
                    <div className="d-flex gap-3 mb-4">
                      {["card", "cod"].map((m) => (
                        <button key={m} className={`payment-method-btn ${form.paymentMethod === m ? "active" : ""}`} onClick={() => update("paymentMethod", m)}>
                          {m === "card" ? "Credit / Debit Card" : "Cash on Delivery"}
                        </button>
                      ))}
                    </div>
                    {form.paymentMethod === "card" && (
                      <div className="row g-3">
                        <Field label="Name on Card" value={form.cardName} onChange={(v) => update("cardName", v)} col={12} />
                        <Field label="Card Number" value={form.cardNumber} onChange={(v) => update("cardNumber", v)} col={12} placeholder="4242 4242 4242 4242" />
                        <Field label="Expiry (MM/YY)" value={form.expiry} onChange={(v) => update("expiry", v)} col={6} />
                        <Field label="CVV" value={form.cvv} onChange={(v) => update("cvv", v)} col={6} />
                      </div>
                    )}
                    <p className="text-muted-lux mt-3" style={{ fontSize: "0.78rem" }}>This is a demo checkout — no real payment will be processed.</p>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h5 className="font-display mb-4">Review Your Order</h5>
                    {items.map((i) => (
                      <div key={i.key} className="d-flex justify-content-between py-2 border-bottom" style={{ borderColor: "var(--border)" }}>
                        <span>{i.name} × {i.qty} <span className="text-muted-lux">({i.color}, {i.size})</span></span>
                        <span>${(i.price * i.qty).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="summary-line mt-3"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                    <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
                    <div className="summary-line"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
                    <div className="summary-line summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
                    <p className="text-muted-lux mt-3">Shipping to: {form.fullName || "—"}, {form.address || "—"}, {form.city || "—"}, {form.country}</p>
                  </>
                )}

                <div className="d-flex justify-content-between mt-4">
                  {step > 0 ? <button className="btn-lux-outline" onClick={back}><ChevronLeft size={15} /> Back</button> : <span />}
                  {step < STEPS.length - 1 ? (
                    <button className="btn-lux" onClick={next}>Continue</button>
                  ) : (
                    <button className="btn-gold" onClick={placeOrder}>Place Order</button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-lg-4">
            <div className="cart-summary card-surface">
              <h6 className="font-display mb-3">Order Summary</h6>
              {items.map((i) => (
                <div key={i.key} className="d-flex gap-2 align-items-center mb-2">
                  <img src={i.image} alt="" style={{ width: 42, height: 50, objectFit: "cover", borderRadius: 6 }} />
                  <span className="flex-fill" style={{ fontSize: "0.85rem" }}>{i.name} × {i.qty}</span>
                  <span style={{ fontSize: "0.85rem" }}>${(i.price * i.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="summary-line summary-total mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, col = 12, type = "text", placeholder = "" }) {
  return (
    <div className={`col-md-${col}`}>
      <label className="option-label d-block mb-2">{label}</label>
      <input
        className="checkout-input"
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
