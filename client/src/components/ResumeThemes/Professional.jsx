import "./Professional.css";

function formatDate(date) {
  if (!date) return "";

  const [year, month] = date.split("-");

  if (!year) return date;
  if (!month) return year;

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return `${months[Number(month) - 1]} ${year}`;
}

function Professional({ data = {} }) {
  const skills = data.skills || {};

  const technicalSkills = Array.isArray(skills.technical)
    ? skills.technical
    : [];

  const tools = Array.isArray(skills.tools)
    ? skills.tools
    : [];

  const coreSkills = Array.isArray(skills.core)
    ? skills.core
    : [];

  const experience = Array.isArray(data.experience)
    ? data.experience
    : [];

  const projects = Array.isArray(data.projects)
    ? data.projects
    : [];

  const education = Array.isArray(data.education)
    ? data.education
    : [];

  const certifications = Array.isArray(data.certifications)
    ? data.certifications
    : [];

  const achievements = Array.isArray(data.achievements)
    ? data.achievements
    : [];

  const hasSkills =
    technicalSkills.length > 0 ||
    tools.length > 0 ||
    coreSkills.length > 0;

  const displayTitle =
    data.title ||
    data.targetRole ||
    "";

  const hasContact =
    data.email ||
    data.phone ||
    data.location;

  const hasLinks =
    data.linkedin ||
    data.github ||
    data.portfolio;

  return (
    <div className="professional-resume">

      {/* =========================
          PROFESSIONAL HEADER
      ========================= */}
      <header className="resume-header">

        <div className="header-main">

          <div className="header-identity">

            <h1>
              {data.fullName || "Your Name"}
            </h1>

            {displayTitle && (
              <div className="resume-title">
                {displayTitle}
              </div>
            )}

          </div>

        </div>

        {(hasContact || hasLinks) && (
          <div className="header-contact-area">

            {hasContact && (
              <div className="resume-contact">

                {data.email && (
                  <span className="contact-item">
                    {data.email}
                  </span>
                )}

                {data.phone && (
                  <span className="contact-item">
                    {data.phone}
                  </span>
                )}

                {data.location && (
                  <span className="contact-item">
                    {data.location}
                  </span>
                )}

              </div>
            )}

            {hasLinks && (
              <div className="resume-links">

                {data.linkedin && (
                  <span className="resume-link">
                    <strong>LinkedIn</strong>
                    <span>{data.linkedin}</span>
                  </span>
                )}

                {data.github && (
                  <span className="resume-link">
                    <strong>GitHub</strong>
                    <span>{data.github}</span>
                  </span>
                )}

                {data.portfolio && (
                  <span className="resume-link">
                    <strong>Portfolio</strong>
                    <span>{data.portfolio}</span>
                  </span>
                )}

              </div>
            )}

          </div>
        )}

      </header>

      {/* =========================
          SUMMARY
      ========================= */}
      {data.summary && (
        <section className="resume-section">

          <h2>Professional Summary</h2>

          <p className="summary-text">
            {data.summary}
          </p>

        </section>
      )}

      {/* =========================
          OBJECTIVE
      ========================= */}
      {data.objective && (
        <section className="resume-section">

          <h2>Career Objective</h2>

          <p className="summary-text">
            {data.objective}
          </p>

        </section>
      )}

      {/* =========================
          SKILLS
      ========================= */}
      {hasSkills && (
        <section className="resume-section">

          <h2>Skills</h2>

          <div className="skills-content">

            {technicalSkills.length > 0 && (
              <div className="skill-line">

                <strong>
                  Technical:
                </strong>

                <span>
                  {technicalSkills.join(", ")}
                </span>

              </div>
            )}

            {tools.length > 0 && (
              <div className="skill-line">

                <strong>
                  Tools & Technologies:
                </strong>

                <span>
                  {tools.join(", ")}
                </span>

              </div>
            )}

            {coreSkills.length > 0 && (
              <div className="skill-line">

                <strong>
                  Core:
                </strong>

                <span>
                  {coreSkills.join(", ")}
                </span>

              </div>
            )}

          </div>

        </section>
      )}

      {/* =========================
          EXPERIENCE
      ========================= */}
      {experience.length > 0 && (
        <section className="resume-section">

          <h2>Experience</h2>

          {experience.map((item, index) => {

            const start = formatDate(
              item.startDate
            );

            const end = item.current
              ? "Present"
              : formatDate(item.endDate);

            return (
              <article
                className="resume-entry"
                key={index}
              >

                <div className="entry-header">

                  <div>

                    <h3>
                      {item.role ||
                        "Job Title"}
                    </h3>

                    <div className="entry-company">
                      {item.company ||
                        "Company"}
                    </div>

                  </div>

                  {(start || end) && (
                    <div className="entry-date">
                      {start}

                      {start && end
                        ? " – "
                        : ""}

                      {end}
                    </div>
                  )}

                </div>

                {item.location && (
                  <div className="entry-location">
                    {item.location}
                  </div>
                )}

                {Array.isArray(item.bullets) &&
                  item.bullets.some(
                    (bullet) =>
                      typeof bullet === "string" &&
                      bullet.trim()
                  ) && (
                    <ul>
                      {item.bullets
                        .filter(
                          (bullet) =>
                            typeof bullet === "string" &&
                            bullet.trim()
                        )
                        .map(
                          (
                            bullet,
                            bulletIndex
                          ) => (
                            <li
                              key={bulletIndex}
                            >
                              {bullet}
                            </li>
                          )
                        )}
                    </ul>
                  )}

              </article>
            );
          })}

        </section>
      )}

      {/* =========================
          PROJECTS
      ========================= */}
      {projects.length > 0 && (
        <section className="resume-section">

          <h2>Projects</h2>

          {projects.map((project, index) => (
            <article
              className="resume-entry"
              key={index}
            >

              <div className="entry-header">

                <div>

                  <h3>
                    {project.name ||
                      "Project Name"}
                  </h3>

                  {project.technologies && (
                    <div className="project-tech">
                      Technologies:{" "}
                      {project.technologies}
                    </div>
                  )}

                </div>

              </div>

              {project.description && (
                <p className="project-description">
                  {project.description}
                </p>
              )}

              {Array.isArray(project.bullets) &&
                project.bullets.some(
                  (bullet) =>
                    typeof bullet === "string" &&
                    bullet.trim()
                ) && (
                  <ul>
                    {project.bullets
                      .filter(
                        (bullet) =>
                          typeof bullet === "string" &&
                          bullet.trim()
                      )
                      .map(
                        (
                          bullet,
                          bulletIndex
                        ) => (
                          <li
                            key={bulletIndex}
                          >
                            {bullet}
                          </li>
                        )
                      )}
                  </ul>
                )}

              {project.link && (
                <div className="project-link">
                  {project.link}
                </div>
              )}

            </article>
          ))}

        </section>
      )}

      {/* =========================
          EDUCATION
      ========================= */}
      {education.length > 0 && (
        <section className="resume-section">

          <h2>Education</h2>

          {education.map((item, index) => {

            const start = formatDate(
              item.startDate
            );

            const end = formatDate(
              item.endDate
            );

            return (
              <article
                className="resume-entry"
                key={index}
              >

                <div className="entry-header">

                  <div>

                    <h3>
                      {item.degree ||
                        "Degree"}
                    </h3>

                    <div className="entry-company">
                      {item.institution ||
                        "Institution"}
                    </div>

                  </div>

                  {(start || end) && (
                    <div className="entry-date">
                      {start}

                      {start && end
                        ? " – "
                        : ""}

                      {end}
                    </div>
                  )}

                </div>

                {item.branch && (
                  <div className="education-detail">
                    {item.branch}
                  </div>
                )}

                {item.location && (
                  <div className="entry-location">
                    {item.location}
                  </div>
                )}

                {item.cgpa && (
                  <div className="education-detail">
                    CGPA / Percentage:{" "}
                    {item.cgpa}
                  </div>
                )}

              </article>
            );
          })}

        </section>
      )}

      {/* =========================
          CERTIFICATIONS
      ========================= */}
      {certifications.length > 0 && (
        <section className="resume-section">

          <h2>Certifications</h2>

          <ul className="simple-list">

            {certifications.map(
              (item, index) => (
                <li key={index}>

                  {item.name && (
                    <strong>
                      {item.name}
                    </strong>
                  )}

                  {item.issuer && (
                    <>
                      {" — "}
                      {item.issuer}
                    </>
                  )}

                  {item.year && (
                    <>
                      {" ("}
                      {item.year}
                      {")"}
                    </>
                  )}

                </li>
              )
            )}

          </ul>

        </section>
      )}

      {/* =========================
          ACHIEVEMENTS
      ========================= */}
      {achievements.some(
        (achievement) =>
          typeof achievement === "string" &&
          achievement.trim()
      ) && (
        <section className="resume-section">

          <h2>Achievements</h2>

          <ul className="simple-list">

            {achievements
              .filter(
                (achievement) =>
                  typeof achievement === "string" &&
                  achievement.trim()
              )
              .map(
                (
                  achievement,
                  index
                ) => (
                  <li key={index}>
                    {achievement}
                  </li>
                )
              )}

          </ul>

        </section>
      )}

    </div>
  );
}

export default Professional;