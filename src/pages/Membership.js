import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; // change path if your Navbar is in different folder
import "./Membership.css";

const plansData = [
  {
    id: "basic",
    name: "Basic",
    price: "₹799",
    period: "/month",
    tag: "Starter",
    features: ["Gym Access", "1 Fitness Assessment", "Locker Facility", "Basic Support"],
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹1299",
    period: "/month",
    tag: "Most Popular",
    features: ["All Basic Features", "Personal Diet Plan", "2 PT Sessions", "Priority Support"],
    highlight: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: "₹1999",
    period: "/month",
    tag: "Premium",
    features: ["All Pro Features", "Unlimited PT Sessions", "Weekly Progress Report", "Steam + Spa"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Can I cancel my membership anytime?",
    a: "Yes. You can cancel anytime from your profile. Your plan stays active till the end of the billing period.",
  },
  {
    q: "Do you provide a free trial?",
    a: "We provide 1 free day trial for first-time users. You can book it using the ‘Become a Member’ button.",
  },
  {
    q: "How do I upgrade my plan?",
    a: "Go to Profile → Membership → Upgrade. Your new plan activates instantly.",
  },
  {
    q: "Is personal training included?",
    a: "Personal training sessions are included in Pro and Elite plans.",
  },
];

export default function Membership() {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("pro");

  const selected = useMemo(
    () => plansData.find((p) => p.id === selectedPlan),
    [selectedPlan]
  );

  const handleJoin = () => {
    // later you can connect it to payment / membership form
    alert(`Selected Plan: ${selected?.name}`);
    // navigate("/register"); // if you want direct redirect
  };

  return (
    <div className="membership-page">
      <Navbar />

      {/* spacing because navbar fixed */}
      <div className="membership-wrap">
        {/* Top bar */}
        <div className="topbar">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>

          <button className="dash-btn" onClick={() => navigate("/dashboard")}>
            Go Dashboard
          </button>
        </div>

        {/* Hero */}
        <section className="hero">
          <div className="hero-left">
            <p className="badge">🔥 Membership Plans</p>
            <h1 className="title">
              Choose a plan that matches your <span>Fitness Goal</span>
            </h1>
            <p className="sub">
              Track progress, get training support, and stay consistent. Pick a plan and start today.
            </p>

            <div className="hero-actions">
              <button className="cta" onClick={handleJoin}>
                Become a Member
              </button>
              <button className="ghost" onClick={() => document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" })}>
                View FAQ
              </button>
            </div>

            <div className="stats">
              <div className="stat">
                <div className="stat-num">500+</div>
                <div className="stat-label">Active Members</div>
              </div>
              <div className="stat">
                <div className="stat-num">20+</div>
                <div className="stat-label">Expert Trainers</div>
              </div>
              <div className="stat">
                <div className="stat-num">4.8★</div>
                <div className="stat-label">Avg Rating</div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="glass-card">
              <h3>Quick Select</h3>
              <p className="muted">Select a plan to see benefits.</p>

              <div className="pill-group">
                {plansData.map((p) => (
                  <button
                    key={p.id}
                    className={`pill ${selectedPlan === p.id ? "pill-active" : ""}`}
                    onClick={() => setSelectedPlan(p.id)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <div className="selected">
                <div className="selected-title">{selected?.name} Plan</div>
                <div className="selected-price">
                  {selected?.price} <span>{selected?.period}</span>
                </div>
                <ul className="selected-list">
                  {selected?.features?.slice(0, 3).map((f) => (
                    <li key={f}>✅ {f}</li>
                  ))}
                </ul>

                <button className="cta full" onClick={handleJoin}>
                  Continue with {selected?.name}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="pricing">
          <h2 className="section-title">Pricing</h2>
          <p className="section-sub">Transparent plans. No hidden charges.</p>

          <div className="grid">
            {plansData.map((p) => (
              <div
                key={p.id}
                className={`plan ${p.highlight ? "plan-highlight" : ""} ${selectedPlan === p.id ? "plan-selected" : ""}`}
                onClick={() => setSelectedPlan(p.id)}
                role="button"
                tabIndex={0}
              >
                <div className="plan-top">
                  <span className="tag">{p.tag}</span>
                  <h3>{p.name}</h3>
                  <div className="price">
                    {p.price} <span>{p.period}</span>
                  </div>
                </div>

                <ul className="features">
                  {p.features.map((f) => (
                    <li key={f}>✔ {f}</li>
                  ))}
                </ul>

                <button className="cta full" onClick={handleJoin}>
                  Choose {p.name}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison */}
        <section className="compare">
          <h2 className="section-title">Compare Plans</h2>
          <div className="table">
            <div className="row head">
              <div>Feature</div>
              <div>Basic</div>
              <div>Pro</div>
              <div>Elite</div>
            </div>

            {[
              ["Gym Access", "✓", "✓", "✓"],
              ["Diet Plan", "—", "✓", "✓"],
              ["PT Sessions", "—", "2/month", "Unlimited"],
              ["Progress Report", "—", "Monthly", "Weekly"],
              ["Steam + Spa", "—", "—", "✓"],
            ].map((r) => (
              <div className="row" key={r[0]}>
                <div className="feature">{r[0]}</div>
                <div>{r[1]}</div>
                <div>{r[2]}</div>
                <div>{r[3]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq">
          <h2 className="section-title">FAQ</h2>
          <p className="section-sub">Quick answers before you join.</p>

          <div className="faq-list">
            {faqs.map((item, idx) => {
              const open = activeFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${open ? "open" : ""}`}>
                  <button
                    className="faq-q"
                    onClick={() => setActiveFaq(open ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className={`chev ${open ? "rot" : ""}`}>▾</span>
                  </button>

                  <div className="faq-a">
                    <p>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="final">
          <div className="final-box">
            <h2>Ready to start your transformation?</h2>
            <p>Join today and get your first fitness assessment free.</p>
            <button className="cta" onClick={handleJoin}>
              Join Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}