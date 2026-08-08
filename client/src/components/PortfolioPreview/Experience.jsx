import "./Education.css";
import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

function Education({ portfolio }) {
  return (
    <section className="education-section">

      <motion.div
        className="section-title"
        initial={{ opacity:0,y:40 }}
        whileInView={{ opacity:1,y:0 }}
        transition={{ duration:.8 }}
        viewport={{ once:true }}
      >
        <span>ACADEMICS</span>
        <h2>Education</h2>
      </motion.div>

      <div className="education-grid">

        {portfolio.education?.length > 0 ? (

          portfolio.education.map((edu,index)=>(

            <motion.div
              key={index}
              className="education-card"
              initial={{ opacity:0,y:40 }}
              whileInView={{ opacity:1,y:0 }}
              transition={{ duration:.6,delay:index*.15 }}
              viewport={{ once:true }}
            >

              <FaGraduationCap className="edu-icon"/>

              <h3>{edu.degree}</h3>

              <h4>{edu.college}</h4>

              <span>{edu.year}</span>

              <p>{edu.description}</p>

            </motion.div>

          ))

        ) : (

          <motion.div
            className="education-card"
            initial={{ opacity:0 }}
            whileInView={{ opacity:1 }}
          >

            <FaGraduationCap className="edu-icon"/>

            <h3>B.Tech</h3>

            <h4>Your University</h4>

            <span>2022 - 2026</span>

            <p>
              Your education details will appear here.
            </p>

          </motion.div>

        )}

      </div>

    </section>
  );
}

export default Education;