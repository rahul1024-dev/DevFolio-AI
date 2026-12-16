
import "./Experience.css";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

function Experience({ portfolio }) {
  const experiences = Array.isArray(portfolio?.experiences)
    ? portfolio.experiences
    : [];

  return (
    <section className="experience-section" id="experience">
      <motion.div
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <span>MY JOURNEY</span>
        <h2>Work Experience</h2>
        <p>
          My professional experience, responsibilities,
          and career journey.
        </p>
      </motion.div>

      <div className="experience-grid">
        {experiences.length > 0 ? (
          experiences.map((exp, index) => (
            <motion.div
              className="experience-card"
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <div className="experience-card-top">
                <div className="experience-icon">
                  <FaBriefcase />
                </div>

                <span className="experience-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{exp.jobTitle || "Job Title"}</h3>

              <h4>{exp.company || "Company Name"}</h4>

              <div className="experience-meta">
                {(exp.startDate || exp.endDate) && (
                  <span>
                    <FaCalendarAlt />
                    {exp.startDate || "Start"} —{" "}
                    {exp.endDate || "Present"}
                  </span>
                )}

                {exp.location && (
                  <span>
                    <FaMapMarkerAlt />
                    {exp.location}
                  </span>
                )}
              </div>

              {exp.description && (
                <p className="experience-description">
                  {exp.description}
                </p>
              )}
            </motion.div>
          ))
        ) : (
          <div className="experience-empty">
            <FaBriefcase />
            <h3>No experience added yet</h3>
            <p>
              Your internships and work experience
              will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Experience;
