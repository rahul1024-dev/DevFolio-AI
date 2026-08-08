import "./Contact.css";
import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
  FaGlobe
} from "react-icons/fa";

function Contact({ portfolio }) {

  return (

    <section className="contact-section">

      <motion.div
        className="section-title"
        initial={{ opacity:0,y:40 }}
        whileInView={{ opacity:1,y:0 }}
        transition={{ duration:.8 }}
        viewport={{ once:true }}
      >

        <span>GET IN TOUCH</span>

        <h2>Let's Work Together</h2>

      </motion.div>

      <motion.div
        className="contact-card"
        initial={{ opacity:0,y:60 }}
        whileInView={{ opacity:1,y:0 }}
        transition={{ duration:.8 }}
        viewport={{ once:true }}
      >

        <div className="contact-item">

          <FaEnvelope />

          <span>
            {portfolio.email || "your@email.com"}
          </span>

        </div>

        <div className="contact-item">

          <FaPhone />

          <span>
            {portfolio.phone || "+91 XXXXX XXXXX"}
          </span>

        </div>

        <div className="contact-social">

          {portfolio.github && (

            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

          )}

          {portfolio.linkedin && (

            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          )}

          {portfolio.website && (

            <a
              href={portfolio.website}
              target="_blank"
              rel="noreferrer"
            >
              <FaGlobe />
            </a>

          )}

        </div>

      </motion.div>

    </section>

  );

}

export default Contact;