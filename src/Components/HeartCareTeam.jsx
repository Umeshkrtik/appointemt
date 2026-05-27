import React, { useState } from 'react';
import '../Style/HeartCareTeam.css'; 
import heartIcon from '../Images/heart.png';

const HeartCareTeam= () => {
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeSpecialty, setActiveSpecialty] = useState("All");

  // Same team data (you can keep as is, or simplify – I'll reuse original)
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Rajeev Sharma",
      title: "Chief Cardiologist",
      specialty: "Interventional Cardiology",
      bio: "Dr. Sharma has over 20 years of experience in complex coronary interventions and leads our heart transplant program at Rajeev Heart Center.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, AIIMS Delhi",
      experience: "20+ years",
      achievements: "10000+ successful angioplasties",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      id: 2,
      name: "Dr. Priya Mehta",
      title: "Cardiothoracic Surgeon",
      specialty: "Minimally Invasive Surgery",
      bio: "Dr. Mehta specializes in robotic-assisted heart surgery and has performed over 3,000 successful bypass procedures.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, Grant Medical College",
      experience: "15+ years",
      achievements: "Specialist in beating heart surgery",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      id: 3,
      name: "Dr. Anil Kumar",
      title: "Electrophysiologist",
      specialty: "Heart Rhythm Disorders",
      bio: "Dr. Kumar is a leading expert in arrhythmia management, pacemaker implantation, and cardiac ablation procedures.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, KGMC Lucknow",
      experience: "12+ years",
      achievements: "500+ successful ablations",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      id: 4,
      name: "Dr. Sunita Reddy",
      title: "Heart Failure Specialist",
      specialty: "Advanced Heart Failure",
      bio: "Dr. Reddy leads our heart failure clinic and research initiatives in cardiac regeneration and transplant medicine.",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, CMC Vellore",
      experience: "14+ years",
      achievements: "Published 50+ research papers",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      id: 5,
      name: "Dr. Vikram Singh",
      title: "Pediatric Cardiologist",
      specialty: "Congenital Heart Disease",
      bio: "Dr. Singh specializes in treating children with complex congenital heart conditions and performs life-saving pediatric interventions.",
      image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, PGI Chandigarh",
      experience: "11+ years",
      achievements: "1000+ pediatric surgeries",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      id: 6,
      name: "Dr. Neha Gupta",
      title: "Preventive Cardiologist",
      specialty: "Preventive Cardiology",
      bio: "Dr. Gupta specializes in heart disease prevention, lifestyle modification, and cardiac wellness programs.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      education: "MD, JIPMER Puducherry",
      experience: "10+ years",
      achievements: "Certified in Preventive Cardiology",
      social: { linkedin: "#", twitter: "#" }
    }
  ];

  // Extract unique specialties for filter
  const allSpecialties = ["All", ...new Set(teamMembers.map(m => m.specialty))];

  const filteredMembers = activeSpecialty === "All" 
    ? teamMembers 
    : teamMembers.filter(m => m.specialty === activeSpecialty);

  const openModal = (member) => setSelectedMember(member);
  const closeModal = () => setSelectedMember(null);

  return (
    <div className="heartcare-new">
      {/* Hero Section - Split Layout */}
      <div className="hero-split">
        <div className="hero-text">
          <div className="hero-tag">
            <span className="pulse-heart">❤️</span> Excellence in Cardiac Care
          </div>
          <h1>Your Heart <span className="gradient-text">Deserves the Best</span></h1>
          <p>World-class cardiologists, surgeons, and specialists dedicated to providing compassionate, cutting-edge care at Rajeev Heart Center.</p>
          <div className="hero-stats-new">
            <div><strong>30+</strong><span>Experts</span></div>
            <div><strong>20k+</strong><span>Yearly Procedures</span></div>
            <div><strong>98%</strong><span>Success Rate</span></div>
          </div>
          <button className="cta-button pulse">Book Consultation →</button>
        </div>
        <div className="hero-image">
          <div className="hero-bg-glow"></div>
          <img src={heartIcon} alt="Heart Icon" className="heart-icon" />
         
        </div>
      </div>

      {/* Horizontal Specialties Filter */}
      <div className="specialties-scroll">
        <div className="specialties-track">
          {allSpecialties.map(spec => (
            <button
              key={spec}
              className={`spec-pill ${activeSpecialty === spec ? 'active' : ''}`}
              onClick={() => setActiveSpecialty(spec)}
            >
              {spec === "All" ? "❤️ All" : spec}
            </button>
          ))}
        </div>
      </div>

      {/* Team Grid - Clean Cards with Hover Effect */}
      <div className="team-container">
        <div className="section-header-new">
          <h2>Meet Our Heart Care Specialists</h2>
          <p>Each member brings exceptional expertise and a patient-first approach.</p>
        </div>

        <div className="team-grid-new">
          {filteredMembers.map((member, idx) => (
            <div className="team-card-new" key={member.id} style={{animationDelay: `${idx * 0.05}s`}}>
              <div className="card-media">
                <img src={member.image} alt={member.name} />
                <div className="card-specialty-tag">{member.specialty}</div>
              </div>
              <div className="card-body-new">
                <span className="member-role">{member.title}</span>
                <h3>{member.name}</h3>
                <p className="short-bio">{member.bio.substring(0, 100)}…</p>
                <div className="meta-info">
                  <span>🎓 {member.education.split(',')[0]}</span>
                  <span>⏱️ {member.experience}</span>
                </div>
                <button className="btn-outline" onClick={() => openModal(member)}>
                  View Full Profile →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="cta-banner-new">
        <div className="cta-inner">
          <h3>Take the first step toward better heart health</h3>
          <p>Schedule a consultation with one of our heart specialists today.</p>
          <div className="cta-actions">
            <button className="btn-primary-new">📅 Book Appointment</button>
            <button className="btn-secondary-new">📞 Call (555) 123-4567</button>
          </div>
        </div>
      </div>

      {/* Modal for Full Profile */}
      {selectedMember && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-grid">
              <img src={selectedMember.image} alt={selectedMember.name} />
              <div>
                <h2>{selectedMember.name}</h2>
                <p className="modal-title">{selectedMember.title} – {selectedMember.specialty}</p>
                <p>{selectedMember.bio}</p>
                <div className="modal-details">
                  <div><strong>Education:</strong> {selectedMember.education}</div>
                  <div><strong>Experience:</strong> {selectedMember.experience}</div>
                  <div><strong>Achievement:</strong> {selectedMember.achievements}</div>
                </div>
                <div className="modal-social">
                  <a href="#">LinkedIn</a> | <a href="#">Twitter</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeartCareTeam;