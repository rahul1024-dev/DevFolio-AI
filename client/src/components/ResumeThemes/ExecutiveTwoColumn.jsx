
import React from "react";
import "./ExecutiveTwoColumn.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | EXECUTIVE TWO-COLUMN RESUME
   File: ExecutiveTwoColumn.jsx
========================================================= */

function ExecutiveTwoColumn({ data = {} }) {
  const resume = normalizeResume(data);

  /* =====================================================
     CONTACT DETAILS
  ===================================================== */

  const contactDetails = [
    resume.email,
    resume.phone,
    resume.location,
    resume.linkedin,
    resume.github,
    resume.portfolio,
  ].filter(Boolean);

  /* =====================================================
     SKILL GROUPS
  ===================================================== */

  const skillGroups = [
    {
      title: "Technical Skills",
      items: resume.technicalSkills,
    },
    {
      title: "Tools & Technologies",
      items: resume.toolSkills,
    },
    {
      title: "Core Competencies",
      items: resume.coreSkills,
    },
  ].filter((group) => group.items.length > 0);

  const hasMainContent =
    Boolean(resume.summary) ||
    resume.experience.length > 0 ||
    resume.projects.length > 0 ||
    resume.achievements.length > 0;

  const hasSidebarContent =
    resume.education.length > 0 ||
    skillGroups.length > 0 ||
    resume.certifications.length > 0 ||
    resume.languages.length > 0;

  return (
    <article className="rd-resume etc-resume">

      {/* ================================================
          EXECUTIVE HEADER
      ================================================= */}

      <header className="etc-header">
        <div className="etc-header-content">
          {resume.fullName && (
            <h1 className="etc-name">
              {resume.fullName}
            </h1>
          )}

          {resume.title && (
            <p className="etc-job-title">
              {resume.title}
            </p>
          )}

          <div className="etc-header-accent" />
        </div>
      </header>

      {/* ================================================
          CONTACT INFORMATION BAR
      ================================================= */}

      {contactDetails.length > 0 && (
        <div className="etc-contact-bar">
          {contactDetails.map((item, index) => (
            <span
              className="etc-contact-item"
              key={`contact-${index}`}
            >
              {item}
            </span>
          ))}
        </div>
      )}

      {/* ================================================
          TWO-COLUMN RESUME BODY
      ================================================= */}

      <div
        className={`etc-body ${
          !hasMainContent || !hasSidebarContent
            ? "etc-single-column"
            : ""
        }`}
      >

        {/* ================================================
            LEFT MAIN COLUMN
        ================================================= */}

        {hasMainContent && (
          <main className="etc-main">

            {/* EXECUTIVE PROFILE */}

            {resume.summary && (
              <section className="etc-section">
                <h2 className="etc-section-title">
                  Executive Profile
                </h2>

                <p className="etc-summary">
                  {resume.summary}
                </p>
              </section>
            )}

            {/* PROFESSIONAL EXPERIENCE */}

            {resume.experience.length > 0 && (
              <section className="etc-section">
                <h2 className="etc-section-title">
                  Professional Experience
                </h2>

                {resume.experience.map((item, index) => {
                  const bullets = bulletItems(item.bullets);

                  const dates = dateRange(
                    item.startDate,
                    item.endDate,
                    item.current
                  );

                  return (
                    <div
                      className="etc-entry"
                      key={`experience-${index}`}
                    >
                      <div className="etc-entry-heading">
                        <div className="etc-entry-main">
                          {item.role && (
                            <h3 className="etc-entry-title">
                              {item.role}
                            </h3>
                          )}

                          {item.company && (
                            <p className="etc-entry-company">
                              {item.company}
                            </p>
                          )}
                        </div>

                        {dates && (
                          <span className="etc-entry-date">
                            {dates}
                          </span>
                        )}
                      </div>

                      {item.location && (
                        <p className="etc-entry-location">
                          {item.location}
                        </p>
                      )}

                      {bullets.length > 0 && (
                        <ul className="etc-bullets">
                          {bullets.map((bullet, bulletIndex) => (
                            <li key={bulletIndex}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* PROJECTS */}

            {resume.projects.length > 0 && (
              <section className="etc-section">
                <h2 className="etc-section-title">
                  Key Projects
                </h2>

                {resume.projects.map((item, index) => {
                  const bullets = bulletItems(item.bullets);

                  const technologies = Array.isArray(
                    item.technologies
                  )
                    ? item.technologies
                        .filter(Boolean)
                        .join(", ")
                    : item.technologies;

                  return (
                    <div
                      className="etc-entry"
                      key={`project-${index}`}
                    >
                      {item.name && (
                        <h3 className="etc-entry-title">
                          {item.name}
                        </h3>
                      )}

                      {technologies && (
                        <p className="etc-project-tech">
                          {technologies}
                        </p>
                      )}

                      {item.description && (
                        <p className="etc-entry-description">
                          {item.description}
                        </p>
                      )}

                      {bullets.length > 0 && (
                        <ul className="etc-bullets">
                          {bullets.map((bullet, bulletIndex) => (
                            <li key={bulletIndex}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* ACHIEVEMENTS */}

            {resume.achievements.length > 0 && (
              <section className="etc-section">
                <h2 className="etc-section-title">
                  Key Achievements
                </h2>

                <ul className="etc-bullets">
                  {resume.achievements.map((item, index) => (
                    <li key={`achievement-${index}`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </main>
        )}

        {/* ================================================
            RIGHT EXECUTIVE SIDEBAR
        ================================================= */}

        {hasSidebarContent && (
          <aside className="etc-sidebar">

            {/* EDUCATION */}

            {resume.education.length > 0 && (
              <section className="etc-side-section">
                <h2 className="etc-side-title">
                  Education
                </h2>

                {resume.education.map((item, index) => {
                  const dates = dateRange(
                    item.startDate,
                    item.endDate
                  );

                  return (
                    <div
                      className="etc-side-entry"
                      key={`education-${index}`}
                    >
                      {dates && (
                        <p className="etc-side-date">
                          {dates}
                        </p>
                      )}

                      {item.degree && (
                        <h3 className="etc-side-entry-title">
                          {item.degree}
                        </h3>
                      )}

                      {item.institution && (
                        <p className="etc-side-entry-subtitle">
                          {item.institution}
                        </p>
                      )}

                      {item.branch && (
                        <p className="etc-side-description">
                          {item.branch}
                        </p>
                      )}

                      {item.cgpa && (
                        <p className="etc-side-description">
                          CGPA: {item.cgpa}
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* SKILLS */}

            {skillGroups.length > 0 && (
              <section className="etc-side-section">
                <h2 className="etc-side-title">
                  Core Expertise
                </h2>

                {skillGroups.map((group) => (
                  <div
                    className="etc-skill-group"
                    key={group.title}
                  >
                    <h3 className="etc-skill-heading">
                      {group.title}
                    </h3>

                    <div className="etc-skill-list">
                      {group.items.map((skill, index) => (
                        <span
                          className="etc-skill-tag"
                          key={`${group.title}-${index}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            )}

            {/* CERTIFICATIONS */}

            {resume.certifications.length > 0 && (
              <section className="etc-side-section">
                <h2 className="etc-side-title">
                  Certifications
                </h2>

                {resume.certifications.map((item, index) => (
                  <div
                    className="etc-side-entry"
                    key={`certification-${index}`}
                  >
                    {item.name && (
                      <h3 className="etc-side-entry-title">
                        {item.name}
                      </h3>
                    )}

                    {(item.issuer || item.year) && (
                      <p className="etc-side-description">
                        {[item.issuer, item.year]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* LANGUAGES */}

            {resume.languages.length > 0 && (
              <section className="etc-side-section">
                <h2 className="etc-side-title">
                  Languages
                </h2>

                <div className="etc-language-list">
                  {resume.languages.map((language, index) => (
                    <span
                      className="etc-language"
                      key={`language-${index}`}
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </aside>
        )}
      </div>
    </article>
  );
}

export default ExecutiveTwoColumn;
