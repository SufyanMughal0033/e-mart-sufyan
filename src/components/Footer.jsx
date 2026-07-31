import { Link } from "react-router-dom";
import { Camera, Users, AtSign, Play } from "lucide-react";
import StitchDivider from "./StitchDivider";

export default function Footer() {
  return (
    <footer className="site-footer">
      <StitchDivider />
      <div className="container-xl footer-grid">
        <div className="footer-brand">
          <span className="font-display fs-3">e-Mart <span className="text-gold-lux">by Sufyan</span></span>
          <p className="text-muted-lux mt-3" style={{ maxWidth: 320 }}>
            Considered fashion, tailored details, and a shopping experience built to feel as good as the clothes.
          </p>
          <div className="d-flex gap-2 mt-3">
            <a href="#" className="icon-btn" aria-label="Instagram"><Camera size={16} /></a>
            <a href="#" className="icon-btn" aria-label="Facebook"><Users size={16} /></a>
            <a href="#" className="icon-btn" aria-label="Twitter"><AtSign size={16} /></a>
            <a href="#" className="icon-btn" aria-label="YouTube"><Play size={16} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h6>Shop</h6>
          <Link to="/shop?category=women">Women</Link>
          <Link to="/shop?category=men">Men</Link>
          <Link to="/shop?category=kids">Kids</Link>
          <Link to="/shop?category=bags">Ladies Bags</Link>
          <Link to="/shop?tag=sale">Sale</Link>
        </div>

        <div className="footer-col">
          <h6>Support</h6>
          <Link to="/contact">Contact Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/track-order">Track Order</Link>
          <Link to="/shipping-policy">Shipping Policy</Link>
          <Link to="/refund-policy">Refund Policy</Link>
        </div>

        <div className="footer-col">
          <h6>Company</h6>
          <Link to="/about">Our Story</Link>
          <Link to="/blog">Journal</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

        <div className="footer-col">
          <h6>Contact</h6>
          <p className="text-muted-lux mb-1">123 Tailor Lane, Karachi, PK</p>
          <p className="text-muted-lux mb-1">+92 300 000 0000</p>
          <p className="text-muted-lux">support@emartbysufyan.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container-xl d-flex flex-wrap justify-content-between gap-2">
          <span>© {new Date().getFullYear()} e-Mart by Sufyan. All rights reserved.</span>
          <span className="text-muted-lux">Crafted with care, stitched with gold.</span>
        </div>
      </div>
    </footer>
  );
}
