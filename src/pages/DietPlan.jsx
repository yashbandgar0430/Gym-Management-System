import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./DietPlan.css";

const GOALS = ["Weight Loss", "Muscle Gain", "Endurance"];

const DIETS = [
  {
    goal: "Weight Loss",
    title: "Fat Loss Plan (Indian)",
    calories: "1500-1700 kcal/day",
    meals: [
      "Breakfast: Oats + banana / poha + sprouts",
      "Lunch: 2 roti + dal + salad + curd",
      "Snack: Fruit + buttermilk",
      "Dinner: Paneer/soya + veggies + soup",
    ],
    tips: ["Avoid sugar drinks", "10k steps daily", "Protein in every meal"],
  },
  {
    goal: "Muscle Gain",
    title: "Lean Bulk Plan",
    calories: "2200-2600 kcal/day",
    meals: [
      "Breakfast: Eggs/paneer + oats + dry fruits",
      "Lunch: Rice/roti + dal + chicken/paneer + salad",
      "Snack: Peanut butter sandwich + milk",
      "Dinner: Protein + veggies + complex carbs",
    ],
    tips: ["Strength training 4-5 days", "Creatine (optional)", "Sleep 7-8 hours"],
  },
  {
    goal: "Endurance",
    title: "Cardio & Sports Fuel Plan",
    calories: "1900-2300 kcal/day",
    meals: [
      "Breakfast: Upma/poha + curd + fruit",
      "Lunch: Roti + dal + veggies + salad",
      "Snack: Banana + nuts + coconut water",
      "Dinner: Light protein + soup + veggies",
    ],
    tips: ["Hydration priority", "Electrolytes", "Carbs pre-workout"],
  },
];

export default function DietPlan() {
  const navigate = useNavigate();
  const [goal, setGoal] = useState("Weight Loss");

  const current = useMemo(() => DIETS.find((d) => d.goal === goal), [goal]);

  return (
    <div className="diet-page">
      <Navbar />
      <div className="diet-wrap">
        <div className="diet-topbar">
          <button className="btn ghost" onClick={() => navigate(-1)}>← Back</button>
          <button className="btn ghost" onClick={() => navigate("/trainer")}>Trainer Portal</button>
        </div>

        <p className="badge">🥗 Diet Plan Module (Interview Booster)</p>
        <h1 className="title">Goal-based <span>Diet Plans</span></h1>
        <p className="sub">
          Choose your goal. This module can later be connected with trainer recommendations and member profile.
        </p>

        <div className="goalTabs">
          {GOALS.map((g) => (
            <button key={g} className={`tab ${goal === g ? "active" : ""}`} onClick={() => setGoal(g)}>
              {g}
            </button>
          ))}
        </div>

        <div className="dietCard">
          <div className="dietHead">
            <h2>{current?.title}</h2>
            <div className="cal">{current?.calories}</div>
          </div>

          <div className="cols">
            <div className="col">
              <h3>Meals</h3>
              <ul>
                {current?.meals.map((m) => <li key={m}>✅ {m}</li>)}
              </ul>
            </div>

            <div className="col">
              <h3>Tips</h3>
              <ul>
                {current?.tips.map((t) => <li key={t}>🔥 {t}</li>)}
              </ul>
              <button className="btn cta" onClick={() => alert("Future: Save plan to member profile (MongoDB)")}>
                Save to Profile
              </button>
            </div>
          </div>
        </div>

        <div className="suggest">
          <h3>Next (best feature to add)</h3>
          <p>
            Add “BMI Calculator + Macro Calculator” and store in MongoDB. This makes your project very strong in interviews.
          </p>
        </div>
      </div>
    </div>
  );
}