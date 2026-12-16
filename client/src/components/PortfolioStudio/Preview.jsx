import { useEffect, useState } from "react";
import "./Preview.css";

function Preview({ portfolio = {} }) {
  const {
    theme = "professional",
    fullName = "Your Name",
    title = "Full Stack Developer",
    email = "",
    phone = "",
    profileImage = "",
    about = "",
    objective = "",
    github = "",
    linkedin = "",
    website = "",
    leetcode = "",
    hackerrank = "",
    codechef = "",
    codeforces = "",
    twitter = "",
    instagram = "",
    skills = {
      languages: [],
      frontend: [],
      backend: [],
      database: [],
      tools: [],
    },
    experiences = [],
    projects = [],
    education = [],
    certificates = [],
  } = portfolio;

  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // ================= SCROLL EFFECT =================
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "about",
        "experience",
        "skills",
        "projects",
        "education",
        "certificates",
        "contact",
      ];

      let current = "home";

      sections.forEach((id) => {
        const element = document.getElementById(`portfolio-${id}`);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 180) {
            current = id;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ================= NAVIGATION =================
  const scrollToSection = (id) => {
    const element = document.getElementById(`portfolio-${id}`);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  // ================= HIRE ME =================
  const handleHireMe = () => {
    if (!email) return;

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        email
      )}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  // ================= EXTERNAL LINK =================
  const openLink = (url) => {
    if (!url) return;

    let finalUrl = url;

    if (
      !url.startsWith("http://") &&
      !url.startsWith("https://") &&
      !url.startsWith("mailto:") &&
      !url.startsWith("tel:")
    ) {
      finalUrl = `https://${url}`;
    }

    window.open(finalUrl, "_blank", "noopener,noreferrer");
  };

  // ================= SKILL COUNT =================
  const totalSkills = Object.values(skills || {})
    .flat()
    .filter(Boolean).length;

  return (
    <div className={`studio-preview theme-${theme}`}>

      {/* =====================================================
          ANIMATED BACKGROUND
      ====================================================== */}

      <div className="animated-background">
        <div className="background-grid" />

        <div className="glow-orb orb-one" />
        <div className="glow-orb orb-two" />
        <div className="glow-orb orb-three" />

        <div className="floating-particle particle-one" />
        <div className="floating-particle particle-two" />
        <div className="floating-particle particle-three" />
        <div className="floating-particle particle-four" />
        <div className="floating-particle particle-five" />
      </div>


      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav
        className={`portfolio-navbar ${
          scrolled ? "navbar-scrolled" : ""
        }`}
      >

        <button
          type="button"
          className="portfolio-logo"
          onClick={() => scrollToSection("home")}
        >
          <span className="logo-bracket">&lt;</span>
          {fullName.split(" ")[0] || "Portfolio"}
          <span className="logo-bracket">/&gt;</span>
        </button>


        <div
          className={`portfolio-nav-links ${
            menuOpen ? "nav-open" : ""
          }`}
        >

          {[
            ["home", "Home"],
            ["about", "About"],
            ["experience", "Experience"],
            ["skills", "Skills"],
            ["projects", "Projects"],
            ["education", "Education"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <button
              type="button"
              key={id}
              className={
                activeSection === id
                  ? "nav-link active"
                  : "nav-link"
              }
              onClick={() => scrollToSection(id)}
            >
              {label}
            </button>
          ))}

        </div>


        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>

      </nav>


      {/* =====================================================
          HERO
      ====================================================== */}

      <section
        id="portfolio-home"
        className="portfolio-hero"
      >

        <div className="hero-content">

          <div className="hero-status">
            <span className="status-dot" />
            Available for opportunities
          </div>


          <p className="hero-small-text">
            HELLO, I'M
          </p>


          <h1 className="hero-name">
            <span>{fullName}</span>
          </h1>


          <h2 className="hero-title">
            {title}
          </h2>


          <p className="hero-description">
            Building modern, scalable and user-friendly
            digital experiences with clean design and
            powerful technology.
          </p>


          <div className="hero-actions">

            <button
              type="button"
              className="hero-primary-button"
              onClick={handleHireMe}
            >
              <span>Hire Me</span>
              <span className="button-arrow">↗</span>
            </button>


            <button
              type="button"
              className="hero-secondary-button"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
              <span>↓</span>
            </button>

          </div>


          <div className="hero-socials">

            {github && (
              <button
                type="button"
                onClick={() => openLink(github)}
              >
                GitHub
              </button>
            )}

            {linkedin && (
              <button
                type="button"
                onClick={() => openLink(linkedin)}
              >
                LinkedIn
              </button>
            )}

            {website && (
              <button
                type="button"
                onClick={() => openLink(website)}
              >
                Website
              </button>
            )}

          </div>

        </div>


        <div className="hero-visual">

          <div className="hero-ring ring-one" />
          <div className="hero-ring ring-two" />
          <div className="hero-ring ring-three" />


          <div className="hero-profile-card">

            <div className="profile-card-glow" />

            <div className="hero-profile-image">

              {profileImage ? (
                <img
                  src={profileImage}
                  alt={fullName}
                />
              ) : (
                <span>👨‍💻</span>
              )}

            </div>


            <div className="profile-card-info">

              <strong>{fullName}</strong>

              <span>{title}</span>

            </div>


            <div className="profile-card-line" />

            <div className="profile-card-stats">

              <div>
                <strong>{projects.length}</strong>
                <span>Projects</span>
              </div>

              <div>
                <strong>{totalSkills}</strong>
                <span>Skills</span>
              </div>

              <div>
                <strong>{experiences.length}</strong>
                <span>Experience</span>
              </div>

            </div>

          </div>

        </div>


        <button
          type="button"
          className="scroll-indicator"
          onClick={() => scrollToSection("about")}
        >
          <span>SCROLL</span>
          <i>↓</i>
        </button>

      </section>


      {/* =====================================================
          ABOUT
      ====================================================== */}

      <section
        id="portfolio-about"
        className="portfolio-section about-section"
      >

        <div className="section-heading">

          <span className="section-number">
            01
          </span>

          <div>
            <p>GET TO KNOW ME</p>
            <h2>About Me</h2>
          </div>

        </div>


        <div className="about-grid">

          <div className="about-main-card">

            <span className="about-quote">“</span>

            <p>
              {about ||
                "Your professional summary will appear here."}
            </p>

          </div>


          <div className="about-objective-card">

            <div className="card-label">
              CAREER OBJECTIVE
            </div>

            <p>
              {objective ||
                "Your career objective will appear here."}
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          EXPERIENCE
      ====================================================== */}

      <section
        id="portfolio-experience"
        className="portfolio-section"
      >

        <div className="section-heading">

          <span className="section-number">
            02
          </span>

          <div>
            <p>MY JOURNEY</p>
            <h2>Experience</h2>
          </div>

        </div>


        {experiences.length > 0 ? (

          <div className="experience-timeline">

            {experiences.map((experience, index) => (

              <div
                key={index}
                className="timeline-item"
              >

                <div className="timeline-marker">
                  <span />
                </div>


                <div className="timeline-content">

                  <div className="timeline-top">

                    <span className="timeline-index">
                      0{index + 1}
                    </span>

                    <span className="timeline-date">

                      {experience.startDate ||
                        experience.startYear ||
                        ""}

                      {(experience.startDate ||
                        experience.startYear) &&
                        " — "}

                      {experience.endDate ||
                        experience.endYear ||
                        "Present"}

                    </span>

                  </div>


                  <h3>
                    {experience.role ||
                      experience.title ||
                      "Experience"}
                  </h3>


                  <h4>
                    {experience.company || ""}
                  </h4>


                  <p>
                    {experience.description ||
                      "Experience details will appear here."}
                  </p>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-state">
            Your experience details will appear here.
          </div>

        )}

      </section>


      {/* =====================================================
          SKILLS
      ====================================================== */}

      <section
        id="portfolio-skills"
        className="portfolio-section"
      >

        <div className="section-heading">

          <span className="section-number">
            03
          </span>

          <div>
            <p>WHAT I WORK WITH</p>
            <h2>Skills</h2>
          </div>

        </div>


        <div className="skills-layout">

          {Object.entries(skills || {}).map(
            ([category, list], categoryIndex) => {

              if (!list || list.length === 0) {
                return null;
              }

              return (
                <div
                  key={category}
                  className="skill-group"
                >

                  <div className="skill-group-header">

                    <span>
                      0{categoryIndex + 1}
                    </span>

                    <h3>
                      {category.toUpperCase()}
                    </h3>

                  </div>


                  <div className="skill-list">

                    {list.map((skill, index) => (

                      <div
                        key={index}
                        className="skill-pill"
                      >

                        <span>
                          {skill}
                        </span>

                        <i>↗</i>

                      </div>

                    ))}

                  </div>

                </div>
              );
            }
          )}

        </div>

      </section>


      {/* =====================================================
          PROJECTS
      ====================================================== */}

      <section
        id="portfolio-projects"
        className="portfolio-section projects-section"
      >

        <div className="section-heading">

          <span className="section-number">
            04
          </span>

          <div>
            <p>SELECTED WORK</p>
            <h2>Featured Projects</h2>
          </div>

        </div>


        {projects.length > 0 ? (

          <div className="portfolio-projects-grid">

            {projects.map((project, index) => (

              <article
                key={index}
                className={`portfolio-project-card project-card-${index % 3}`}
              >

                <div className="project-number">
                  0{index + 1}
                </div>


                <div className="project-card-top">

                  <span>
                    PROJECT
                  </span>

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>


                <h3>
                  {project.title || "Project"}
                </h3>


                <p>
                  {project.description ||
                    "Project description will appear here."}
                </p>


                <div className="project-tech">

                  {(project.tech || "")
                    .split(",")
                    .map((tech, i) =>
                      tech.trim() ? (
                        <span key={i}>
                          {tech.trim()}
                        </span>
                      ) : null
                    )}

                </div>


                <div className="project-links">

                  {project.github && (
                    <button
                      type="button"
                      onClick={() =>
                        openLink(project.github)
                      }
                    >
                      GitHub ↗
                    </button>
                  )}

                  {project.live && (
                    <button
                      type="button"
                      onClick={() =>
                        openLink(project.live)
                      }
                    >
                      Live Demo ↗
                    </button>
                  )}

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="empty-state">
            Your projects will appear here.
          </div>

        )}

      </section>


      {/* =====================================================
          EDUCATION
      ====================================================== */}

      <section
        id="portfolio-education"
        className="portfolio-section"
      >

        <div className="section-heading">

          <span className="section-number">
            05
          </span>

          <div>
            <p>ACADEMIC BACKGROUND</p>
            <h2>Education</h2>
          </div>

        </div>


        {education.length > 0 ? (

          <div className="education-grid">

            {education.map((edu, index) => (

              <div
                key={index}
                className="education-card"
              >

                <span className="education-index">
                  0{index + 1}
                </span>


                <div>

                  <h3>
                    {edu.degree ||
                      "Degree"}
                  </h3>

                  <p>
                    {edu.college ||
                      "Institution"}
                  </p>

                  {edu.cgpa && (
                    <span className="education-cgpa">
                      CGPA: {edu.cgpa}
                    </span>
                  )}

                </div>


                <span className="education-years">

                  {edu.startYear || ""}

                  {(edu.startYear ||
                    edu.endYear) &&
                    " — "}

                  {edu.endYear || ""}

                </span>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-state">
            Your education details will appear here.
          </div>

        )}

      </section>


      {/* =====================================================
          CERTIFICATES
      ====================================================== */}

      <section
        id="portfolio-certificates"
        className="portfolio-section"
      >

        <div className="section-heading">

          <span className="section-number">
            06
          </span>

          <div>
            <p>ACHIEVEMENTS</p>
            <h2>Certificates & Achievements</h2>
          </div>

        </div>


        {certificates.length > 0 ? (

          <div className="certificates-grid">

            {certificates.map((cert, index) => (

              <div
                key={index}
                className="certificate-card"
              >

                <span className="certificate-icon">
                  ✦
                </span>


                <div>

                  <h3>
                    {cert.name ||
                      "Certificate"}
                  </h3>

                  <p>
                    {cert.issuer ||
                      "Issuer"}
                  </p>

                  {cert.date && (
                    <small>
                      {cert.date}
                    </small>
                  )}

                </div>


                <span className="certificate-arrow">
                  ↗
                </span>

              </div>

            ))}

          </div>

        ) : (

          <div className="empty-state">
            Your certificates will appear here.
          </div>

        )}

      </section>


      {/* =====================================================
          CONTACT
      ====================================================== */}

      <section
        id="portfolio-contact"
        className="portfolio-contact-section"
      >

        <div className="contact-background-number">
          07
        </div>


        <div className="contact-content">

          <p className="contact-eyebrow">
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let's build
            <br />
            something
            <span> great.</span>
          </h2>


          <button
            type="button"
            className="contact-main-button"
            onClick={handleHireMe}
          >
            <span>Let's Talk</span>
            <span>↗</span>
          </button>


          <div className="contact-details">

            {email && (
              <a href={`mailto:${email}`}>
                📧 {email}
              </a>
            )}

            {phone && (
              <a href={`tel:${phone}`}>
                📱 {phone}
              </a>
            )}

          </div>


          <div className="social-links">

            {github && (
              <button
                type="button"
                onClick={() => openLink(github)}
              >
                GitHub
              </button>
            )}

            {linkedin && (
              <button
                type="button"
                onClick={() => openLink(linkedin)}
              >
                LinkedIn
              </button>
            )}

            {website && (
              <button
                type="button"
                onClick={() => openLink(website)}
              >
                Website
              </button>
            )}

            {leetcode && (
              <button
                type="button"
                onClick={() => openLink(leetcode)}
              >
                LeetCode
              </button>
            )}

            {hackerrank && (
              <button
                type="button"
                onClick={() => openLink(hackerrank)}
              >
                HackerRank
              </button>
            )}

            {codechef && (
              <button
                type="button"
                onClick={() => openLink(codechef)}
              >
                CodeChef
              </button>
            )}

            {codeforces && (
              <button
                type="button"
                onClick={() => openLink(codeforces)}
              >
                Codeforces
              </button>
            )}

            {twitter && (
              <button
                type="button"
                onClick={() => openLink(twitter)}
              >
                Twitter
              </button>
            )}

            {instagram && (
              <button
                type="button"
                onClick={() => openLink(instagram)}
              >
                Instagram
              </button>
            )}

          </div>

        </div>


        <footer className="portfolio-footer">

          <span>
            © {new Date().getFullYear()} {fullName}
          </span>

          <span>
            Built with DevFolio-AI
          </span>

        </footer>

      </section>

    </div>
  );
}

export default Preview;