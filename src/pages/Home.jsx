import React from "react";
import "../styles.css";
import "../home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-content">
      <h1>Welcome to Your Personal Planner</h1>
      <p>
        Organize your days in a simple and efficient way. Create your tasks,
        keep track of what’s pending, and manage everything in one place.
      </p>
      <p>
        With this planner you can: <br />✅ Add and manage your tasks. <br />✅
        Get a clear view of what needs to be done. <br />✅ Personalize your
        profile and keep your data safe.
      </p>
      <p>
        Your time is valuable. Let this planner help you make the most of it!
      </p>
      <button className="btn-started" onClick={() => navigate("/login")}>
        Get Started
      </button>
    </div>
  );
};

export default Home;
