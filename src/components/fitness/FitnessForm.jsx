import React from "react";

const FitnessForm = ({ formData, handleChange, handleSubmit }) => {
  return (
    <div className="fitness-card">
      <h2 className="fitness-card-title">User Form Inputs</h2>

      <form className="fitness-form" onSubmit={handleSubmit}>
        <div className="fitness-form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="fitness-form-group">
          <label>Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            required
          />
        </div>

        <div className="fitness-form-group">
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="fitness-form-group">
          <label>Height (cm)</label>
          <input
            type="number"
            name="height"
            value={formData.height}
            onChange={handleChange}
            placeholder="Enter height"
            required
          />
        </div>

        <div className="fitness-form-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter weight"
            required
          />
        </div>

        <div className="fitness-form-group">
          <label>Goal</label>
          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            required
          >
            <option value="">Select goal</option>
            <option value="weightGain">Weight Gain</option>
            <option value="weightLoss">Weight Loss</option>
            <option value="maintain">Maintain Fitness</option>
          </select>
        </div>

        <div className="fitness-form-group">
          <label>Activity Level</label>
          <select
            name="activityLevel"
            value={formData.activityLevel}
            onChange={handleChange}
            required
          >
            <option value="">Select activity level</option>
            <option value="beginner">Beginner</option>
            <option value="moderate">Moderate</option>
            <option value="active">Active</option>
          </select>
        </div>

        <button type="submit" className="fitness-btn">
          Analyze My Body
        </button>
      </form>
    </div>
  );
};

export default FitnessForm;