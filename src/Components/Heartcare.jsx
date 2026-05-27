// heartcare.jsx
import React, { useState, useEffect } from 'react';
import '../Style/Heartcare.css';

const HeartCare = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleBlogs, setVisibleBlogs] = useState(6);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const categories = [
    { id: 'all', name: 'All Posts', count: 12 },
    { id: 'heart-health', name: 'Heart Health', count: 4 },
    { id: 'prevention', name: 'Prevention Tips', count: 3 },
    { id: 'nutrition', name: 'Nutrition', count: 2 },
    { id: 'research', name: 'Research News', count: 2 },
    { id: 'patient-stories', name: 'Patient Stories', count: 1 }
  ];

  const teamMembers = [
    {
      id: 1,
      name: "Dr. Sarah Mitchell",
      title: "Chief of Cardiology",
      specialty: "Interventional Cardiology",
      bio: "15+ years of experience in complex coronary interventions and heart transplant programs.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, Johns Hopkins University",
      experience: "18+ years"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      title: "Cardiothoracic Surgeon",
      specialty: "Minimally Invasive Surgery",
      bio: "Specializes in robotic-assisted heart surgery with over 2,000 successful procedures.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, Stanford University",
      experience: "12+ years"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      title: "Electrophysiologist",
      specialty: "Heart Rhythm Disorders",
      bio: "Leading expert in arrhythmia management and cardiac device implantation.",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, University of Pennsylvania",
      experience: "10+ years"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      title: "Heart Failure Specialist",
      specialty: "Advanced Heart Failure",
      bio: "Leads heart failure clinic and research initiatives in cardiac regeneration.",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, Harvard Medical School",
      experience: "14+ years"
    }
  ];

  const services = [
    { icon: "❤️", title: "Preventive Cardiology", description: "Heart health screenings, risk assessment, and lifestyle counseling" },
    { icon: "🫀", title: "Interventional Cardiology", description: "Angioplasty, stenting, and minimally invasive procedures" },
    { icon: "⚡", title: "Electrophysiology", description: "Heart rhythm disorders, pacemakers, and ablation therapy" },
    { icon: "🔬", title: "Cardiac Surgery", description: "Bypass surgery, valve replacement, and heart transplants" },
    { icon: "🏃", title: "Cardiac Rehab", description: "Comprehensive rehabilitation programs for heart patients" },
    { icon: "👶", title: "Pediatric Cardiology", description: "Specialized care for children with heart conditions" }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Robert Thompson",
      location: "New York, NY",
      text: "The heart care team saved my life. Dr. Mitchell performed my triple bypass surgery with incredible precision. I'm back to enjoying life with my grandchildren!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      rating: 5,
      procedure: "Triple Bypass Surgery"
    },
    {
      id: 2,
      name: "Maria Garcia",
      location: "Miami, FL",
      text: "After my heart failure diagnosis, I was scared. Dr. Wilson gave me hope and a treatment plan that worked. Now I walk 5 miles daily without getting winded!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      rating: 5,
      procedure: "Heart Failure Management"
    },
    {
      id: 3,
      name: "James Anderson",
      location: "Chicago, IL",
      text: "World-class care from a team that truly cares. The minimally invasive procedure Dr. Chen performed had me back on my feet in days.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      rating: 5,
      procedure: "Minimally Invasive Valve Replacement"
    },
    {
      id: 4,
      name: "Susan Williams",
      location: "Boston, MA",
      text: "Living with atrial fibrillation was exhausting. Dr. Rodriguez performed my cardiac ablation, and now I have a normal heart rhythm for the first time in years!",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
      rating: 5,
      procedure: "Cardiac Ablation"
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "10 Signs You Should See a Cardiologist",
      excerpt: "Heart disease is often called the silent killer. Learn about the warning signs that shouldn't be ignored...",
      category: "heart-health",
      author: "Dr. Sarah Mitchell",
      date: "March 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Heart Health", "Warning Signs"]
    },
    {
      id: 2,
      title: "The Mediterranean Diet for Heart Health",
      excerpt: "Discover how the Mediterranean diet can reduce your risk of heart disease with delicious recipes...",
      category: "nutrition",
      author: "Lisa Thompson, NP",
      date: "March 10, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Nutrition", "Diet"]
    },
    {
      id: 3,
      title: "Understanding Your Blood Pressure Numbers",
      excerpt: "What do those numbers really mean? A comprehensive guide to understanding blood pressure readings...",
      category: "heart-health",
      author: "Dr. Michael Chen",
      date: "March 5, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Blood Pressure", "Prevention"]
    },
    {
      id: 4,
      title: "Latest Breakthroughs in Cardiac Research 2024",
      excerpt: "Stay informed about cutting-edge developments in heart disease treatment and diagnosis...",
      category: "research",
      author: "Dr. Emily Rodriguez",
      date: "February 28, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Research", "Innovation"]
    },
    {
      id: 5,
      title: "5 Simple Exercises for a Stronger Heart",
      excerpt: "Regular physical activity is crucial for heart health. Learn about low-impact exercises that strengthen your heart...",
      category: "prevention",
      author: "Dr. James Wilson",
      date: "February 20, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Exercise", "Fitness"]
    },
    {
      id: 6,
      title: "Managing Stress for Better Heart Health",
      excerpt: "Chronic stress can take a toll on your heart. Discover effective stress management techniques...",
      category: "prevention",
      author: "Lisa Thompson, NP",
      date: "February 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Stress Management", "Wellness"]
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedPosts = filteredPosts.slice(0, visibleBlogs);
  const hasMorePosts = visibleBlogs < filteredPosts.length;

  const loadMore = () => setVisibleBlogs(prev => prev + 3);

  const renderStars = (rating) => {
    return Array(rating).fill(0).map((_, i) => (
      <span key={i} className="star">★</span>
    ));
  };

  return (
    <div className="heartcare">
      {/* ==================== HERO SECTION ==================== */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-badge">World-Class Cardiac Care</div>
          <h1 className="hero-title">
            Your Heart <span className="highlight">Deserves the Best</span>
          </h1>
          <p className="hero-description">
            Experience compassionate, cutting-edge heart care from a team of world-renowned cardiologists 
            and cardiac specialists dedicated to your health and recovery.
          </p>
          <div className="hero-buttons">
            <button className="hero-btn-primary">Schedule Consultation →</button>
            <button className="hero-btn-secondary">Emergency Care</button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Specialists</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">15k+</span>
              <span className="stat-label">Procedures Yearly</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Success Rate</span>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"/>
          </svg>
        </div>
      </section>

      {/* ==================== SERVICES SECTION ==================== */}
      <section className="services-section">
        <div className="section-header">
          <span className="section-subtitle">What We Offer</span>
          <h2 className="section-title">Comprehensive Heart Care Services</h2>
          <p className="section-description">
            From prevention to complex surgeries, we provide complete cardiac care under one roof
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <button className="service-btn">Learn More →</button>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== ABOUT SECTION ==================== */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Heart Care Facility" />
            <div className="about-experience">
              <span className="exp-number">25+</span>
              <span className="exp-text">Years of Excellence</span>
            </div>
          </div>
          <div className="about-content">
            <span className="about-badge">About Us</span>
            <h2 className="about-title">Leading the Way in Cardiac Care</h2>
            <p className="about-text">
              At HeartCare, we combine decades of medical expertise with cutting-edge technology 
              to provide the highest quality cardiovascular care. Our patient-centered approach 
              ensures that every individual receives personalized treatment tailored to their unique needs.
            </p>
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">🏆</div>
                <div>
                  <h4>Accredited Excellence</h4>
                  <p>Recognized as a top cardiac care center nationwide</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">👨‍⚕️</div>
                <div>
                  <h4>Expert Team</h4>
                  <p>Board-certified cardiologists and surgeons</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">🏥</div>
                <div>
                  <h4>Advanced Technology</h4>
                  <p>State-of-the-art diagnostic and treatment facilities</p>
                </div>
              </div>
            </div>
            <button className="about-btn">Discover Our Story →</button>
          </div>
        </div>
      </section>

      {/* ==================== TEAM SECTION ==================== */}
      <section className="team-section">
        <div className="section-header">
          <span className="section-subtitle">Our Specialists</span>
          <h2 className="section-title">Meet Our Heart Care Team</h2>
          <p className="section-description">
            World-class cardiologists, surgeons, and specialists dedicated to your heart health
          </p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={member.id} className="team-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="team-image-wrapper">
                <img src={member.image} alt={member.name} className="team-image" />
                <div className="team-overlay">
                  <div className="team-social">
                    <a href="#" className="social-icon">in</a>
                    <a href="#" className="social-icon">tw</a>
                    <a href="#" className="social-icon">fb</a>
                  </div>
                </div>
              </div>
              <div className="team-info">
                <div className="team-title">{member.title}</div>
                <h3 className="team-name">{member.name}</h3>
                <div className="team-specialty">{member.specialty}</div>
                <p className="team-bio">{member.bio}</p>
                <div className="team-details">
                  <span>📚 {member.education.split(',')[0]}</span>
                  <span>⏱️ {member.experience}</span>
                </div>
                <button className="team-profile-btn">View Profile →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-subtitle">Patient Stories</span>
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-description">
            Real experiences from patients who trusted us with their heart health
          </p>
        </div>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <div className="testimonial-quote">“</div>
            <p className="testimonial-text">{testimonials[activeTestimonial].text}</p>
            <div className="testimonial-author">
              <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} />
              <div>
                <h4>{testimonials[activeTestimonial].name}</h4>
                <p className="testimonial-location">{testimonials[activeTestimonial].location}</p>
                <div className="testimonial-stars">
                  {renderStars(testimonials[activeTestimonial].rating)}
                </div>
                <span className="testimonial-procedure">{testimonials[activeTestimonial].procedure}</span>
              </div>
            </div>
          </div>
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button 
                key={index} 
                className={`dot ${index === activeTestimonial ? 'active' : ''}`}
                onClick={() => setActiveTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BLOG SECTION ==================== */}
      <section className="blog-section">
        <div className="section-header">
          <span className="section-subtitle">Latest Insights</span>
          <h2 className="section-title">Heart Health Articles</h2>
          <p className="section-description">
            Expert advice and latest research from our cardiology team
          </p>
        </div>

        {/* Search and Categories */}
        <div className="blog-controls">
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="categories-wrapper">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(category.id);
                  setVisibleBlogs(6);
                }}
              >
                {category.name}
                <span className="category-count">{category.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredPosts.length === 0 ? (
          <div className="no-results">
            <h3>No articles found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        ) : (
          <>
            <div className="blog-grid">
              {displayedPosts.map((post, index) => (
                <article key={post.id} className="blog-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="card-image-wrapper">
                    <img src={post.image} alt={post.title} className="card-image" />
                    <div className="card-category">{post.category.replace('-', ' ')}</div>
                  </div>
                  <div className="card-content">
                    <div className="card-meta">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="card-title">{post.title}</h3>
                    <p className="card-excerpt">{post.excerpt}</p>
                    <div className="card-tags">
                      {post.tags.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                    <div className="card-footer">
                      <span className="card-author">By {post.author}</span>
                      <button className="card-read-btn">Read More →</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {hasMorePosts && (
              <div className="load-more-wrapper">
                <button className="load-more-btn" onClick={loadMore}>
                  Load More Articles
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* ==================== APPOINTMENT SECTION ==================== */}
      <section className="appointment-section">
        <div className="appointment-container">
          <div className="appointment-content">
            <span className="appointment-badge">Book Your Visit</span>
            <h2 className="appointment-title">Schedule Your Heart Consultation</h2>
            <p className="appointment-text">
              Take the first step toward better heart health. Our team is ready to provide 
              the expert care you deserve.
            </p>
            <div className="appointment-features">
              <div className="app-feature">✓ Same-day appointments available</div>
              <div className="app-feature">✓ Insurance accepted</div>
              <div className="app-feature">✓ Virtual consultations offered</div>
            </div>
          </div>
          <div className="appointment-form">
            <h3>Request an Appointment</h3>
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="tel" placeholder="Phone Number" />
            <select>
              <option>Select Department</option>
              <option>Cardiology</option>
              <option>Cardiac Surgery</option>
              <option>Electrophysiology</option>
              <option>Cardiac Rehab</option>
            </select>
            <input type="date" />
            <button className="submit-btn">Schedule Appointment →</button>
          </div>
        </div>
      </section>

      {/* ==================== NEWSLETTER SECTION ==================== */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-icon">📧</div>
          <h2 className="newsletter-title">Subscribe to Heart Health Newsletter</h2>
          <p className="newsletter-description">
            Get weekly tips, research updates, and heart-healthy recipes delivered to your inbox
          </p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit">Subscribe →</button>
          </form>
          <p className="newsletter-note">No spam. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
};

export default HeartCare;