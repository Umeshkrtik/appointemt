import React, { useState, useEffect } from 'react';
import { 
  FaHeartbeat, 
  FaAmbulance, 
  FaClock, 
  FaCalendarCheck, 
  FaUserMd, 
  FaPhoneAlt, 
  FaShieldAlt, 
  FaChartLine,
  FaClipboardList,
  FaTachometerAlt,
  FaArrowRight,
  FaCheckCircle,
  FaHospital,
  FaHandHoldingHeart,
  FaProcedures,
  FaMicroscope,
  FaStethoscope,
  FaInfoCircle,
  FaRegClock
} from 'react-icons/fa';
import '../Style/EmergencyCare.css';

const EmergencyCare = () => {
  const [animateCards, setAnimateCards] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const features = [
    {
      icon: <FaAmbulance />,
      title: "24/7 Emergency Response",
      description: "Round-the-clock emergency services with rapid response team"
    },
    {
      icon: <FaClock />,
      title: "Golden Hour Care",
      description: "Critical care within the golden hour for best outcomes"
    },
    {
      icon: <FaUserMd />,
      title: "Expert Emergency Team",
      description: "Specialized emergency physicians and cardiologists available 24/7"
    },
    {
      icon: <FaMicroscope />,
      title: "Advanced Life Support",
      description: "Fully equipped ALS ambulances and emergency equipment"
    },
    {
      icon: <FaHospital />,
      title: "Dedicated Cardiac ICU",
      description: "Specialized CCU with 24/7 monitoring and care"
    },
    {
      icon: <FaHeartbeat />,
      title: "Rapid Intervention",
      description: "Immediate primary angioplasty and emergency procedures"
    }
  ];

  const emergencyServices = [
    {
      icon: <FaHeartbeat />,
      title: "Heart Attack Care",
      description: "Immediate treatment for STEMI and NSTEMI heart attacks",
      responseTime: "Within 60 minutes"
    },
    {
      icon: <FaStethoscope />,
      title: "Cardiac Arrest",
      description: "Advanced cardiac life support and resuscitation",
      responseTime: "Immediate response"
    },
    {
      icon: <FaProcedures />,
      title: "Emergency Angioplasty",
      description: "Primary PCI for heart attack patients",
      responseTime: "Within 90 minutes"
    },
    {
      icon: <FaHandHoldingHeart />,
      title: "Heart Failure Crisis",
      description: "Management of acute heart failure and pulmonary edema",
      responseTime: "Immediate"
    },
    {
      icon: <FaTachometerAlt />,
      title: "Arrhythmia Management",
      description: "Emergency treatment for dangerous heart rhythms",
      responseTime: "Immediate"
    },
    {
      icon: <FaChartLine />,
      title: "Cardiac Monitoring",
      description: "Continuous ECG and vital signs monitoring",
      responseTime: "24/7 monitoring"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaAmbulance />,
      title: "Rapid Response",
      description: "Emergency team reaches you within minutes"
    },
    {
      icon: <FaUserMd />,
      title: "Specialized Team",
      description: "Dedicated cardiac emergency specialists"
    },
    {
      icon: <FaClock />,
      title: "24/7 Availability",
      description: "Round-the-clock emergency services"
    },
    {
      icon: <FaShieldAlt />,
      title: "Advanced Equipment",
      description: "State-of-the-art emergency facilities"
    }
  ];

  const emergencyProtocol = [
    {
      step: 1,
      title: "Emergency Call",
      description: "Call our 24/7 emergency helpline for immediate assistance"
    },
    {
      step: 2,
      title: "Ambulance Dispatch",
      description: "ALS ambulance dispatched with emergency medical team"
    },
    {
      step: 3,
      title: "On-Site Care",
      description: "Initial assessment and life-saving interventions at site"
    },
    {
      step: 4,
      title: "Transport to Hospital",
      description: "Stable transport with continuous cardiac monitoring"
    },
    {
      step: 5,
      title: "Emergency Room",
      description: "Direct admission to cardiac emergency department"
    },
    {
      step: 6,
      title: "Definitive Care",
      description: "Immediate life-saving procedures and treatment"
    }
  ];

  const warningSigns = [
    "Chest pain or discomfort",
    "Shortness of breath",
    "Pain in arm, back, neck, or jaw",
    "Nausea, indigestion, or heartburn",
    "Cold sweat",
    "Lightheadedness or dizziness",
    "Extreme fatigue",
    "Irregular heartbeat"
  ];

  const faqs = [
    {
      question: "When should I call an ambulance for chest pain?",
      answer: "Call emergency services immediately if you experience chest pain lasting more than 5 minutes, especially if accompanied by shortness of breath, nausea, cold sweat, or pain spreading to arm/jaw. Don't wait or drive yourself to the hospital."
    },
    {
      question: "What is the 'golden hour' in heart attack?",
      answer: "The 'golden hour' refers to the critical first 60 minutes after a heart attack when emergency treatment is most effective. Prompt treatment during this time significantly reduces heart damage and improves survival rates."
    },
    {
      question: "Does your hospital have 24/7 cath lab facilities?",
      answer: "Yes, we have a fully equipped cath lab operating 24/7 for emergency angioplasty and primary PCI procedures. Our team is always ready to perform life-saving interventions."
    },
    {
      question: "Do you provide ambulance services?",
      answer: "Yes, we have a fleet of advanced life support ambulances equipped with cardiac monitors, defibrillators, ventilators, and emergency medications. Our ambulances are staffed with trained paramedics."
    },
    {
      question: "What should I do if someone is having a heart attack?",
      answer: "Call emergency services immediately. Make the person sit down and rest. If they're not allergic, give them aspirin to chew. If they become unconscious, start CPR immediately until help arrives."
    },
    {
      question: "How quickly can you perform emergency angioplasty?",
      answer: "Our goal is to perform primary angioplasty within 60-90 minutes of patient arrival. We maintain very low door-to-balloon times through efficient protocols and dedicated teams."
    }
  ];

  const stats = [
    { value: "1,000+", label: "Emergency Cases/Month", icon: "🚑" },
    { value: "30 mins", label: "Average Response Time", icon: "⏰" },
    { value: "99%", label: "Emergency Survival Rate", icon: "❤️" },
    { value: "24/7", label: "Cath Lab Available", icon: "🏥" }
  ];

  return (
    <div className="emergency-container">
      {/* Hero Section */}
      <section className="emergency-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <FaAmbulance className="ambulance-pulse" />
            24/7 Emergency Cardiac Care
          </div>
          <h1 className="hero-title">
            <span className="highlight">Emergency</span> Heart Care
          </h1>
          <p className="hero-description">
            Life-saving cardiac emergency services available 24/7. Our expert team is always ready 
            to provide immediate care for heart attacks and other cardiac emergencies at Rajeev Heart Center.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary emergency-btn">
              <FaPhoneAlt /> Call Emergency: +91-123-456-7890
            </button>
            <button className="btn-secondary">
              <FaAmbulance /> Book Ambulance
            </button>
          </div>
          <div className="emergency-tagline">
            <span className="blink-dot"></span>
            Emergency Services Available 24/7
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 32L48 37.3C96 42.7 192 53.3 288 58.7C384 64 480 64 576 58.7C672 53.3 768 42.7 864 48C960 53.3 1056 74.7 1152 80C1248 85.3 1344 74.7 1392 69.3L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features Section */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaHeartbeat /> Emergency Features
          </span>
          <h2 className="section-title">Why Choose Our Emergency Care</h2>
          <p className="section-description">
            Rapid response, expert care, and advanced facilities for cardiac emergencies
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`feature-card ${animateCards ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Services Section */}
      <section className="services-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaProcedures /> Emergency Services
          </span>
          <h2 className="section-title">Cardiac Emergency Services</h2>
          <p className="section-description">
            Comprehensive emergency care for all cardiac conditions
          </p>
        </div>
        <div className="services-grid">
          {emergencyServices.map((service, index) => (
            <div 
              key={index} 
              className={`service-card ${animateCards ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="response-time">
                <FaRegClock /> Response: {service.responseTime}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Warning Signs Section */}
      <section className="warning-section">
        <div className="warning-content">
          <div className="warning-text">
            <span className="warning-badge">
              <FaHeartbeat /> Know the Signs
            </span>
            <h2>Heart Attack Warning Signs</h2>
            <p>Don't ignore these symptoms. Seek emergency care immediately.</p>
            <div className="warning-grid">
              {warningSigns.map((sign, index) => (
                <div key={index} className="warning-item">
                  <FaCheckCircle className="warning-icon" />
                  <span>{sign}</span>
                </div>
              ))}
            </div>
            <div className="emergency-message">
              <strong>⚠️ If you or someone near you experiences these symptoms, call emergency services immediately!</strong>
            </div>
          </div>
          <div className="warning-image">
            <div className="heart-attack-animation">
              <div className="pain-area"></div>
              <FaHeartbeat className="warning-heart" />
              <div className="warning-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Protocol Section */}
      <section className="protocol-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaTachometerAlt /> Emergency Protocol
          </span>
          <h2 className="section-title">What to Expect During Emergency</h2>
          <p className="section-description">
            Our streamlined emergency response protocol ensures rapid care
          </p>
        </div>
        <div className="protocol-timeline">
          {emergencyProtocol.map((step, index) => (
            <div key={index} className="protocol-step">
              <div className="step-number">{step.step}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < emergencyProtocol.length - 1 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="why-choose-content">
          <div className="why-choose-text">
            <span className="why-choose-badge">
              <FaInfoCircle /> Why Choose Us
            </span>
            <h2>Why Rajeev Heart Center for Cardiac Emergencies?</h2>
            <p>We provide the fastest and most comprehensive cardiac emergency care</p>
            <div className="why-choose-grid-small">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="why-item">
                  <div className="why-item-icon">{item.icon}</div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="learn-more-btn">Emergency Contact →</button>
          </div>
          <div className="why-choose-image">
            <div className="emergency-animation">
              <div className="ambulance-icon">
                <FaAmbulance className="ambulance-moving" />
              </div>
              <div className="emergency-room">
                <div className="heart-rate-monitor">
                  <div className="ecg-line"></div>
                  <span className="heart-rate-value">72 BPM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-icon-large">🚑</div>
          <h2 className="cta-title">In Case of Cardiac Emergency</h2>
          <p className="cta-description">
            Don't wait. Every minute counts. Call us immediately for rapid emergency response.
          </p>
          <div className="emergency-numbers">
            <div className="emergency-number-card">
              <FaPhoneAlt />
              <div>
                <h3>Emergency Helpline</h3>
                <p className="emergency-number">+91-123-456-7890</p>
              </div>
            </div>
            <div className="emergency-number-card">
              <FaAmbulance />
              <div>
                <h3>Ambulance Service</h3>
                <p className="emergency-number">108 (Toll Free)</p>
              </div>
            </div>
          </div>
          <div className="cta-buttons">
            <button className="cta-primary">
              <FaPhoneAlt /> Call Now
            </button>
            <button className="cta-secondary">
              <FaCalendarCheck /> Save Contact
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmergencyCare;