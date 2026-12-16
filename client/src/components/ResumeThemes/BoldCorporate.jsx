
import React from "react";
import "./BoldCorporate.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | BOLD CORPORATE RESUME
   File: BoldCorporate.jsx
========================================================= */

function BoldCorporate({ data = {} }) {
  const resume = normalizeResume(data);

  const contactDetails = [
    resume.email,
    resume.phone,
    resume.location,
    resume.linkedin,
    resume.github,
    resume.portfolio,
  ].filter(Boolean);

  return (
    <article className="rd-resume bc-resume">

      {/* ================================================
          HEADER
      ================================================= */}

      <header className="bc-header">
        {resume.fullName && (
          <h1 className="bc-name">
            {resume.fullName}
          </h1>
        )}

        {resume.title && (
          <p className="bc-job-title">
            {resume.title}
          </p>
        )}

        {contactDetails.length > 0 && (
          <div className="bc-contact">
            {contactDetails.map((item, index) => (
              <span
                className="bc-contact-item"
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
        <section className="bc-section">
          <h2 className="bc-section-title">
            Professional Profile
          </h2>

          <p className="bc-summary">
            {resume.summary}
          </p>
        </section>
      )}

      {/* ================================================
          WORK EXPERIENCE
      ================================================= */}

      {resume.experience.length > 0 && (
        <section className="bc-section">
          <h2 className="bc-section-title">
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
                className="bc-entry"
                key={`experience-${index}`}
              >
                <div className="bc-entry-heading">
                  <div className="bc-entry-main">
                    {item.role && (
                      <h3 className="bc-entry-title">
                        {item.role}
                      </h3>
                    )}

                    {item.company && (
                      <p className="bc-entry-company">
                        {item.company}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="bc-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.location && (
                  <p className="bc-entry-location">
                    {item.location}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="bc-bullets">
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
          KEY ACHIEVEMENTS
      ================================================= */}

      {resume.achievements.length > 0 && (
        <section className="bc-section">
          <h2 className="bc-section-title">
            Key Achievements
          </h2>

          <ul className="bc-achievements">
            {resume.achievements.map((item, index) => (
              <li
                className="bc-achievement-item"
                key={`achievement-${index}`}
              >
                <span
                  className="bc-achievement-marker"
                  aria-hidden="true"
                />

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================
          PROJECTS
      ================================================= */}

      {resume.projects.length > 0 && (
        <section className="bc-section">
          <h2 className="bc-section-title">
            Projects
          </h2>

          {resume.projects.map((item, index) => {
            const bullets = bulletItems(item.bullets);

            const technologies = Array.isArray(item.technologies)
              ? item.technologies.filter(Boolean).join(", ")
              : item.technologies;

            return (
              <div
                className="bc-entry"
                key={`project-${index}`}
              >
                <div className="bc-entry-heading">
                  <div className="bc-entry-main">
                    {item.name && (
                      <h3 className="bc-entry-title">
                        {item.name}
                      </h3>
                    )}

                    {technologies && (
                      <p className="bc-entry-company">
                        {technologies}
                      </p>
                    )}
                  </div>
                </div>

                {item.description && (
                  <p className="bc-entry-description">
                    {item.description}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="bc-bullets">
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
        <section className="bc-section">
          <h2 className="bc-section-title">
            Education
          </h2>

          {resume.education.map((item, index) => {
            const dates = dateRange(
              item.startDate,
              item.endDate
            );

            return (
              <div
                className="bc-entry"
                key={`education-${index}`}
              >
                <div className="bc-entry-heading">
                  <div className="bc-entry-main">
                    {item.degree && (
                      <h3 className="bc-entry-title">
                        {item.degree}
                      </h3>
                    )}

                    {item.institution && (
                      <p className="bc-entry-company">
                        {item.institution}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="bc-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.branch && (
                  <p className="bc-entry-description">
                    {item.branch}
                  </p>
                )}

                {item.cgpa && (
                  <p className="bc-entry-description">
                    CGPA: {item.cgpa}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ================================================
          SKILLS
      ================================================= */}

      {resume.allSkills.length > 0 && (
        <section className="bc-section">
          <h2 className="bc-section-title">
            Core Competencies
          </h2>

          <div className="bc-skills">
            {resume.allSkills.map((skill, index) => (
              <span
                className="bc-skill"
                key={`skill-${index}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ================================================
          CERTIFICATIONS
      ================================================= */}

      {resume.certifications.length > 0 && (
        <section className="bc-section">
          <h2 className="bc-section-title">
            Certifications
          </h2>

          {resume.certifications.map((item, index) => (
            <div
              className="bc-entry bc-compact"
              key={`certification-${index}`}
            >
              {item.name && (
                <h3 className="bc-entry-title">
                  {item.name}
                </h3>
              )}

              {(item.issuer || item.year) && (
                <p className="bc-entry-description">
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
          LANGUAGES
      ================================================= */}

      {resume.languages.length > 0 && (
        <section className="bc-section">
          <h2 className="bc-section-title">
            Languages
          </h2>

          <p className="bc-entry-description">
            {resume.languages.join(", ")}
          </p>
        </section>
      )}
    </article>
  );
}

export default BoldCorporate;
