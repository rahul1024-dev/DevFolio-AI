import "./Footer.css";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../BrandLogo/BrandLogo";

import {
  FiMail,
  FiArrowRight,
  FiArrowUpRight,
} from "react-icons/fi";

// =====================================================
// CONTACT CONFIGURATION
// =====================================================

const CONTACT_EMAIL = "devfolioai.team@gmail.com";

const emailLink = (subject) => {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}`;
};

// =====================================================
// UPCOMING FEATURES
// =====================================================

const upcomingFeatures = [
  "AI Resume Builder",
  "AI Resume Analyzer",
  "AI Interview Practice",
  "AI Group Discussion",
  "Career Roadmap",
  "Assessment & Assignment",
  "Interview Case Study",
];

// =====================================================
// PUBLIC LEGAL PAGES
// =====================================================

const legalPages = [
  {
    name: "Privacy Policy",
    path: "/privacy-policy",
  },
  {
    name: "Terms of Service",
    path: "/terms-of-service",
  },
  {
    name: "Cookie Policy",
    path: "/cookie-policy",
  },
  {
    name: "Data Deletion",
    path: "/data-deletion",
  },
];

// =====================================================
// FOOTER
// =====================================================

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isLoggedIn = Boolean(user);

  // ===================================================
  // NAVIGATION HANDLERS
  // ===================================================

  const openProduct = (path) => {
    navigate(isLoggedIn ? path : "/login");
  };

  const openSection = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        {/* OFFICIAL BRAND */}

        <div className="footer-brand-section">
          <div className="footer-brand">

            <Link
              to="/"
              className="footer-logo"
              aria-label="DevFolio-AI Home"
              onClick={scrollToTop}
            >
              <span className="footer-logo-symbol">
                <BrandLogo
                  size={40}
                  className="footer-official-logo"
                />
              </span>

              <span className="footer-brand-copy">
                <span className="footer-logo-name">
                  DevFolio-AI
                </span>

                <span className="footer-logo-tagline">
                  AI CAREER PLATFORM
                </span>
              </span>
            </Link>

            <p className="footer-brand-description">
              Empowering students, developers, and job
              seekers to build their digital identity
              and unlock new career opportunities.
            </p>

            <div className="footer-release-badge">
              <span className="footer-release-dot" />
              EARLY ACCESS · V0.1
            </div>

          </div>

          <div className="footer-brand-message">
            <span>BUILD YOUR FUTURE</span>

            <h2>
              Your potential.
              <br />
              Your next opportunity.
            </h2>

            <p>
              One platform for your evolving career.
            </p>
          </div>
        </div>

        {/* MAIN FOOTER NAVIGATION */}

        <div className="footer-navigation">

          {/* PRODUCT */}

          <div className="footer-column">
            <h3>Product</h3>

            <div className="footer-links">

              <button
                type="button"
                className="footer-link footer-active-product"
                onClick={() => openProduct("/portfolio")}
              >
                Portfolio Studio
                <span className="footer-available-dot" />
              </button>

              <button
                type="button"
                className="footer-link"
                onClick={() => openProduct("/portfolio")}
              >
                Portfolio Templates
              </button>

              <button
                type="button"
                className="footer-link"
                onClick={() => openProduct("/my-portfolios")}
              >
                My Portfolios
              </button>

              <button
                type="button"
                className="footer-link"
                onClick={() => openProduct("/dashboard")}
              >
                Dashboard
              </button>

            </div>
          </div>

          {/* COMING SOON */}

          <div className="footer-column">
            <h3>Coming Soon</h3>

            <div className="footer-links">
              {upcomingFeatures.map((feature) => (
                <span
                  key={feature}
                  className="footer-upcoming-link"
                >
                  {feature}
                </span>
              ))}
            </div>

            <span className="footer-upcoming-note">
              More possibilities ahead.
            </span>
          </div>

          {/* COMPANY */}

          <div className="footer-column">
            <h3>Company</h3>

            <div className="footer-links">

              <Link
                to="/"
                className="footer-link"
                onClick={scrollToTop}
              >
                Home
              </Link>

              <button
                type="button"
                className="footer-link"
                onClick={() => openSection("about")}
              >
                About Us
              </button>

              <button
                type="button"
                className="footer-link"
                onClick={() => openSection("features")}
              >
                Features
              </button>

              <button
                type="button"
                className="footer-link"
                onClick={() => openSection("how-it-works")}
              >
                How It Works
              </button>

              <a
                href={emailLink("Contact DevFolio-AI")}
                className="footer-link"
              >
                Contact Us
              </a>

            </div>
          </div>

          {/* SUPPORT */}

          <div className="footer-column">
            <h3>Support</h3>

            <div className="footer-links">

              <a
                className="footer-link"
                href={emailLink("Technical Support")}
              >
                Help & Support
                <FiArrowUpRight />
              </a>

              <a
                className="footer-link"
                href={emailLink("Early Access Feedback")}
              >
                Share Feedback
                <FiArrowUpRight />
              </a>

              <a
                className="footer-link"
                href={emailLink("Bug Report")}
              >
                Report an Issue
                <FiArrowUpRight />
              </a>

              <a
                className="footer-link"
                href={emailLink("Feature Request")}
              >
                Request a Feature
                <FiArrowUpRight />
              </a>

            </div>
          </div>

          {/* LEGAL — ALL PAGES ACTIVE */}

          <div className="footer-column">
            <h3>Legal</h3>

            <div className="footer-links">

              {legalPages.map((page) => (
                <Link
                  key={page.path}
                  to={page.path}
                  className="footer-link footer-legal-link"
                >
                  {page.name}
                </Link>
              ))}

            </div>
          </div>

          {/* GET IN TOUCH */}

          <div className="footer-column footer-contact">
            <h3>Get in Touch</h3>

            <p className="footer-contact-description">
              Questions, ideas, or feedback?
              We'd love to hear from you.
            </p>

            <a
              className="footer-email"
              href={emailLink("Contact DevFolio-AI")}
            >
              <span className="footer-email-icon">
                <FiMail />
              </span>

              <span className="footer-email-text">
                <small>Official support email</small>
                <strong>{CONTACT_EMAIL}</strong>
              </span>
            </a>

            <a
              className="footer-contact-button"
              href={emailLink("Contact DevFolio-AI Team")}
            >
              Contact Our Team
              <FiArrowRight />
            </a>

          </div>

        </div>

        {/* BOTTOM FOOTER */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} DevFolio-AI.
            All rights reserved.
          </p>

          <span className="footer-bottom-tagline">
            Build. Prepare. Showcase. Grow.
          </span>

          <button
            type="button"
            className="footer-back-top"
            onClick={scrollToTop}
          >
            Back to top ↑
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

