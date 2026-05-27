import React, { useEffect, useState } from "react";
import "../Style/HeroSection.css";
import { useNavigate } from "react-router-dom";

import doctorImg from "../Images/doctor1.webp";
import textureBg from "../Images/image1.png";

import video1 from "../Images/video1.mp4";
import video2 from "../Images/video2.mp4";
import video3 from "../Images/video3.mp4";

const videos = [video1, video2, video3];

const HeroSection = () => {
  const navigate = useNavigate(); 

  const [activeVideo, setActiveVideo] = useState(0);

  const nextVideo = () => {
    setActiveVideo((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setActiveVideo((prev) => (prev - 1 + videos.length) % videos.length);
  };

  useEffect(() => {
    const interval = setInterval(nextVideo, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="doctor-hero"
      style={{ backgroundImage: `url(${textureBg})` }}
    >
      <div className="doctor-overlay"></div>
      <div className="hero-red-shape"></div>
      <div className="hero-dark-shape"></div>

      <div className="doctor-hero-container">

        {/* LEFT VIDEO SECTION */}
        <div className="hero-left animate-left">
          <h1>
            EXPERT CARDIAC CARE <br />
            FOR YOUR <span>HEART</span>
          </h1>

          <p>
            Advanced heart care, trusted consultation, modern treatment and
            patient-focused medical support.
          </p>

          <div className="video-slider">
            <button className="video-arrow left" onClick={prevVideo}>❮</button>

            <div className="video-box">
              <video
                key={activeVideo}
                src={videos[activeVideo]}
                autoPlay
                muted
                loop
                controls
              />
            </div>

            <button className="video-arrow right" onClick={nextVideo}>❯</button>
          </div>

          {/* Dots */}
          <div className="video-dots">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveVideo(index)}
                className={activeVideo === index ? "active" : ""}
              ></button>
            ))}
          </div>
        </div>

        {/* RIGHT DOCTOR SECTION */}
        <div className="hero-right animate-right">
          <div className="doctor-image-box">
            <img src={doctorImg} alt="Dr Rajeev" />

            <div className="doctor-card">
              <h3>Dr. Rajeev</h3>
              <p>Senior Cardiologist</p>

              <div className="doctor-info">
                <span>15+ Years Experience</span>
                <span>Heart Specialist</span>
              </div>

              {/* ✅ BUTTON WORKING */}
              <button
                className="cta-button"
                onClick={() => navigate("/appointment")}
              >
                Book Consultation →
              </button>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;