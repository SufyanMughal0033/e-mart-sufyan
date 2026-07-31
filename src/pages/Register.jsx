import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useToast } from "../context/ToastContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { showToast } = useToast();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      showToast("Please fill in all fields", "error");
      return;
    }
    if (form.password.length < 6) {
      showToast("Password must be at least 6 characters", "error");
      return;
    }
    showToast("Account created — welcome to e-Mart!", "success");
    navigate("/dashboard");
  };

  return (
    <div className="section" style={{ paddingTop: 48 }}>
      <Helmet><title>Create Account | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <div className="card-surface auth-card">
          <h1 className="font-display text-center" style={{ fontSize: "1.8rem" }}>Create Your Account</h1>
          <p className="text-muted-lux text-center">Join for early access to new arrivals and member-only sales.</p>
          <form onSubmit={submit} className="mt-4">
            <label className="option-label d-block mb-2">Full Name</label>
            <input className="checkout-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label className="option-label d-block mb-2 mt-3">Email</label>
            <input className="checkout-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <label className="option-label d-block mb-2 mt-3">Password</label>
            <input className="checkout-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button className="btn-gold w-100 justify-content-center mt-4" type="submit">Create Account</button>
          </form>
          <div className="auth-divider">or</div>
          <p className="text-center text-muted-lux mb-0">
            Already have an account? <Link to="/login" className="text-gold-lux">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
