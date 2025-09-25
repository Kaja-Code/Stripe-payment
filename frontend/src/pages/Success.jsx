import React from "react";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Payment Successful 🎉</h2>
      <p>Thank you for your purchase!</p>
      <button
        style={{ padding: "10px 20px", marginTop: "20px" }}
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </div>
  );
}
