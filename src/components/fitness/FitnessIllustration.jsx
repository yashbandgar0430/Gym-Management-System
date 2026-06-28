import React from "react";

const FitnessIllustration = ({ result }) => {
  let image =
    "https://cdn-icons-png.flaticon.com/512/2964/2964514.png";

  if (result?.bodyStatus === "Underweight") {
    image = "https://cdn-icons-png.flaticon.com/512/1048/1048941.png";
  } else if (result?.bodyStatus === "Overweight") {
    image = "https://cdn-icons-png.flaticon.com/512/10809/10809827.png";
  } else if (result?.bodyStatus === "Normal") {
    image = "https://cdn-icons-png.flaticon.com/512/942/942748.png";
  }

  return (
    <div className="fitness-card fitness-illustration-card">
      <h2 className="fitness-card-title">Fitness Illustration</h2>
      <img
        src={image}
        alt="Fitness Illustration"
        className="fitness-illustration-image"
      />
    </div>
  );
};

export default FitnessIllustration;