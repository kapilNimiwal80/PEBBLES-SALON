"use client";
import { useEffect, useState } from "react";

export default function BookingModals() {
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
    "10:00 AM","10:30 AM","11:00 AM","11:30 AM",
    "12:00 PM","12:30 PM","01:00 PM","01:30 PM",
    "02:00 PM","02:30 PM","03:00 PM","03:30 PM",
    "04:00 PM","04:30 PM","05:00 PM","05:30 PM",
    "06:00 PM","06:30 PM","07:00 PM","07:30 PM",
    "08:00 PM","08:30 PM","09:00 PM"
  ];
  const days = ["Fri 07","Sat 08","Sun 09","Mon 10","Tue 11","Wed 12","Thu 13"];

  return (
    <>
      {successOpen && (
        <div className="popup-backdrop">
          <div className="modal-card">
            <button className="popup-close" onClick={closeAll}>×</button>
            <h5 className="success-title">Your booking has been successful</h5>
            <div className="modal-content">
              <p><b>Your Slot:</b> {slotDate} <span className="badge-today">Today</span></p>
              <p><b>Slot:</b> {slotTime}</p>
              <p><b>Stylists:</b> Manish & Anu</p>
              <p><b>Services:</b> Hair Spa, Manicure, Pedicure</p>
              <div className="modal-actions">
                <a href="#" className="btn auth-outline-btn" onClick={closeAll}>Contact us</a>
                <a href="/dashboard" className="btn auth-primary-btn">View bookings</a>
              </div>
            </div>
          </div>
        </div>
      )}

      {rescheduleOpen && (
        <div className="popup-backdrop">
          <div className="modal-card wide">
            <button className="popup-close" onClick={closeAll}>×</button>
            <div className="modal-grid-2">
              <div className="left-info">
                <h6>13 Nov 2025, Thu <span className="badge-today">Today</span></h6>
                <p><b>Scheduled slot:</b> 02:30 PM</p>
                <p><b>Stylists:</b> Manish & Anu</p>
                <p><b>Services:</b> Hair Spa, Manicure, Pedicure</p>
              </div>
              <div className="right-selector">
                <h6>Book your slot</h6>
                <div className="slot-days">
                  {days.map(d => (
                    <div key={d} className={"slot-day " + (d===selectedDay?"active":"")} onClick={()=>setSelectedDay(d)}>
                      <span className="day">{d.split(" ")[0]}</span>
                      <span className="date">{d.split(" ")[1]}</span>
                    </div>
                  ))}
                </div>
                <div className="time-grid">
                  {times.map(t => (
                    <div key={t} className={"time-item " + (t===selectedTime?"active":"")} onClick={()=>setSelectedTime(t)}>{t}</div>
                  ))}
                </div>
                <div className="mt-3">
                  <button className="btn auth-primary-btn" onClick={()=>{setRescheduleOpen(false); setRescheduleSuccessOpen(true);}}>Reschedule Booking</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {rescheduleSuccessOpen && (
        <div className="popup-backdrop">
          <div className="modal-card">
            <button className="popup-close" onClick={closeAll}>×</button>
            <h5 className="success-title">Your booking has been rescheduled successfully</h5>
            <div className="modal-content">
              <p><b>Your Slot:</b> 13 Nov 2025, Thu <span className="badge-today">Today</span></p>
              <p><b>Slot:</b> {selectedTime}</p>
              <p><b>Stylists:</b> Manish & Anu</p>
              <p><b>Services:</b> Hair Spa, Manicure, Pedicure</p>
              <div className="modal-actions">
                <a href="#" className="btn auth-outline-btn" onClick={closeAll}>Contact us</a>
                <a href="/dashboard" className="btn auth-primary-btn" onClick={closeAll}>View bookings</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
