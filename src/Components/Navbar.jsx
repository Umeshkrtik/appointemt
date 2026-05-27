import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaShoppingCart,
  FaGlobe,
  FaChevronDown,
  FaUserCircle,
} from "react-icons/fa";
import "../Style/Navbar.css";
import logo from "../Images/logo.png";

const Navbar = () => {
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "en" ? "hi" : "en"));

  const toggleDropdown = (name) => {
    if (menuOpen) {
      setOpenDropdown(openDropdown === name ? null : name);
    }
  };

  const content = {
    en: {
      logoTitle: "RAJEEV HEART CARE",
      logoSlogan: "Health & Medical",
      home: "HOME",
      about: "ABOUT US",
      services: "SERVICES",
      pages: "PAGES",
      blog: "BLOG",
      contact: "CONTACT",
      appointment: "APPOINTMENT NOW",
    },
    hi: {
      logoTitle: "राजीव स्वास्थ्यदेखभाल",
      logoSlogan: "स्वास्थ्य और चिकित्सा",
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      pages: "पेज",
      blog: "ब्लॉग",
      contact: "संपर्क करें",
      appointment: "अपॉइंटमेंट लें",
    },
  };

  const t = content[language];

  const serviceItems = [
    { path: "/cardiology", label: "Cardiology", labelHi: "हृदय रोग विज्ञान", key: "cardiology" },
    { path: "/heart-checkup", label: "Heart Checkup", labelHi: "हृदय जांच", key: "heartCheckup" },
    { path: "/ecg", label: "ECG Test", labelHi: "ईसीजी टेस्ट", key: "ecg" },
    { path: "/angiography", label: "Angiography", labelHi: "एंजियोग्राफी", key: "angiography" },
    { path: "/bypass-surgery", label: "Bypass Surgery", labelHi: "बाईपास सर्जरी", key: "bypassSurgery" },
    { path: "/emergency-care", label: "Emergency Care", labelHi: "आपातकालीन देखभाल", key: "emergencyCare" },
  ];

  const pagesItems = [
    { path: "/gallery", label: "Gallery", labelHi: "गैलरी", key: "gallery" },
    { path: "/testimonials", label: "Testimonials", labelHi: "प्रशंसापत्र", key: "testimonials" },
    { path: "/doctors", label: "Our Doctors", labelHi: "हमारे डॉक्टर", key: "doctors" },
    { path: "/facilities", label: "Facilities", labelHi: "सुविधाएं", key: "facilities" },
  ];

  const blogItems = [
    { path: "/blog", label: "All Blogs", labelHi: "सभी ब्लॉग", key: "allBlogs" },
    { path: "/blog/health-tips", label: "Health Tips", labelHi: "स्वास्थ्य सुझाव", key: "healthTips" },
    { path: "/blog/patient-stories", label: "Patient Stories", labelHi: "मरीजों की कहानियाँ", key: "patientStories" },
  ];

  const getLabel = (item) => (language === "en" ? item.label : item.labelHi);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">

        {/* LOGO */}
        <NavLink to="/" className="logo-box" onClick={closeMenu}>
          <img src={logo} alt="Logo" className="logo" />
          <div>
            <h2>{t.logoTitle}</h2>
            <p>{t.logoSlogan}</p>
          </div>
        </NavLink>

        {/* MENU */}
        <nav className={`nav-menu ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={closeMenu} end>{t.home}</NavLink>
          <NavLink to="/about" onClick={closeMenu}>{t.about}</NavLink>

          {/* SERVICES */}
          <div className="dropdown" onClick={() => toggleDropdown("services")}>
            <span className="dropdown-trigger">
              {t.services} <FaChevronDown />
            </span>
            <ul className={`dropdown-menu ${openDropdown === "services" && menuOpen ? "show-mobile" : ""}`}>
              {serviceItems.map((item) => (
                <li key={item.key}>
                  <NavLink to={item.path} onClick={closeMenu}>
                    {getLabel(item)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* PAGES */}
          <div className="dropdown" onClick={() => toggleDropdown("pages")}>
            <span className="dropdown-trigger">
              {t.pages} <FaChevronDown />
            </span>
            <ul className={`dropdown-menu ${openDropdown === "pages" && menuOpen ? "show-mobile" : ""}`}>
              {pagesItems.map((item) => (
                <li key={item.key}>
                  <NavLink to={item.path} onClick={closeMenu}>
                    {getLabel(item)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* BLOG */}
          <div className="dropdown" onClick={() => toggleDropdown("blog")}>
            <span className="dropdown-trigger">
              {t.blog} <FaChevronDown />
            </span>
            <ul className={`dropdown-menu ${openDropdown === "blog" && menuOpen ? "show-mobile" : ""}`}>
              {blogItems.map((item) => (
                <li key={item.key}>
                  <NavLink to={item.path} onClick={closeMenu}>
                    {getLabel(item)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <NavLink to="/contact" onClick={closeMenu}>
            {t.contact}
          </NavLink>
        </nav>

        {/* ACTIONS */}
        <div className="nav-actions">

          <button className="circle-btn search-btn">
            <FaSearch />
          </button>

          <button className="circle-btn cart-btn">
            <FaShoppingCart />
            <span>0</span>
          </button>

          <button className="circle-btn lang-btn" onClick={toggleLanguage}>
            <FaGlobe /> <span>{language === "en" ? "EN" : "हिं"}</span>
          </button>

          <button
            className="circle-btn admin-btn"
            onClick={() => navigate("/admin-login")}
          >
            <FaUserCircle />
          </button>

          <NavLink to="/appointment" className="appointment-btn">
            {t.appointment}
          </NavLink>

          <button
            className="circle-btn menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;