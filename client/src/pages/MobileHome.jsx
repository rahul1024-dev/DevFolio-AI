

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import {
  FaArrowRight,
  FaArrowUp,
  FaChevronLeft,
  FaChevronRight,
  FaChevronDown,
  FaFileAlt,
  FaSearch,
  FaComments,
  FaUsers,
  FaRoute,
  FaBookOpen,
  FaLock,
} from "react-icons/fa";

import "./MobileHome.css";

const templates = [
  {
    name: "Emerald Tech",
    category: "Developer",
    color: "#32df88",
    background: "#101b16",
    font: "Inter, sans-serif",
  },
  {
    name: "Creative Flame",
    category: "Creative",
    color: "#ff501b",
    background: "#211410",
    font: "Inter, sans-serif",
  },
  {
    name: "Golden Developer",
    category: "Professional",
    color: "#dfb65b",
    background: "#1c1912",
    font: "Georgia, serif",
  },
  {
    name: "Ivory Studio",
    category: "Minimal",
    color: "#d8cbb6",
    background: "#24211d",
    font: "Georgia, serif",
  },
  {
    name: "Editorial Split",
    category: "Editorial",
    color: "#eeeeee",
    background: "#191919",
    font: "Georgia, serif",
  },
];

const upcoming = [
  { name: "AI Resume Builder", icon: FaFileAlt },
  { name: "Resume Analyzer", icon: FaSearch },
  { name: "AI Interviews", icon: FaComments },
  { name: "Group Discussion", icon: FaUsers },
  { name: "Career Roadmap", icon: FaRoute },
  { name: "Question Bank", icon: FaBookOpen },
  { name: "Role Preparation", icon: FaBookOpen },
  { name: "Assessments", icon: FaFileAlt },
  { name: "Interview Case Study", icon: FaComments },
];

