import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Mail, Lock } from "lucide-react";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const { showToast } = useToast();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      showToast("Please enter your email and password", "error");
      return;
    }
    showToast("Welcome back!", "success");
    navigate("/dashboard");
  };

  return (
    <div className="section" style={{ paddingTop: 48 }}>
      <Helmet><title>Login | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <div className="card-surface auth-card">
          <h1 className="font-display text-center" style={{ fontSize: "1.8rem" }}>Welcome Back</h1>
          <p className="text-muted-lux text-center">Sign in to track orders, manage your wishlist, and check out faster.</p>
          <form onSubmit={submit} className="mt-4">
            <label className="option-label d-block mb-2">Email</label>
            <div className="input-with-icon">
              <Mail size={16} />
              <input className="checkout-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            </div>
            <label className="option-label d-block mb-2 mt-3">Password</label>
            <div className="input-with-icon">
              <Lock size={16} />
              <input className="checkout-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
            </div>
            <div className="d-flex justify-content-between align-items-center mt-3">
              <label className="filter-check mb-0">
                <input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-muted-lux" style={{ fontSize: "0.85rem" }}>Forgot password?</Link>
            </div>
            <button className="btn-gold w-100 justify-content-center mt-4" type="submit">Sign In</button>
          </form>
          <div className="auth-divider">or</div>
          <p className="text-center text-muted-lux mb-0">
            New here? <Link to="/register" className="text-gold-lux">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
