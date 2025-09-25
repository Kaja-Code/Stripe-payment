import React from "react";
import { useNavigate } from "react-router-dom";

export default function Cancel() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Payment Canceled ❌</h2>
      <p>Your payment was not completed.</p>
      <button
        style={{ padding: "10px 20px", marginTop: "20px" }}
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </div>
  );
}
