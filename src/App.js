import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AddMember from "./pages/AddMember";
import Register from "./pages/Register.js";
import Navbar from "./components/Navbar.js";
import Dashboard from "./pages/Dashboard.js";
import Membership from "./pages/Membership";
import Schedule from "./pages/Schedule";
import TrainerPortal from "./pages/TrainerPortal.jsx";
import DietPlan from "./pages/DietPlan.jsx";
import Profile from "./pages/Profile";
import FitnessPlanner from "./pages/fitness/FitnessPlanner.jsx";
import WeightGainPage from "./pages/fitness/WeightGainPage.jsx";
import WeightLossPage from "./pages/fitness/WeightLossPage.jsx";
import MaintainPage from "./pages/fitness/MaintainPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />

        <Route path="/register-member" element={<AddMember />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/membership"
          element={
            <>
              <Navbar />
              <Membership />
            </>
          }
        />

        <Route
          path="/schedule"
          element={
            <>
              <Navbar />
              <Schedule />
            </>
          }
        />

        <Route
          path="/trainer"
          element={
            <>
              <Navbar />
              <TrainerPortal />
            </>
          }
        />

        <Route
          path="/diet"
          element={
            <>
              <Navbar />
              <DietPlan />
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <>
              <Navbar />
              <Profile />
            </>
          }
        />

        <Route
          path="/dashboard/fitness-planner"
          element={
            <>
              <Navbar />
              <FitnessPlanner />
            </>
          }
        />

        <Route
          path="/dashboard/fitness/weight-gain"
          element={
            <>
              <Navbar />
              <WeightGainPage />
            </>
          }
        />

        <Route
          path="/dashboard/fitness/weight-loss"
          element={
            <>
              <Navbar />
              <WeightLossPage />
            </>
          }
        />

        <Route
          path="/dashboard/fitness/maintain"
          element={
            <>
              <Navbar />
              <MaintainPage />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;