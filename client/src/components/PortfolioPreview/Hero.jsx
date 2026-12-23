
import "./Hero.css";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <motion.p
        className="hero-tag"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        DevFolio-AI | Your Career. Your Identity. Your Future.
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Build <span>AI-Powered</span>
        <br />
        Resumes & Developer Portfolios
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <TypeAnimation
          sequence={[
            "AI Resume Builder",
            2000,
            "Developer Portfolio Builder",
            2000,
            "AI Resume Analyzer",
            2000,
            "ATS Resume Generator",
            2000,
            "Professional Portfolio Maker",
            2000,
          ]}
          wrapper="span"
          speed={45}
          repeat={Infinity}
        />
      </motion.h2>

      <motion.p
        className="hero-about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Create ATS-friendly resumes, build stunning developer portfolios,
        analyze your resume with AI, and impress recruiters in minutes.
      </motion.p>

      <motion.div
        className="hero-buttons"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <button className="hire-btn">
          🚀 Get Started
          <FaArrowRight />
        </button>

        <button className="resume-btn">
          Login
        </button>
      </motion.div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
      >
        <div className="stat-card">
          <h3>10K+</h3>
          <p>Resumes</p>
        </div>

        <div className="stat-card">
          <h3>98%</h3>
          <p>ATS Score</p>
        </div>

        <div className="stat-card">
          <h3>24/7</h3>
          <p>AI Support</p>
        </div>
      </motion.div>

      <div className="scroll-indicator">
        ↓
      </div>

    </section>
  );
}

export default Hero;
