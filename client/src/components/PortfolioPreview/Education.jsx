
import "./Education.css";
import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

function Education({ portfolio }) {
  const educationList = Array.isArray(portfolio?.education)
    ? portfolio.education
    : [];

  return (
    <section className="education-section" id="education">
      <motion.div
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <span>ACADEMIC BACKGROUND</span>
        <h2>Education</h2>
        <p>
          My academic qualifications and educational journey.
        </p>
      </motion.div>

      <div className="education-grid">
        {educationList.length > 0 ? (
          educationList.map((edu, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <div className="education-icon">
                <FaGraduationCap />
              </div>

              <h3>{edu.degree || "Degree"}</h3>

              <h4>{edu.college || "College / University"}</h4>

              {(edu.startYear || edu.endYear) && (
                <p className="education-meta">
                  <FaCalendarAlt />
                  {edu.startYear || "Start"} —{" "}
                  {edu.endYear || "Present"}
                </p>
              )}

              {edu.location && (
                <p className="education-meta">
                  <FaMapMarkerAlt />
                  {edu.location}
                </p>
              )}

              {edu.cgpa && (
                <div className="education-cgpa">
                  CGPA: <strong>{edu.cgpa}</strong>
                </div>
              )}
            </motion.div>
          ))
        ) : (
          <div className="education-empty">
            <FaGraduationCap />
            <h3>No education added yet</h3>
            <p>
              Your academic qualifications will appear here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Education;
