import React, { useEffect, useRef, useState } from 'react';
import { FaHeartbeat, FaStethoscope, FaAmbulance, FaClock, FaUserMd, FaHospital } from 'react-icons/fa';
import '../Style/InfoCards.css';

const InfoCards = () => {
  const [showCards, setShowCards] = useState(false);
  const sectionRef = useRef(null);

  const cardsData = [
    {
      id: 1,
      icon: <FaHeartbeat />,
      title: "24/7 Emergency Care",
      description: "Round-the-clock cardiac emergency services",
      highlight: "Immediate Response"
    },
    {
      id: 2,
      icon: <FaStethoscope />,
      title: "Expert Cardiologists",
      description: "30+ experienced heart specialists",
      highlight: "Best in Class"
    },
    {
      id: 3,
      icon: <FaAmbulance />,
      title: "Advanced Technology",
      description: "State-of-the-art cath labs & equipment",
      highlight: "Modern Facilities"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowCards(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="info-cards-wrapper" ref={sectionRef}>
      <div className="info-cards-container">
        {cardsData.map((card, index) => (
          <div 
            key={card.id} 
            className={`info-card ${showCards ? 'show' : ''}`}
            style={{ transitionDelay: `${index * 0.15}s` }}
          >
            <div className="info-card-icon">
              {card.icon}
            </div>
            <div className="info-card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="card-highlight">{card.highlight}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoCards;