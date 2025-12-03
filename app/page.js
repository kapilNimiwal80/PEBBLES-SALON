export default function Page() {
  return (
    <>
      <div className="loader-wrapper" style={{ display: "none" }}>
        <div className="loader">
          <img src="/img/logo.png" alt="" />
        </div>
      </div>
      <div className="overlay" style={{ display: "none" }}></div>
      <section className="top-section">
        <div className="section-inner-info">
          <div className="categories">
            <a href="/category/relax-massages" className="category-card">
              <img src="/img/categories-img1.png" className="categorie-img" alt="" />
              <div className="categorie-title">Hair &amp; Scalp care</div>
            </a>
            <a href="/category/relax-massages" className="category-card">
              <img src="/img/categories-img1.png" className="categorie-img" alt="" />
              <div className="categorie-title">Relax &amp; Spa</div>
            </a>
            <a href="/category/skin-care-beauty" className="category-card">
              <img src="/img/categories-img1.png" className="categorie-img" alt="" />
              <div className="categorie-title">Skin care &amp; Beauty</div>
            </a>
            <a href="/category/skin-care-beauty" className="category-card">
              <img src="/img/categories-img1.png" className="categorie-img" alt="" />
              <div className="categorie-title">Japanese Facials</div>
            </a>
            <a href="/category/skin-care-beauty" className="category-card">
              <img src="/img/categories-img1.png" className="categorie-img" alt="" />
              <div className="categorie-title">Manicure &amp; Pedicure</div>
            </a>
            <a href="/category/relax-massages" className="category-card">
              <img src="/img/categories-img1.png" className="categorie-img" alt="" />
              <div className="categorie-title">Makeup &amp; Hair styling</div>
            </a>
          </div>
          <div className="services-header">
            <h1>
              Experience the feel of <span className="highlight">luxurious Grooming services</span> from our Expert team of qualified stylists
            </h1>
            <div className="search-bar">
              <input type="text" className="search-input" placeholder="Search services" />
              <button className="search-icon">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.6 18L10.3 11.7C9.8 12.1 9.225 12.4167 8.575 12.65C7.925 12.8833 7.23333 13 6.5 13C4.68333 13 3.14583 12.3708 1.8875 11.1125C0.629167 9.85417 0 8.31667 0 6.5C0 4.68333 0.629167 3.14583 1.8875 1.8875C3.14583 0.629167 4.68333 0 6.5 0C8.31667 0 9.85417 0.629167 11.1125 1.8875C12.3708 3.14583 13 4.68333 13 6.5C13 7.23333 12.8833 7.925 12.65 8.575C12.4167 9.225 12.1 9.8 11.7 10.3L18 16.6L16.6 18ZM6.5 11C7.75 11 8.8125 10.5625 9.6875 9.6875C10.5625 8.8125 11 7.75 11 6.5C11 5.25 10.5625 4.1875 9.6875 3.3125C8.8125 2.4375 7.75 2 6.5 2C5.25 2 4.1875 2.4375 3.3125 3.3125C2.4375 4.1875 2 5.25 2 6.5C2 7.75 2.4375 8.8125 3.3125 9.6875C4.1875 10.5625 5.25 11 6.5 11Z" fill="black" />
                </svg>
              </button>
            </div>
            <div className="filters">
              <span>Offers</span>
              <span>Trending</span>
              <span>Japanese Facial</span>
              <span>Bridal Packages</span>
            </div>
          </div>
          <div className="save-more">
            <h2>
              SAVE MORE <span className="black-clr">AS YOU</span> ADD MORE
            </h2>
            <p>Flat 10-40% discounts</p>
          </div>
        </div>
      </section>
      <section className="services-section">
        <div className="container">
          <h3 className="section-heading"> Hair &amp; Scalp care </h3>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-img-box">
                <img src="/img/service-img1.png" alt="" />
                <button className="add-btn">Add</button>
              </div>
              <h3 className="card-title">Straightening/Smoothing/Rebonding treatments</h3>
              <p className="rating">
                <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z" fill="#FFC400" />
                </svg>
                <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z" fill="#FFC400" />
                </svg>
                <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z" fill="#FFC400" />
                </svg>
                <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z" fill="#FFC400" />
                </svg>
                <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9.51074 0L11.7559 6.90983H19.0213L13.1435 11.1803L15.3886 18.0902L9.51074 13.8197L3.63289 18.0902L5.87803 11.1803L0.000177383 6.90983H7.2656L9.51074 0Z" fill="#8A8A8A" />
                </svg>
                (246)
              </p>
              <p className="description">Achieve sleek, frizz-free, effortlessly smooth hair with lasting shine.</p>
              <p className="price">Starting from <span className="highlight">₹4500/- </span> </p>
            </div>
          </div>
        </div>
      </section>
      <div className="view-more">
        <button>View more</button>
      </div>
    </>
  );
}
