export const metadata = { title: "Listing" };
import CartSlotSelector from "../../components/CartSlotSelector";

export default function Page() {
  return (
    <>
      <div className="overlay" style={{ display: "none" }}></div>
      <div className="category-menu">
        <ul>
          <li><a href="#" className="active">Haircut &amp; Styling</a></li>
          <li><a href="#">Wash &amp; Blowdry</a></li>
          <li><a href="#">Hair colors</a></li>
          <li><a href="#">Highlights</a></li>
          <li><a href="#">Advance Hair colors</a></li>
          <li><a href="#">Hair Spa</a></li>
          <li><a href="#">Hair Rebonding</a></li>
          <li><a href="#">Keratin &amp; Cysteine</a></li>
          <li><a href="#">Hair Botox</a></li>
          <li><a href="#">Hair Nanoplastia</a></li>
        </ul>
      </div>
      <section className="listing-section">
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className="services-grid">
                <div className="service-card">
                  <div className="service-img-box">
                    <img src="/img/service-img1.png" alt="" />
                    <button className="add-btn">Add</button>
                  </div>
                  <h3 className="card-title">Straightening/Smoothing/Rebonding treatments</h3>
                  <p className="description">Achieve sleek, frizz-free, effortlessly smooth hair with lasting shine.</p>
                  <div className="price priceBox">
                    <span className="price-text">₹550/-</span>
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
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4 right-filters">
              <div className="cart-panel">
                <h2 className="cart-title">CART</h2>
                <h3 className="add-service">Added Services</h3>
                <div className="cart-services">
                  <div className="cart-service-item">
                    <a className="cart-service-info" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample">
                      <span className="cart-service-name"> <span className="service-count">1</span> Women's Haircut and Styling</span>
                      <span className="cart-  service-price">₹550/- <span className="cart-discount-tag">Discount applied</span></span>
                    </a>
                    <div className="collapse" id="collapseExample">
                      <ul className="service-info">
                        <li className="service-info-item"> <b>Products:</b> Loreal Professional </li>
                        <li className="service-info-item"> <b>Majiral Hair Length:</b> Small</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <p className="terms-text">
                  <strong className="highlight">Terms &amp; Conditions:</strong> Your total bill could be varied according to the consultation and a few factors such as hair type, hair analysis, hair length etc.
                </p>
                <h3 className="people-title">People also booked</h3>
                <div className="people-list">
                  <div className="people-item">
                    <div className="offer-img-box">
                      <img className="people-img" src="/img/service-img1.png" />
                      <span className="off-text"> at 10% off</span>
                      <a href="#" className="add-icon">
                        <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.47295 6.13184V3.65984H0.000953138V2.47184H2.47295V-0.000164509H3.66095V2.47184H6.14495V3.65984H3.66095V6.13184H2.47295Z" fill="white" />
                        </svg>
                      </a>
                    </div>
                    <span className="people-name">Hair Botox</span>
                  </div>
                  <div className="people-item">
                    <div className="offer-img-box">
                      <img className="people-img" src="/img/service-img1.png" />
                      <span className="off-text"> at 10% off</span>
                      <a href="#" className="add-icon">
                        <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.47295 6.13184V3.65984H0.000953138V2.47184H2.47295V-0.000164509H3.66095V2.47184H6.14495V3.65984H3.66095V6.13184H2.47295Z" fill="white" />
                        </svg>
                      </a>
                    </div>
                    <span className="people-name">Hair Botox</span>
                  </div>
                  <div className="people-item">
                    <div className="offer-img-box">
                      <img className="people-img" src="/img/service-img1.png" />
                      <span className="off-text"> at 10% off</span>
                      <a href="#" className="add-icon">
                        <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2.47295 6.13184V3.65984H0.000953138V2.47184H2.47295V-0.000164509H3.66095V2.47184H6.14495V3.65984H3.66095V6.13184H2.47295Z" fill="white" />
                        </svg>
                      </a>
                    </div>
                    <span className="people-name">Hair Botox</span>
                  </div>
                </div>
                {/* <CartSlotSelector /> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
