import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast("Please fill in all fields", "error");
      return;
    }
    showToast("Message sent — we'll be in touch shortly", "success");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>Contact Us | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <h1 className="font-display mb-4" style={{ fontSize: "2rem" }}>Contact Us</h1>
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="contact-info-list">
              <div className="contact-info-item"><MapPin size={20} /><div><strong>Address</strong><span>123 Tailor Lane, Karachi, Pakistan</span></div></div>
              <div className="contact-info-item"><Phone size={20} /><div><strong>Phone</strong><span>+92 300 000 0000</span></div></div>
              <div className="contact-info-item"><Mail size={20} /><div><strong>Email</strong><span>support@emartbysufyan.com</span></div></div>
              <div className="contact-info-item"><Clock size={20} /><div><strong>Hours</strong><span>Mon–Sat, 10am–8pm</span></div></div>
            </div>
            <img src="https://picsum.photos/seed/emart-map/700/380" alt="Map" className="contact-map-placeholder mt-4" style={{ width: "100%", borderRadius: "var(--radius-lg)" }} />
          </div>
          <div className="col-lg-7">
            <form className="card-surface p-4 p-md-5" onSubmit={submit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="option-label d-block mb-2">Full Name</label>
                  <input className="checkout-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="col-md-6">
                  <label className="option-label d-block mb-2">Email</label>
                  <input className="checkout-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="col-12">
                  <label className="option-label d-block mb-2">Message</label>
                  <textarea className="checkout-input" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
              </div>
              <button className="btn-gold mt-4" type="submit">Send Message <Send size={15} /></button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
