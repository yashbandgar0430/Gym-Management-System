import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/fitnessPlanner.css";

const MaintainPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    const userData = location.state?.formData;
    const result = location.state?.result;

      if (!userData || !result) {
    return (
      <div className="fitness-plan-page maintain-bg">
        <div className="fitness-plan-card">
          <h1 className="fitness-plan-heading">Maintain Fitness Plan</h1>
          <p className="fitness-plan-intro">
            No fitness data found. Please go back and analyze your body first.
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
        <div className = "fitness-planner-page">
        <div className="fitness-card">
         <h1>Maintain Fitness Plan</h1>
         <p>
            Hello <strong>{userData?.name || "User"}</strong>, this page is for maintaining your current fitness level.   
         </p>
         <p>
            <strong>BMI:</strong>{result?.bmi}
         </p>
         <p>
            <strong>Status:</strong>{result?.bodyStatis}
         </p>

         <h3>Diet Suggestions</h3>
         <ul className="fitness-tab-list">
            <li>Eat balanced meals daily.</li>
            <li>Maintain protein, carbs, and healthy fats.</li>
            <li>Avoid too much junk food.</li>
         </ul>

         <h3>Workout Suggestions</h3>
         <ul className="fitness-tab-list">
            <li>Light strength workoutand walking.</li>
            <li>Stretching adn mobility exercise.</li>
            <li>Stay consistend and active.</li>
         </ul>
        </div>
        </div>
    );   
};

export default MaintainPage;  