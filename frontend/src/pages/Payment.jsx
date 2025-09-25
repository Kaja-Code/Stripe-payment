// src/pages/Payment.jsx
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import "./Home.css"; // reuse same styles

const PRODUCTS = [
  { id: 1, name: "iPhone", price: 100000 },
  { id: 2, name: "Charger", price: 2500 },
  { id: 3, name: "Samsung S25", price: 200000 },
  { id: 4, name: "Smart Watch", price: 25000 }
];

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === Number(id));
  const [loading, setLoading] = useState(false);

  if (!product) {
    return (
      <div className="container">
        <h2>Product not found</h2>
        <button onClick={() => navigate("/")}>Back to products</button>
      </div>
    );
  }

  const formatPrice = (price) =>
    price.toLocaleString("en-LK", { style: "currency", currency: "LKR" });

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity: 1 })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to create session");

      // redirect to Stripe
      if (data.url) {
        window.location.href = data.url;
      } else {
        const stripe = await stripePromise;
        const result = await stripe.redirectToCheckout({ sessionId: data.id });
        if (result.error) alert(result.error.message);
      }
    } catch (err) {
      console.error(err);
      alert("Checkout error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <div className="product">
        <h3>{product.name}</h3>
        <p>{formatPrice(product.price)}</p>
        <button onClick={handleCheckout} disabled={loading}>
          {loading ? "Redirecting..." : "Pay with Stripe"}
        </button>
      </div>
      <div style={{ marginTop: 16 }}>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
}
