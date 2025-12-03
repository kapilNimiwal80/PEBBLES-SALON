"use client";
import { useMemo, useState , useEffect  } from "react";
import { useRouter } from "next/navigation";
import Swiper from "swiper";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export default function CategoryProducts({ category }) {
  const router = useRouter();
  const [selected, setSelected] = useState(category.products?.[0]);
  const [added, setAdded] = useState({});
  const grid = useMemo(() => category.products || [], [category]);
  const [active, setActive] = useState(0);
  const [active2, setActive2] = useState(0);
    useEffect(() => {
    // Initialize main swiper
    const mainSwiper = new Swiper(".mainSwiper", {
      modules: [Navigation, Thumbs],
      spaceBetween: 10,
      slidesPerView: 1,
      thumbs: {
        swiper: {
          el: ".thumbSwiper",
          slidesPerView: 4,
          spaceBetween: 10,
        },
      },
    });
  }, []);
  
  return (
    <section className="container py-3">
      <div className="row">
        <div className="col-lg-8">
          <div className="products-grid">
            {grid.map((p) => (
              <div
                className={"p-card " + (added[p.id] ? "added" : "")}
                key={p.id}
                onClick={() => {
                  setSelected(p);
                  router.push(`/category/${category.slug}/details`);
                }}
              >
                <img src={p.image} alt="" />
                <a className="p-name" href={`/category/${category.slug}/details`} onClick={e => e.stopPropagation()}>{p.name}</a>
                <div className="p-desc">{p.desc}</div>
                <div className="p-meta">
                  <span>₹{p.price}/-</span>
                  <span className="rating-mini">★★★★☆ <small>(246)</small></span>
                </div>
                <button className="add-btn" onClick={(e) => { e.stopPropagation(); setAdded(a => ({ ...a, [p.id]: !a[p.id] })); }}>{added[p.id] ? "Added" : "Add"}</button>
              </div>
            ))}
          </div>
        </div>
        <div className="col-md-4 right-filters">

          <div className="cart-panel">
            <div className="product-page">
              <div className="detail-header">
                <h2 className="title">{selected?.name}</h2>
                <p className="rating star-box">
                  <svg
                    width={20}
                    height={19}
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z"
                      fill="#FFC400"
                    />
                  </svg>
                  <svg
                    width={20}
                    height={19}
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z"
                      fill="#FFC400"
                    />
                  </svg>
                  <svg
                    width={20}
                    height={19}
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z"
                      fill="#FFC400"
                    />
                  </svg>
                  <svg
                    width={20}
                    height={19}
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z"
                      fill="#FFC400"
                    />
                  </svg>
                  <svg
                    width={20}
                    height={19}
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z"
                      fill="#8A8A8A"
                    />
                  </svg>
                  (246)
                </p>
              </div>
              <div className="swiper mainSwiper">
        <div className="swiper-wrapper">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="swiper-slide">
              <img className="thumb" src={selected?.image} alt={`Image ${i}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Thumbnail Swiper */}
      <div className="swiper thumbSwiper">
        <div className="swiper-wrapper">
          {[1, 2, 3, 4].map((i) => (
            <div key={`thumb-${i}`} className="swiper-slide">
              <img className="thumb" src={selected?.image} alt={`Thumb ${i}`} />
            </div>
          ))}
        </div>
      </div>
              <p className="price">Only for ₹550 /-</p>
              <h3 className="section-title">Select your desired treatment (optional)</h3>
              <div className="options">
                {[1, 2, 3].map((i, index) => (
                  <div     key={i}
          onClick={() => setActive(index)}   // <-- click handler
          className={`option-card small ${active === index ? "active-opt" : ""}`}>
                    <img src={selected?.image} />
                    <p>Loreal Majiral</p>
                  </div>
                ))}
              </div>
              <h3 className="section-title">Select your hair length</h3>
              <div className="options">
                 {[1, 2, 3].map((i, index) => (
                   <div     key={i}
          onClick={() => setActive2(index)}   // <-- click handler
          className={`option-card small ${active2 === index ? "active-opt" : ""}`}>
                  <img src={selected?.image} />
                  <p>Short</p>
                </div>
                ))}
              </div>
              {/* Products Used */}
              <h3 className="section-title">Products used</h3>
              <div className="product-used-box">
                <img src={selected?.image} alt="" />
                <div className="overlay-text">
                  Loreal professional, Loreal color protect shampoo and conditioner
                </div>
              </div>
              {/* Treatment Procedure */}
              <h3 className="section-title">Treatment Procedure</h3>
              <ul className="treatment--list">
              {[1, 2, 3].map(i => (
                <li className="treatment-step">
                  <div className="step-icon">{i}</div>
                  <div className="step-content">
                    <h4 className="step-title">Consultation</h4>
                    <p className="step-info">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                      eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </li>
                  ))}
              </ul>
            </div>
          </div>
          <div className="bottom-bar">
            <div className="price-details">
              <div className="left">
                Payment: <span>To be done at Salon</span>
              </div>
              <div className="right">
                <span className="highlight"> Amount:</span> <span className="amount"> ₹{selected?.price?.toFixed?.(0) || selected?.price}/-</span>
                <span className="cut">₹3450/-</span>
              </div>
            </div>
            <button className="add-btn" onClick={() => setAdded(a => ({ ...a, [selected.id]: true }))}>Add to Cart</button>
          </div>
        </div>
      </div>
    </section>
  );
}
