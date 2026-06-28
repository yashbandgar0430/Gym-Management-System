import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../images/power_logo.jpg";


function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // ✅ Close dropdown when click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const go = (path) => {
    navigate(path);
    setOpen(false);
  };

  //Navbar button names are here
  return (
    <nav className="navbar" ref={dropdownRef}>
      {/* LEFT */}
      <div className="nav-left" onClick={() => go("/dashboard")}>
        <img src={logo} alt="PowerGym Logo" className="logo" />
        <h2 className="gym-name">PowerGym</h2>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <div className="nav-actions">
          <button className="register-btn" onClick={() => setOpen(!open)}>
            ☰ Menu
          </button>
          <button 
           className="register-btn"
           onClick={() => go("/dashboard/fitness-planner")}>
            Fitness Planner 
           </button>
          {open && (
            <div className="dropdown">
              <p onClick={() => go("/dashboard")}>Dashboard</p>
              <p onClick={() => go("/membership")}>Membership</p>
              <p onClick={() => go("/schedule")}>Schedule</p>
              <p onClick={() => go("/trainer")}>Trainer Portal</p>
              <p onClick={() => go("/profile")}>Profile</p>
            </div>
          )}

          <button className="register-btn" onClick={() => go("/register")}>
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;