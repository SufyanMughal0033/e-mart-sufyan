import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { blogPosts } from "../data/products";

export default function Blog() {
  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>Journal | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl">
        <span className="eyebrow">The Journal</span>
        <h1 className="font-display mb-4 mt-2" style={{ fontSize: "2rem" }}>Style Notes & Stories</h1>
        <div className="row g-4">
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
    </div>
  );
}
