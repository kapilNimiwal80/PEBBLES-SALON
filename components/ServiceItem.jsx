"use client";
import { useState } from "react";

export default function ServiceItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="cart-service-item">
      <button
        className="cart-service-info"
        onClick={() => setOpen(!open)}
        
      >
        <span className="cart-service-name">
          <span className="service-count">{item.count}</span> {item.name}
        </span>

        <span className="cart-service-price">
          ₹{item.price}/-
          {item.discountApplied && (
            <span className="cart-discount-tag"> Discount applied</span>
          )}    
        </span>
        <span className="drop-iocn">
        <svg width="10" height="5" viewBox="0 0 10 5" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 5L0 0H10L5 5Z" fill="#5F6368"/>
        </svg>

        </span>
      </button>

      {/* Smooth Collapse */}
      <div className={`collapse-wrapper ${open ? "open" : ""}`}>
        <div className="collapse-content">
          <ul className="service-info">
            <li><b>Products:</b> {item.details.products}</li>
            <li><b>Hair Length:</b> {item.details.hairLength}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}