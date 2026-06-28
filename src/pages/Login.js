import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";


function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Button clicked");

    try {
  const res = await API.post("/auth/login", {
    email,
    password,
  });

  // Save token
  localStorage.setItem("token", res.data.token);

  // ✅ OPTIONAL: store user also (very helpful)
  if (res.data.user) {
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }

  navigate("/dashboard");
} catch (err) {
  console.log("Full Error:", err.response || err.message);
  setError(err.response?.data?.message || "Login failed");
}
  };

  return (
    <div className="login-container">

      <form className="login-card" onSubmit={handleSubmit}>

        <h2>Gym Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
        <button
  type="button"
  className="register-btn"
  onClick={() => navigate("/register")}
> Create Account 
</button>

      </form>
    </div>
  );
}

export default Login;