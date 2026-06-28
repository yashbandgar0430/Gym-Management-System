import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import bgImage from "../images/background.jpg";
import GymChatBot from "../components/chatbot/GymChatBot";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/profile", {
        headers: {
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => setUser(res.data.user))
      .catch(() => alert("Unauthorized"));
  }, []);

  return (
    <div
      className="dashboard"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="overlay"></div>

      <div className="hero-content">
        <p className="tagline">WORK HARDER, GET STRONGER</p>

        <h1>
          EASY WITH OUR <span>GYM</span>
        </h1>

        {user && <h3 className="welcome">Welcome, {user.name}</h3>}

        <button className="hero-btn">Become a Member</button>
      </div>

      <GymChatBot />
    </div>
  );
}

export default Dashboard;