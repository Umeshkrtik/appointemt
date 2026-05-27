import React from 'react';
import '../Style/About.css';

const About = () => {
  const services = [
    { id: 1, title: "Personalized Healthcare", description: "Routine blood tests to check for high cholesterol." },
    { id: 2, title: "Professional Team", description: "Routine blood tests to check for high cholesterol." },
    { id: 3, title: "Regularly Checkup", description: "Routine blood tests to check for high cholesterol." },
    { id: 4, title: "Nuclear Stress Testing", description: "Routine blood tests to check for high cholesterol." }
  ];

  return (
    <div className="health-layout">
      <div className="bg-shape"></div>
      <div className="container">
        {/* Contact row */}
        <div className="contact-row">
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <div className="contact-info">
             <h3>Support Line 24/7</h3>
            <p>+402) 435 796</p>
           </div>
          </div>
          <div className="contact-card">
            <div className="contact-icon">🗓️</div>
            <div className="contact-info">
              <h3>Online Schedule</h3>
              <p>+402) 435 796</p>
            </div>
          </div>
        </div>

        {/* Hero description */}
        <div className="description-section">
          <p className="hero-text">
            Globally mesh holistic experiences vis-a-vis distributed vortals. Completely leverage existing 24/7 markets impactful innovation parallel error-free solutions extend e-business catalysts turnkey e-business.
          </p>
        </div>

        {/* Services grid */}
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;