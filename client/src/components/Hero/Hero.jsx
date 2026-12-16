import "./Hero.css";

import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaArrowRight,
  FaFileAlt,
  FaGlobe,
  FaComments,
  FaRoute,
  FaSearch,
  FaUsers,
  FaCheckCircle,
  FaCode,
  FaLock,
} from "react-icons/fa";

/* ========================================
   CAREER TOOLS
======================================== */

const tools = [
  {
    title: "Portfolio Studio",
    description: "Create and publish your professional portfolio",
    icon: FaGlobe,
    available: true,
  },
  {
    title: "Resume Builder",
    description: "Create professional resumes",
    icon: FaFileAlt,
    available: false,
  },
  {
    title: "Resume Analyzer",
    description: "Improve with AI feedback",
    icon: FaSearch,
    available: false,
  },
  {
    title: "Interview Practice",
    description: "Prepare with confidence",
    icon: FaComments,
    available: false,
  },
];

/* ========================================
   WORKSPACE SIDEBAR
======================================== */

const sidebarItems = [
  {
    label: "Overview",
    icon: FaGlobe,
  },
  {
    label: "Portfolio Studio",
    icon: FaCode,
    active: true,
  },
  {
    label: "Resume Builder",
    icon: FaFileAlt,
    upcoming: true,
  },
  {
    label: "Resume Analyzer",
    icon: FaSearch,
    upcoming: true,
  },
  {
    label: "Career Preparation",
    icon: FaComments,
    upcoming: true,
  },
  {
    label: "Group Discussion",
    icon: FaUsers,
    upcoming: true,
  },
  {
    label: "Career Roadmap",
    icon: FaRoute,
    upcoming: true,
  },
];

/* ========================================
   AVAILABLE TEMPLATES
======================================== */

const templates = [
  "Emerald Tech",
  "Creative Flame",
  "Golden Developer",
  "Ivory Studio",
  "Editorial Split",
];

/* ========================================
   HERO COMPONENT
======================================== */

