import "./Preview.css";

function Preview({ portfolio = {} }) {
  const {
    fullName = "Your Name",
    title = "Full Stack Developer",
    profileImage = "",
    about = "",
    objective = "",
    github = "",
    linkedin = "",
    website = "",
    leetcode = "",
    skills = {
      languages: [],
      frontend: [],
      backend: [],
      database: [],
      tools: [],
    },
    projects = [],
    education = [],
    certificates = [],
  } = portfolio;

  return (
    <div className="studio-preview">

      {/* HERO */}
      <section className="preview-hero">

        <div className="preview-avatar">
          {profileImage ? (
            <img src={profileImage} alt="Profile" />
          ) : (
            <span>👨‍💻</span>
          )}
        </div>

        <h1>{fullName}</h1>

        <h3>{title}</h3>

        {/* Small Tagline */}
        <p className="hero-tagline">
          Building modern, scalable and user-friendly web applications.
        </p>

        <div className="preview-buttons">
          <button>Hire Me</button>

          <button className="outline">
            Download Resume
          </button>
        </div>

      </section>

      {/* ABOUT */}
      <section className="preview-section">

        <h2>About Me</h2>

        <p>
          {about || "Your professional summary will appear here."}
        </p>

      </section>

      {/* CAREER OBJECTIVE */}
      <section className="preview-section">

        <h2>Career Objective</h2>

        <p>
          {objective || "Your career objective will appear here."}
        </p>

      </section>

      {/* SKILLS */}
      <section className="preview-section">

        <h2>Skills</h2>

        {Object.values(skills).flat().length === 0 ? (

          <div className="skill-badges">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>JavaScript</span>
          </div>

        ) : (

          Object.entries(skills).map(([category, list]) =>

            list.length > 0 && (

              <div
                key={category}
                className="skill-category"
              >

                <h3>{category.toUpperCase()}</h3>

                <div className="skill-badges">

                  {list.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))}

                </div>

              </div>

            )

          )

        )}

      </section>

      {/* PROJECTS */}
      <section className="preview-section">

        <h2>Featured Projects</h2>

        {projects.length > 0 ? (

          <div className="projects-grid">

            {projects.map((project, index) => (

              <div
                key={index}
                className="preview-project-card"
              >

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {(project.tech || "")
                    .split(",")
                    .map((tech, i) =>
                      tech.trim() ? (
                        <span key={i}>{tech.trim()}</span>
                      ) : null
                    )}

                </div>

                <div className="preview-project-links">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  )}

                </div>

              </div>

            ))}

          </div>

        ) : (

          <p>Your projects will appear here.</p>

        )}

      </section>

      {/* EDUCATION */}
      <section className="preview-section">

        <h2>Education</h2>

        {education.length > 0 ? (

          education.map((edu, index) => (

            <div
              key={index}
              className="preview-project-card"
            >

              <h3>{edu.degree}</h3>

              <p>{edu.college}</p>

              <p>CGPA : {edu.cgpa}</p>

              <small>
                {edu.startYear} - {edu.endYear}
              </small>

            </div>

          ))

        ) : (

          <p>Your education details will appear here.</p>

        )}

      </section>

      {/* CERTIFICATES */}
      <section className="preview-section">

        <h2>Certificates</h2>

        {certificates.length > 0 ? (

          certificates.map((cert, index) => (

            <div
              key={index}
              className="preview-project-card"
            >

              <h3>{cert.name}</h3>

              <p>{cert.issuer}</p>

              <small>{cert.date}</small>

            </div>

          ))

        ) : (

          <p>Your certificates will appear here.</p>

        )}

      </section>

      {/* SOCIAL LINKS */}
      <section className="preview-section">

        <h2>Social Links</h2>

        <p>🐙 {github || "GitHub"}</p>
        <p>💼 {linkedin || "LinkedIn"}</p>
        <p>🌐 {website || "Website"}</p>
        <p>💻 {leetcode || "LeetCode"}</p>

      </section>

    </div>
  );
}

export default Preview;