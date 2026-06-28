import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/fitnessPlanner.css";

const WeightGainPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const userData = location.state?.formData;
    const result = location.state?.result;

    if(!userData || !result) {
    return (
        <div className="fitness-planner-page gain-bg">
            <div className="fitness-plan-card">
                <h1 className="fitness-plan-heading">Weight Gain Plan</h1>
                <p className="fitness-plan-intro">
                    No fitness data found. please go back and analyze your body first.
                </p>

                <button
                className="fitness-back-btn"
                onClick={() => navigate("/dashboard/fitness-planner")}
                >
                    Back to Fitness Planner
                </button>
                </div>
                </div>
    );
}
return (
 <div className="fitness-plan-page gain-bg">
      <div className="fitness-plan-card">
        <h1 className="fitness-plan-heading">Weight Gain Plan</h1>

        <p className="fitness-plan-intro">
          Hello <strong>{userData.name}</strong>, this page is for your healthy
          weight gain journey.
        </p>

        <div className="fitness-plan-info-grid">
          <div className="fitness-mini-card">
            <h3>BMI</h3>
            <p>{result.bmi}</p>
          </div>

          <div className="fitness-mini-card">
            <h3>Status</h3>
            <p>{result.bodyStatus}</p>
          </div>

          <div className="fitness-mini-card">
            <h3>Goal</h3>
            <p>Weight Gain</p>
          </div>
        </div>

        <div className="fitness-plan-section">
          <h2>Diet Suggestions</h2>
          <ul className="fitness-plan-list">
            <li>Eat 5 to 6 meals a day.</li>
            <li>Include milk, banana, paneer, rice, potatoes.</li>
            <li>Take enough protein every day.</li>
          </ul>
        </div>

        <div className="fitness-plan-section">
          <h2>Workout Suggestions</h2>
          <ul className="fitness-plan-list">
            <li>Focus on strength training.</li>
            <li>Do push-ups, squats, dumbbell press.</li>
            <li>Take proper rest and sleep.</li>
          </ul>
        </div>

        <button
          className="fitness-back-btn"
          onClick={() => navigate("/dashboard/fitness-planner")}
        >
          Back to Fitness Planner
        </button>
      </div>
    </div>
  );
};

               
export default WeightGainPage;