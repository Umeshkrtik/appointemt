import React from "react";
import "../Style/ContactBanner.css";

const ContactBanner = () => {
  return (
    <section className="contact-banner">
      <div className="dot-pattern">
        {Array.from({ length: 42 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <div className="stethoscope-icon">♡</div>
      <div className="green-corner"></div>

      <div className="plus plus-green">✚</div>
      <div className="plus plus-white">✚</div>

      <div className="network network-top"></div>
      <div className="network network-bottom"></div>

      <div className="contact-content">
        <h1>Contact</h1>
        <p>
          Home <span>›</span> <strong>Contact</strong>
        </p>
      </div>
    </section>
  );
};

export default ContactBanner;