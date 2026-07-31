import { Helmet } from "react-helmet-async";

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      { h: "Information We Collect", p: "We collect the information you provide directly to us, such as your name, email, shipping address, and payment details when you place an order or create an account." },
      { h: "How We Use Your Information", p: "We use your information to process orders, provide customer support, personalise your shopping experience, and send updates you've opted into." },
      { h: "Data Security", p: "All personal and payment data is encrypted in transit and at rest. We never sell your personal information to third parties." },
      { h: "Your Rights", p: "You may request access to, correction of, or deletion of your personal data at any time by contacting support@emartbysufyan.com." },
    ],
  },
  refund: {
    title: "Refund Policy",
    sections: [
      { h: "Eligibility", p: "Items may be returned within 30 days of delivery, provided they are unworn, unwashed, and have all original tags attached." },
      { h: "Refund Process", p: "Once we receive and inspect your return, a refund is issued to your original payment method within 5–7 business days." },
      { h: "Non-Returnable Items", p: "Final sale items, gift cards, and personal care accessories are not eligible for return." },
      { h: "Exchanges", p: "Need a different size or colour? Select 'exchange' when starting your return and we'll ship the replacement as soon as the original is received." },
    ],
  },
  shipping: {
    title: "Shipping Policy",
    sections: [
      { h: "Processing Time", p: "Orders are processed within 1–2 business days. You'll receive a confirmation email once your order ships." },
      { h: "Delivery Estimates", p: "Standard shipping takes 3–5 business days domestically. Express shipping (1–2 business days) is available at checkout." },
      { h: "International Shipping", p: "We ship to over 40 countries. Duties and taxes are calculated at checkout, so there are no surprise charges on delivery." },
      { h: "Tracking", p: "A tracking link is emailed as soon as your order ships, and is also available anytime from your account dashboard." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    sections: [
      { h: "Use of Site", p: "By using this website, you agree to browse and purchase products for personal, non-commercial use only." },
      { h: "Pricing & Availability", p: "Prices and product availability are subject to change without notice. We reserve the right to limit quantities on any order." },
      { h: "Intellectual Property", p: "All content on this site, including images, text, and logos, is the property of e-Mart by Sufyan and may not be reproduced without permission." },
      { h: "Limitation of Liability", p: "e-Mart by Sufyan is not liable for indirect or consequential damages arising from the use of this website or its products." },
    ],
  },
};

export default function PolicyPage({ slug }) {
  const data = CONTENT[slug];
  return (
    <div className="section" style={{ paddingTop: 32 }}>
      <Helmet><title>{data.title} | e-Mart by Sufyan</title></Helmet>
      <div className="container-xl policy-page">
        <h1 className="font-display" style={{ fontSize: "2rem" }}>{data.title}</h1>
        <p className="text-muted-lux">Last updated: July 2026</p>
        {data.sections.map((s) => (
          <div key={s.h}>
            <h2 className="font-display">{s.h}</h2>
            <p>{s.p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
