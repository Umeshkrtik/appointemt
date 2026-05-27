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
  FaRegClock,
  FaHospital,
  FaHandHoldingHeart,
  FaProcedures,
  FaBandAid
} from 'react-icons/fa';
import '../Style/BypassSurgery.css';

const BypassSurgery = () => {
  const [animateCards, setAnimateCards] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const features = [
    {
      icon: <FaMicroscope />,
      title: "Advanced Surgical Techniques",
      description: "Minimally invasive and robotic-assisted bypass surgery for faster recovery"
    },
    {
      icon: <FaUserMd />,
      title: "Expert Cardiac Surgeons",
      description: "Performed by highly experienced cardiothoracic surgeons"
    },
    {
      icon: <FaClock />,
      title: "Faster Recovery",
      description: "Reduced hospital stay with modern post-operative care"
    },
    {
      icon: <FaShieldAlt />,
      title: "High Success Rate",
      description: "98% success rate with comprehensive safety protocols"
    },
    {
      icon: <FaHospital />,
      title: "Modern Infrastructure",
      description: "State-of-the-art operation theatres and ICU facilities"
    },
    {
      icon: <FaHandHoldingHeart />,
      title: "Comprehensive Care",
      description: "Complete pre and post-surgery rehabilitation program"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaMicroscope />,
      title: "Beating Heart Surgery",
      description: "Off-pump bypass surgery without heart-lung machine"
    },
    {
      icon: <FaUserMd />,
      title: "Top Cardiac Surgeons",
      description: "Team of internationally trained heart specialists"
    },
    {
      icon: <FaClock />,
      title: "Minimal Waiting Time",
      description: "Quick scheduling and reduced waiting period"
    },
    {
      icon: <FaShieldAlt />,
      title: "Comprehensive Safety",
      description: "Strict infection control and safety protocols"
    }
  ];

  const preparationTips = [
    "Stop smoking at least 4 weeks before surgery",
    "Inform about all medications you're taking",
    "Complete all pre-surgery tests as advised",
    "Arrange for post-surgery care at home",
    "Discuss any allergies with your doctor",
    "Follow dietary instructions before surgery"
  ];

  const recoveryTips = [
    "Follow medication schedule strictly",
    "Attend cardiac rehabilitation program",
    "Walk daily as advised by doctor",
    "Avoid heavy lifting for 6-8 weeks",
    "Maintain heart-healthy diet",
    "Regular follow-up appointments"
  ];

  const procedureSteps = [
    {
      step: 1,
      title: "Pre-Surgery Evaluation",
      description: "Complete cardiac assessment, blood tests, and anesthesia consultation"
    },
    {
      step: 2,
      title: "Surgery Preparation",
      description: "You'll be given anesthesia. The surgical team prepares the bypass grafts"
    },
    {
      step: 3,
      title: "Bypass Procedure",
      description: "Surgeons create new pathways for blood flow around blocked arteries"
    },
    {
      step: 4,
      title: "ICU Recovery",
      description: "Close monitoring in ICU for 24-48 hours after surgery"
    },
    {
      step: 5,
      title: "Ward Care",
      description: "Continued recovery with physiotherapy and medication management"
    },
    {
      step: 6,
      title: "Rehabilitation",
      description: "Cardiac rehab program for complete recovery and lifestyle changes"
    }
  ];

  const faqs = [
    {
      question: "What is bypass surgery?",
      answer: "Coronary Artery Bypass Grafting (CABG) is a surgical procedure that creates new pathways for blood to flow around blocked coronary arteries, improving blood flow to the heart muscle."
    },
    {
      question: "How long does bypass surgery take?",
      answer: "The surgery typically takes 3-6 hours depending on the number of bypasses needed. This includes preparation, the procedure itself, and closing the incision."
    },
    {
      question: "How long is hospital stay after bypass surgery?",
      answer: "Most patients stay in the hospital for 5-7 days, including 1-2 days in ICU. Recovery time may vary based on individual factors."
    },
    {
      question: "What is the success rate of bypass surgery?",
      answer: "Bypass surgery has a very high success rate of 98-99% in healthy patients. Our center maintains excellent outcomes with experienced surgeons and modern facilities."
    },
    {
      question: "How long does it take to recover completely?",
      answer: "Initial recovery takes 6-8 weeks. Most patients return to normal activities within 2-3 months. Full recovery and benefits are seen within 6 months to 1 year."
    },
    {
      question: "Is bypass surgery better than angioplasty?",
      answer: "It depends on the condition. Bypass surgery is often recommended for multiple blockages, left main disease, or diabetes patients. Your cardiologist will recommend the best option."
    }
  ];

  const stats = [
    { value: "5,000+", label: "Bypass Surgeries", icon: "❤️" },
    { value: "98.5%", label: "Success Rate", icon: "📊" },
    { value: "15+", label: "Expert Surgeons", icon: "👨‍⚕️" },
    { value: "24/7", label: "ICU Facility", icon: "🏥" }
  ];

  const packages = [
    {
      name: "Single Bypass",
      price: "₹2,50,000",
      originalPrice: "₹3,50,000",
      features: [
        "Pre-surgery Evaluation",
        "Single Bypass Surgery",
        "3 Days ICU Stay",
        "7 Days Hospital Stay",
        "Surgeon & Anesthesia Fees",
        "Basic Medications"
      ]
    },
    {
      name: "Double Bypass",
      price: "₹3,50,000",
      originalPrice: "₹4,80,000",
      features: [
        "Everything in Single Bypass",
        "Double Bypass Procedure",
        "Extended ICU Care",
        "Post-op Physiotherapy",
        "Cardiac Rehab Program",
        "1 Year Follow-up"
      ],
      popular: true
    },
    {
      name: "Triple/Quadruple Bypass",
      price: "₹4,80,000",
      originalPrice: "₹6,50,000",
      features: [
        "Everything in Double Bypass",
        "Multiple Bypass Grafts",
        "Extended Hospital Stay",
        "Advanced Monitoring",
        "Comprehensive Rehab",
        "Lifetime Health Tracking"
      ]
    }
  ];

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="bypass-container">
      {/* Hero Section */}
      <section className="bypass-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <FaHeartbeat className="heart-pulse" />
            Life-Saving Heart Surgery
          </div>
          <h1 className="hero-title">
            Coronary Artery <span className="highlight">Bypass Surgery</span>
          </h1>
          <p className="hero-description">
            Advanced cardiac bypass surgery to restore healthy blood flow to your heart. 
            Performed by expert cardiac surgeons with exceptional success rates at Rajeev Heart Center.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              <FaCalendarCheck /> Consult a Surgeon
            </button>
            <button className="btn-secondary">
              <FaPhoneAlt /> Call for Emergency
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
            <FaHeartbeat /> Why Choose Us
          </span>
          <h2 className="section-title">Advanced Bypass Surgery</h2>
          <p className="section-description">
            World-class cardiac surgery with compassionate care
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
            <FaFileInvoiceDollar /> Surgery Packages
          </span>
          <h2 className="section-title">Bypass Surgery Packages</h2>
          <p className="section-description">
            Affordable packages with transparent pricing and EMI options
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
                <button className="package-btn">Get Quote</button>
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
              <FaInfoCircle /> Excellence in Cardiac Surgery
            </span>
            <h2>Why Choose Rajeev Heart Center for Bypass Surgery?</h2>
            <p>We combine surgical expertise with advanced technology for best outcomes</p>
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
            <button className="learn-more-btn">Meet Our Surgeons →</button>
          </div>
          <div className="why-choose-image">
            <div className="surgery-animation">
              <div className="heart-model">
                <FaHeartbeat className="surgery-heart" />
                <div className="bypass-grafts">
                  <div className="graft graft-1"></div>
                  <div className="graft graft-2"></div>
                  <div className="graft graft-3"></div>
                </div>
              </div>
              <div className="success-rate">
                <div className="rate-circle">
                  <span className="rate-number">98.5%</span>
                  <span className="rate-label">Success Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Procedure Steps Section */}
      <section className="procedure-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaProcedures /> Surgery Journey
          </span>
          <h2 className="section-title">What to Expect During Bypass Surgery</h2>
          <p className="section-description">
            Complete guide from pre-surgery to full recovery
          </p>
        </div>
        <div className="procedure-timeline">
          {procedureSteps.map((step, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-badge">{step.step}</div>
              <div className="timeline-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {index < procedureSteps.length - 1 && <div className="timeline-connector"></div>}
            </div>
          ))}
        </div>
      </section>

      {/* Preparation & Recovery Section */}
      <section className="preparation-recovery-section">
        <div className="preparation-content">
          <div className="preparation-text">
            <span className="preparation-badge">
              <FaClipboardList /> Before Surgery
            </span>
            <h2>How to Prepare for Bypass Surgery?</h2>
            <p>Follow these important guidelines before your procedure</p>
            <ul className="preparation-list">
              {preparationTips.map((tip, index) => (
                <li key={index}>
                  <FaCheckCircle className="tip-icon" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div className="recovery-text">
            <span className="recovery-badge">
              <FaBandAid /> After Surgery
            </span>
            <h2>Recovery & Rehabilitation</h2>
            <p>Essential tips for smooth recovery after bypass surgery</p>
            <ul className="recovery-list">
              {recoveryTips.map((tip, index) => (
                <li key={index}>
                  <FaCheckCircle className="tip-icon" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaHeartbeat /> Key Benefits
          </span>
          <h2 className="section-title">Benefits of Bypass Surgery at Our Center</h2>
          <p className="section-description">
            Patient-centered care with exceptional outcomes
          </p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🎯</div>
            <h3>Long-lasting Results</h3>
            <p>Bypass grafts can last 10-15 years with proper care</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Improved Quality of Life</h3>
            <p>Return to normal activities without chest pain</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Reduced Heart Attack Risk</h3>
            <p>Significantly lower risk of future heart attacks</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💊</div>
            <h3>Less Medication</h3>
            <p>Reduced dependence on heart medications</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">👨‍⚕️</div>
            <h3>Expert Follow-up Care</h3>
            <p>Regular monitoring and rehabilitation support</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Insurance Coverage</h3>
            <p>Cashless treatment with major insurance providers</p>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="faq-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaInfoCircle /> Frequently Asked Questions
          </span>
          <h2 className="section-title">Common Questions About Bypass Surgery</h2>
          <p className="section-description">
            Everything you need to know before your surgery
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
          <h2 className="cta-title">Take the First Step Toward a Healthier Heart</h2>
          <p className="cta-description">
            Consult with our expert cardiac surgeons to determine if bypass surgery is right for you.
          </p>
          <div className="cta-buttons">
            <button className="cta-primary">
              <FaCalendarCheck /> Schedule Consultation
            </button>
            <button className="cta-secondary">
              <FaPhoneAlt /> Emergency: +91-123-456-7890
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BypassSurgery;