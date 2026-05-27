import React, { useState } from "react";
import "../Style/Appointment.css";
import doctorImg from "../Images/doctor1.webp";

function Appointment() {

  // =========================================
  // FORM STATE
  // =========================================

  const [formData, setFormData] = useState({
    service: "",
    doctor: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // =========================================
  // LOADING STATE
  // =========================================

  const [loading, setLoading] = useState(false);

  // =========================================
  // TODAY DATE
  // =========================================

  const today = new Date()
    .toISOString()
    .split("T")[0];

  // =========================================
  // HANDLE CHANGE
  // =========================================

  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    // PHONE VALIDATION

    if (name === "phone") {

      const onlyNumbers =
        value.replace(/\D/g, "");

      setFormData({
        ...formData,
        [name]: onlyNumbers
      });

      return;

    }

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // =========================================
  // HANDLE SUBMIT
  // =========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // PHONE VALIDATION

    if (
      formData.phone.length !== 10
    ) {

      alert(
        "❌ Enter Valid 10 Digit Phone Number"
      );

      return;

    }

    try {

      setLoading(true);

      // =========================================
      // API CALL
      // =========================================

      const response = await fetch(
        "http://127.0.0.1:5000/api/appointment",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(formData)
        }
      );

      // =========================================
      // RESPONSE CHECK
      // =========================================

      if (!response.ok) {

        throw new Error(
          `HTTP Error : ${response.status}`
        );

      }

      // =========================================
      // JSON RESPONSE
      // =========================================

      const data = await response.json();

      console.log(
        "APPOINTMENT RESPONSE :",
        data
      );

      // =========================================
      // SUCCESS
      // =========================================

      if (
        data.status === "success"
      ) {

        alert(
          "✅ Appointment Booked Successfully"
        );

        // RESET FORM

        setFormData({
          service: "",
          doctor: "",
          date: "",
          time: "",
          name: "",
          email: "",
          phone: "",
          message: ""
        });

      }

      // =========================================
      // FAILED
      // =========================================

      else {

        alert(
          data.message ||
          "❌ Failed To Book Appointment"
        );

      }

    }

    catch (error) {

      console.log(
        "APPOINTMENT ERROR :",
        error
      );

      alert(
        "❌ Backend Not Connected"
      );

    }

    finally {

      setLoading(false);

    }

  };

  // =========================================
  // UI
  // =========================================

  return (

    <div className="appointment-wrapper">

      {/* LEFT SIDE */}

      <div className="appointment-left">

        <h2>
          📩 Book Your Appointment
        </h2>

        <form onSubmit={handleSubmit}>

          {/* SERVICE */}

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >

            <option value="">
              Select Service
            </option>

            <option value="Heart Checkup">
              Heart Checkup
            </option>

            <option value="Cardiac Consultation">
              Cardiac Consultation
            </option>

            <option value="ECG Test">
              ECG Test
            </option>

            <option value="Blood Pressure Monitoring">
              Blood Pressure Monitoring
            </option>

            <option value="Heart Surgery Consultation">
              Heart Surgery Consultation
            </option>

            <option value="Emergency Heart Care">
              Emergency Heart Care
            </option>

          </select>

          {/* DOCTOR NAME */}

          <select
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            required
          >

            <option value="">
              Select Doctor
            </option>

            <option value="Dr. Amit Sharma">
              Dr. Amit Sharma
            </option>

            <option value="Dr. Priya Verma">
              Dr. Priya Verma
            </option>

            <option value="Dr. Rajeev Singh">
              Dr. Rajeev Singh
            </option>

            <option value="Dr. Neha Kapoor">
              Dr. Neha Kapoor
            </option>

          </select>

          {/* DATE & TIME */}

          <div className="row">

            <input
              type="date"
              name="date"
              min={today}
              value={formData.date}
              onChange={handleChange}
              required
            />

            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >

              <option value="">
                Select Time
              </option>

              <option value="10:00 AM">
                10:00 AM
              </option>

              <option value="12:00 PM">
                12:00 PM
              </option>

              <option value="02:00 PM">
                02:00 PM
              </option>

              <option value="05:00 PM">
                05:00 PM
              </option>

            </select>

          </div>

          {/* NAME EMAIL PHONE */}

          <div className="row">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              maxLength={10}
              value={formData.phone}
              onChange={handleChange}
              required
            />

          </div>

          {/* MESSAGE */}

          <textarea
            name="message"
            placeholder="Write Your Message"
            value={formData.message}
            onChange={handleChange}
          />

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
          >

            {
              loading
              ?
              "Booking..."
              :
              "Send Appointment"
            }

          </button>

        </form>

      </div>

      {/* RIGHT SIDE */}

      <div className="appointment-right">

        <img
          src={doctorImg}
          alt="Doctor"
        />

        <div className="overlay-box">

          <div className="clock">
            🕒
          </div>

          <div>

            <h4>
              Opening Hours
            </h4>

            <p>
              Mon to Sat 08:00 - 20:00
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Appointment;