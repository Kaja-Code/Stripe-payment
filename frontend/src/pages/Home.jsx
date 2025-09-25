// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css"; // optional CSS for styling

//Creates a constant array of product objects.
const PRODUCTS = [
  { id: 1, name: "iPhone", price: 100000 },
  { id: 2, name: "Charger", price: 2500 },
  { id: 3, name: "Samsung S25", price: 200000 },
  { id: 4, name: "Smart Watch", price: 25000 }
];

export default function Home() {
  const navigate = useNavigate();

  //Defines a helper function formatPrice.
  const formatPrice = (price) =>
    price.toLocaleString("en-LK", { style: "currency", currency: "LKR" });

  return (
    <div className="container">
      <h2>Our Products</h2>
      <div className="product-list">
        {/* each product and create a block of JSX for it. */}
        {PRODUCTS.map((product) => (
          <div key={product.id} className="product">
            <h4>{product.name}</h4>
            <p>{formatPrice(product.price)}</p>
            <button onClick={() => navigate(`/payment/${product.id}`)}>
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
