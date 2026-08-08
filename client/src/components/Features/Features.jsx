import "./Features.css";
import { FaRobot, FaFileAlt, FaSearch } from "react-icons/fa";
import { motion } from "framer-motion";

function Features() {
  const features = [
    {
      icon: <FaRobot />,
      title: "AI Resume Builder",
      desc: "Generate professional resumes with AI assistance in minutes."
    },
    {
      icon: <FaFileAlt />,
      title: "ATS Optimized",
      desc: "Create resumes designed to pass Applicant Tracking Systems."
    },
    {
      icon: <FaSearch />,
      title: "AI Resume Analyzer",
      desc: "Analyze your resume and receive intelligent improvement suggestions."
    }
  ];

  return (
    <section className="features">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        Powerful Features
      </motion.h2>

      <div className="feature-grid">

        {features.map((feature, index) => (

          <motion.div
            key={index}
            className="feature-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: .6,
              delay: index * .2
            }}
            viewport={{ once: true }}
          >

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.desc}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Features;