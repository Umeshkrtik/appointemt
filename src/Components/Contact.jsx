import React, { useState } from "react";
import "../Style/Contact.css";
import doctorImg from "../Images/doctor1.webp";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  // Handle Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      // 🔥 Check response
      if (!res.ok) {
        throw new Error("Server response not OK");
      }

      const data = await res.json();

      if (data.status === "success") {
        alert("✅ Message Sent Successfully");

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        alert("❌ " + data.message);
      }

    } catch (error) {
      console.error("ERROR:", error);
      alert("❌ Backend not connected / Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-wrapper">

      <div className="contact-left">
        <h2>📩 Contact Us</h2>

        <form onSubmit={handleSubmit}>

          <div className="row">
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
          </div>

          <input name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required />

          <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" required />

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>

      <div className="contact-right">
        <img src={doctorImg} alt="Doctor" />

        <div className="overlay-box">
          <div className="icon">📞</div>
          <div>
            <h4>Call Us</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Contact;