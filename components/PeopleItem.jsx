"use client";

export default function PeopleItem({ item }) {
  return (
    <div className="people-item">
      <div className="offer-img-box">
        <img className="people-img" src={item.image} alt={item.name} />

        <span className="off-text">at {item.offer}</span>

        <button className="add-icon">
          <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
            <path
              d="M2.47295 6.13184V3.65984H0.000953138V2.47184H2.47295V-0.000164509H3.66095V2.47184H6.14495V3.65984H3.66095V6.13184H2.47295Z"
              fill="white"
            />
          </svg>
        </button>
      </div>

      <span className="people-name">{item.name}</span>
    </div>
  );
}
