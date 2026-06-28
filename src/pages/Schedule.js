import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; // change path if needed
import "./Schedule.css";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const WORKOUTS = [
  // MONDAY
  {
    day: "Monday",
    time: "06:30 AM - 07:15 AM",
    title: "Cardio + Core Burn",
    type: "Cardio",
    level: "Beginner",
    coach: "Coach Aditi",
    duration: "45 min",
    calories: "300-450",
    plan: ["Treadmill intervals", "Mountain climbers", "Plank series", "Stretching"],
  },
  {
    day: "Monday",
    time: "07:30 PM - 08:30 PM",
    title: "Strength: Chest + Triceps",
    type: "Strength",
    level: "Intermediate",
    coach: "Coach Rohit",
    duration: "60 min",
    calories: "250-400",
    plan: ["Bench press", "Incline dumbbell press", "Triceps dips", "Cable pushdowns"],
  },

  // TUESDAY
  {
    day: "Tuesday",
    time: "06:30 AM - 07:20 AM",
    title: "Zumba Dance Fitness",
    type: "Zumba",
    level: "All Levels",
    coach: "Coach Neha",
    duration: "50 min",
    calories: "400-600",
    plan: ["Warmup", "Dance combos", "HIIT bursts", "Cooldown"],
  },
  {
    day: "Tuesday",
    time: "07:30 PM - 08:30 PM",
    title: "Back + Biceps (Pull Day)",
    type: "Strength",
    level: "Intermediate",
    coach: "Coach Rohit",
    duration: "60 min",
    calories: "250-400",
    plan: ["Lat pulldown", "Rows", "Face pulls", "Biceps curls"],
  },

  // WEDNESDAY
  {
    day: "Wednesday",
    time: "06:30 AM - 07:15 AM",
    title: "Sports Conditioning (Agility)",
    type: "Sports",
    level: "All Levels",
    coach: "Coach Sameer",
    duration: "45 min",
    calories: "350-550",
    plan: ["Ladder drills", "Cone sprints", "Footwork", "Mobility"],
  },
  {
    day: "Wednesday",
    time: "07:30 PM - 08:30 PM",
    title: "Leg Day: Quads + Glutes",
    type: "Strength",
    level: "Intermediate",
    coach: "Coach Aditi",
    duration: "60 min",
    calories: "300-500",
    plan: ["Squats", "Leg press", "Lunges", "Hip thrust"],
  },

  // THURSDAY
  {
    day: "Thursday",
    time: "06:30 AM - 07:10 AM",
    title: "HIIT Cardio (Fat Burn)",
    type: "Cardio",
    level: "Intermediate",
    coach: "Coach Neha",
    duration: "40 min",
    calories: "350-600",
    plan: ["Burpees", "Jump rope", "Sprints", "Cooldown stretch"],
  },
  {
    day: "Thursday",
    time: "07:30 PM - 08:30 PM",
    title: "Shoulders + Abs",
    type: "Strength",
    level: "Beginner",
    coach: "Coach Sameer",
    duration: "60 min",
    calories: "220-380",
    plan: ["Overhead press", "Lateral raises", "Hanging leg raises", "Plank"],
  },

  // FRIDAY
  {
    day: "Friday",
    time: "06:30 AM - 07:20 AM",
    title: "Zumba + Tone",
    type: "Zumba",
    level: "All Levels",
    coach: "Coach Neha",
    duration: "50 min",
    calories: "400-650",
    plan: ["Dance", "Light dumbbells", "Core finisher", "Stretch"],
  },
  {
    day: "Friday",
    time: "07:30 PM - 08:30 PM",
    title: "Full Body Strength Circuit",
    type: "Strength",
    level: "All Levels",
    coach: "Coach Rohit",
    duration: "60 min",
    calories: "300-550",
    plan: ["Squat + press", "Rows", "Push-ups", "Kettlebell swings"],
  },

  // SATURDAY
  {
    day: "Saturday",
    time: "08:00 AM - 09:00 AM",
    title: "Sports Day: Football / Badminton Conditioning",
    type: "Sports",
    level: "All Levels",
    coach: "Coach Sameer",
    duration: "60 min",
    calories: "400-700",
    plan: ["Warmup", "Agility", "Sport drills", "Cooldown"],
  },
  {
    day: "Saturday",
    time: "06:30 PM - 07:15 PM",
    title: "Mobility + Recovery (Stretch & Foam Roll)",
    type: "Mobility",
    level: "All Levels",
    coach: "Coach Aditi",
    duration: "45 min",
    calories: "120-200",
    plan: ["Dynamic stretch", "Hip mobility", "Foam rolling", "Breathing"],
  },
];

const FILTERS = ["All", "Strength", "Cardio", "Zumba", "Sports", "Mobility"];

