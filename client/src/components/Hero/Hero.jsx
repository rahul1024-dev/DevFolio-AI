import "./Hero.css";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaRobot } from "react-icons/fa";

function Hero() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/resume");
    } else {
      navigate("/login");
    }
  };

  return (
    <section className="hero">

      {/* AI Badge */}
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <FaRobot />
        <span>AI Powered Career Platform</span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Build <span>AI-Powered</span>
        <br />
        Resumes & Developer Portfolios
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Create ATS-friendly resumes, build stunning developer portfolios,
        analyze your resume with AI, and impress recruiters in minutes.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="hero-buttons"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <motion.button
          className="hero-btn"
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 0px 30px rgba(56,189,248,.6)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handleGetStarted}
        >
          🚀 Get Started
          <FaArrowRight style={{ marginLeft: "8px" }} />
        </motion.button>

        <Link to="/login">
          <motion.button
            className="hero-btn secondary-btn"
            whileHover={{
              scale: 1.08,
              boxShadow: "0px 0px 25px rgba(124,58,237,.5)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
        </Link>
      </motion.div>

      {/* Feature Highlights */}
      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
      >
        <Link to="/resume" className="hero-stat-card">
          <h2>🤖</h2>
          <span>AI Resume Builder</span>
        </Link>

        <Link to="/resume" className="hero-stat-card">
          <h2>📄</h2>
          <span>ATS Optimized</span>
        </Link>

        <Link to="/ai-analyzer" className="hero-stat-card">
          <h2>🧠</h2>
          <span>AI Resume Analyzer</span>
        </Link>
      </motion.div>

    </section>
  );
}

export default Hero;