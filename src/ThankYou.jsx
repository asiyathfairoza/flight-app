import React from "react";
import { useNavigate } from "react-router-dom";
import "./ThankYou.css";

function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="thankyou-container">
      <div className="thankyou-card">
        <div className="emoji">🎉</div>
        <h2>Thank You for Booking!</h2>
        <p>Your flight has been successfully booked.<br />We’ve sent the details to your registered email.</p>
        <button onClick={() => navigate("/")} className="home-btn">
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default ThankYou;