function Hero() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const isLoggedIn = Boolean(
    localStorage.getItem("token")
  );

  const start = () => {
    navigate(isLoggedIn ? "/portfolio" : "/login");
  };

  const explore = () => {
    document.getElementById("features")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      className="hero"
      id="hero"
      aria-labelledby="hero-heading"
    >
      <div className="hero-container">

        {/* ========================================
            HERO INTRODUCTION
        ======================================== */}

        <motion.div
          className="hero-intro"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 14 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
          }}
        >
          <span className="hero-eyebrow">
            <span
              className="hero-eyebrow-dot"
              aria-hidden="true"
            />

            EARLY ACCESS · V0.1
          </span>

          <h1 id="hero-heading">
            Your career deserves
            <br className="hero-desktop-break" />
            {" "}more than a resume.
          </h1>

          <p className="hero-description">
            Create a professional portfolio that brings
            your skills, projects and achievements to life.
            Build your digital identity with DevFolio-AI.
          </p>

          {/* HERO BUTTONS */}

          <div className="hero-buttons">
            <button
              type="button"
              className="hero-btn hero-btn-primary"
              onClick={start}
            >
              Create your portfolio

              <FaArrowRight aria-hidden="true" />
            </button>

            <button
              type="button"
              className="hero-btn hero-btn-secondary"
              onClick={explore}
            >
              Explore features

              <FaArrowRight aria-hidden="true" />
            </button>
          </div>

          <p className="hero-supporting-text">
            Built for students, job seekers, and professionals.
          </p>

          {/* LAUNCH STATISTICS */}

          <div className="hero-launch-stats">
            {[
              ["10", "Template designs"],
              ["05", "Available now"],
              ["05", "Coming soon"],
            ].map(([number, label]) => (
              <div key={label}>
                <strong>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ========================================
            WORKSPACE SHOWCASE
        ======================================== */}

        <motion.div
          className="hero-showcase"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.6,
            delay: reducedMotion ? 0 : 0.12,
          }}
        >
          <div className="hero-showcase-caption">
            <span>THE PLATFORM</span>

            <span>
              Workspace preview · Illustrative
            </span>
          </div>

          <div className="hero-showcase-window">

            {/* WINDOW HEADER */}

            <div className="hero-window-top">
              <div
                className="hero-window-dots"
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </div>

              <span className="hero-window-title">
                DevFolio-AI / Workspace
              </span>

              <span className="hero-window-tag">
                Early access
              </span>
            </div>

            <div className="hero-preview-layout">

              {/* WORKSPACE SIDEBAR */}

              <aside
                className="hero-preview-sidebar"
                aria-label="Preview navigation"
              >
                <div className="hero-preview-brand">
                  <span className="hero-preview-brand-icon">
                    <FaCode aria-hidden="true" />
                  </span>

                  <strong>DevFolio-AI</strong>
                </div>

                <span className="hero-preview-sidebar-label">
                  WORKSPACE
                </span>

                {sidebarItems.map(
                  ({
                    label,
                    icon: Icon,
                    active,
                    upcoming,
                  }) => (
                    <div
                      className={`hero-preview-nav${
                        active ? " active" : ""
                      }`}
                      key={label}
                    >
                      <Icon aria-hidden="true" />

                      <span>{label}</span>

                      {upcoming && (
                        <FaLock
                          className="hero-preview-lock"
                          aria-label="Coming soon"
                        />
                      )}
                    </div>
                  )
                )}
              </aside>

              {/* WORKSPACE CONTENT */}

              <div className="hero-preview-content">

                <div className="hero-preview-heading">
                  <div>
                    <span className="hero-preview-eyebrow">
                      YOUR WORKSPACE
                    </span>

                    <h2>
                      Build your digital identity.
                    </h2>

                    <p>
                      One profile. Ten different experiences.
                    </p>
                  </div>

                  <span
                    className="hero-preview-avatar"
                    aria-label="Example profile"
                  >
                    DF
                  </span>
                </div>

                {/* WORKSPACE METRIC CARDS */}

                <div className="hero-preview-metrics">
                  {[
                    [
                      FaGlobe,
                      "Create",
                      "Portfolio Studio",
                      "Build your professional profile",
                    ],
                    [
                      FaCode,
                      "Customize",
                      "Five launch templates",
                      "Choose your own style",
                    ],
                    [
                      FaCheckCircle,
                      "Publish",
                      "Share your portfolio",
                      "Your own public portfolio link",
                    ],
                  ].map(
                    ([
                      Icon,
                      label,
                      title,
                      description,
                    ]) => (
                      <div
                        className="hero-metric"
                        key={title}
                      >
                        <Icon aria-hidden="true" />

                        <span>{label}</span>

                        <strong>{title}</strong>

                        <small>{description}</small>
                      </div>
                    )
                  )}
                </div>

                {/* WORKSPACE BOTTOM PANELS */}

                <div className="hero-preview-bottom">

                  {/* AVAILABLE TEMPLATES */}

                  <div className="hero-preview-panel">
                    <div className="hero-panel-heading">
                      <strong>
                        Available templates
                      </strong>

                      <FaCode aria-hidden="true" />
                    </div>

                    <p>
                      Explore our Free and Pro portfolio collection.
                    </p>

                    <div className="hero-roadmap-steps">
                      {templates.map((name) => (
                        <div key={name}>
                          <FaCheckCircle
                            aria-hidden="true"
                          />

                          <span>{name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* UPCOMING CAREER TOOLS */}

                  <div className="hero-preview-panel">
                    <div className="hero-panel-heading">
                      <strong>Coming next</strong>

                      <FaLock aria-hidden="true" />
                    </div>

                    <p>
                      More career tools are in development.
                    </p>

                    <div className="hero-preview-list">
                      {[
                        "AI Resume Builder",
                        "Resume Analyzer",
                        "Career Preparation",
                        "Group Discussion",
                        "Career Roadmap",
                      ].map((name) => (
                        <span key={name}>
                          {name}

                          <FaLock aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================
            CAREER TOOLS SECTION
        ======================================== */}

        <div
          className="hero-tools"
          aria-label="Explore career tools"
        >
          <div className="hero-tools-heading">
            <h2>
              Start with what you need.
            </h2>

            <p>
              Portfolio Studio is available now.
              More tools are on the way.
            </p>
          </div>

          <div className="hero-stats">
            {tools.map(
              ({
                title,
                description,
                icon: Icon,
                available,
              }) =>
                available ? (

                  /* AVAILABLE TOOL */

                  <button
                    type="button"
                    key={title}
                    className="hero-stat-card"
                    onClick={start}
                  >
                    <span className="hero-stat-icon">
                      <Icon aria-hidden="true" />
                    </span>

                    <span className="hero-stat-text">
                      <strong>{title}</strong>

                      <small>{description}</small>

                      <span className="hero-tool-status available">
                        Available now
                      </span>
                    </span>

                    <FaArrowRight
                      className="hero-stat-arrow"
                      aria-hidden="true"
                    />
                  </button>

                ) : (

                  /* COMING SOON TOOL */

                  <div
                    key={title}
                    className="hero-stat-card hero-tool-upcoming"
                  >
                    <span className="hero-stat-icon">
                      <Icon aria-hidden="true" />
                    </span>

                    <span className="hero-stat-text">
                      <strong>{title}</strong>

                      <small>{description}</small>

                      <span className="hero-tool-status">
                        Coming soon
                      </span>
                    </span>

                    <FaLock
                      className="hero-stat-arrow"
                      aria-hidden="true"
                    />
                  </div>
                )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;


