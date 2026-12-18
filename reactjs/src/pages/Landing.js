import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import "../styles/Landing.css";

function Landing() {
  return (
    <>
      <div className="landing">
        <h1>
          Welcome to Sneakers <span className="neon-yellow">R</span> Us
        </h1>
        <p className="landing-subtitle">
          Keep track of every pair of shoes in your collection
        </p>

        <div className="landing-actions">
          <Link to="/login" className="btn">
            Login
          </Link>
          <Link to="/signup" className="btn">
            Sign Up
          </Link>
        </div>

        <div className="landing-features">
          <div className="feature-card">
            <h3>Track Your Collection</h3>
            <p>Add sneakers with id, brand, model and price.</p>
          </div>

          <div className="feature-card">
            <h3>Search for Sneakers</h3>
            <p>Find any pair by id, brand and model.</p>
          </div>

          <div className="feature-card">
            <h3>Protected</h3>
            <p>Your vault is secured with a login and password.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Landing;
