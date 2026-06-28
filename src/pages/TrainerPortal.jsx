import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./TrainerPortal.css";

const TRAINERS = [
  {
    id: "t1",
    name: "Rohit Patil",
    specialty: "Strength",
    experience: "5 Years",
    phone: "+91 98765 43210",
    fee: "₹1500 / month",
    package: "Personal Training (12 Sessions)",
    certifications: ["ACE CPT", "Strength & Conditioning"],
    candidates: 18,
    bio: "Focus on muscle gain, progressive overload, and safe lifting form.",
  },
  {
    id: "t2",
    name: "Neha Kulkarni",
    specialty: "Zumba",
    experience: "4 Years",
    phone: "+91 97654 32109",
    fee: "₹1200 / month",
    package: "Zumba + Tone (10 Sessions)",
    certifications: ["Zumba Licensed Instructor", "Group Fitness"],
    candidates: 24,
    bio: "High-energy dance workouts for fat loss and cardio endurance.",
  },
  {
    id: "t3",
    name: "Sameer Shaikh",
    specialty: "Sports",
    experience: "6 Years",
    phone: "+91 99887 66554",
    fee: "₹1800 / month",
    package: "Sports Conditioning (12 Sessions)",
    certifications: ["Sports Conditioning", "Injury Prevention"],
    candidates: 15,
    bio: "Agility, speed, endurance for football/badminton/athletics.",
  },
  {
    id: "t4",
    name: "Aditi Desai",
    specialty: "Cardio",
    experience: "3 Years",
    phone: "+91 91234 56780",
    fee: "₹1000 / month",
    package: "Weight Loss Program (8 Sessions)",
    certifications: ["HIIT Coach", "Nutrition Basics"],
    candidates: 20,
    bio: "HIIT + steady state cardio for weight loss and stamina.",
  },
];

const SPECIALTIES = ["All", "Strength", "Cardio", "Zumba", "Sports"];

export default function TrainerPortal() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [spec, setSpec] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRAINERS
      .filter((t) => (spec === "All" ? true : t.specialty === spec))
      .filter((t) => {
        if (!q) return true;
        return (
          t.name.toLowerCase().includes(q) ||
          t.specialty.toLowerCase().includes(q) ||
          t.package.toLowerCase().includes(q)
        );
      });
  }, [query, spec]);

  return (
    <div className="tp-page">
      <Navbar />

      <div className="tp-wrap">
        {/* Top bar */}
        <div className="tp-topbar">
          <button className="tp-btn ghost" onClick={() => navigate(-1)}>← Back</button>
          <div className="tp-topbar-right">
            <button className="tp-btn ghost" onClick={() => navigate("/dashboard")}>Go Dashboard</button>
            <button className="tp-btn cta" onClick={() => navigate("/diet")}>
              Diet Plan Module
            </button>
          </div>
        </div>

        {/* Header */}
        <section className="tp-hero">
          <div>
            <p className="tp-badge">💪 Trainer Portal</p>
            <h1 className="tp-title">
              Find the right <span>Trainer</span> for your goal
            </h1>
            <p className="tp-sub">
              Trainers are mapped by workout type (Strength, Cardio, Zumba, Sports). View fees, experience,
              certifications, and how many candidates are under each trainer.
            </p>

            <div className="tp-stats">
              <div className="tp-stat">
                <div className="num">{TRAINERS.length}</div>
                <div className="label">Total Trainers</div>
              </div>
              <div className="tp-stat">
                <div className="num">
                  {TRAINERS.reduce((s, t) => s + t.candidates, 0)}
                </div>
                <div className="label">Total Candidates</div>
              </div>
              <div className="tp-stat">
                <div className="num">4.8★</div>
                <div className="label">Avg Rating</div>
              </div>
            </div>
          </div>

          <div className="tp-infoCard">
            <h3>How this will become CRUD later</h3>
            <ul>
              <li>✅ Admin adds/updates trainer info (name, fees, experience, certificates)</li>
              <li>✅ Assign members under trainer (count shows automatically)</li>
              <li>✅ Store in MongoDB and fetch in React via API</li>
            </ul>
            <p className="tp-note">
              For now, showing demo data so your resume + UI looks complete.
            </p>
          </div>
        </section>

        {/* Controls */}
        <section className="tp-controls">
          <div className="tp-filters">
            {SPECIALTIES.map((s) => (
              <button
                key={s}
                className={`chip ${spec === s ? "chip-active" : ""}`}
                onClick={() => setSpec(s)}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="tp-search">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by trainer / specialty / package..."
            />
            <button className="tp-btn ghost" onClick={() => { setQuery(""); setSpec("All"); }}>
              Clear
            </button>
          </div>
        </section>

        {/* Trainer Cards */}
        <section className="tp-grid">
          {filtered.map((t) => (
            <div key={t.id} className="tp-card" onClick={() => setSelected(t)} role="button" tabIndex={0}>
              <div className="tp-cardTop">
                <span className="pill">{t.specialty}</span>
                <span className="count">{t.candidates} candidates</span>
              </div>

              <h3 className="tp-name">{t.name}</h3>

              <div className="tp-meta">
                <div><b>Experience:</b> {t.experience}</div>
                <div><b>Phone:</b> {t.phone}</div>
                <div><b>Fees:</b> {t.fee}</div>
              </div>

              <div className="tp-package">
                <b>Package:</b> {t.package}
              </div>

              <div className="tp-tags">
                {t.certifications.slice(0, 2).map((c) => (
                  <span key={c} className="tag">{c}</span>
                ))}
              </div>

              <div className="tp-hint">Click for full details →</div>
            </div>
          ))}
        </section>

        {/* Modal */}
        {selected && (
          <div className="tp-overlay" onClick={() => setSelected(null)}>
            <div className="tp-modal" onClick={(e) => e.stopPropagation()}>
              <div className="tp-modalHead">
                <div>
                  <div className="modal-pill">{selected.specialty}</div>
                  <h2 className="modal-title">{selected.name}</h2>
                  <p className="modal-sub">{selected.bio}</p>
                </div>
                <button className="tp-close" onClick={() => setSelected(null)}>✕</button>
              </div>

              <div className="tp-modalGrid">
                <div className="box">
                  <h4>Trainer Details</h4>
                  <p><b>Experience:</b> {selected.experience}</p>
                  <p><b>Phone:</b> {selected.phone}</p>
                  <p><b>Fees:</b> {selected.fee}</p>
                  <p><b>Candidates under trainer:</b> {selected.candidates}</p>
                </div>

                <div className="box">
                  <h4>Personal Training Package</h4>
                  <p>{selected.package}</p>
                  <h4 style={{ marginTop: 12 }}>Certifications</h4>
                  <ul>
                    {selected.certifications.map((c) => <li key={c}>✅ {c}</li>)}
                  </ul>
                </div>
              </div>

              <div className="tp-modalActions">
                <button className="tp-btn cta" onClick={() => alert("Future: Book a slot + store in DB")}>
                  Book Personal Training
                </button>
                <button className="tp-btn ghost" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Suggestion box */}
        <section className="tp-final">
          <div className="finalBox">
            <h2>Extra suggestion (Interview Booster)</h2>
            <p>
              Add “Trainer Assignment” feature: When member joins a plan, admin assigns trainer.
              Then your system shows <b>trainer-wise members list</b> + attendance + progress.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}