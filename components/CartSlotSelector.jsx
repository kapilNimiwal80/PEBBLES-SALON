"use client";
import { useEffect, useMemo, useState } from "react";

export default function CartSlotSelector() {
  const [days, setDays] = useState([]);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const times = useMemo(() => [
    "10:00 AM","10:30 AM","11:00 AM","11:30 AM",
    "12:00 PM","12:30 PM","01:00 PM","01:30 PM",
    "02:00 PM","02:30 PM","03:00 PM","03:30 PM",
    "04:00 PM","04:30 PM","05:00 PM","05:30 PM",
    "06:00 PM","06:30 PM","07:00 PM","07:30 PM",
    "08:00 PM","08:30 PM","09:00 PM"
  ], []);
  const [selectedTime, setSelectedTime] = useState("02:30 PM");
  const [stylist, setStylist] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const d = new Date();
    const out = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(d);
      date.setDate(d.getDate() + i);
      out.push(date);
    }
    setDays(out);
  }, []);

  const formatDateLabel = (date) => {
    const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}, ${dayNames[date.getDay()]}`;
  };

  const handleBook = () => {
    const date = days[selectedDayIdx] || new Date();
    const detail = { dateLabel: formatDateLabel(date), time: selectedTime, stylist, name, mobile };
    window.dispatchEvent(new CustomEvent("booking:success", { detail }));
  };

  return (
    <>
      <h3 className="people-title">Book your slot</h3>
      <div className="slot-days">
        {days.map((d, idx) => (
          <div key={idx} className={"slot-day " + (idx===selectedDayIdx?"active":"")} onClick={()=>setSelectedDayIdx(idx)}>
            <span className="day">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]}</span>
            <span className="date">{String(d.getDate()).padStart(2,'0')}</span>
          </div>
        ))}
      </div>
      <div className="time-grid">
        {times.map(t => (
          <div key={t} className={"time-item " + (t===selectedTime?"active":"")} onClick={()=>setSelectedTime(t)}>{t}</div>
        ))}
      </div>
      <div className="mt-3">
        <h4 className="people-title" style={{fontSize:16}}>Preferred stylist</h4>
        <input className="form-control auth-input" placeholder="Mention the stylists (optional)" value={stylist} onChange={e=>setStylist(e.target.value)} />
      </div>
      <div className="mt-3">
        <h4 className="people-title" style={{fontSize:16}}>Your details</h4>
        <input className="form-control auth-input mb-2" placeholder="Your Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="form-control auth-input" placeholder="Your mobile number" value={mobile} onChange={e=>setMobile(e.target.value)} inputMode="numeric" maxLength={10} />
      </div>
       <div className="bottom-bar">
            <div className="price-details">
              <div className="left">
                Payment: <span>To be done at Salon</span>
              </div>
              <div className="right">
                <span className="highlight"> Amount:</span> <span className="amount">668</span>
                <span className="cut">₹3450/-</span>
              </div>
            </div>
            <button className="add-btn" >Add to Cart</button>
          </div>
    </>
  );
}