function MobileHome() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expanded, setExpanded] = useState(false);

  const reducedMotion = useReducedMotion();
  const template = templates[active];

  // Keep mobile authentication behavior consistent with desktop.
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const portfolioDestination = isLoggedIn
    ? "/portfolio"
    : "/login";

  const changeTemplate = (step) => {
    setDirection(step);

    setActive((current) =>
      (current + step + templates.length) % templates.length
    );
  };

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 12 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.45,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <div className="df-mobile-home">

      {/* HERO */}

      <section
        className="dfm-hero"
        id="hero"
        aria-labelledby="dfm-heading"
      >
        <motion.div
          className="dfm-release"
          {...reveal()}
        >
          <span className="dfm-live-dot" />
          EARLY ACCESS · V0.1
        </motion.div>

        <motion.p
          className="dfm-brand-line"
          {...reveal(0.04)}
        >
          DevFolio-AI | Your Career. Your Identity. Your Future.
        </motion.p>

        <motion.h1
          id="dfm-heading"
          {...reveal(0.08)}
        >
          Your career.
          <span>Your identity.</span>
        </motion.h1>

        <motion.p
          className="dfm-description"
          {...reveal(0.16)}
        >
          Create a professional portfolio
          that speaks for you.
        </motion.p>

        <motion.div
          className="dfm-action"
          {...reveal(0.24)}
        >
          <Link
            to={portfolioDestination}
            className="dfm-primary"
          >
            Create your portfolio
            <FaArrowRight aria-hidden="true" />
          </Link>

          <span className="dfm-free-label">
            Free during Early Access
          </span>
        </motion.div>
      </section>

      {/* TEMPLATE SHOWCASE */}

      <motion.section
        className="dfm-templates"
        id="templates"
        aria-label="Portfolio design collection"
        {...reveal(0.32)}
      >
        <div className="dfm-section-header">
          <div>
            <span className="dfm-label">
              PORTFOLIO COLLECTION
            </span>

            <h2>Find your style.</h2>
          </div>

          <span className="dfm-count">
            0{active + 1} / 05
          </span>
        </div>

        <div className="dfm-preview-frame">
          <AnimatePresence
            mode="wait"
            initial={false}
          >
            <motion.div
              key={template.name}
              className="dfm-template-preview"
              style={{
                "--dfm-accent": template.color,
                "--dfm-preview-bg": template.background,
                "--dfm-preview-font": template.font,
              }}
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      x: direction * 20,
                    }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      x: direction * -20,
                    }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.22,
              }}
              drag={reducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -45) {
                  changeTemplate(1);
                } else if (info.offset.x > 45) {
                  changeTemplate(-1);
                }
              }}
            >
              <div
                className="dfm-preview-nav"
                aria-hidden="true"
              >
                <strong>PORTFOLIO.</strong>
                <span>WORK · ABOUT · CONTACT</span>
              </div>

              <div
                className="dfm-preview-body"
                aria-hidden="true"
              >
                <div className="dfm-preview-copy">
                  <small>HELLO, I'M</small>

                  <h3>Alex Morgan.</h3>

                  <p>Creative Developer</p>

                  <span className="dfm-preview-cta">
                    Explore work
                  </span>
                </div>

                <div className="dfm-preview-art">
                  <div className="dfm-art-orbit" />
                  <span>AM</span>
                </div>
              </div>

              <div className="dfm-preview-bottom">
                <span>DESIGN CONCEPT</span>
                <span>01 — 05</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="dfm-template-info">
          <div aria-live="polite">
            <h3>{template.name}</h3>
            <p>{template.category}</p>
          </div>

          <div className="dfm-template-controls">
            <button
              type="button"
              aria-label="Previous template"
              onClick={() => changeTemplate(-1)}
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              aria-label="Next template"
              onClick={() => changeTemplate(1)}
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        <div className="dfm-pagination">
          {templates.map((item, index) => (
            <button
              type="button"
              key={item.name}
              className={
                index === active ? "active" : ""
              }
              aria-label={`Show ${item.name}`}
              aria-pressed={index === active}
              onClick={() => {
                setDirection(index > active ? 1 : -1);
                setActive(index);
              }}
            >
              <span />
            </button>
          ))}
        </div>
      </motion.section>

      {/* UPCOMING TOOLS */}

      <motion.section
        className="dfm-upcoming"
        id="features"
        {...reveal(0.4)}
      >
        <button
          type="button"
          className="dfm-upcoming-toggle"
          aria-expanded={expanded}
          aria-controls="dfm-upcoming-content"
          onClick={() => setExpanded(!expanded)}
        >
          <div>
            <h2>More possibilities.</h2>
            <p>Explore upcoming AI tools</p>
          </div>

          <motion.span
            animate={{
              rotate: expanded ? 180 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.2,
            }}
          >
            <FaChevronDown />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id="dfm-upcoming-content"
              className="dfm-upcoming-content"
              initial={{
                height: reducedMotion ? "auto" : 0,
                opacity: reducedMotion ? 1 : 0,
              }}
              animate={{
                height: "auto",
                opacity: 1,
              }}
              exit={{
                height: reducedMotion ? "auto" : 0,
                opacity: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
              }}
            >
              {upcoming.map(({ name, icon: Icon }) => (
                <div
                  className="dfm-upcoming-item"
                  key={name}
                >
                  <Icon aria-hidden="true" />

                  <span>{name}</span>

                  <FaLock
                    className="dfm-lock"
                    aria-label="Coming soon"
                  />
                </div>
              ))}

              <p className="dfm-upcoming-note">
                More career tools are in development.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* COMPACT FOOTER */}

      <footer className="dfm-footer" id="about">
        <div className="dfm-footer-top">
          <div>
            <strong>DevFolio-AI</strong>
            <p>Build your professional identity.</p>
          </div>

          <button
            type="button"
            className="dfm-back-top"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reducedMotion
                  ? "auto"
                  : "smooth",
              })
            }
          >
            <FaArrowUp />
          </button>
        </div>

        <div className="dfm-footer-links">
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms-of-service">Terms</Link>
          <Link to="/cookie-policy">Cookies</Link>
          <Link to="/data-deletion">Data deletion</Link>
        </div>

        <div className="dfm-copyright">
          © {new Date().getFullYear()} DevFolio-AI
        </div>
      </footer>
    </div>
  );
}

export default MobileHome;
