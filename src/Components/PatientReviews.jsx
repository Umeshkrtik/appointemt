import React, { useState, useEffect, useRef } from 'react';
import '../Style/PatientReviews.css';

const PatientReviews = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState(null);
  const [animateCards, setAnimateCards] = useState(false);

  const reviews = [
    {
      id: 1,
      name: "Rajesh Sharma",
      location: "Delhi, India",
      age: 58,
      procedure: "Triple Bypass Surgery",
      rating: 5,
      date: "March 15, 2024",
      title: "A Life-Changing Experience",
      content: "The heart care team at Rajeev Heart Center is absolutely exceptional. Dr. Sharma and his team performed my triple bypass surgery with incredible precision. From the initial consultation to post-operative care, I felt completely supported. The nurses were attentive, the surgeons were transparent, and the recovery plan was tailored perfectly to my needs. I'm back to enjoying time with my family and living a healthy life. Forever grateful!",
      fullReview: "The heart care team at Rajeev Heart Center is absolutely exceptional. Dr. Sharma and his team performed my triple bypass surgery with incredible precision. From the initial consultation to post-operative care, I felt completely supported. The nurses were attentive, the surgeons were transparent, and the recovery plan was tailored perfectly to my needs. The rehabilitation program was outstanding, and within 3 months, I was back to my normal routine. Today, I'm back to enjoying time with my family and living a healthy life. Forever grateful to the entire team!",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      helpful: 245,
      verified: true,
      tags: ["Bypass Surgery", "Heart Disease", "Recovery"]
    },
    {
      id: 2,
      name: "Priya Patel",
      location: "Mumbai, India",
      age: 45,
      procedure: "Heart Failure Management",
      rating: 5,
      date: "February 28, 2024",
      title: "They Gave Me My Life Back",
      content: "After being diagnosed with congestive heart failure, I was scared and uncertain about my future. Dr. Reddy and her team gave me hope. They explained every step of my treatment plan and worked tirelessly to manage my condition. Thanks to their expertise and the cardiac rehab program, I've regained my strength and energy. I can now live a normal life without constant worry.",
      fullReview: "After being diagnosed with congestive heart failure, I was scared and uncertain about my future. Dr. Reddy and her team gave me hope from day one. They explained every step of my treatment plan in simple terms and worked tirelessly to manage my condition. The cardiac rehab program was transformative - they didn't just treat my symptoms, they educated me about lifestyle changes, diet, and exercise. Within 6 months, my heart function improved by 40%. I can now walk 5km daily without getting tired. This team saved my life!",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
      helpful: 189,
      verified: true,
      tags: ["Heart Failure", "Rehab", "Lifestyle Change"]
    },
    {
      id: 3,
      name: "Dr. Vikram Singh",
      location: "Jaipur, India",
      age: 52,
      procedure: "Minimally Invasive Valve Replacement",
      rating: 5,
      date: "January 10, 2024",
      title: "World-Class Care from a Fellow Physician",
      content: "As a physician myself, I have high standards for medical care. Dr. Mehta exceeded every expectation during my minimally invasive valve replacement. The robotic surgery was a game-changer - minimal scarring and rapid recovery. What impressed me most was the seamless coordination between cardiologists, surgeons, and rehabilitation specialists.",
      fullReview: "As a physician myself, I have high standards for medical care. Dr. Mehta exceeded every expectation during my minimally invasive valve replacement. The robotic surgery was a game-changer - minimal scarring and rapid recovery. I was back to work in just 2 weeks! What impressed me most was the seamless coordination between cardiologists, surgeons, and rehabilitation specialists. The team's communication was outstanding, and they involved me in every decision. This is what world-class cardiac care looks like at Rajeev Heart Center.",
      image: "https://randomuser.me/api/portraits/men/3.jpg",
      helpful: 312,
      verified: true,
      tags: ["Robotic Surgery", "Fast Recovery", "Expert Care"]
    },
    {
      id: 4,
      name: "Anita Desai",
      location: "Pune, India",
      age: 62,
      procedure: "Cardiac Ablation",
      rating: 5,
      date: "December 5, 2023",
      title: "Finally Free from AFib",
      content: "Living with atrial fibrillation was exhausting. The constant fatigue and palpitations were affecting every aspect of my life. Dr. Kumar performed my cardiac ablation procedure, and the results have been life-changing. I'm now off blood thinners and have a normal heart rhythm for the first time in years.",
      fullReview: "Living with atrial fibrillation was exhausting for 5 years. The constant fatigue, palpitations, and anxiety were affecting every aspect of my life. Dr. Kumar performed my cardiac ablation procedure, and the results have been life-changing. The procedure was explained thoroughly, and the team made me feel comfortable throughout. I'm now off blood thinners and have a normal heart rhythm for the first time in years. I can finally sleep through the night and enjoy activities without fear. Highly recommended!",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
      helpful: 167,
      verified: true,
      tags: ["AFib", "Ablation", "Heart Rhythm"]
    },
    {
      id: 5,
      name: "Amit Kapoor",
      location: "Bangalore, India",
      age: 38,
      procedure: "Preventive Cardiology",
      rating: 5,
      date: "November 18, 2023",
      title: "Prevention is Better Than Cure",
      content: "I came to Rajeev Heart Center for a preventive health assessment due to family history of heart disease. The comprehensive evaluation I received was thorough and eye-opening. The team developed a personalized prevention plan that includes diet, exercise, and stress management.",
      fullReview: "I came to Rajeev Heart Center for a preventive health assessment due to strong family history of heart disease. The comprehensive evaluation I received was thorough and eye-opening - including advanced lipid profiling, CT coronary angiography, and genetic risk assessment. The team developed a personalized prevention plan that includes diet, exercise, and stress management. A year later, my cholesterol is normal, blood pressure is optimal, and I've lost 25 kg. This team doesn't just treat heart disease - they prevent it!",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
      helpful: 203,
      verified: true,
      tags: ["Prevention", "Wellness", "Lifestyle"]
    },
    {
      id: 6,
      name: "Neha Gupta",
      location: "Lucknow, India",
      age: 34,
      procedure: "Pediatric Cardiac Surgery",
      rating: 5,
      date: "October 22, 2023",
      title: "Our Son's New Lease on Life",
      content: "When our 6-year-old son was diagnosed with a congenital heart defect, we were devastated. Dr. Singh was a beacon of hope and expertise. He explained everything in terms we could understand and performed a successful corrective procedure.",
      fullReview: "When our 6-year-old son was diagnosed with a congenital heart defect, we were devastated. Dr. Singh was a beacon of hope and expertise. He explained everything in terms we could understand and performed a successful corrective procedure. Our son is now a happy, active child who runs and plays like any other kid. The pediatric cardiology team treats the whole family with such warmth and care. They made a terrifying experience manageable. We'll be forever thankful.",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
      helpful: 278,
      verified: true,
      tags: ["Pediatric", "Congenital", "Child Care"]
    }
  ];

  const stats = [
    { value: "98%", label: "Patient Satisfaction", icon: "😊" },
    { value: "15,000+", label: "Happy Patients", icon: "❤️" },
    { value: "4.9", label: "Average Rating", icon: "⭐" },
    { value: "2,500+", label: "Reviews", icon: "📝" }
  ];

  useEffect(() => {
    setAnimateCards(true);
  }, []);

  const getRatingStars = (rating) => {
    return Array(rating).fill(0).map((_, i) => (
      <span key={i} className="star-filled">★</span>
    ));
  };

  const filteredReviews = activeFilter === 'all' 
    ? reviews 
    : reviews.filter(review => review.procedure.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <div className="patient-reviews-container">
      {/* Hero Section */}
      <section className="reviews-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="heart-pulse">❤️</span> Patient Voices
          </div>
          <h1 className="hero-title">
            What Our <span className="highlight">Patients</span> Say
          </h1>
          <p className="hero-description">
            Real stories from real hearts. Discover why thousands trust us with their cardiac care.
          </p>
          
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="hero-stat">
                <div className="hero-stat-icon">{stat.icon}</div>
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 32L48 37.3C96 42.7 192 53.3 288 58.7C384 64 480 64 576 58.7C672 53.3 768 42.7 864 48C960 53.3 1056 74.7 1152 80C1248 85.3 1344 74.7 1392 69.3L1440 64V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="filter-container">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Reviews
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'Bypass' ? 'active' : ''}`}
            onClick={() => setActiveFilter('Bypass')}
          >
            Bypass Surgery
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'Heart' ? 'active' : ''}`}
            onClick={() => setActiveFilter('Heart')}
          >
            Heart Failure
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'Preventive' ? 'active' : ''}`}
            onClick={() => setActiveFilter('Preventive')}
          >
            Preventive Care
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'Pediatric' ? 'active' : ''}`}
            onClick={() => setActiveFilter('Pediatric')}
          >
            Pediatric
          </button>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="reviews-grid-section">
        <div className="reviews-header">
          <h2 className="reviews-title">Patient Testimonials</h2>
          <p className="reviews-subtitle">Join 15,000+ satisfied patients who found hope and healing</p>
        </div>

        <div className="reviews-grid">
          {filteredReviews.map((review, index) => (
            <div 
              key={review.id} 
              className={`review-card ${animateCards ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="review-card-inner">
                <div className="review-header">
                  <div className="reviewer-info">
                    <div className="reviewer-avatar">
                      <img src={review.image} alt={review.name} />
                      {review.verified && <span className="verified-badge">✓</span>}
                    </div>
                    <div className="reviewer-details">
                      <h3 className="reviewer-name">{review.name}</h3>
                      <p className="reviewer-meta">
                        {review.location} • Age {review.age} • {review.date}
                      </p>
                      <div className="review-rating">
                        {getRatingStars(review.rating)}
                        <span className="rating-number">{review.rating}.0</span>
                      </div>
                    </div>
                  </div>
                  <div className="procedure-tag">{review.procedure}</div>
                </div>

                <h4 className="review-title">{review.title}</h4>
                <p className="review-content">{review.content}</p>
                
                <div className="review-tags">
                  {review.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>

                <div className="review-footer">
                  <button 
                    className="read-more-btn"
                    onClick={() => setSelectedReview(review)}
                  >
                    Read Full Story
                    <span className="btn-arrow">→</span>
                  </button>
                  <div className="helpful-count">
                    <span className="helpful-icon">👍</span>
                    <span>{review.helpful} found this helpful</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-icon">📝</div>
          <h2 className="cta-title">Share Your Experience</h2>
          <p className="cta-description">
            Your story could inspire and give hope to others facing similar challenges.
          </p>
          <button className="cta-button">
            Write a Review
            <span className="button-heart">❤️</span>
          </button>
        </div>
      </section>

      {/* Modal for Full Review */}
      {selectedReview && (
        <div className="modal-overlay" onClick={() => setSelectedReview(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedReview(null)}>×</button>
            <div className="modal-header">
              <div className="reviewer-avatar large">
                <img src={selectedReview.image} alt={selectedReview.name} />
              </div>
              <div className="modal-reviewer-info">
                <h3>{selectedReview.name}</h3>
                <p>{selectedReview.location} • Age {selectedReview.age}</p>
                <div className="review-rating">
                  {getRatingStars(selectedReview.rating)}
                </div>
                <div className="procedure-badge">{selectedReview.procedure}</div>
              </div>
            </div>
            <h4 className="modal-title">{selectedReview.title}</h4>
            <p className="modal-text">{selectedReview.fullReview}</p>
            <div className="modal-footer">
              <div className="helpful-count large">
                <span className="helpful-icon">👍</span>
                <span>{selectedReview.helpful} people found this helpful</span>
              </div>
              <button className="share-btn">Share This Story</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientReviews;