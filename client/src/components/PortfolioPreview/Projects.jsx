import "./Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects({ portfolio }) {
  return (
    <section className="projects-section">

      <motion.div
        className="section-title"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
      >
        <span>PORTFOLIO</span>
        <h2>Featured Projects</h2>
      </motion.div>

      <div className="projects-grid">

        {portfolio.projects?.length > 0 ? (

          portfolio.projects.map((project, index) => (

            <motion.div
              className="project-card"
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6, delay: index * .15 }}
              viewport={{ once: true }}
            >

              <div className="project-image">
                🚀
              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-buttons">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaExternalLinkAlt /> Live
                    </a>
                  )}

                </div>

              </div>

            </motion.div>

          ))

        ) : (

          <motion.div
            className="project-card"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >

            <div className="project-image">
              🚀
            </div>

            <div className="project-content">

              <h3>Your Project</h3>

              <p>
                Your amazing project will appear here.
              </p>

            </div>

          </motion.div>

        )}

      </div>

    </section>
  );
}

export default Projects;