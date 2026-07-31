import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Truck, ShieldCheck, RotateCcw, Headphones, Gem, BadgeCheck,
  ArrowRight, Camera, Flame,
} from "lucide-react";

import Hero from "../components/Hero";
import StitchDivider from "../components/StitchDivider";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import ReviewCard from "../components/ReviewCard";
import CountdownTimer from "../components/CountdownTimer";
import Newsletter from "../components/Newsletter";
import QuickViewModal from "../components/QuickViewModal";
import { categories, products, reviews, brandLogos, blogPosts, faqs } from "../data/products";

const whyUs = [
  { icon: Gem, title: "Premium Quality", text: "Fabrics and finishes chosen for how they wear, not just how they photograph." },
  { icon: Truck, title: "Fast Delivery", text: "Most orders arrive within 3–5 business days, tracked door to door." },
  { icon: RotateCcw, title: "Easy Returns", text: "30 days to change your mind, no questions asked." },
  { icon: ShieldCheck, title: "Secure Payments", text: "Checkout is encrypted end to end, every time." },
  { icon: Headphones, title: "Customer Support", text: "A real person, ready to help — 7 days a week." },
  { icon: BadgeCheck, title: "Original Products", text: "Every piece is sourced directly and authenticated." },
];

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [faqOpen, setFaqOpen] = useState(0);

  const featured = products.slice(0, 8);
  const newArrivals = products.filter((p) => p.tags.includes("new"));
  const trending = products.filter((p) => p.tags.includes("trending")).slice(0, 8);
  const flashSale = products.filter((p) => p.oldPrice).slice(0, 4);
  const bestSellers = products.filter((p) => p.tags.includes("bestseller")).slice(0, 4);

  return (
    <>
      <Helmet>
        <title>e-Mart by Sufyan | Premium Fashion for Men, Women & Kids</title>
        <meta name="description" content="Shop tailored fashion for men, women and kids. Premium coats, dresses, shoes, and luxury ladies bags with fast delivery and easy returns." />
        <link rel="canonical" href="https://emartbysufyan.com/" />
        <meta property="og:title" content="e-Mart by Sufyan | Premium Fashion" />
        <meta property="og:description" content="Tailored fashion for the life you're building." />
        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />

      {/* Categories */}
      <section className="section">
        <div className="container-xl">
          <SectionHeading eyebrow="Shop by Category" title="Find your fit" subtitle="From tailored coats to everyday staples — curated by category." />
          <div className="row g-4 mt-2">
            {categories.map((c, i) => (
              <div className="col-6 col-md-4 col-lg-4" key={c.id}>
                <CategoryCard category={c} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <StitchDivider />

      {/* Featured Products */}
      <section className="section">
        <div className="container-xl">
          <SectionHeading eyebrow="Handpicked" title="Featured Products" subtitle="This season's most requested pieces." />
          <div className="row g-4 mt-2">
            {featured.map((p, i) => (
              <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/shop" className="btn-lux-outline">View All Products <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      {/* New Arrivals - horizontal scroll slider */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-xl">
          <SectionHeading eyebrow="Just Landed" title="New Arrivals" subtitle="Fresh off the rack, in limited quantities." />
        </div>
        <div className="scroller-track mt-2">
          {newArrivals.concat(newArrivals).map((p, i) => (
            <div className="scroller-item" key={`${p.id}-${i}`}>
              <ProductCard product={p} index={i % 4} onQuickView={setQuickViewProduct} />
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="section flash-sale-section">
        <div className="container-xl">
          <div className="flash-sale-header">
            <div>
              <span className="eyebrow"><Flame size={13} /> Limited Time</span>
              <h2 className="font-display mb-2">Flash Sale</h2>
              <p className="text-muted-lux mb-0">Up to 40% off select pieces — while stock lasts.</p>
            </div>
            <CountdownTimer hours={30} />
          </div>
          <div className="row g-4 mt-3">
            {flashSale.map((p, i) => (
              <div className="col-6 col-md-3" key={p.id}>
                <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="section">
        <div className="container-xl">
          <SectionHeading eyebrow="Right Now" title="Trending Products" subtitle="What everyone's adding to cart this week." />
          <div className="row g-4 mt-2">
            {trending.map((p, i) => (
              <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container-xl">
          <SectionHeading eyebrow="Fan Favourites" title="Best Sellers" subtitle="Proven pieces our customers reorder again and again." />
          <div className="row g-4 mt-2">
            {bestSellers.map((p, i) => (
              <div className="col-6 col-md-3" key={p.id}>
                <ProductCard product={p} index={i} onQuickView={setQuickViewProduct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="section py-4">
        <div className="container-xl">
          <p className="text-center text-muted-lux eyebrow-center mb-4">Trusted by leading names in fashion</p>
          <div className="brand-marquee">
            <div className="brand-marquee-track">
              {brandLogos.concat(brandLogos).map((b, i) => (
                <span key={i} className="brand-logo font-display">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StitchDivider />

      {/* Why Choose Us */}
      <section className="section">
        <div className="container-xl">
          <SectionHeading eyebrow="Why e-Mart" title="Why Choose Us" subtitle="Details that matter, built into every order." />
          <div className="row g-4 mt-2">
            {whyUs.map((w, i) => (
              <div className="col-6 col-md-4 col-lg-2" key={w.title}>
                <motion.div
                  className="why-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <w.icon size={26} color="var(--c-gold)" />
                  <h6>{w.title}</h6>
                  <p>{w.text}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container-xl">
          <SectionHeading eyebrow="Testimonials" title="Customer Reviews" subtitle="Real feedback from real wardrobes." />
          <div className="row g-4 mt-2">
            {reviews.map((r, i) => (
              <div className="col-md-4" key={r.id}>
                <ReviewCard review={r} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="section">
        <div className="container-xl">
          <SectionHeading eyebrow="@emartbysufyan" title="Follow the Look" subtitle="Style notes from our community." />
          <div className="insta-grid mt-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <a href="#" key={i} className="insta-tile">
                <img src={`https://picsum.photos/seed/emart-insta-${i}/400/400`} alt="" loading="lazy" />
                <span className="insta-overlay"><Camera size={20} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />

      {/* Blog */}
      <section className="section">
        <div className="container-xl">
          <SectionHeading eyebrow="The Journal" title="From the Blog" subtitle="Style notes, trend reports, and stories from the atelier." />
          <div className="row g-4 mt-2">
            {blogPosts.map((post, i) => (
              <div className="col-md-4" key={post.id}>
                <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                  <Link to={`/blog/${post.id}`} className="blog-card card-surface">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <div className="blog-card-body">
                      <span className="eyebrow">{post.category}</span>
                      <h5 className="font-display mt-2">{post.title}</h5>
                      <p className="text-muted-lux">{post.excerpt}</p>
                      <span className="text-muted-lux" style={{ fontSize: "0.8rem" }}>{post.date}</span>
                    </div>
                  </Link>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: "var(--surface)" }}>
        <div className="container-xl" style={{ maxWidth: 820 }}>
          <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" subtitle="Everything you need to know before you order." />
          <div className="faq-list mt-4">
            {faqs.map((f, i) => (
              <div className="faq-item" key={i}>
                <button className="faq-question" onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>
                  {f.q}
                  <motion.span animate={{ rotate: faqOpen === i ? 45 : 0 }} className="faq-plus">+</motion.span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: faqOpen === i ? "auto" : 0, opacity: faqOpen === i ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ overflow: "hidden" }}
                >
                  <p className="faq-answer">{f.a}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="section">
        <div className="container-xl">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <SectionHeading eyebrow="Get in Touch" title="Visit or Reach Out" subtitle="Our styling team is happy to help you find the right fit." align="start" />
              <ul className="contact-list mt-3">
                <li><strong>Address:</strong> 123 Tailor Lane, Karachi, Pakistan</li>
                <li><strong>Phone:</strong> +92 300 000 0000</li>
                <li><strong>Email:</strong> support@emartbysufyan.com</li>
                <li><strong>Hours:</strong> Mon–Sat, 10am–8pm</li>
              </ul>
              <Link to="/contact" className="btn-lux mt-3">Contact Us <ArrowRight size={15} /></Link>
            </div>
            <div className="col-lg-6">
              <div className="contact-map-placeholder">
                <img src="https://picsum.photos/seed/emart-map/700/420" alt="Store location map" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <motion.div
      className={`section-heading text-${align === "center" ? "center" : "start"}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-display">{title}</h2>
      {subtitle && <p className="text-muted-lux">{subtitle}</p>}
    </motion.div>
  );
}
