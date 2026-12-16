import "./Features.css";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaArrowRight,
  FaRobot,
  FaFileAlt,
  FaSearch,
  FaGlobe,
  FaComments,
  FaUsers,
  FaRoute,
  FaBookOpen,
  FaBullseye,
  FaClipboardCheck,
  FaBriefcase,
  FaCheckCircle,
  FaCode,
  FaLayerGroup,
  FaLock,
} from "react-icons/fa";

const features = [
  {
    icon: FaGlobe,
    title: "Portfolio Studio",
    desc: "Turn your projects, skills, and achievements into a professional shareable portfolio.",
    shortDesc: "Build, customize and publish.",
    path: "/portfolio",
    category: "PORTFOLIO",
    available: true,
  },
  {
    icon: FaFileAlt,
    title: "AI Resume Builder",
    desc: "Create professional, ATS-friendly resumes with AI assistance and customizable designs.",
    category: "RESUME",
  },
  {
    icon: FaSearch,
    title: "AI Resume Analyzer",
    desc: "Get intelligent feedback to improve your resume's content, structure, and presentation.",
    category: "AI ANALYSIS",
  },
  {
    icon: FaComments,
    title: "AI Interview Practice",
    desc: "Practice interview questions and build confidence through AI-powered preparation.",
    category: "INTERVIEWS",
  },
  {
    icon: FaUsers,
    title: "AI Group Discussion",
    desc: "Practice group discussions with AI participants and strengthen your communication skills.",
    category: "COMMUNICATION",
  },
  {
    icon: FaRoute,
    title: "Career Roadmap",
    desc: "Explore structured learning paths and discover the skills needed for your career goals.",
    category: "CAREER GROWTH",
  },
  {
    icon: FaBookOpen,
    title: "Question Bank",
    desc: "Explore interview questions and prepare for technical and professional conversations.",
    category: "PREPARATION",
  },
  {
    icon: FaBullseye,
    title: "Role-Specific Preparation",
    desc: "Focus your preparation on the skills and knowledge relevant to your target role.",
    category: "ROLE PREPARATION",
  },
];

const upcomingFeatures = [
  {
    icon: FaClipboardCheck,
    title: "Assessment & Assignment",
    desc: "Practice career-focused assessments and assignments.",
  },
  {
    icon: FaBriefcase,
    title: "Interview Case Study",
    desc: "Prepare for practical interview scenarios and case studies.",
  },
];

