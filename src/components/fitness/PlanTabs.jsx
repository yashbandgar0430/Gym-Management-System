import React, { useState } from "react";

const PlanTabs = ({ result }) => {
  const [activeTab, setActiveTab] = useState("diet");

  const renderContent = () => {
    if (!result) {
      return (
        <p className="fitness-placeholder-text">
          Tab content will appear here after BMI analysis.
        </p>
      );
    }

    if (activeTab === "diet") {
      return (
        <div>
          <h3>Diet Plan</h3>
          <ul className="fitness-tab-list">
            <li>Eat balanced meals according to your body goal.</li>
            <li>Increase protein intake.</li>
            <li>Drink enough water daily.</li>
            <li>Avoid too much junk food and sugary drinks.</li>
          </ul>
        </div>
      );
    }

    if (activeTab === "workout") {
      return (
        <div>
          <h3>Workout Plan</h3>
          <ul className="fitness-tab-list">
            <li>Do 30 to 45 minutes of workout regularly.</li>
            <li>Include cardio and strength exercises.</li>
            <li>Warm up before and stretch after exercise.</li>
            <li>Stay consistent with your routine.</li>
          </ul>
        </div>
      );
    }

    return (
      <div>
        <h3>Tips</h3>
        <ul className="fitness-tab-list">
          <li>Sleep at least 7 to 8 hours.</li>
          <li>Track progress every week.</li>
          <li>Follow your plan with patience.</li>
          <li>Take guidance from trainer if needed.</li>
        </ul>
      </div>
    );
  };

  return (
    <div className="fitness-card">
      <div className="fitness-tabs">
        <button
          className={activeTab === "diet" ? "fitness-tab active" : "fitness-tab"}
          onClick={() => setActiveTab("diet")}
          type="button"
        >
          Diet
        </button>

        <button
          className={
            activeTab === "workout" ? "fitness-tab active" : "fitness-tab"
          }
          onClick={() => setActiveTab("workout")}
          type="button"
        >
          Workout
        </button>

        <button
          className={activeTab === "tips" ? "fitness-tab active" : "fitness-tab"}
          onClick={() => setActiveTab("tips")}
          type="button"
        >
          Tips
        </button>
      </div>

      <div className="fitness-tab-content">{renderContent()}</div>
    </div>
  );
};

export default PlanTabs;