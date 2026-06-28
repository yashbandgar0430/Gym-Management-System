import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import FitnessForm from "../../components/fitness/FitnessForm";
import BMIResultCard from "../../components/fitness/BMIResultCard";
import PlanSummary from "../../components/fitness/PlanSummary";
import FitnessIllustration from "../../components/fitness/FitnessIllustration";
import PlanTabs from "../../components/fitness/PlanTabs";
import "../../styles/fitnessPlanner.css";

const FitnessPlanner = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "",
    activityLevel: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const heightInMeter = Number(formData.height) / 100;
    const weight = Number(formData.weight);

    if (!heightInMeter || !weight){
      alert("Please enter valid height and weight");
      return;
    }

    const bmi = (weight / (heightInMeter * heightInMeter)).toFixed(1);

    let bodyStatus = "";
    let recommendation = "";
    let targetPage = "";

    if (bmi < 18.5) {
      bodyStatus = "Underweight";
      recommendation = "Weight Gain Plan Recommended";
      targetPage = "/dashboard/fitness/weight-gain";
    } else if (bmi >= 18.5 && bmi < 25) {
      bodyStatus = "Normal";
      recommendation = "Maintain Fitness Plan Recommended";
      targetPage ="/dashboard/fitness/maintain";
    } else {
      bodyStatus = "Overweight";
      recommendation = "Weight Loss Plan Recommended";
      targetPage ="/dashboard/fitness/weight-loss";
    }

    setResult({
      bmi,
      bodyStatus,
      recommendation,
      targetPage,
    });
  };

  const handleViewPlan = () => {
    if(!result || !result.targetPage) {
      alert("Please analyze your body first.");
      return;
    }
  
    navigate(result.targetPage, {
      state: {
        formData: formData,
        result: result,
      },
    });
  };

  return (
    <div className="fitness-planner-page">
      <div className="fitness-header">
        <h1>Fitness Planner</h1>
        <p>Analyze your body and get your diet, workout and tips.</p> 
      </div>

      <div className="fitness-main-layout">
        <div className="fitness-left-panel">
          <FitnessForm
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
          />
        </div>

        <div className="fitness-right-panel">
          <BMIResultCard result={result} />
          <PlanSummary formData={formData} result={result} />
          <FitnessIllustration result={result} />

           {result &&(
        <button className="fitness-view-plan-btn" onClick={handleViewPlan}>
            View My Plan
        </button>
      )}
        </div>
      </div>
     

      <div className="fitness-bottom-tabs">
        <PlanTabs result={result} />
      </div>
    </div>
  );
}


export default FitnessPlanner;