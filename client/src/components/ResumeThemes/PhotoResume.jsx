
import React from "react";
import "./PhotoResume.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | PHOTO RESUME TEMPLATE
   File: PhotoResume.jsx
========================================================= */

function PhotoResume({ data = {} }) {
  const resume = normalizeResume(data);

  const contactDetails = [
    { label: "Email", value: resume.email },
    { label: "Phone", value: resume.phone },
    { label: "Location", value: resume.location },
    { label: "LinkedIn", value: resume.linkedin },
    { label: "GitHub", value: resume.github },
    { label: "Portfolio", value: resume.portfolio },
  ].filter((item) => item.value);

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

  const hasSidebar =
    Boolean(resume.photo) ||
    contactDetails.length > 0 ||
    skillGroups.length > 0 ||
    resume.languages.length > 0;

  return (
    <article className="rd-resume pr-resume">
      {/* ================================================
          TOP HEADER
      ================================================= */}

      <header className="pr-header">
        <div className="pr-header-content">
          {resume.fullName && (
            <h1 className="pr-name">
              {resume.fullName}
            </h1>
          )}

          {resume.title && (
            <p className="pr-job-title">
              {resume.title}
            </p>
          )}

          <div className="pr-header-accent" />
        </div>
      </header>

      {/* ================================================
          RESUME BODY
      ================================================= */}

      <div
        className={`pr-body ${
          !hasSidebar ? "pr-single-column" : ""
        }`}
      >
        {/* ================================================
            LEFT SIDEBAR
        ================================================= */}

        {hasSidebar && (
          <aside className="pr-sidebar">
            {/* PROFILE PHOTO */}

            {resume.photo && (
              <div className="pr-photo-wrapper">
                <img
                  src={resume.photo}
                  alt={
                    resume.fullName
                      ? `${resume.fullName} profile`
                      : "Profile"
                  }
                  className="pr-profile-photo"
                />
              </div>
            )}

            {/* CONTACT INFORMATION */}

            {contactDetails.length > 0 && (
              <section className="pr-side-section">
                <h2 className="pr-side-title">
                  Contact
                </h2>

                <div className="pr-contact-list">
                  {contactDetails.map((item, index) => (
                    <div
                      className="pr-contact-item"
                      key={`contact-${index}`}
                    >
                      <span className="pr-contact-label">
                        {item.label}
                      </span>

                      <span className="pr-contact-value">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SKILLS */}

            {skillGroups.length > 0 && (
              <section className="pr-side-section">
                <h2 className="pr-side-title">
                  Skills
                </h2>

                {skillGroups.map((group) => (
                  <div
                    className="pr-skill-group"
                    key={group.title}
                  >
                    <h3 className="pr-skill-heading">
                      {group.title}
                    </h3>

                    <div className="pr-skill-list">
                      {group.items.map((skill, index) => (
                        <span
                          className="pr-skill-tag"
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

            {/* LANGUAGES */}

            {resume.languages.length > 0 && (
              <section className="pr-side-section">
                <h2 className="pr-side-title">
                  Languages
                </h2>

                <div className="pr-language-list">
                  {resume.languages.map((language, index) => (
                    <span
                      className="pr-language"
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

        {/* ================================================
            RIGHT MAIN CONTENT
        ================================================= */}

        <main className="pr-main">
          {/* PROFESSIONAL SUMMARY */}

          {resume.summary && (
            <section className="pr-section">
              <h2 className="pr-section-title">
                About Me
              </h2>

              <p className="pr-summary">
                {resume.summary}
              </p>
            </section>
          )}

          {/* PROFESSIONAL EXPERIENCE */}

          {resume.experience.length > 0 && (
            <section className="pr-section">
              <h2 className="pr-section-title">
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
                    className="pr-entry"
                    key={`experience-${index}`}
                  >
                    {dates && (
                      <p className="pr-entry-date">
                        {dates}
                      </p>
                    )}

                    {item.role && (
                      <h3 className="pr-entry-title">
                        {item.role}
                      </h3>
                    )}

                    {item.company && (
                      <p className="pr-entry-subtitle">
                        {item.company}
                      </p>
                    )}

                    {item.location && (
                      <p className="pr-entry-location">
                        {item.location}
                      </p>
                    )}

                    {bullets.length > 0 && (
                      <ul className="pr-bullets">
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

          {/* EDUCATION */}

          {resume.education.length > 0 && (
            <section className="pr-section">
              <h2 className="pr-section-title">
                Education
              </h2>

              {resume.education.map((item, index) => {
                const dates = dateRange(
                  item.startDate,
                  item.endDate
                );

                return (
                  <div
                    className="pr-entry"
                    key={`education-${index}`}
                  >
                    {dates && (
                      <p className="pr-entry-date">
                        {dates}
                      </p>
                    )}

                    {item.degree && (
                      <h3 className="pr-entry-title">
                        {item.degree}
                      </h3>
                    )}

                    {item.institution && (
                      <p className="pr-entry-subtitle">
                        {item.institution}
                      </p>
                    )}

                    {item.branch && (
                      <p className="pr-entry-description">
                        {item.branch}
                      </p>
                    )}

                    {item.cgpa && (
                      <p className="pr-entry-description">
                        CGPA: {item.cgpa}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {/* PROJECTS */}

          {resume.projects.length > 0 && (
            <section className="pr-section">
              <h2 className="pr-section-title">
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
                    className="pr-entry"
                    key={`project-${index}`}
                  >
                    {item.name && (
                      <h3 className="pr-entry-title">
                        {item.name}
                      </h3>
                    )}

                    {technologies && (
                      <p className="pr-entry-subtitle">
                        {technologies}
                      </p>
                    )}

                    {item.description && (
                      <p className="pr-entry-description">
                        {item.description}
                      </p>
                    )}

                    {bullets.length > 0 && (
                      <ul className="pr-bullets">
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

          {/* CERTIFICATIONS */}

          {resume.certifications.length > 0 && (
            <section className="pr-section">
              <h2 className="pr-section-title">
                Certifications
              </h2>

              {resume.certifications.map((item, index) => (
                <div
                  className="pr-entry pr-compact"
                  key={`certification-${index}`}
                >
                  {item.name && (
                    <h3 className="pr-entry-title">
                      {item.name}
                    </h3>
                  )}

                  {(item.issuer || item.year) && (
                    <p className="pr-entry-description">
                      {[item.issuer, item.year]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* ACHIEVEMENTS */}

          {resume.achievements.length > 0 && (
            <section className="pr-section">
              <h2 className="pr-section-title">
                Achievements
              </h2>

              <ul className="pr-bullets">
                {resume.achievements.map((item, index) => (
                  <li key={`achievement-${index}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>
      </div>
    </article>
  );
}

export default PhotoResume;
