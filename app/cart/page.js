"use client";
import { useEffect, useState } from "react";
import ServiceItem from "../../components/ServiceItem";
import PeopleItem from "../../components/PeopleItem";

const services = [
  {
    id: 1,
    name: "Women's Haircut and Styling",
    count: 1,
    price: 550,
    discountApplied: true,
    details: {
      products: "Loreal Professional",
      hairLength: "Small"
    }
  },
  {
    id: 2,
    name: "Hair Coloring",
    count: 2,
    price: 1200,
    discountApplied: false,
    details: {
      products: "Schwarzkopf",
      hairLength: "Medium"
    }
  }
];


const peopleAlsoBooked = [
  {
    id: 1,
    name: "Hair Botox",
    image: "/img/service-img1.png",
    offer: "10% off"
  },
  {
    id: 2,
    name: "Keratin Treatment",
    image: "/img/service-img1.png",
    offer: "15% off"
  },
  {
    id: 3,
    name: "Hair Spa",
    image: "/img/service-img1.png",
    offer: "20% off"
  }
];

export default function Page() {
  const [successOpen, setSuccessOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [rescheduleSuccessOpen, setRescheduleSuccessOpen] = useState(false);
  const [slotDate, setSlotDate] = useState("13 Nov 2025, Thu");
  const [slotTime, setSlotTime] = useState("02:30 PM");
  const [selectedDay, setSelectedDay] = useState("Fri 07");
  const [selectedTime, setSelectedTime] = useState("02:30 PM");

  useEffect(() => {
    const onAdd = e => { e.preventDefault(); setSuccessOpen(true); };
    const onReschedule = e => { e.preventDefault(); setRescheduleOpen(true); };
    const addBtns = Array.from(document.querySelectorAll(".add-btn"));
    const resBtns = Array.from(document.querySelectorAll(".reschedule-btn"));
    addBtns.forEach(b => b.addEventListener("click", onAdd));
    resBtns.forEach(b => b.addEventListener("click", onReschedule));
    const onBooked = evt => {
      const d = evt.detail || {};
      setSlotDate(d.dateLabel || "13 Nov 2025, Thu");
      setSlotTime(d.time || "02:30 PM");
      setSuccessOpen(true);
    };
    window.addEventListener("booking:success", onBooked);
    return () => {
      addBtns.forEach(b => b.removeEventListener("click", onAdd));
      resBtns.forEach(b => b.removeEventListener("click", onReschedule));
      window.removeEventListener("booking:success", onBooked);
    };
  }, []);

  const closeAll = () => { setSuccessOpen(false); setRescheduleOpen(false); setRescheduleSuccessOpen(false); };

  const times = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
    "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
    "08:00 PM", "08:30 PM", "09:00 PM"
  ];
  const days = ["Fri 07", "Sat 08", "Sun 09", "Mon 10", "Tue 11", "Wed 12", "Thu 13"];


  return (
    <section className="cart-page-wrapper">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h2 className="cart-title">CART</h2>

            <h3 className="add-service">Added Services</h3>

            <div className="cart-services">
              {services.map((item) => (
                <ServiceItem key={item.id} item={item} />
              ))}
            </div>

            <p className="terms-text">
              <strong className="highlight">Terms & Conditions:</strong> Your total bill
              could be varied according to the consultation and a few factors such as hair
              type, hair analysis, hair length etc.
            </p>

            <h3 className="people-title">People also booked</h3>
            <div className="people-list">
              {peopleAlsoBooked.map((item) => (
                <PeopleItem key={item.id} item={item} />
              ))}
            </div>
          </div>
          <div className="col-md-6">
            <div className="right-selector">
              <h6 className="input-label">Book your slot</h6>
              <div className="slot-days">
                {days.map(d => (
                  <div key={d} className={"slot-day " + (d === selectedDay ? "active" : "")} onClick={() => setSelectedDay(d)}>
                    <span className="day">{d.split(" ")[0]}</span>
                    <span className="date">{d.split(" ")[1]}</span>
                  </div>
                ))}
              </div>
              <h3 className="label-headig">Select time</h3>
              <div className="time-grid">
                {times.map(t => (
                  <div key={t} className={"time-item " + (t === selectedTime ? "active" : "")} onClick={() => setSelectedTime(t)}>{t}</div>
                ))}
              </div>
              {/* <div className="mt-3">
                <button className="btn auth-primary-btn" onClick={() => { setRescheduleOpen(false); setRescheduleSuccessOpen(true); }}>Reschedule Booking</button>
              </div> */}
              <h3 className="input-label">Preferred stylist</h3>
              <input
                className="input-field"
                type="text"
                placeholder="Mention the stylists (optional)"
              />

              <h3 className="input-label">Your details</h3>

              <input
                className="input-field"
                type="text"
                placeholder="Your Name"
              />

              <input
                className="input-field"
                type="text"
                placeholder="Your mobile number"
              />

              <div className="payment-row">
                <span className="pay-text">
                  <b>Payment:</b> To be done at Salon
                </span>

                <span className="pay-total">
                  <span className="highlight">Total amount:</span> ₹2,500/-
                  <span className="old-price"> ₹4350/- </span>
                </span>
              </div>

              <button className="book-btn">Book slot</button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
