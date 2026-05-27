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
  FaSyringe,
  FaXRay,
  FaHospital
} from 'react-icons/fa';
import '../Style/Angiography.css';

const Angiography = () => {
  const [animateCards, setAnimateCards] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const features = [
    {
      icon: <FaMicroscope />,
      title: "Advanced Technology",
      description: "State-of-the-art digital cath lab with high-resolution imaging"
    },
    {
      icon: <FaUserMd/>,
      title: "Expert Interventionists",
      description: "Performed by experienced cardiac specialists"
    },
    {
      icon: <FaClock/>,
      title: "Quick Procedure",
      description: "Procedure completed in 30-45 minutes"
    },
    {
      icon: <FaShieldAlt/>,
      title: "Safe & Precise",
      description: "Minimal radiation with advanced safety protocols"
    },
    {
      icon: <FaHospital />,
      title: "Modern Facility",
      description: "Fully equipped cath lab with latest technology"
    },
    {
      icon: <FaChartLine />,
      title: "Accurate Results",
      description: "High-precision imaging for accurate diagnosis"
    }
  ];

  const whyChooseUs = [
    {
      icon: <FaMicroscope />,
      title: "Digital Cath Lab",
      description: "Latest generation flat panel detector for superior image quality"
    },
    {
      icon: <FaUserMd />,
      title: "Expert Team",
      description: "Experienced cardiologists and trained technicians"
    },
    {
      icon: <FaClock />,
      title: "Minimal Waiting",
      description: "Fast scheduling and reduced waiting time"
    },
    {
      icon: <FaShieldAlt />,
      title: "Safety First",
      description: "Strict radiation safety and infection control protocols"
    }
  ];

  const preparationTips = [
    "Fasting for 6-8 hours before the procedure",
    "Inform about all medications you're taking",
    "Discuss any allergies, especially to contrast dye",
    "Arrange for someone to drive you home",
    "Wear comfortable, loose-fitting clothes",
    "Remove jewelry and metal objects"
  ];

  const procedureSteps = [
    {
      step: 1,
      title: "Preparation",
      description: "You'll be given local anesthesia. A small incision is made in the groin or wrist area."
    },
    {
      step: 2,
      title: "Catheter Insertion",
      description: "A thin, flexible tube (catheter) is inserted into an artery and guided to your heart."
    },
    {
      step: 3,
      title: "Contrast Dye Injection",
      description: "Contrast dye is injected through the catheter to make your arteries visible on X-ray."
    },
    {
      step: 4,
      title: "Imaging",
      description: "X-ray images are taken to show blockages or narrowing in your coronary arteries."
    },
    {
      step: 5,
      title: "Recovery",
      description: "The catheter is removed, and pressure is applied to prevent bleeding."
    }
  ];

  const faqs = [
    {
      question: "What is angiography?",
      answer: "Angiography is a specialized X-ray procedure that uses contrast dye to visualize blood flow in your coronary arteries. It helps detect blockages, narrowing, or other abnormalities in the heart's blood vessels."
    },
    {
      question: "Is angiography painful?",
      answer: "The procedure is generally not painful. You'll receive local anesthesia at the insertion site, so you won't feel pain. Some patients may feel a warm sensation when the contrast dye is injected."
    },
    {
      question: "How long does angiography take?",
      answer: "The actual procedure typically takes 30-45 minutes. Including preparation and recovery time, you can expect to be at the hospital for 4-6 hours."
    },
    {
      question: "What are the risks of angiography?",
      answer: "Angiography is generally safe with minimal risks. Potential risks include bleeding, allergic reaction to contrast dye, kidney problems, or rarely, heart attack or stroke. Our expert team takes all precautions to minimize risks."
    },
    {
      question: "When will I get my results?",
      answer: "Your cardiologist can discuss the results immediately after the procedure. A detailed report will be provided within 24 hours."
    },
    {
      question: "How soon can I return to normal activities?",
      answer: "Most patients can return to normal activities within 2-3 days. Avoid heavy lifting and strenuous exercise for about a week as advised by your doctor."
    }
  ];

  const stats = [
    { value: "10,000+", label: "Angiographies Done", icon: "❤️" },
    { value: "99%", label: "Success Rate", icon: "📊" },
    { value: "30+", label: "Expert Doctors", icon: "👨‍⚕️" },
    { value: "24/7", label: "Emergency Service", icon: "🚑" }
  ];

  const packages = [
    {
      name: "Diagnostic Angiography",
      price: "₹12,999",
      originalPrice: "₹18,999",
      features: [
        "Coronary Angiography",
        "Contrast Dye",
        "Cath Lab Charges",
        "Procedure Room Charges",
        "Basic Consumables",
        "Technician Charges"
      ]
    },
    {
      name: "Angiography with Day Care",
      price: "₹18,999",
      originalPrice: "₹25,999",
      features: [
        "Everything in Diagnostic Package",
        "4-6 Hours Day Care Stay",
        "Post-Procedure Monitoring",
        "Nursing Care",
        "Basic Medications",
        "Doctor Follow-up"
      ],
      popular: true
    },
    {
      name: "Complete Cardiac Assessment",
      price: "₹29,999",
      originalPrice: "₹42,999",
      features: [
        "Everything in Day Care Package",
        "ECG, ECHO, TMT Included",
        "Lipid Profile & Blood Tests",
        "Senior Cardiologist Consultation",
        "Complete Health Report",
        "1 Year Health Tracking"
      ]
    }
  ];

  const toggleFaq = (index) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="angiography-container">
      {/* Hero Section */}
      <section className="angio-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <FaHeartbeat className="heart-pulse" />
            Advanced Cardiac Imaging
          </div>
          <h1 className="hero-title">
            <span className="highlight">Coronary Angiography</span>
          </h1>
          <p className="hero-description">
            Accurate diagnosis of heart blockages using state-of-the-art digital cath lab technology. 
            Safe, precise, and performed by expert cardiologists at Rajeev Heart Center.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              <FaCalendarCheck /> Book Angiography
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
          <h2 className="section-title">Why Choose Our Angiography</h2>
          <p className="section-description">
            Advanced technology with expert care for accurate diagnosis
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
            <FaFileInvoiceDollar /> Procedure Packages
          </span>
          <h2 className="section-title">Angiography Packages</h2>
          <p className="section-description">
            Affordable packages with transparent pricing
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
                <button className="package-btn">Book This Package</button>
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
            <h2>Why Choose Rajeev Heart Center for Angiography?</h2>
            <p>We provide the highest standard of cardiac care with advanced technology</p>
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
            <div className="cath-lab-animation">
              <div className="cath-lab-icon">
                <FaXRay className="xray-icon" />
              </div>
              <div className="heart-monitor">
                <div className="heart-line"></div>
                <FaHeartbeat className="monitor-heart" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Procedure Steps Section */}
      <section className="procedure-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaTachometerAlt /> Procedure Steps
          </span>
          <h2 className="section-title">What to Expect During Angiography</h2>
          <p className="section-description">
            Simple, step-by-step procedure for accurate diagnosis
          </p>
        </div>
        <div className="procedure-grid">
          {procedureSteps.map((step, index) => (
            <div key={index} className="procedure-card">
              <div className="procedure-step">{step.step}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className="step-connector"></div>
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
            <h2>How to Prepare for Angiography?</h2>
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
          <div className="preparation-image">
            <div className="image-placeholder">
              <div className="angio-icon-large">
                <FaSyringe />
              </div>
              <div className="pulse-animation"></div>
              <div className="blood-flow-animation">
                <div className="blood-drop"></div>
                <div className="blood-drop delay-1"></div>
                <div className="blood-drop delay-2"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaHeartbeat /> Benefits
          </span>
          <h2 className="section-title">Benefits of Angiography at Our Center</h2>
          <p className="section-description">
            Advanced care with patient-first approach
          </p>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🎯</div>
            <h3>Accurate Diagnosis</h3>
            <p>High-resolution imaging for precise detection of blockages</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>Quick Procedure</h3>
            <p>Fast and efficient procedure with minimal discomfort</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🛡️</div>
            <h3>Low Radiation</h3>
            <p>Advanced technology with reduced radiation exposure</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💊</div>
            <h3>Same Day Discharge</h3>
            <p>Most patients can go home the same day</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">👨‍⚕️</div>
            <h3>Expert Team</h3>
            <p>Performed by experienced interventional cardiologists</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h3>Affordable Cost</h3>
            <p>Competitive pricing with insurance coverage</p>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="faq-section">
        <div className="section-header">
          <span className="section-subtitle">
            <FaInfoCircle /> Frequently Asked Questions
          </span>
          <h2 className="section-title">Common Questions About Angiography</h2>
          <p className="section-description">
            Everything you need to know before your procedure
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
          <h2 className="cta-title">Book Your Angiography Today</h2>
          <p className="cta-description">
            Early diagnosis can save your heart. Schedule your angiography consultation now at Rajeev Heart Center.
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

export default Angiography;