export default function Schedule() {
  const navigate = useNavigate();

  const [day, setDay] = useState("Monday");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const todayName = useMemo(() => {
    const d = new Date().getDay(); // 0 Sun ... 6 Sat
    const map = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return map[d];
  }, []);

  const list = useMemo(() => {
    return WORKOUTS.filter((w) => w.day === day)
      .filter((w) => (filter === "All" ? true : w.type === filter))
      .filter((w) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
          w.title.toLowerCase().includes(q) ||
          w.type.toLowerCase().includes(q) ||
          w.coach.toLowerCase().includes(q)
        );
      });
  }, [day, filter, query]);

  return (
    <div className="schedule-page">
      <Navbar />

      <div className="schedule-wrap">
        {/* Topbar */}
        <div className="topbar">
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
          <div className="topbar-right">
            <button className="dash-btn" onClick={() => navigate("/dashboard")}>Go Dashboard</button>
          </div>
        </div>

        {/* Header */}
        <section className="sched-hero">
          <div>
            <p className="badge">📅 Weekly Schedule</p>
            <h1 className="title">
              Plan your week, stay <span>consistent</span>
            </h1>
            <p className="sub">
              Monday to Saturday workouts for members: Strength, Cardio, Zumba, Sports conditioning, and Recovery.
            </p>

            <div className="tips">
              <div className="tip"><span>✅</span> Warmup 5–8 min before workout</div>
              <div className="tip"><span>💧</span> Hydrate: 2–3L water/day</div>
              <div className="tip"><span>🛌</span> Sleep: 7–8 hours for recovery</div>
            </div>
          </div>

          <div className="mini-card">
            <div className="mini-title">Today</div>
            <div className="mini-day">{todayName}</div>
            <div className="mini-note">
              Select a day tab to view workouts. Click any card for full details.
            </div>
          </div>
        </section>

        {/* Controls */}
        <section className="controls">
          <div className="day-tabs">
            {DAYS.map((d) => (
              <button
                key={d}
                className={`tab ${day === d ? "tab-active" : ""} ${todayName === d ? "tab-today" : ""}`}
                onClick={() => setDay(d)}
              >
                {d.slice(0, 3)}
              </button>
            ))}
          </div>

          <div className="filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`chip ${filter === f ? "chip-active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="search">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search workout / coach / type..."
            />
            <button className="ghost" onClick={() => { setQuery(""); setFilter("All"); }}>
              Clear
            </button>
          </div>
        </section>

        {/* Schedule cards */}
        <section className="cards">
          {list.length === 0 ? (
            <div className="empty">
              <h3>No workouts found</h3>
              <p>Try changing filter or search keyword.</p>
            </div>
          ) : (
            <div className="grid">
              {list.map((w) => (
                <div
                  key={w.day + w.time + w.title}
                  className={`workout-card type-${w.type.toLowerCase()}`}
                  onClick={() => setSelected(w)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="card-top">
                    <span className="pill">{w.type}</span>
                    <span className="time">{w.time}</span>
                  </div>

                  <h3 className="w-title">{w.title}</h3>

                  <div className="meta">
                    <div><b>Level:</b> {w.level}</div>
                    <div><b>Coach:</b> {w.coach}</div>
                    <div><b>Duration:</b> {w.duration}</div>
                    <div><b>Calories:</b> {w.calories}</div>
                  </div>

                  <div className="hint">Click for details →</div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Modal */}
        {selected && (
          <div className="modal-overlay" onClick={() => setSelected(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <div>
                  <div className="modal-type">{selected.type}</div>
                  <h2 className="modal-title">{selected.title}</h2>
                  <p className="modal-sub">{selected.day} • {selected.time}</p>
                </div>

                <button className="close" onClick={() => setSelected(null)}>✕</button>
              </div>

              <div className="modal-grid">
                <div className="modal-box">
                  <h4>Details</h4>
                  <p><b>Level:</b> {selected.level}</p>
                  <p><b>Coach:</b> {selected.coach}</p>
                  <p><b>Duration:</b> {selected.duration}</p>
                  <p><b>Calories:</b> {selected.calories}</p>
                </div>

                <div className="modal-box">
                  <h4>Workout Plan</h4>
                  <ul>
                    {selected.plan.map((p) => <li key={p}>✅ {p}</li>)}
                  </ul>
                </div>
              </div>

              <div className="modal-actions">
                <button className="cta" onClick={() => alert("Saved to your plan (future: store in DB)")}>
                  Save to My Plan
                </button>
                <button className="ghost" onClick={() => setSelected(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer suggestion */}
        <section className="final">
          <div className="final-box">
            <h2>Suggestion: Add “Attendance” feature</h2>
            <p>
              On each workout card, you can add “Mark Present” button and store attendance in MongoDB.
              This makes your project more professional for interview.
            </p>
            <button className="cta" onClick={() => alert("Next step: build attendance + MongoDB model")}>
              Add Attendance (Next)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}