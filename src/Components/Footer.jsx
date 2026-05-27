import React from "react";
import "../Style/Footer.css";
import logo from "../Images/logo.png"; // logo imported and used

import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaChevronUp,
  FaHeartbeat,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col footer-about">
          <div className="footer-logo">
            {/* Logo image added here */}
            <img src={logo} alt="Rajeev Heart Care Logo" className="footer-logo-img" />
            <div className="logo-text">
              <h2>Rajeev Heart Care</h2>
              <span className="logo-hindi">राजीव हार्ट केयर</span>
            </div>
          </div>

          <p>
            At Rajeev Heart Care, we're dedicated to providing world-class cardiac care 
            with compassion and expertise. Our skilled team of cardiologists and heart 
            specialists uses the latest technology to ensure the best possible outcomes 
            for your heart health.
          </p>

          <div className="social-icons">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Cardiac Services</a></li>
            <li><a href="/doctors">Our Specialists</a></li>
            <li><a href="/testimonials">Patient Stories</a></li>
            <li><a href="/blog">Health Blog</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Cardiac Services</h3>
          <ul>
            <li><a href="/cardiology">Cardiology Consultation</a></li>
            <li><a href="/heart-checkup">Heart Checkup</a></li>
            <li><a href="/ecg">ECG & Stress Testing</a></li>
            <li><a href="/angiography">Angiography</a></li>
            <li><a href="/bypass-surgery">Bypass Surgery</a></li>
            <li><a href="/emergency-care">Emergency Heart Care</a></li>
            <li><a href="/preventive-cardiology">Preventive Cardiology</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Info</h3>

          <div className="contact-item">
            <span className="contact-icon">
              <FaMapMarkerAlt />
            </span>
            <div>
              <h4>Heart Care Location</h4>
              <p>123 Heart Care Avenue, New Delhi - 110001, India</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">
              <FaPhone />
            </span>
            <div>
              <h4>24/7 Emergency Helpline</h4>
              <a href="tel:+911234567890">+91 123 456 7890</a>
              <p className="small-text">Toll Free: 1800-HEART-123</p>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-icon">
              <FaEnvelope />
            </span>
            <div>
              <h4>Email Us</h4>
              <a href="mailto:info@rajeevheartcare.com">info@rajeevheartcare.com</a>
              <a href="mailto:appointments@rajeevheartcare.com">appointments@rajeevheartcare.com</a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Rajeev Heart Care. All Rights Reserved. | <a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms of Service</a></p>
        <p className="heart-tagline">❤️ Your Heart Health, Our Priority</p>
      </div>

      <button className="scroll-top-btn" onClick={scrollToTop}>
        <FaChevronUp />
      </button>
    </footer>
  );
};

export default Footer;