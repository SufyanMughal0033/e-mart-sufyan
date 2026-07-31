import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import StitchDivider from "../components/StitchDivider";
import { SectionHeading } from "./Home";

export default function About() {
  return (
    <div>
      <Helmet><title>Our Story | e-Mart by Sufyan</title></Helmet>

      <section className="about-hero">
        <img src="https://picsum.photos/seed/emart-about-hero/1600/700" alt="Inside the e-Mart atelier" />
        <div className="about-hero-overlay">
          <motion.h1 className="font-display" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            Our Story
          </motion.h1>
        </div>
      </section>

      <section className="section">
        <div className="container-xl" style={{ maxWidth: 780 }}>
          <SectionHeading eyebrow="Since 2018" title="Fashion built on craft, not trend" />
          <p className="text-muted-lux mt-3">
            e-Mart by Sufyan started as a single tailoring counter with one promise: clothes should be made to last, not to be replaced next season. Today, that promise is unchanged — every piece we sell is chosen or made with the same attention we'd want for our own wardrobes.
          </p>
          <p className="text-muted-lux">
            We work with a small group of mills and workshops we trust, favouring natural fibres and finishes that improve with age. Our team of stylists tests every silhouette before it reaches the shop, and our customer care team is made up of people who actually wear what we sell.
          </p>
        </div>
      </section>

      <StitchDivider />

      <section className="section">
        <div className="container-xl">
          <div className="row g-4 text-center">
            {[
              { n: "2018", l: "Founded" },
              { n: "12k+", l: "Customers Served" },
              { n: "40+", l: "Countries Shipped" },
              { n: "98%", l: "Satisfaction Rate" },
            ].map((s) => (
              <div className="col-6 col-md-3" key={s.l}>
                <h2 className="font-display" style={{ fontSize: "2.4rem" }}>{s.n}</h2>
                <p className="text-muted-lux">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
