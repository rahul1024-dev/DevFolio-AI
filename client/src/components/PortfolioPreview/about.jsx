import "./About.css";
import { motion } from "framer-motion";

function About({ portfolio }) {

  if (!portfolio.about && !portfolio.objective) return null;

  return (

    <section className="about-section">

      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <span className="section-tag">
          ABOUT ME
        </span>

        <h2>
          Turning ideas into
          <span> beautiful digital experiences.</span>
        </h2>

        <p className="about-text">
          {portfolio.about}
        </p>

        {portfolio.objective && (

          <div className="objective-box">

            <h3>Career Objective</h3>

            <p>
              {portfolio.objective}
            </p>

          </div>

        )}

      </motion.div>

    </section>

  );

}

export default About;