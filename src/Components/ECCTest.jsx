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
  FaArrowRight,
  FaCheckCircle,
  FaPhoneAlt,
  FaInfoCircle,
  FaFileInvoiceDollar,
  FaRegClock
} from 'react-icons/fa';
import '../Style/ECCTest.css';

const ECCTest = () => {
  const [animateCards, setAnimateCards] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const features = [
    {
      icon: <FaClock />,
      title: "Quick Procedure",
      description: "Test completed in just 5-10 minutes"
    },
    {
      icon: <FaShieldAlt />,
      title: "Painless & Safe",
      description: "Non-invasive with no side effects"
    },
    {
      icon: <FaChartLine />,
      title: "Accurate Results",
      description: "High-precision digital ECG machines"
    },
    {
      icon: <FaUserMd />,
      title: "Expert Analysis",
      description: "Reviewed by senior cardiologists"
    },
    {
      icon: <FaRegClock />,
      title: "Quick Reports",
      description: "Reports available within 2 hours"
    },
    {
      icon: <FaFileInvoiceDollar />,
      title: "Affordable Pricing",
      description: "Cost-effective heart screening"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaMicroscope />,
      title: "Advanced Technology",
      description: "12-lead digital ECG with computerized interpretation"
    },
    {
      icon: <FaUserMd />,
      title: "Expert Cardiologists",
      description: "Results interpreted by experienced heart specialists"
    },
    {
      icon: <FaClock />,
      title: "Fast Service",
      description: "Minimal waiting time and quick reporting"
    },
    {
      icon: <FaShieldAlt />,
      title: "Hassle-Free",
      description: "No injections, no radiation, completely safe"
    }
  ];

  const preparationTips = [
    "Wear comfortable, loose-fitting clothes",
    "Avoid applying lotions or oils on chest",
    "Inform about any medications you're taking",
    "Remove metal jewelry from chest area",
    "Stay relaxed during the procedure",
    "No special dietary restrictions needed"
  ];

  const whatToExpect = [
    {
      step: 1,
      title: "Preparation",
      description: "You'll lie down on an examination table. Electrodes will be attached to your chest, arms, and legs."
    },
    {
      step: 2,
      title: "Recording",
      description: "The machine records your heart's electrical activity for a few minutes while you lie still."
    },
    {
      step: 3,
      title: "Analysis",
      description: "The ECG tracing is analyzed by our expert cardiologists for any abnormalities."
    },
    {
      step: 4,
      title: "Results",
      description: "Your report will be ready within 2 hours with detailed interpretation."
    }
  ];

  const faqs = [
    {
      question: "What is an ECG test?",
      answer: "An ECG (Electrocardiogram) is a simple, painless test that records your heart's electrical activity. It helps detect heart rhythm problems, heart attacks, and other cardiac conditions."
    },
    {
      question: "Is ECG test painful?",
      answer: "No, ECG is completely painless. Electrodes are simply placed on your skin, and there are no needles or injections involved."
    },
    {
      question: "How long does an ECG take?",
      answer: "The actual recording takes only 5-10 minutes. Including preparation and consultation, the entire process takes about 30 minutes."
    },
    {
      question: "Do I need to prepare for ECG?",
      answer: "Preparation is minimal. Wear loose clothing, avoid applying lotions on your chest, and inform your doctor about any medications you're taking."
    },
    {
      question: "When will I get my results?",
      answer: "ECG results are typically available within 2 hours, followed by a cardiologist consultation for interpretation."
    }
  ];

  const stats = [
    { value: "50,000+", label: "ECGs Done", icon: "❤️" },
    { value: "99%", label: "Accuracy Rate", icon: "📊" },
    { value: "2 Hours", label: "Report Time", icon: "⏰" },
    { value: "30+", label: "Expert Centers", icon: "🏥" }
  ];

  const packages = [
    {
      name: "Standard ECG",
      price: "₹499",
      originalPrice: "₹999",
      features: [
        "12-Lead Digital ECG",
        "Computerized Interpretation",
        "Quick Report (2 hours)",
        "Basic Consultation"
      ]
    },
    {
      name: "ECG with Consultation",
      price: "₹999",
      originalPrice: "₹1,999",
      features: [
        "Everything in Standard ECG",
        "Senior Cardiologist Consultation",
        "Detailed Report Analysis",
        "Medical Advice & Recommendations"
      ],
      popular: true
    },
    {
      name: "ECG with Stress Test",
      price: "₹2,499",
      originalPrice: "₹4,999",
      features: [
        "Resting ECG + TMT",
        "Cardiologist Supervision",
        "Complete Stress Analysis",
        "Comprehensive Heart Health Report"
      ]
    }
  ];

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="ecg-test-container">
      {/* Hero Section */}
      <section className="ecg-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <FaHeartbeat className="heart-pulse" />
            Diagnostic Heart Test
          </div>
          <h1 className="hero-title">
            <span className="highlight">ECG Test</span> For Heart Health
          </h1>
          <p className="hero-description">
            Fast, painless, and accurate electrocardiogram testing to detect heart rhythm disorders, 
            past heart attacks, and other cardiac conditions at Rajeev Heart Center.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              <FaCalendarCheck /> Book ECG Test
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

      {/* Key Features Section */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaHeartbeat /> Key Features
          </span>
          <h2 className="section-title">Why Choose Our ECG Test</h2>
          <p className="section-description">
            Advanced technology with expert interpretation for accurate diagnosis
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

      {/* Packages Section */}
      <section className="packages-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaFileInvoiceDollar /> Test Packages
          </span>
          <h2 className="section-title">ECG Test Packages</h2>
          <p className="section-description">
            Choose the right package based on your requirements
          </p>
        </div>
        <div className="packages-grid">
          {packages.map((pkg, index) => (
            <div 
              key={index} 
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
              </div>
              <div className="package-body">
                <ul className="package-features">
                  {pkg.features.map((feature, i) => (
                    <li key={i}>
                      <FaCheckCircle className="check-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="package-footer">
                <button className="package-btn">Book This Test</button>
              </div>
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
            <h2>Why Choose Rajeev Heart Center for ECG?</h2>
            <p>We provide accurate, fast, and reliable ECG testing with expert analysis</p>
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
            <button className="learn-more-btn">Learn More →</button>
          </div>
          <div className="why-choose-image">
            <div className="ecg-animation">
              <div className="ecg-line">
                <div className="ecg-beat"></div>
              </div>
              <div className="heart-rate">
                <FaHeartbeat className="heart-icon-animation" />
                <span className="bpm">72 BPM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="expect-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaClipboardList /> What to Expect
          </span>
          <h2 className="section-title">Your ECG Test Journey</h2>
          <p className="section-description">
            Simple, quick, and comfortable procedure from start to finish
          </p>
        </div>
        <div className="expect-grid">
          {whatToExpect.map((item, index) => (
            <div key={index} className="expect-card">
              <div className="expect-step">{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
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
            <h2>How to Prepare for Your ECG Test?</h2>
            <p>Follow these simple guidelines for accurate results</p>
            <ul className="preparation-list">
              {preparationTips.map((tip, index) => (
                <li key={index}>
                  <FaCheckCircle className="tip-icon" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div className="preparation-image">
            <div className="image-placeholder">
              <div className="ecg-icon-large">
                <FaHeartbeat />
              </div>
              <div className="pulse-animation"></div>
              <div className="ecg-wave-animation">
                <svg viewBox="0 0 200 60">
                  <path d="M0 30 L20 30 L30 10 L40 50 L50 20 L60 40 L70 25 L80 35 L90 30 L100 30 L110 30 L120 30 L130 30 L140 30 L150 30 L160 30 L170 30 L180 30 L190 30 L200 30" 
                    stroke="#e74c3c" strokeWidth="2" fill="none" className="ecg-path"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="faq-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaInfoCircle /> Frequently Asked Questions
          </span>
          <h2 className="section-title">Common Questions About ECG</h2>
          <p className="section-description">
            Everything you need to know about ECG testing
          </p>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className={`faq-question ${faqOpen === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{faqOpen === index ? '−' : '+'}</span>
              </button>
              <div className={`faq-answer ${faqOpen === index ? 'show' : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-icon-large">❤️</div>
          <h2 className="cta-title">Book Your ECG Test Today</h2>
          <p className="cta-description">
            Early detection of heart problems can save lives. Schedule your ECG test now at Rajeev Heart Center.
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

export default ECCTest;