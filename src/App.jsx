import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import "./App.css";

/* =========================================
   COMPONENTS
========================================= */

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import HeroSection from "./Components/HeroSection";
import InfoCards from "./Components/InfoCards";
import About from "./Components/About";
import ServicesSection from "./Components/ServicesSection";
import CounterCards from "./Components/CounterCards";
import HeartCareTeam from "./Components/HeartCareTeam";
import Contact from "./Components/Contact";
import Appointment from "./Components/Appointment";
import Blog from "./Components/Blog";
import HeartCareFullPage from "./Components/Heartcare";
import PatientReviews from "./Components/PatientReviews";
import HeartCheckup from "./Components/HeartCheckup";
import ECCTest from "./Components/ECCTest";
import Angiography from "./Components/Angiography";
import BypassSurgery from "./Components/BypassSurgery";
import EmergencyCare from "./Components/EmergencyCare";
import ContactBanner from "./Components/ContactBanner";
import AppointmentBanner from "./Components/AppointmentBanner";

/* =========================================
   ADMIN
========================================= */

import AdminLogin from "./Components/AdminLogin";
import AdminAppointments from "./Components/AdminAppointments";
import AdminGalleryUpload from "./Components/AdminGalleryUpload";

/* =========================================
   EXTRA COMPONENTS
========================================= */

import Gallery from "./Components/Gallery";
import CheckStatus from "./Components/CheckStatus";

/* =========================================
   HOME PAGE
========================================= */

const Home = () => (

  <>
    <HeroSection />
    <InfoCards />
    <About />
    <ServicesSection />
    <CounterCards />
    <HeartCareTeam />
    <Appointment />
  </>

);

/* =========================================
   CONTACT PAGE
========================================= */

const ContactPage = () => (

  <>
    <ContactBanner />
    <Contact />
  </>

);

/* =========================================
   APPOINTMENT PAGE
========================================= */

const AppointmentPage = () => (

  <>
    <AppointmentBanner />
    <Appointment />
  </>

);

/* =========================================
   BLOG PAGE
========================================= */

const BlogPage = () => (
  <Blog />
);

/* =========================================
   TESTIMONIAL PAGE
========================================= */

const TestimonialsPage = () => (
  <PatientReviews />
);

/* =========================================
   SERVICES PAGES
========================================= */

const CardiologyPage = () => (
  <HeartCareFullPage />
);

const HeartCheckupPage = () => (
  <HeartCheckup />
);

const ECGPage = () => (
  <ECCTest />
);

const AngiographyPage = () => (
  <Angiography />
);

const BypassSurgeryPage = () => (
  <BypassSurgery />
);

const EmergencyCarePage = () => (
  <EmergencyCare />
);

const AllServices = () => (
  <ServicesSection />
);

/* =========================================
   DOCTORS PAGE
========================================= */

const DoctorsPage = () => (
  <HeartCareTeam />
);

/* =========================================
   FACILITIES PAGE
========================================= */

const FacilitiesPage = () => (

  <div className="page-placeholder">

    <div className="placeholder-content">

      <h1>
        🏥 Our Facilities
      </h1>

      <p>
        Modern infrastructure with world-class amenities.
      </p>

      <ul>

        <li>
          Advanced Digital Cath Labs
        </li>

        <li>
          Modern ICUs with 24/7 monitoring
        </li>

        <li>
          Operation Theatres
        </li>

        <li>
          Private Patient Rooms
        </li>

        <li>
          Cardiac Imaging Center
        </li>

        <li>
          Emergency Department
        </li>

        <li>
          Rehabilitation Center
        </li>

        <li>
          Pharmacy & Lab
        </li>

      </ul>

    </div>

  </div>

);

/* =========================================
   CHECK STATUS PAGE
========================================= */

const CheckStatusPage = () => (
  <CheckStatus />
);

/* =========================================
   404 PAGE
========================================= */

const NotFound = () => (

  <div className="page-placeholder">

    <div className="placeholder-content">

      <h1>
        🔍 404 - Page Not Found
      </h1>

      <button
        onClick={() =>
          (
            window.location.href = "/"
          )
        }
      >
        Go Back Home
      </button>

    </div>

  </div>

);

/* =========================================
   PROTECTED ADMIN ROUTE
========================================= */

const ProtectedAdmin = () => {

  const token =
    localStorage.getItem("token");

  return token
    ?
    <AdminAppointments />
    :
    <Navigate to="/admin-login" />;

};

/* =========================================
   MAIN APP
========================================= */

function App() {

  return (

    <>

      <Navbar />

      <main className="main-content">

        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* SERVICES */}

          <Route
            path="/services"
            element={<AllServices />}
          />

          <Route
            path="/cardiology"
            element={<CardiologyPage />}
          />

          <Route
            path="/heart-checkup"
            element={<HeartCheckupPage />}
          />

          <Route
            path="/ecg"
            element={<ECGPage />}
          />

          <Route
            path="/angiography"
            element={<AngiographyPage />}
          />

          <Route
            path="/bypass-surgery"
            element={<BypassSurgeryPage />}
          />

          <Route
            path="/emergency-care"
            element={<EmergencyCarePage />}
          />

          {/* MAIN PAGES */}

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/blog"
            element={<BlogPage />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route
            path="/appointment"
            element={<AppointmentPage />}
          />

          {/* STATUS CHECK */}

          <Route
            path="/check-status"
            element={<CheckStatusPage />}
          />

          {/* EXTRA */}

          <Route
            path="/gallery"
            element={<Gallery />}
          />

          <Route
            path="/testimonials"
            element={<TestimonialsPage />}
          />

          <Route
            path="/doctors"
            element={<DoctorsPage />}
          />

          <Route
            path="/facilities"
            element={<FacilitiesPage />}
          />

          {/* ADMIN */}

          <Route
            path="/admin-login"
            element={<AdminLogin />}
          />

          <Route
            path="/admin-gallery"
            element={<AdminGalleryUpload />}
          />

          <Route
            path="/admin"
            element={<ProtectedAdmin />}
          />

          {/* 404 */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </main>

      <Footer />

    </>

  );

}

export default App;