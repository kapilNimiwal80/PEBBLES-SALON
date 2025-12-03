"use client";
import { useEffect, useState } from "react";

export default function DashboardPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(t);
  }, []);
  if (!open) return null;
  return (
    <div className="popup-backdrop">
      <div className="popup-card">
        <button className="popup-close" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <h4 className="popup-title">What are you looking for today</h4>
        <div className="popup-grid">
          <a href="/listing-page" className="popup-item">
            <img src="/img/categories-img1.png" alt="" />
            <span>Hair &amp; Scalp care</span>
          </a>
          <a href="/listing-page" className="popup-item">
            <img src="/img/categories-img1.png" alt="" />
            <span>Relax &amp; Spa</span>
          </a>
          <a href="/listing-page" className="popup-item">
            <img src="/img/categories-img1.png" alt="" />
            <span>Skin care &amp; Beauty</span>
          </a>
          <a href="/listing-page" className="popup-item">
            <img src="/img/categories-img1.png" alt="" />
            <span>Japanese Facials</span>
          </a>
          <a href="/listing-page" className="popup-item">
            <img src="/img/categories-img1.png" alt="" />
            <span>Manicure &amp; Pedicure</span>
          </a>
          <a href="/listing-page" className="popup-item">
            <img src="/img/categories-img1.png" alt="" />
            <span>Makeup &amp; Hair styling</span>
          </a>
        </div>
      </div>
    </div>
  );
}