function Features() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const reducedMotion = useReducedMotion();

  const openPortfolio = () => {
    navigate(user ? "/portfolio" : "/login");
  };

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : {
          opacity: 0,
          y: 12,
        },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.08,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.4,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section className="features" id="features">

      {/* SECTION HEADING */}

      <motion.div
        className="features-heading"
        {...reveal()}
      >
        <span className="features-eyebrow">
          <FaLayerGroup aria-hidden="true" />
          THE PLATFORM
        </span>

        <h2>
          Everything you need to{" "}
          <span>move forward.</span>
        </h2>

        <p className="features-desktop-description">
          From your first resume to your next interview,
          DevFolio-AI brings your essential career tools
          together in one connected workspace.
        </p>

        <p className="features-mobile-description">
          Your career tools. One connected workspace.
        </p>
      </motion.div>

      {/* FEATURE GRID */}

      <div className="feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          const Card = feature.available
            ? motion.button
            : motion.article;

          return (
            <Card
              key={feature.title}
              className={`feature-card ${
                feature.available
                  ? "feature-card-available"
                  : "feature-card-locked"
              }`}
              {...(feature.available
                ? {
                    type: "button",
                    onClick: openPortfolio,
                    whileTap: reducedMotion
                      ? undefined
                      : { scale: 0.98 },
                  }
                : {})}
              {...reveal((index % 4) * 0.045)}
            >
              <div className="feature-card-top">
                <div className="feature-icon">
                  <Icon aria-hidden="true" />
                </div>

                <span className="feature-card-arrow">
                  {feature.available ? (
                    <FaArrowRight aria-hidden="true" />
                  ) : (
                    <FaLock aria-hidden="true" />
                  )}
                </span>
              </div>

              <span className="feature-category">
                {feature.category}
              </span>

              <h3>{feature.title}</h3>

              <p className="feature-description">
                {feature.desc}
              </p>

              {feature.available && (
                <p className="feature-short-description">
                  {feature.shortDesc}
                </p>
              )}

              {feature.available ? (
                <span className="feature-explore feature-live">
                  <span className="feature-live-dot" />
                  Available now
                  <FaArrowRight aria-hidden="true" />
                </span>
              ) : (
                <span className="feature-explore feature-pending">
                  Coming Soon
                </span>
              )}
            </Card>
          );
        })}
      </div>

      {/* UPCOMING FEATURES */}

      <motion.div
        className="features-upcoming"
        {...reveal()}
      >
        <div className="features-upcoming-heading">
          <div>
            <span className="features-eyebrow">
              WHAT'S NEXT
            </span>

            <h3>More tools are on the way.</h3>
          </div>

          <span className="features-upcoming-label">
            Coming Soon
          </span>
        </div>

        <div className="features-upcoming-grid">
          {upcomingFeatures.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className="features-upcoming-card"
                key={feature.title}
                {...reveal(index * 0.06)}
              >
                <div className="features-upcoming-icon">
                  <Icon aria-hidden="true" />
                </div>

                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ABOUT DEVFOLIO */}

      <motion.div
        className="about-devfolio"
        id="about"
        {...reveal()}
      >
        <div className="about-content">
          <span className="about-label">
            ABOUT DEVFOLIO-AI
          </span>

          <h2>
            One workspace for{" "}
            <span>your career journey.</span>
          </h2>

          <p>
            DevFolio-AI is an all-in-one career
            development platform designed for students,
            developers, freshers, and job seekers.
          </p>

          <p className="about-detailed-description">
            Create professional resumes, analyze your
            strengths, showcase projects, prepare for
            interviews, and follow career roadmaps —
            all from one connected platform.
          </p>

          <div className="about-highlight">
            <div>
              <FaFileAlt aria-hidden="true" />
              <strong>Build</strong>
              <span>Resumes and portfolios</span>
            </div>

            <div>
              <FaRobot aria-hidden="true" />
              <strong>Prepare</strong>
              <span>AI-powered career practice</span>
            </div>

            <div>
              <FaCheckCircle aria-hidden="true" />
              <strong>Grow</strong>
              <span>Career roadmaps and skills</span>
            </div>
          </div>
        </div>

        <div
          className="about-decoration"
          aria-hidden="true"
        >
          <div className="about-product-card">
            <div className="about-product-header">
              <FaCode />
              <span>DevFolio-AI / Workspace</span>
              <span className="about-product-dot" />
            </div>

            <div className="about-product-title">
              Your career toolkit
            </div>

            <div className="about-product-row">
              <FaFileAlt />
              <span>Resume Builder</span>
              <FaLock />
            </div>

            <div className="about-product-row">
              <FaGlobe />
              <span>Portfolio Studio</span>
              <FaArrowRight />
            </div>

            <div className="about-product-row">
              <FaComments />
              <span>Interview Preparation</span>
              <FaLock />
            </div>

            <div className="about-product-row">
              <FaRoute />
              <span>Career Roadmap</span>
              <FaLock />
            </div>

            <div className="about-product-footer">
              Build · Prepare · Grow
            </div>
          </div>
        </div>
      </motion.div>

      {/* FINAL CTA */}

      <motion.div
        className="devfolio-tagline"
        {...reveal()}
      >
        <span className="features-eyebrow">
          START YOUR JOURNEY
        </span>

        <h2>
          Your skills. Your story.{" "}
          <span>Your future.</span>
        </h2>

        <p>Create it. Showcase it. Share it.</p>

        <motion.button
          type="button"
          className="features-bottom-cta"
          whileTap={
            reducedMotion
              ? undefined
              : { scale: 0.98 }
          }
          onClick={openPortfolio}
        >
          Start building your future
          <FaArrowRight aria-hidden="true" />
        </motion.button>
      </motion.div>
    </section>
  );
}

export default Features;

