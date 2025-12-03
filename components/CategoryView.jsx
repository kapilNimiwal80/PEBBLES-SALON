"use client";
import { useMemo, useState } from "react";
import CartSlotSelector from "./CartSlotSelector";

export default function CategoryView({ category, categories }) {
  const [activeKey, setActiveKey] = useState(category.subServices[0]?.key || "");
  const active = useMemo(() => category.subServices.find(s => s.key === activeKey) || category.subServices[0], [category, activeKey]);

  return (
    <section className="category-layout ">
      <div className="category-layout-grid">
        <aside className="category-sidebar">
          {categories.map((c) => (
            <a key={c.slug} className="category-pill" href={`/category/${c.slug}`}>
              <img src={c.image} alt="" />
              <span>{c.name}</span>
            </a>
          ))}
        </aside>
        <main className="category-main">
          <div className="category-main-header">
            <h4 className="category-title">{category.name} <small>(Unisex)</small></h4>
            <div className="rating-mini">★★★★☆ <small>(246)</small></div>
          </div>
          <div className="discount-pill">Any service avails 10% discount</div>
          <div className="subtabs">
            {category.subServices.map((s) => (
              <button key={s.key} className={"subtab " + (s.key === activeKey ? "active" : "")} onClick={() => setActiveKey(s.key)}>
                {s.label}
              </button>
            ))}
          </div>
          <div className="row g-3">
            <div className="col-12">
              <img className="w-100 rounded" src={category.image} alt="" />
            </div>
          </div>
          <div className="mt-3">
            <h5 className="heading-5">About the Treatment</h5>
            <p>{category.description}</p>
          </div>
          {category.procedures?.length ? (
            <div className="mt-3">
              <h5 className="heading-5">Treatment Procedure</h5>
                 <ul className="treatment--list">
              {category.procedures.map((p, i) => (
                <li className="treatment-step">
                  <div className="step-icon">{i + 1}</div>
                  <div className="step-content">
                    <h4 className="step-title">{p.title}</h4>
                    <p className="step-info">
                      {p.text}
                    </p>
                  </div>
                </li>
                  ))}
              </ul>

            </div>
          ) : null}
        </main>
        <aside className="category-right">
          <div className="explore-box">
            <div className="explore-header">Explore & Choose</div>
            <ul className="explore-list">
              {active?.explore?.map((e, idx) => (
                <li key={idx}>
                  <div className="form-check">
                    <input className="form-check-input success-check" type="checkbox" defaultChecked={idx < 3} id={`e${idx}`} />
                    <label className="form-check-label" htmlFor={`e${idx}`}>{e.name}</label>
                  </div>
                  <div className="price">₹{e.price}/-</div>
                </li>
              ))}
            </ul>
          </div>

          {category.relatedPackages?.length ? (
            <div className="related-box mt-3">
              <div className="related-title">Exciting Discounts on Trending Services - Check out Now!</div>
              <div className="related-grid">
                {category.relatedPackages.map((p, i) => (
                  <div className="package-card" key={i}>
                    <div className="service-img-box">
                      <img src={p.image} alt="" />
                      <button className="add-btn">Add</button>
                    </div>
                    <div className="pkg-name">{p.name}</div>
                    <div className="pkg-desc">{p.desc}</div>
                    <div className="pkg-price"><span> ₹{p.price}/-</span> <span className="rating-mini">★★★★☆ <small>(248)</small></span></div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="">
            <CartSlotSelector />
          </div>
        </aside>
      </div>
    </section>
  );
}
