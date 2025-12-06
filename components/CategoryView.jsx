"use client";
import { useMemo, useState } from "react";

const waxData = {
  honeyWax: [
    { id: 1, name: "Chin", price: 80 },
    { id: 2, name: "Upperlip", price: 80 },
    { id: 3, name: "Lowerlip", price: 80 },
    { id: 4, name: "Sidelock", price: 120 },
    { id: 5, name: "Full Face", price: 400 },
  ],
  ricaWax: [
    { id: 6, name: "Chin", price: 100 },
    { id: 7, name: "Upperlip", price: 100 },
    { id: 8, name: "Lowerlip", price: 100 },
  ],
  peelWax: [
    { id: 9, name: "Chin", price: 90 },
    { id: 10, name: "Full Face", price: 450 },
  ],
};

export default function CategoryView({ category, categories }) {
  const [activeKey, setActiveKey] = useState(category.subServices[0]?.key || "");
  const active = useMemo(() => category.subServices.find(s => s.key === activeKey) || category.subServices[0], [category, activeKey]);
  
  const [activeTab, setActiveTab] = useState("honeyWax");
  const [selectedItems, setSelectedItems] = useState({});

  const toggleItem = (id) => {
    setSelectedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const currentItems = waxData[activeTab];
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
        <main className="main-category-box">
          <div className="category-menu">
            <ul>
              <li><a href="#" className="active">Haircut &amp; Styling</a></li>
              <li><a href="#">Wash &amp; Blowdry</a></li>
              <li><a href="#">Hair colors</a></li>
              <li><a href="#">Highlights</a></li>
              <li><a href="#">Advance Hair colors</a></li>
              <li><a href="#">Hair Spa</a></li>
              <li><a href="#">Hair Rebonding</a></li>
              <li><a href="#">Hair Botox</a></li>
              <li><a href="#">Hair Nanoplastia</a></li>
            </ul>
          </div>
          <div className="inner-side-box">
            <div className="category-main">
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
            </div>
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

              <div className="explore-box">
                <div className="explore-header">Explore & Choose</div>
                <div className="common-tab">
                  {/* Tabs */}
                  <div className="tab-list">
                    <button
                      className={`tab-item ${activeTab === "honeyWax" ? "tab-item-active" : ""}`}
                      onClick={() => setActiveTab("honeyWax")}
                    >
                      Honey Wax
                    </button>
                    <button
                      className={`tab-item ${activeTab === "ricaWax" ? "tab-item-active" : ""}`}
                      onClick={() => setActiveTab("ricaWax")}
                    >
                      Rica/O3 Wax
                    </button>
                    <button
                      className={`tab-item ${activeTab === "peelWax" ? "tab-item-active" : ""}`}
                      onClick={() => setActiveTab("peelWax")}
                    >
                      Peel of Wax
                    </button>
                  </div>

                  {/* Items List */}
                  <div className="tab-content">
                    {currentItems.map((item) => {
                      const isSelected = !!selectedItems[item.id];
                      return (
                        <div
                          key={item.id}
                          className="list-item"
                          onClick={() => toggleItem(item.id)}
                          style={{ cursor: "pointer" }}
                        >
                          <div className="list-item-left">
                            <div className={`checkbox ${isSelected ? "checkbox-checked" : ""}`}>
                              {isSelected && <span className="checkmark">✔</span>}
                            </div>
                            <span className="item-name">{item.name}</span>
                          </div>
                          <span className="item-price">₹{item.price}/-</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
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

              {/* <div className="">
              <CartSlotSelector />
            </div> */}
            </aside>
          </div>
        </main>
      </div>
    </section>
  );
}
