import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/axios";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/members/profile");
        setUser(res.data);
      } catch (err) {
        console.log("PROFILE ERROR:", err.response?.data || err.message);
        setError(err.response?.data?.message || "Profile fetch failed");
      }
    };
    fetchProfile();
  }, []);

  if (error) return <div className="profile-loading">{error}</div>;
  if (!user) return <div className="profile-loading">Loading...</div>;

  // ✅ safe membership values (only if membership exists)
  const startDate = user.membership?.startDate ? new Date(user.membership.startDate) : null;
  const expiryDate = startDate ? new Date(startDate) : null;

  if (expiryDate) expiryDate.setMonth(expiryDate.getMonth() + 1);

  const today = new Date();
  const isExpired = expiryDate ? today > expiryDate : false;

  return (
    <div className="profile-page">
      <Navbar />

      <div className="profile-wrap">
        <h1 className="profile-title">👤 My Profile</h1>

        <div className="profile-grid">
          {/* Personal Info */}
          <div className="card">
            <h3>Personal Info</h3>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Role:</b> {user.role || "member"}</p>
          </div>

          {/* Membership (optional now) */}
          <div className="card">
            <h3>Membership</h3>

            {user.membership ? (
              <>
                <p><b>Plan:</b> {user.membership.plan}</p>
                <p><b>Start Date:</b> {startDate?.toDateString()}</p>
                <p><b>Expiry Date:</b> {expiryDate?.toDateString()}</p>
                <p className={isExpired ? "expired" : "active"}>
                  {isExpired ? "Expired ❌" : "Active ✅"}
                </p>
              </>
            ) : (
              <p>Membership data not available yet.</p>
            )}
          </div>

          {/* Trainer (optional) */}
          <div className="card">
            <h3>Assigned Trainer</h3>
            {user.assignedTrainer ? (
              <>
                <p><b>Name:</b> {user.assignedTrainer.name}</p>
                <p><b>Specialty:</b> {user.assignedTrainer.specialty}</p>
              </>
            ) : (
              <p>No Trainer Assigned</p>
            )}
          </div>

          {/* Diet (optional) */}
          <div className="card">
            <h3>Diet Plan</h3>
            {user.dietProfile?.selectedPlan ? (
              <>
                <p><b>Goal:</b> {user.dietProfile.goal}</p>
                <p><b>Plan:</b> {user.dietProfile.selectedPlan.title}</p>
              </>
            ) : (
              <p>No Diet Plan Selected</p>
            )}
          </div>

          {/* Attendance (optional) */}
          <div className="card">
            <h3>Attendance</h3>
            <p><b>Total Present Days:</b> {user.attendanceCount || 0}</p>
          </div>

          {/* Suggestions */}
          <div className="card suggestion">
            <h3>Suggestions</h3>
            <ul>
              <li>✔ Update your weight weekly</li>
              <li>✔ Track workout progress</li>
              <li>✔ Renew membership before expiry</li>
              <li>✔ Book personal training session</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}