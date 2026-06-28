import React from "react";

const BMIResultCard = ({ result }) => {
  return (
    <div className="fitness-card">
      <h2 className="fitness-card-title">BMI Result Card</h2>

      {result ? (
        <>
          <div className="fitness-bmi-score">{result.bmi}</div>
          <p className="fitness-result-line">
            <strong>Body Status:</strong> {result.bodyStatus}
          </p>
          <p className="fitness-result-line">
            <strong>Goal Recommendation:</strong> {result.recommendation}
          </p>
        </>
      ) : (
        <p className="fitness-placeholder-text">
          Fill the form and click Analyze My Body to see BMI score and body
          status.
        </p>
      )}
    </div>
  );
};

export default BMIResultCard;