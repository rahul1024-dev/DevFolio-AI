
import React from "react";
import "./ElegantMinimal.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | ELEGANT MINIMAL RESUME
   File: ElegantMinimal.jsx
========================================================= */

function ElegantMinimal({ data = {} }) {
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
      title: "Technical",
      items: resume.technicalSkills,
    },
    {
      title: "Tools",
      items: resume.toolSkills,
    },
    {
      title: "Core",
      items: resume.coreSkills,
    },
  ].filter((group) => group.items.length > 0);

  return (
    <article className="rd-resume em-resume">
      {/* ================================================
          MINIMAL HEADER
      ================================================= */}

      <header className="em-header">
        <div className="em-header-main">
          {resume.fullName && (
            <h1 className="em-name">
              {resume.fullName}
            </h1>
          )}

          {resume.title && (
            <p className="em-job-title">
              {resume.title}
            </p>
          )}
        </div>

        {contactDetails.length > 0 && (
          <div className="em-contact">
            {contactDetails.map((item, index) => (
              <span
                className="em-contact-item"
                key={`contact-${index}`}
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="em-header-rule" />
      </header>

      {/* ================================================
          PROFESSIONAL PROFILE
      ================================================= */}

      {resume.summary && (
        <section className="em-section">
          <h2 className="em-section-title">
            Profile
          </h2>

          <p className="em-summary">
            {resume.summary}
          </p>
        </section>
      )}

      {/* ================================================
          PROFESSIONAL EXPERIENCE
      ================================================= */}

      {resume.experience.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Experience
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
                className="em-entry"
                key={`experience-${index}`}
              >
                <div className="em-entry-heading">
                  <div className="em-entry-main">
                    {item.role && (
                      <h3 className="em-entry-title">
                        {item.role}
                      </h3>
                    )}

                    {item.company && (
                      <p className="em-entry-subtitle">
                        {item.company}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="em-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.location && (
                  <p className="em-entry-location">
                    {item.location}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="em-bullets">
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

      {/* ================================================
          EDUCATION TIMELINE
      ================================================= */}

      {resume.education.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Education
          </h2>

          <div className="em-education-timeline">
            {resume.education.map((item, index) => {
              const dates = dateRange(
                item.startDate,
                item.endDate
              );

              return (
                <div
                  className="em-education-item"
                  key={`education-${index}`}
                >
                  <span
                    className="em-timeline-dot"
                    aria-hidden="true"
                  />

                  <div className="em-education-content">
                    {dates && (
                      <p className="em-education-date">
                        {dates}
                      </p>
                    )}

                    {item.degree && (
                      <h3 className="em-entry-title">
                        {item.degree}
                      </h3>
                    )}

                    {item.institution && (
                      <p className="em-entry-subtitle">
                        {item.institution}
                      </p>
                    )}

                    {item.branch && (
                      <p className="em-entry-description">
                        {item.branch}
                      </p>
                    )}

                    {item.cgpa && (
                      <p className="em-entry-description">
                        CGPA: {item.cgpa}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================================================
          PROJECTS
      ================================================= */}

      {resume.projects.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Selected Projects
          </h2>

          {resume.projects.map((item, index) => {
            const bullets = bulletItems(item.bullets);

            const technologies = Array.isArray(item.technologies)
              ? item.technologies.filter(Boolean).join(", ")
              : item.technologies;

            return (
              <div
                className="em-entry"
                key={`project-${index}`}
              >
                {item.name && (
                  <h3 className="em-entry-title">
                    {item.name}
                  </h3>
                )}

                {technologies && (
                  <p className="em-project-tech">
                    {technologies}
                  </p>
                )}

                {item.description && (
                  <p className="em-entry-description">
                    {item.description}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="em-bullets">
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

      {/* ================================================
          SKILLS
      ================================================= */}

      {skillGroups.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Skills & Expertise
          </h2>

          <div className="em-skills">
            {skillGroups.map((group) => (
              <div
                className="em-skill-row"
                key={group.title}
              >
                <h3 className="em-skill-label">
                  {group.title}
                </h3>

                <p className="em-skill-values">
                  {group.items.join("  •  ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================================================
          CERTIFICATIONS
      ================================================= */}

      {resume.certifications.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Certifications
          </h2>

          {resume.certifications.map((item, index) => (
            <div
              className="em-entry em-compact"
              key={`certification-${index}`}
            >
              {item.name && (
                <h3 className="em-entry-title">
                  {item.name}
                </h3>
              )}

              {(item.issuer || item.year) && (
                <p className="em-entry-description">
                  {[item.issuer, item.year]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* ================================================
          ACHIEVEMENTS
      ================================================= */}

      {resume.achievements.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Achievements
          </h2>

          <ul className="em-bullets">
            {resume.achievements.map((item, index) => (
              <li key={`achievement-${index}`}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================
          LANGUAGES
      ================================================= */}

      {resume.languages.length > 0 && (
        <section className="em-section">
          <h2 className="em-section-title">
            Languages
          </h2>

          <p className="em-entry-description">
            {resume.languages.join(" • ")}
          </p>
        </section>
      )}
    </article>
  );
}

export default ElegantMinimal;
