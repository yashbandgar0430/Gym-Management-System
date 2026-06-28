import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/fitnessPlanner.css";

const WeightLossPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const userData = location.state?.formData;
  const result = location.state?.result;

  return (
    <div className="fitness-planner-page">
      <div className="fitness-card">

        <h1>Weight Loss Plan</h1>

        <p>
          Hello <strong>{userData?.name || "User"}</strong>, this page provides a
          healthy plan to help you lose weight safely and improve your fitness.
        </p>

        {/* BMI Information */}
        <div className="fitness-summary-box">
          <p>
            <strong>BMI:</strong> {result?.bmi}
          </p>

          <p>
            <strong>Status:</strong> {result?.bodyStatus}
          </p>

          <p>
            Your BMI indicates that your body may benefit from a structured
            weight-loss program that includes proper diet and regular exercise.
          </p>
        </div>

        {/* Diet Plan */}
        <h2>Recommended Diet Plan</h2>

        <ul className="fitness-tab-list">
          <li><strong>Morning:</strong> Warm water + lemon / green tea</li>
          <li><strong>Breakfast:</strong> Oats, boiled eggs, or fruits</li>
          <li><strong>Lunch:</strong> Brown rice / roti with vegetables and dal</li>
          <li><strong>Evening:</strong> Fruits or nuts</li>
          <li><strong>Dinner:</strong> Light meal like salad or soup</li>
        </ul>

        <p>
          Avoid processed foods, sugary drinks, and deep-fried items.
        </p>

        {/* Workout Plan */}
        <h2>Workout Routine</h2>

        <ul className="fitness-tab-list">
          <li>30-40 minutes brisk walking or jogging daily</li>
          <li>Jump rope or cycling</li>
          <li>Bodyweight exercises (squats, push-ups, lunges)</li>
          <li>Core workouts like plank and mountain climbers</li>
          <li>Stretching after workout</li>
        </ul>

        {/* Tips */}
        <h2>Important Tips</h2>

        <ul className="fitness-tab-list">
          <li>Drink at least 2-3 liters of water daily</li>
          <li>Sleep 7-8 hours every night</li>
          <li>Track your progress weekly</li>
          <li>Stay consistent and avoid skipping workouts</li>
        </ul>

        {/* Motivation */}
        <div className="fitness-motivation">
          <p>
            💪 Remember: Small daily improvements lead to big results. Stay
            consistent and your body will thank you.
          </p>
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

export default WeightLossPage;