import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { User, Package, Heart, MapPin, Ticket, Settings, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

const NAV = [
  { id: "overview", label: "Overview", icon: User },
  { id: "orders", label: "Order History", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "coupons", label: "Coupons", icon: Ticket },
  { id: "settings", label: "Account Settings", icon: Settings },
];

const MOCK_ORDERS = [
  { id: "EMS482910", date: "Jul 24, 2026", total: 214.5, status: "Delivered" },
  { id: "EMS481207", date: "Jul 12, 2026", total: 89.0, status: "Shipped" },
  { id: "EMS479933", date: "Jun 30, 2026", total: 340.25, status: "Processing" },
];

export default function Dashboard() {
  const [tab, setTab] = useState("overview");
  const { wishlist } = useWishlist();
  const wishItems = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>My Account | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <h1 className="font-display mb-4" style={{ fontSize: "2rem" }}>My Account</h1>
        <div className="dash-layout">
          <nav className="dash-nav">
            {NAV.map((n) => (
              <button key={n.id} className={`dash-nav-link d-flex align-items-center gap-2 ${tab === n.id ? "active" : ""}`} onClick={() => setTab(n.id)} style={{ background: "none", border: "none", textAlign: "left" }}>
                <n.icon size={16} /> {n.label}
              </button>
            ))}
          </nav>

          <div>
            {tab === "overview" && (
              <>
                <div className="row g-3 mb-4">
                  <div className="col-4"><div className="card-surface dash-stat-card"><strong>{MOCK_ORDERS.length}</strong><span>Orders</span></div></div>
                  <div className="col-4"><div className="card-surface dash-stat-card"><strong>{wishItems.length}</strong><span>Wishlist</span></div></div>
                  <div className="col-4"><div className="card-surface dash-stat-card"><strong>2</strong><span>Coupons</span></div></div>
                </div>
                <div className="card-surface p-4">
                  <h6 className="font-display mb-3"><Bell size={16} className="me-2" />Recent Activity</h6>
                  <p className="text-muted-lux mb-0">Your order #EMS482910 was delivered on Jul 26, 2026.</p>
                </div>
              </>
            )}

            {tab === "orders" && (
              <div className="card-surface p-3" style={{ overflowX: "auto" }}>
                <table className="order-table">
                  <thead><tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
                  <tbody>
                    {MOCK_ORDERS.map((o) => (
                      <tr key={o.id}>
                        <td>#{o.id}</td>
                        <td>{o.date}</td>
                        <td>${o.total.toFixed(2)}</td>
                        <td><span className={`order-status status-${o.status.toLowerCase()}`}>{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "wishlist" && (
              <div className="row g-3">
                {wishItems.length === 0 ? <p className="text-muted-lux">No items saved yet. <Link to="/shop">Browse the shop</Link></p> :
                  wishItems.map((p) => (
                    <div className="col-md-4" key={p.id}>
                      <div className="card-surface p-2 d-flex gap-2 align-items-center">
                        <img src={p.image} alt="" style={{ width: 48, height: 58, objectFit: "cover", borderRadius: 6 }} />
                        <div><p className="mb-0" style={{ fontSize: "0.85rem" }}>{p.name}</p><span className="text-muted-lux" style={{ fontSize: "0.8rem" }}>${p.price}</span></div>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {tab === "addresses" && (
              <div className="card-surface p-4">
                <h6 className="font-display mb-2">Default Address</h6>
                <p className="text-muted-lux mb-3">123 Tailor Lane, Karachi, Pakistan, 74200</p>
                <button className="btn-lux-outline">Add New Address</button>
              </div>
            )}

            {tab === "coupons" && (
              <div className="row g-3">
                {["SUFYAN10 — 10% off", "WELCOME15 — 15% off first order"].map((c) => (
                  <div className="col-md-6" key={c}>
                    <div className="card-surface p-3 text-center"><Ticket size={20} color="var(--c-gold)" /><p className="mb-0 mt-2 fw-bold">{c}</p></div>
                  </div>
                ))}
              </div>
            )}

            {tab === "settings" && (
              <div className="card-surface p-4">
                <label className="option-label d-block mb-2">Full Name</label>
                <input className="checkout-input mb-3" defaultValue="Sufyan Ahmed" />
                <label className="option-label d-block mb-2">Email</label>
                <input className="checkout-input mb-3" defaultValue="sufyan@example.com" />
                <button className="btn-gold">Save Changes</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
