import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const AppNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const sections = ["home", "who we are", "services", "products"];

  // helpers
  const toId = (s) => s.trim().toLowerCase().replace(/\s+/g, "-");
  const isAbout = (s) => s.trim().toLowerCase().startsWith("who we are");
  const isHome = (s) => s.trim().toLowerCase() === "home";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      if (window.scrollY < 20) {
        setActiveSection("home");
        return;
      }

      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const id = toId(section);
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <style>{`
        .navbar-transparent {
          background-color: transparent;
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }

        .navbar-scrolled {
          background-color: #ffffff !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }

        /* nav link colors */
        .navbar-transparent .nav-link,
        .navbar-scrolled .nav-link {
          color: #1A2233 !important;
          transition: color 0.2s;
        }

        .navbar .nav-link.active {
          color: #1976d2 !important; /* Primary color */
          background: rgba(25, 118, 210, 0.08);
          border-radius: 999px;
          font-weight: 600;
          position: relative;
          transition: background 0.2s, color 0.2s;
        }
        .navbar .nav-link.active::after {
          content: "";
          display: block;
          margin: 0 auto;
          width: 60%;
          height: 3px;
          border-radius: 2px;
          background: #1976d2;
          margin-top: 4px;
          transition: width 0.2s;
        }
        .navbar .nav-link {
          padding: 8px 18px !important;
          margin: 0 2px;
        }

        .navbar .nav-link:hover,
        .navbar .nav-link:focus {
          background: rgba(25, 118, 210, 0.06);
          color: #1976d2 !important;
          border-radius: 999px;
          transition: background 0.2s, color 0.2s;
        }

        @media (max-width: 578px) {
           .navbar-transparent {
           background-color: #ffffff ;
        }
        .navbar .nav-link {
          margin: 2px 0;
        }
      }
    `}</style>

      <nav
        className={`navbar navbar-expand-lg fixed-top ${scrolled ? "navbar-scrolled" : "navbar-transparent"
          }`}
      >
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img
              src="../logo.svg"
              alt="Logo"
              className="d-inline-block align-text-top me-2"
              style={{ maxWidth: "70px" }}
            />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
            style={{ border: "none" }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              {sections.map((section) => {
                const id = toId(section);
                if (isAbout(section)) {
                  return (
                    <li className="nav-item" key={section}>
                      <Link
                        className={`nav-link ${location.pathname === "/about" ? "active" : ""}`}
                        to="/about"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                      </Link>
                    </li>
                  );
                }
                if (isHome(section)) {
                  // Use Link for Home
                  return (
                    <li className="nav-item" key={section}>
                      {location.pathname === "/" ? (
                        <a
                          className={`nav-link ${activeSection === "home" ? "active" : ""}`}
                          href="#home"
                          onClick={e => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                            setActiveSection("home");
                            setMobileMenuOpen(false);
                          }}
                        >
                          {section.charAt(0).toUpperCase() + section.slice(1)}
                        </a>
                      ) : (
                        <Link
                          className={`nav-link ${location.pathname === "/" && activeSection === "home" ? "active" : ""}`}
                          to="/"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {section.charAt(0).toUpperCase() + section.slice(1)}
                        </Link>)}
                    </li>
                  );
                }
                return (
                  <li className="nav-item" key={section}>
                    {location.pathname === "/" ? (
                      <a
                        className={`nav-link ${activeSection === section ? "active" : ""}`}
                        href={`#${id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(id);
                        }}
                      >
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                      </a>
                    ) : (
                      <Link
                        className={`nav-link ${location.pathname === "/" && activeSection === section ? "active" : ""
                          }`}
                        to="/"
                        state={{ scrollTo: id }}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                      </Link>
                    )}
                  </li>
                );
              }
              )}
            </ul>

            <div className="d-flex ms-lg-3">
              <button
                className="btn btn-primary rounded-pill px-4"
                onClick={() => {
                  if (location.pathname === "/") {
                    scrollToSection(toId("contact"));
                  } else {
                    navigate("/", { state: { scrollTo: toId("contact") } });
                    setMobileMenuOpen(false);
                  }
                }}
              >
                Contact us
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default AppNavbar;
