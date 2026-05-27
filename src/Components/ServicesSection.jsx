import React, { useState, useEffect } from "react";
import {
  Heart,
  Activity,
  Stethoscope,
  Microscope,
  ArrowRight,
  X,
  Play,
} from "lucide-react";
import "../Style/ServicesSection.css";

const servicesData = [
  {
    id: 1,
    icon: <Heart size={54} strokeWidth={1.7} />,
    title: "Cardiology Consultation",
    description:
      "Expert cardiac consultation with detailed evaluation of your heart health and personalized treatment plans.",
    link: "#",
    videoUrl: "https://www.youtube.com/embed/BdMKjF3CRNM?autoplay=1",
  },
  {
    id: 2,
    icon: <Activity size={54} strokeWidth={1.7} />,
    title: "ECG & Stress Testing",
    description:
      "Advanced ECG monitoring and stress tests to evaluate heart function and detect irregularities.",
    link: "#",
    videoUrl: "https://www.youtube.com/embed/HOwyDph3b2c?autoplay=1",
  },
  {
    id: 3,
    icon: <Stethoscope size={54} strokeWidth={1.7} />,
    title: "Echocardiography",
    description:
      "High-resolution ultrasound imaging of the heart to evaluate structure and function.",
    link: "#",
    videoUrl: "https://www.youtube.com/embed/k9r4dydwnmY?autoplay=1",
  },
  {
    id: 4,
    icon: <Microscope size={54} strokeWidth={1.7} />,
    title: "Cardiac Surgery",
    description:
      "Advanced surgical procedures including bypass surgery, valve replacement, and heart operations.",
    link: "#",
    videoUrl: "https://www.youtube.com/embed/GYAmSH2zwic?autoplay=1",
  },
];

function ServicesSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState("");

  const openVideoModal = (videoUrl) => {
    setCurrentVideo(videoUrl);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeVideoModal = () => {
    setModalOpen(false);
    setCurrentVideo("");
    document.body.style.overflow = "auto";
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeVideoModal();
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <>
      <section className="services-section">
        <div className="services-top">
          <span className="services-tag">
            <Heart className="tag-icon" size={20} />
            Our Cardiac Services
          </span>

          <h2>Comprehensive Heart Care Services</h2>

          <p>
            From diagnosis to treatment and rehabilitation, we offer complete
            cardiac care with advanced technology and expert cardiologists.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-icon">{service.icon}</div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <div className="service-card-footer">
                <button
                  className="watch-video-btn"
                  onClick={() => openVideoModal(service.videoUrl)}
                  type="button"
                >
                  <Play size={18} />
                  Watch More
                </button>

                <a href={service.link} className="read-more-btn">
                  Learn More
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {modalOpen && (
        <div className="video-modal-overlay" onClick={closeVideoModal}>
          <div
            className="video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={closeVideoModal}
              type="button"
            >
              <X size={24} />
            </button>

            <div className="video-wrapper">
              <iframe
                src={currentVideo}
                title="Doctor Operation Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ServicesSection;