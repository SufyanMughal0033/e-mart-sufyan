import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts } from "../data/products";

export default function BlogDetails() {
  const { id } = useParams();
  const post = blogPosts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="container-xl section text-center">
        <h2 className="font-display">Article not found</h2>
        <Link to="/blog" className="btn-lux mt-3">Back to Journal</Link>
      </div>
    );
  }

  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet>
        <title>{post.title} | e-Mart by Sufyan Journal</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>
      <div className="container-xl policy-page">
        <span className="eyebrow">{post.category}</span>
        <h1 className="font-display mt-2" style={{ fontSize: "2.2rem" }}>{post.title}</h1>
        <p className="text-muted-lux">{post.date}</p>
        <img src={post.image} alt={post.title} style={{ width: "100%", borderRadius: "var(--radius-lg)", margin: "20px 0" }} />
        <p>{post.excerpt}</p>
        <p>
          Fashion, at its best, is a set of small decisions repeated with care — a seam finished properly, a fabric chosen for how it ages rather than how it photographs, a colour picked to earn its place in a wardrobe rather than a single season. This piece looks at how those decisions come together across our current collection.
        </p>
        <p>
          Whether you're rebuilding a capital wardrobe piece by piece or adding a single considered item, the goal is the same: fewer, better things that you'll actually reach for. That's the philosophy behind everything on our shelves this season.
        </p>
        <Link to="/blog" className="btn-lux-outline mt-3">Back to Journal</Link>
      </div>
    </div>
  );
}
