import ClientScripts from "../components/ClientScripts";
import BookingModals from "../components/BookingModals";

export const metadata = {
  title: "Homepage"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Chivo:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
        <link rel="icon" href="/img/fav.png" type="image/x-icon" />
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link rel="stylesheet" href="/css/font-awesome.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/responsive.css" />
      </head>
      <body>
        <header id="header">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <nav className="navbar navbar-expand-lg">
                  <a className="navbar-brand" href="/">THE PEBBLES SALON</a>
                  <button className="navbar-toggler" type="button">
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  <div className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">
                      <li className="nav-item active">
                        <a className="nav-link" href="/index.html">Home</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions" href="javascript:void(0);">My Bookings</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="javascript:void(0);">Cart</a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="javascript:void(0);">Contact: 077998 08884</a>
                      </li>
                    </ul>
                    <div className="extra_nav">
                      <ul className="navbar-nav ms-auto">
                        <li className="nav-item login_btn">
                          <a className="nav-link extra_btn" href="/login.html">Log in</a>
                        </li>
                        <li className="nav-item sign_up_btn">
                          <a className="nav-link extra_btn" href="/signup.html">Sign up</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="nav-item dropdown user_dropdown">
                    <button className="nav-link dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                      <img src="/img/user.png" alt="" />
                    </button>
                    <div className="dropdown-menu" aria-labelledby="user-drop">
                      <div className="user_info">
                        <div className="user_name">
                          <div>Alex Smith</div>
                          <div className="user_email">
                            <small>alexsmith#2000@gmail.com</small>
                          </div>
                        </div>
                        <ul>
                          <li>
                            <a href="#">My Profile</a>
                          </li>
                          <li>
                            <a href="#">Logout</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </nav>
              </div>
            </div>
          </div>
          <div className="offcanvas offcanvas-top" data-bs-scroll="true" data-bs-backdrop="false" tabIndex={-1} id="offcanvasWithBothOptions" aria-labelledby="offcanvasWithBothOptionsLabel">
            <a className="close-btn" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions" > <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.4 14L0 12.6L5.6 7L0 1.4L1.4 0L7 5.6L12.6 0L14 1.4L8.4 7L14 12.6L12.6 14L7 8.4L1.4 14Z" fill="black"/>
            </svg>
            </a>
            <div className="booking-cards">
              <div className="booking-card active-card">
                <div className="booking-card-header">
                  <p className="date">13 Nov 2025, Thu</p>
                  <span className="status-tag today">Today</span>
                </div>
                <p className="slot"><strong>Slot:</strong> 02:30 PM</p>
                <p className="stylist"><strong>Stylists:</strong> Manish & Anu</p>
                <p className="services"><strong>Services:</strong> Hair Spa, Manicure, Pedicure</p>
                <div className="booking-actions">
                  <button className="btn contact-btn">Contact us</button>
                  <button className="btn reschedule-btn">Reschedule Booking</button>
                </div>
              </div>
              <div className="booking-card">
                <div className="booking-card-header">
                  <p className="date">2 Aug 2025, Mon</p>
                  <span className="status-tag previous">Previous</span>
                </div>
                <p className="slot"><strong>Slot:</strong> 02:30 PM</p>
                <p className="stylist"><strong>Stylists:</strong> Manish & Anu</p>
                <p className="services"><strong>Services:</strong> Hair Spa, Manicure, Pedicure</p>
                <div className="booking-actions">
                  <button className="btn view-btn">View bill</button>
                  <button className="btn reschedule-disabled">Reschedule Booking</button>
                </div>
              </div>
              <div className="booking-card">
                <div className="booking-card-header">
                  <p className="date">18 Sep 2025, Fri</p>
                  <span className="status-tag previous">Previous</span>
                </div>
                <p className="slot"><strong>Slot:</strong> 02:30 PM</p>
                <p className="stylist"><strong>Stylists:</strong> Manish & Anu</p>
                <p className="services"><strong>Services:</strong> Hair Spa, Manicure, Pedicure</p>
                <div className="booking-actions">
                  <button className="btn view-btn">View bill</button>
                  <button className="btn reschedule-disabled">Reschedule Booking</button>
                </div>
              </div>
              <div className="booking-card">
                <div className="booking-card-header">
                  <p className="date">24 Oct 2025, Sun</p>
                  <span className="status-tag previous">Previous</span>
                </div>
                <p className="slot"><strong>Slot:</strong> 02:30 PM</p>
                <p className="stylist"><strong>Stylists:</strong> Manish & Anu</p>
                <p className="services"><strong>Services:</strong> Hair Spa, Manicure, Pedicure</p>
                <div className="booking-actions">
                  <button className="btn view-btn">View bill</button>
                  <button className="btn reschedule-disabled">Reschedule Booking</button>
                </div>
              </div>
            </div>
          </div>
        </header>
        <div className="banner notification-banner">
          <marquee>👉 Save more as you add more - The Pebbles Hair and Beauty Unisex salon, Kondapur 👉 Save more as you add more - The Pebbles Hair and Beauty Unisex salon, Kondapur 👉 Save more as you add more - The Pebbles Hair and Beauty Unisex salon, Kondapur</marquee>
        </div>
        {children}
        <a href="javascript:void(0)" id="scroll" style={{ display: "none" }}>
          <i className="fa-solid fa-arrow-up"></i>
        </a>
        <BookingModals />
        <ClientScripts />
      </body>
    </html>
  );
}
