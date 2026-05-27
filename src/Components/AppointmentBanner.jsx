import React from "react";
import "../Style/AppointmentBanner.css";

const AppointmentBanner = () => {
  return (
    <section className="appointment-banner">
      <div className="dot-pattern">
        {Array.from({ length: 36 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <div className="stethoscope">♡</div>

      <div className="green-corner"></div>
      <div className="plus plus-green">✚</div>
      <div className="plus plus-white">✚</div>

      <div className="network network-top"></div>
      <div className="network network-bottom"></div>

      <div className="banner-content">
        <h1>Appointments</h1>
        <p>
          Home <span>›</span> <strong>Appointments</strong>
        </p>
      </div>
    </section>
  );
};

export default AppointmentBanner;