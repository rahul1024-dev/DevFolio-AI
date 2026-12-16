
import React from "react";
import "./ATSClassic.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | ATS CLASSIC RESUME
   File: ATSClassic.jsx
========================================================= */

function ATSClassic({ data = {} }) {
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
      title: "Tools & Technologies",
      items: resume.toolSkills,
    },
    {
      title: "Core Skills",
      items: resume.coreSkills,
    },
  ].filter((group) => group.items.length > 0);

  return (
    <article className="rd-resume ats-resume">

      {/* ================================================
          HEADER
      ================================================= */}

      <header className="ats-header">
        {resume.fullName && (
          <h1 className="ats-name">
            {resume.fullName}
          </h1>
        )}

        {resume.title && (
          <p className="ats-job-title">
            {resume.title}
          </p>
        )}

        {contactDetails.length > 0 && (
          <div className="ats-contact">
            {contactDetails.map((item, index) => (
              <span
                className="ats-contact-item"
                key={`contact-${index}`}
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* ================================================
          PROFESSIONAL SUMMARY
      ================================================= */}

      {resume.summary && (
        <section className="ats-section">
          <h2 className="ats-section-title">
            Professional Summary
          </h2>

          <p className="ats-summary">
            {resume.summary}
          </p>
        </section>
      )}

      {/* ================================================
          WORK EXPERIENCE
      ================================================= */}

      {resume.experience.length > 0 && (
        <section className="ats-section">
          <h2 className="ats-section-title">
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
                className="ats-entry"
                key={`experience-${index}`}
              >
                <div className="ats-entry-heading">
                  <div className="ats-entry-main">
                    {item.role && (
                      <h3 className="ats-entry-title">
                        {item.role}
                      </h3>
                    )}

                    {item.company && (
                      <p className="ats-entry-subtitle">
                        {item.company}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="ats-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.location && (
                  <p className="ats-entry-location">
                    {item.location}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="ats-bullets">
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
          EDUCATION
      ================================================= */}

      {resume.education.length > 0 && (
        <section className="ats-section">
          <h2 className="ats-section-title">
            Education
          </h2>

          {resume.education.map((item, index) => {
            const dates = dateRange(
              item.startDate,
              item.endDate
            );

            return (
              <div
                className="ats-entry"
                key={`education-${index}`}
              >
                <div className="ats-entry-heading">
                  <div className="ats-entry-main">
                    {item.degree && (
                      <h3 className="ats-entry-title">
                        {item.degree}
                      </h3>
                    )}

                    {item.institution && (
                      <p className="ats-entry-subtitle">
                        {item.institution}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="ats-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.branch && (
                  <p className="ats-entry-description">
                    {item.branch}
                  </p>
                )}

                {item.cgpa && (
                  <p className="ats-entry-description">
                    CGPA: {item.cgpa}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ================================================
          TECHNICAL SKILLS
      ================================================= */}

      {skillGroups.length > 0 && (
        <section className="ats-section">
          <h2 className="ats-section-title">
            Skills
          </h2>

          <div className="ats-skills">
            {skillGroups.map((group) => (
              <div
                className="ats-skill-row"
                key={group.title}
              >
                <strong className="ats-skill-label">
                  {group.title}:
                </strong>

                <span className="ats-skill-values">
                  {group.items.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================================================
          PROJECTS
      ================================================= */}

      {resume.projects.length > 0 && (
        <section className="ats-section">
          <h2 className="ats-section-title">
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
                className="ats-entry"
                key={`project-${index}`}
              >
                {item.name && (
                  <h3 className="ats-entry-title">
                    {item.name}
                  </h3>
                )}

                {technologies && (
                  <p className="ats-project-tech">
                    <strong>Technologies:</strong>{" "}
                    {technologies}
                  </p>
                )}

                {item.description && (
                  <p className="ats-entry-description">
                    {item.description}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="ats-bullets">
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
          CERTIFICATIONS
      ================================================= */}

      {resume.certifications.length > 0 && (
        <section className="ats-section">
          <h2 className="ats-section-title">
            Certifications
          </h2>

          {resume.certifications.map((item, index) => (
            <div
              className="ats-entry ats-compact"
              key={`certification-${index}`}
            >
              {item.name && (
                <h3 className="ats-entry-title">
                  {item.name}
                </h3>
              )}

              {(item.issuer || item.year) && (
                <p className="ats-entry-description">
                  {[item.issuer, item.year]
                    .filter(Boolean)
                    .join(" | ")}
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
        <section className="ats-section">
          <h2 className="ats-section-title">
            Achievements
          </h2>

          <ul className="ats-bullets">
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
        <section className="ats-section">
          <h2 className="ats-section-title">
            Languages
          </h2>

          <p className="ats-entry-description">
            {resume.languages.join(", ")}
          </p>
        </section>
      )}
    </article>
  );
}

export default ATSClassic;
