// Placeholder product data for e-Mart by Sufyan.
// Images use picsum.photos seeded placeholders — swap for real product photography later.

const img = (seed, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const categories = [
  { id: "men", name: "Men", image: img("emart-men", 700, 850), count: 128 },
  { id: "women", name: "Women", image: img("emart-women", 700, 850), count: 164 },
  { id: "kids", name: "Kids", image: img("emart-kids", 700, 850), count: 76 },
  { id: "accessories", name: "Accessories", image: img("emart-acc", 700, 850), count: 54 },
  { id: "shoes", name: "Shoes", image: img("emart-shoes", 700, 850), count: 91 },
  { id: "bags", name: "Ladies Bags", image: img("emart-bags", 700, 850), count: 43 },
];

const brands = ["Sufyan Atelier", "Noir & Co.", "Maison Rivage", "Aurelia", "Kessler Studio"];
const colors = ["Black", "Ivory", "Royal Blue", "Camel", "Charcoal", "Gold"];
const sizes = ["XS", "S", "M", "L", "XL"];

const names = [
  "Tailored Wool Overcoat", "Silk Blend Blouse", "Structured Blazer", "Pleated Midi Skirt",
  "Cashmere Crewneck Sweater", "Linen Shirt", "High-Rise Trousers", "Leather Biker Jacket",
  "Draped Evening Gown", "Slim Fit Chinos", "Quilted Puffer Jacket", "Ribbed Knit Dress",
  "Denim Trucker Jacket", "Satin Wrap Dress", "Merino Wool Turtleneck", "Relaxed Fit Blazer",
  "Kids Cotton Hoodie", "Kids Denim Overalls", "Leather Ankle Boots", "Suede Chelsea Boots",
  "Classic Chronograph Watch", "Structured Leather Tote", "Woven Leather Belt", "Cat-Eye Sunglasses",
  "Quilted Crossbody Bag", "Top-Handle Satchel", "Minimalist Card Holder", "Silk Pocket Square",
];

const tagPool = ["new", "trending", "sale", "bestseller"];
const catIds = ["men", "women", "kids", "accessories", "shoes", "bags"];

function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export const products = names.map((name, i) => {
  const id = i + 1;
  const category = i >= 16 && i < 18 ? "kids" : i >= 18 && i < 20 ? "shoes" : i >= 20 && i < 22 ? "accessories" : i >= 24 ? "bags" : catIds[i % 2];
  const price = Math.round((60 + seededRandom(i * 7) * 340) / 5) * 5;
  const hasDiscount = seededRandom(i * 13) > 0.55;
  const oldPrice = hasDiscount ? Math.round(price * (1.15 + seededRandom(i * 3) * 0.3) / 5) * 5 : null;
  const rating = Math.round((3.6 + seededRandom(i * 5) * 1.4) * 10) / 10;
  const tags = [];
  if (i % 5 === 0) tags.push("new");
  if (i % 4 === 0) tags.push("trending");
  if (hasDiscount) tags.push("sale");
  if (i % 6 === 0) tags.push("bestseller");

  return {
    id,
    name,
    brand: brands[i % brands.length],
    category,
    price,
    oldPrice,
    rating,
    reviewsCount: 8 + Math.floor(seededRandom(i * 11) * 240),
    stock: seededRandom(i * 17) > 0.12 ? Math.floor(4 + seededRandom(i) * 40) : 0,
    tags,
    colors: colors.slice(0, 2 + (i % 3)),
    sizes: category === "kids" ? ["2-3Y", "4-5Y", "6-7Y", "8-9Y"] : category === "shoes" ? ["38", "39", "40", "41", "42", "43"] : sizes,
    image: img(`emart-p-${id}-a`, 800, 1000),
    image2: img(`emart-p-${id}-b`, 800, 1000),
    description:
      "Cut from premium materials and finished by hand, this piece is designed to move seamlessly from studio to street — a considered addition to a modern wardrobe.",
    specs: {
      Material: ["100% Merino Wool", "Silk Blend", "Genuine Leather", "Organic Cotton"][i % 4],
      Fit: ["Regular Fit", "Slim Fit", "Relaxed Fit", "Tailored Fit"][i % 4],
      Care: "Dry clean only",
      Origin: "Designed in-house, ethically manufactured",
    },
  };
});

export const reviews = [
  { id: 1, name: "Amina R.", avatarSeed: "review-1", rating: 5, text: "The tailoring is impeccable — feels like a piece from a much pricier label. Shipping was fast too." },
  { id: 2, name: "Bilal K.", avatarSeed: "review-2", rating: 5, text: "Genuinely surprised by the quality. The wool coat is warm without being bulky, and the fit is spot on." },
  { id: 3, name: "Sara M.", avatarSeed: "review-3", rating: 4, text: "Beautiful packaging and the dress fit true to size. Wish there were more colour options." },
  { id: 4, name: "Hassan T.", avatarSeed: "review-4", rating: 5, text: "Ordered the leather jacket — the stitching detail is gorgeous. Will be back for more." },
  { id: 5, name: "Zara N.", avatarSeed: "review-5", rating: 5, text: "Customer support helped me exchange a size within a day. Rare to see this kind of service." },
  { id: 6, name: "Omar F.", avatarSeed: "review-6", rating: 4, text: "Great value for the craftsmanship. The Chelsea boots have already become a daily staple." },
];

export const brandLogos = ["Sufyan Atelier", "Noir & Co.", "Maison Rivage", "Aurelia", "Kessler Studio", "Verdure", "Lucien & Fils"];

export const blogPosts = [
  {
    id: 1,
    title: "The Case for a Tailored Wardrobe",
    excerpt: "Why investing in fewer, better-cut pieces changes the way you get dressed.",
    image: img("emart-blog-1", 800, 520),
    category: "Style Guide",
    date: "July 12, 2026",
  },
  {
    id: 2,
    title: "Autumn's Colour Story: Camel, Gold & Ink",
    excerpt: "A look at the palette anchoring this season's collections.",
    image: img("emart-blog-2", 800, 520),
    category: "Trends",
    date: "July 2, 2026",
  },
  {
    id: 3,
    title: "Inside the Atelier: How Our Coats Are Made",
    excerpt: "A quiet Saturday in the workshop where every seam is checked twice.",
    image: img("emart-blog-3", 800, 520),
    category: "Craft",
    date: "June 21, 2026",
  },
];

export const faqs = [
  { q: "What is your return policy?", a: "You can return unworn items with tags attached within 30 days of delivery for a full refund to your original payment method." },
  { q: "How long does shipping take?", a: "Standard shipping takes 3–5 business days. Express shipping (1–2 business days) is available at checkout for an additional fee." },
  { q: "Do you ship internationally?", a: "Yes, we ship to over 40 countries. Duties and taxes are calculated at checkout so there are no surprises on delivery." },
  { q: "How do I find my size?", a: "Each product page includes a detailed size guide. If you're between sizes, we generally recommend sizing up for outerwear and true-to-size for knitwear." },
  { q: "Can I track my order?", a: "Yes — once your order ships you'll receive a tracking link by email, and you can also track it any time from your account dashboard." },
];
