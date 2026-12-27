import React from "react";
import { Link } from "react-router-dom";
import "../styles/about.css";

const stats = [
  { label: "Products Listed", value: "500+" },
  { label: "Happy Customers", value: "10K+" },
  { label: "Categories", value: "20+" },
  { label: "Cities Served", value: "50+" },
];

const values = [
  {
    title: "Quality First",
    desc: "Every product on ShopTide is vetted for quality before it reaches our catalog.",
  },
  {
    title: "Fair Pricing",
    desc: "We work directly with sellers to cut out middlemen and pass the savings to you.",
  },
  {
    title: "Fast & Reliable",
    desc: "From checkout to delivery, we optimize every step so orders arrive on time.",
  },
  {
    title: "Customer Care",
    desc: "Real support from real people — we're here before, during, and after your purchase.",
  },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero-wrap">
        <div className="about-hero">
          <p className="about-eyebrow">Our Story</p>
          <h1 className="about-title">About ShopTide</h1>
          <p>
            We started ShopTide with a simple idea: online shopping should
            feel effortless, honest, and a little delightful. Today we
            connect thousands of shoppers with the products they love — at
            prices that make sense.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="about-stats">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="about-mission">
        <div>
          <h2>Our Mission</h2>
          <p>
            ShopTide exists to make discovering and buying great products as
            simple as possible. We built our platform on the MERN stack to
            keep things fast, secure, and reliable — so you can focus on
            shopping, not loading screens.
          </p>
          <p>
            Whether you're browsing featured picks or hunting for something
            specific, we're constantly improving the experience based on
            what our community tells us matters most.
          </p>
        </div>
        <div className="mission-card">
          <h3>Why "ShopTide"?</h3>
          <p>
            A tide brings something new to shore. We chose ShopTide for
            that feeling of discovering something you’ll use every day.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="about-values">
        <h2>What We Stand For</h2>
        <div className="values-grid">
          {values.map((v) => (
            <div className="value-card" key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="about-cta-wrap">
        <div className="about-cta">
          <h2>Ready to explore ShopTide?</h2>
          <p>Discover the best products at unbeatable prices.</p>
          <Link to="/shop" className="btn">
            Start Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
