
import React from "react";
import "./CreativeTwoColumn.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | CREATIVE TWO-COLUMN RESUME
   File: CreativeTwoColumn.jsx
========================================================= */

function CreativeTwoColumn({ data = {} }) {
  const resume = normalizeResume(data);

  const contactDetails = [
    resume.email,
    resume.phone,
    resume.location,
    resume.linkedin,
    resume.github,
    resume.portfolio,
  ].filter(Boolean);

  const skillGroups = [
    {
      title: "Technical Skills",
      items: resume.technicalSkills,
    },
    {
      title: "Tools",
      items: resume.toolSkills,
    },
    {
      title: "Core Skills",
      items: resume.coreSkills,
    },
  ].filter((group) => group.items.length > 0);

  const hasMainContent =
    Boolean(resume.summary) ||
    resume.experience.length > 0 ||
    resume.projects.length > 0 ||
    resume.achievements.length > 0;

  const hasSidebarContent =
    skillGroups.length > 0 ||
    resume.education.length > 0 ||
    resume.certifications.length > 0 ||
    resume.languages.length > 0;

  return (
    <article className="rd-resume ctc-resume">

      {/* ================================================
          TEAL HEADER
      ================================================= */}

      <header className="ctc-header">
        <div className="ctc-header-content">
          {resume.fullName && (
            <h1 className="ctc-name">
              {resume.fullName}
            </h1>
          )}

          {resume.title && (
            <p className="ctc-job-title">
              {resume.title}
            </p>
          )}
        </div>
      </header>

      {/* ================================================
          CONTACT BAR
      ================================================= */}

      {contactDetails.length > 0 && (
        <div className="ctc-contact-bar">
          {contactDetails.map((item, index) => (
            <span
              className="ctc-contact-item"
              key={`contact-${index}`}
            >
              {item}
            </span>
          ))}
        </div>
      )}

      {/* ================================================
          TWO-COLUMN BODY
      ================================================= */}

      <div
        className={`ctc-body ${
          !hasMainContent || !hasSidebarContent
            ? "ctc-single-column"
            : ""
        }`}
      >

        {/* ================================================
            LEFT MAIN COLUMN
        ================================================= */}

        {hasMainContent && (
          <main className="ctc-main">

            {/* PROFESSIONAL SUMMARY */}

            {resume.summary && (
              <section className="ctc-section">
                <h2 className="ctc-section-title">
                  Profile
                </h2>

                <p className="ctc-summary">
                  {resume.summary}
                </p>
              </section>
            )}

            {/* PROFESSIONAL EXPERIENCE */}

            {resume.experience.length > 0 && (
              <section className="ctc-section">
                <h2 className="ctc-section-title">
                  Work Experience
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
                      className="ctc-entry"
                      key={`experience-${index}`}
                    >
                      <div className="ctc-entry-heading">
                        {item.role && (
                          <h3 className="ctc-entry-title">
                            {item.role}
                          </h3>
                        )}

                        {dates && (
                          <span className="ctc-entry-date">
                            {dates}
                          </span>
                        )}
                      </div>

                      {item.company && (
                        <p className="ctc-entry-company">
                          {item.company}
                        </p>
                      )}

                      {item.location && (
                        <p className="ctc-entry-location">
                          {item.location}
                        </p>
                      )}

                      {bullets.length > 0 && (
                        <ul className="ctc-bullets">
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
              <section className="ctc-section">
                <h2 className="ctc-section-title">
                  Projects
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
                      className="ctc-entry"
                      key={`project-${index}`}
                    >
                      {item.name && (
                        <h3 className="ctc-entry-title">
                          {item.name}
                        </h3>
                      )}

                      {technologies && (
                        <p className="ctc-entry-company">
                          {technologies}
                        </p>
                      )}

                      {item.description && (
                        <p className="ctc-entry-description">
                          {item.description}
                        </p>
                      )}

                      {bullets.length > 0 && (
                        <ul className="ctc-bullets">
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
              <section className="ctc-section">
                <h2 className="ctc-section-title">
                  Achievements
                </h2>

                <ul className="ctc-bullets">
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
            RIGHT SIDEBAR
        ================================================= */}

        {hasSidebarContent && (
          <aside className="ctc-sidebar">

            {/* SKILLS */}

            {skillGroups.length > 0 && (
              <section className="ctc-side-section">
                <h2 className="ctc-side-title">
                  Skills
                </h2>

                {skillGroups.map((group) => (
                  <div
                    className="ctc-skill-group"
                    key={group.title}
                  >
                    <h3 className="ctc-skill-heading">
                      {group.title}
                    </h3>

                    <div className="ctc-skill-tags">
                      {group.items.map((skill, index) => (
                        <span
                          className="ctc-skill-tag"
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

            {/* EDUCATION */}

            {resume.education.length > 0 && (
              <section className="ctc-side-section">
                <h2 className="ctc-side-title">
                  Education
                </h2>

                {resume.education.map((item, index) => {
                  const dates = dateRange(
                    item.startDate,
                    item.endDate
                  );

                  return (
                    <div
                      className="ctc-side-entry"
                      key={`education-${index}`}
                    >
                      {dates && (
                        <p className="ctc-side-date">
                          {dates}
                        </p>
                      )}

                      {item.degree && (
                        <h3 className="ctc-side-entry-title">
                          {item.degree}
                        </h3>
                      )}

                      {item.institution && (
                        <p className="ctc-side-entry-subtitle">
                          {item.institution}
                        </p>
                      )}

                      {item.branch && (
                        <p className="ctc-side-description">
                          {item.branch}
                        </p>
                      )}

                      {item.cgpa && (
                        <p className="ctc-side-description">
                          CGPA: {item.cgpa}
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* CERTIFICATIONS */}

            {resume.certifications.length > 0 && (
              <section className="ctc-side-section">
                <h2 className="ctc-side-title">
                  Certifications
                </h2>

                {resume.certifications.map((item, index) => (
                  <div
                    className="ctc-side-entry"
                    key={`certification-${index}`}
                  >
                    {item.name && (
                      <h3 className="ctc-side-entry-title">
                        {item.name}
                      </h3>
                    )}

                    {(item.issuer || item.year) && (
                      <p className="ctc-side-description">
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
              <section className="ctc-side-section">
                <h2 className="ctc-side-title">
                  Languages
                </h2>

                <div className="ctc-languages">
                  {resume.languages.map((language, index) => (
                    <span
                      className="ctc-language"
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

export default CreativeTwoColumn;
