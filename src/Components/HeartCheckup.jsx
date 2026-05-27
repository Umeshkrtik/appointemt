import React, { useState, useEffect } from 'react';
import { 
  FaHeartbeat, 
  FaStethoscope, 
  FaMicroscope, 
  FaCalendarCheck, 
  FaUserMd, 
  FaClock, 
  FaShieldAlt, 
  FaChartLine,
  FaClipboardList,
  FaTachometerAlt,
  FaTint,
  FaLungs,
  FaWeight,
  FaArrowRight,
  FaCheckCircle,
  FaPhoneAlt
} from 'react-icons/fa';
import '../Style/HeartCheckup.css';

const HeartCheckup = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const packages = [
    {
      id: 1,
      name: "Basic Heart Checkup",
      price: "₹1,999",
      originalPrice: "₹3,999",
      duration: "30-45 mins",
      tests: [
        "Complete Medical History",
        "Physical Examination",
        "ECG (Electrocardiogram)",
        "Blood Pressure Check",
        "Pulse Rate Analysis",
        "BMI Assessment"
      ],
      features: [
        "Report within 2 hours",
        "Doctor Consultation",
        "Basic Health Assessment"
      ],
      popular: false
    },
    {
      id: 2,
      name: "Advanced Heart Checkup",
      price: "₹4,999",
      originalPrice: "₹8,999",
      duration: "60-90 mins",
      tests: [
        "Everything in Basic Package",
        "2D Echocardiography",
        "Stress Test (TMT)",
        "Lipid Profile",
        "Blood Sugar (Fasting)",
        "Kidney Function Test",
        "Chest X-Ray"
      ],
      features: [
        "Report within 4 hours",
        "Senior Cardiologist Consultation",
        "Lifestyle Recommendations"
      ],
      popular: true
    },
    {
      id: 3,
      name: "Comprehensive Heart Checkup",
      price: "₹9,999",
      originalPrice: "₹15,999",
      duration: "2-3 hours",
      tests: [
        "Everything in Advanced Package",
        "Holter Monitoring (24hrs)",
        "Cardiac CT Angiography",
        "Carotid Ultrasound",
        "Complete Blood Count",
        "Thyroid Profile",
        "Urine Analysis",
        "Nutritional Assessment"
      ],
      features: [
        "Report within 24 hours",
        "Chief Cardiologist Consultation",
        "Personalized Diet & Exercise Plan",
        "1 Year Health Tracking"
      ],
      popular: false
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaUserMd />,
      title: "Expert Cardiologists",
      description: "Consult with India's best heart specialists"
    },
    {
      icon: <FaMicroscope />,
      title: "Advanced Technology",
      description: "State-of-the-art diagnostic equipment"
    },
    {
      icon: <FaClock />,
      title: "Quick Reports",
      description: "Fast and accurate test results"
    },
    {
      icon: <FaShieldAlt />,
      title: "Safe & Hygienic",
      description: "Strict sterilization protocols"
    },
    {
      icon: <FaChartLine />,
      title: "Accurate Diagnosis",
      description: "Precision testing with advanced analytics"
    },
    {
      icon: <FaCalendarCheck />,
      title: "Easy Booking",
      description: "Online & offline appointment options"
    }
  ];

  const preparationTips = [
    "Fasting for 8-10 hours before blood tests",
    "Avoid caffeine and alcohol for 24 hours",
    "Wear comfortable, loose-fitting clothes",
    "Bring previous medical records if any",
    "Inform about medications you're taking",
    "Avoid heavy exercise before the checkup"
  ];

  const stats = [
    { value: "50,000+", label: "Checkups Done", icon: "❤️" },
    { value: "98%", label: "Accuracy Rate", icon: "📊" },
    { value: "30+", label: "Expert Doctors", icon: "👨‍⚕️" },
    { value: "24/7", label: "Support Available", icon: "🕐" }
  ];

  return (
    <div className="heart-checkup-container">
      {/* Hero Section */}
      <section className="checkup-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <FaHeartbeat className="heart-pulse" />
            Preventive Heart Care
          </div>
          <h1 className="hero-title">
            Complete <span className="highlight">Heart Checkup</span> Packages
          </h1>
          <p className="hero-description">
            Early detection saves lives. Get a comprehensive heart health assessment 
            with our advanced diagnostic packages at Rajeev Heart Center.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              <FaCalendarCheck /> Book Your Checkup
            </button>
            <button className="btn-secondary">
              <FaPhoneAlt /> Call for Query
            </button>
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

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaHeartbeat /> Why Choose Us
          </span>
          <h2 className="section-title">Why Rajeev Heart Center?</h2>
          <p className="section-description">
            We combine expertise, technology, and compassion to provide the best heart care
          </p>
        </div>
        <div className="why-choose-grid">
          {whyChooseUs.map((item, index) => (
            <div 
              key={index} 
              className={`why-card ${animateCards ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaClipboardList /> Our Packages
          </span>
          <h2 className="section-title">Heart Checkup Packages</h2>
          <p className="section-description">
            Choose the right package based on your age, risk factors, and health goals
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <div 
              key={pkg.id} 
              className={`package-card ${pkg.popular ? 'popular' : ''} ${animateCards ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {pkg.popular && <div className="popular-badge">Most Popular</div>}
              <div className="package-header">
                <h3>{pkg.name}</h3>
                <div className="price">
                  <span className="current-price">{pkg.price}</span>
                  <span className="original-price">{pkg.originalPrice}</span>
                </div>
                <div className="duration">
                  <FaClock /> {pkg.duration}
                </div>
              </div>
              <div className="package-body">
                <div className="tests-list">
                  <h4>Tests Included:</h4>
                  <ul>
                    {pkg.tests.map((test, i) => (
                      <li key={i}>
                        <FaCheckCircle className="check-icon" />
                        {test}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="features-list">
                  <h4>Features:</h4>
                  <ul>
                    {pkg.features.map((feature, i) => (
                      <li key={i}>
                        <FaArrowRight className="feature-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="package-footer">
                <button className="package-btn">Book This Package</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Preparation Tips Section */}
      <section className="preparation-section">
        <div className="preparation-content">
          <div className="preparation-text">
            <span className="preparation-badge">
              <FaClipboardList /> Preparation Guide
            </span>
            <h2>How to Prepare for Your Heart Checkup?</h2>
            <p>Follow these simple guidelines to ensure accurate test results</p>
            <ul className="preparation-list">
              {preparationTips.map((tip, index) => (
                <li key={index}>
                  <FaCheckCircle className="tip-icon" />
                  {tip}
                </li>
              ))}
            </ul>
            <button className="download-btn">
              Download Preparation Guide
            </button>
          </div>
          <div className="preparation-image">
            <div className="image-placeholder">
              <FaHeartbeat className="heart-large" />
              <div className="pulse-animation"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="included-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaTachometerAlt /> What's Included
          </span>
          <h2 className="section-title">Comprehensive Heart Assessment</h2>
          <p className="section-description">
            Our heart checkup includes a complete evaluation of your cardiovascular health
          </p>
        </div>

        <div className="included-grid">
          <div className="included-card">
            <div className="included-icon">❤️</div>
            <h3>Medical History Review</h3>
            <p>Detailed analysis of your health history, family history, and risk factors</p>
          </div>
          <div className="included-card">
            <div className="included-icon">🩺</div>
            <h3>Physical Examination</h3>
            <p>Complete physical exam including BP, pulse, and heart sound analysis</p>
          </div>
          <div className="included-card">
            <div className="included-icon">📊</div>
            <h3>Diagnostic Tests</h3>
            <p>ECG, ECHO, Stress Test, Blood tests, and more as per package</p>
          </div>
          <div className="included-card">
            <div className="included-icon">👨‍⚕️</div>
            <h3>Doctor Consultation</h3>
            <p>Detailed consultation with experienced cardiologists</p>
          </div>
          <div className="included-card">
            <div className="included-icon">📋</div>
            <h3>Health Report</h3>
            <p>Comprehensive report with personalized recommendations</p>
          </div>
          <div className="included-card">
            <div className="included-icon">💪</div>
            <h3>Follow-up Plan</h3>
            <p>Customized diet, exercise, and lifestyle modification plan</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-icon-large">❤️</div>
          <h2 className="cta-title">Don't Wait for Symptoms</h2>
          <p className="cta-description">
            Early detection can prevent serious heart conditions. Book your heart checkup today!
          </p>
          <div className="cta-buttons">
            <button className="cta-primary">
              <FaCalendarCheck /> Book Appointment Now
            </button>
            <button className="cta-secondary">
              <FaPhoneAlt /> Call: +91-123-456-7890
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeartCheckup;