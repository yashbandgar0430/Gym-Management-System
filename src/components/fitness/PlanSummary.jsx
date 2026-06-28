import React from "react";

const PlanSummary = ({ formData, result }) => {
  return (
    <div className="fitness-card">
      <h2 className="fitness-card-title">Short Summary</h2>

      {result ? (
        <p className="fitness-summary-text">
          Hello <strong>{formData.name}</strong>, your current BMI is{" "}
          <strong>{result.bmi}</strong> and your body status is{" "}
          <strong>{result.bodyStatus}</strong>. Based on your details, the
          system suggests <strong>{result.recommendation}</strong>.
        </p>
      ) : (
        <p className="fitness-placeholder-text">
          Your personalized summary will appear here after analysis.
        </p>
      )}
    </div>
  );
};

export default PlanSummary;