
import React from "react";
import "./ModernTimeline.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | MODERN TIMELINE RESUME
   File: ModernTimeline.jsx
========================================================= */

function ModernTimeline({ data = {} }) {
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

  return (
    <article className="rd-resume mt-resume">
      {/* ================================================
          HEADER
      ================================================= */}

      <header className="mt-header">
        <div className="mt-header-accent" />

        {resume.fullName && (
          <h1 className="mt-name">
            {resume.fullName}
          </h1>
        )}

        {resume.title && (
          <p className="mt-job-title">
            {resume.title}
          </p>
        )}

        {contactDetails.length > 0 && (
          <div className="mt-contact">
            {contactDetails.map((item, index) => (
              <span
                className="mt-contact-item"
                key={`contact-${index}`}
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="mt-content">
        {/* ================================================
            PROFESSIONAL SUMMARY
        ================================================= */}

        {resume.summary && (
          <section className="mt-section">
            <h2 className="mt-section-title">
              Professional Profile
            </h2>

            <p className="mt-summary">
              {resume.summary}
            </p>
          </section>
        )}

        {/* ================================================
            WORK EXPERIENCE TIMELINE
        ================================================= */}

        {resume.experience.length > 0 && (
          <section className="mt-section">
            <h2 className="mt-section-title">
              Professional Experience
            </h2>

            <div className="mt-timeline">
              {resume.experience.map((item, index) => {
                const bullets = bulletItems(item.bullets);

                const dates = dateRange(
                  item.startDate,
                  item.endDate,
                  item.current
                );

                return (
                  <div
                    className="mt-timeline-item"
                    key={`experience-${index}`}
                  >
                    <span
                      className="mt-timeline-dot"
                      aria-hidden="true"
                    />

                    <div className="mt-timeline-content">
                      {dates && (
                        <p className="mt-timeline-date">
                          {dates}
                        </p>
                      )}

                      {item.role && (
                        <h3 className="mt-entry-title">
                          {item.role}
                        </h3>
                      )}

                      {item.company && (
                        <p className="mt-entry-company">
                          {item.company}
                        </p>
                      )}

                      {item.location && (
                        <p className="mt-entry-location">
                          {item.location}
                        </p>
                      )}

                      {bullets.length > 0 && (
                        <ul className="mt-bullets">
                          {bullets.map((bullet, bulletIndex) => (
                            <li key={bulletIndex}>
                              {bullet}
                            </li>
                          ))}
                        </ul>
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
          <section className="mt-section">
            <h2 className="mt-section-title">
              Projects
            </h2>

            <div className="mt-projects">
              {resume.projects.map((item, index) => {
                const bullets = bulletItems(item.bullets);

                const technologies = Array.isArray(item.technologies)
                  ? item.technologies.filter(Boolean).join(", ")
                  : item.technologies;

                return (
                  <div
                    className="mt-project"
                    key={`project-${index}`}
                  >
                    {item.name && (
                      <h3 className="mt-entry-title">
                        {item.name}
                      </h3>
                    )}

                    {technologies && (
                      <p className="mt-project-tech">
                        {technologies}
                      </p>
                    )}

                    {item.description && (
                      <p className="mt-entry-description">
                        {item.description}
                      </p>
                    )}

                    {bullets.length > 0 && (
                      <ul className="mt-bullets">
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
            </div>
          </section>
        )}

        {/* ================================================
            EDUCATION TIMELINE
        ================================================= */}

        {resume.education.length > 0 && (
          <section className="mt-section">
            <h2 className="mt-section-title">
              Education
            </h2>

            <div className="mt-timeline">
              {resume.education.map((item, index) => {
                const dates = dateRange(
                  item.startDate,
                  item.endDate
                );

                return (
                  <div
                    className="mt-timeline-item"
                    key={`education-${index}`}
                  >
                    <span
                      className="mt-timeline-dot"
                      aria-hidden="true"
                    />

                    <div className="mt-timeline-content">
                      {dates && (
                        <p className="mt-timeline-date">
                          {dates}
                        </p>
                      )}

                      {item.degree && (
                        <h3 className="mt-entry-title">
                          {item.degree}
                        </h3>
                      )}

                      {item.institution && (
                        <p className="mt-entry-company">
                          {item.institution}
                        </p>
                      )}

                      {item.branch && (
                        <p className="mt-entry-description">
                          {item.branch}
                        </p>
                      )}

                      {item.cgpa && (
                        <p className="mt-entry-description">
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
            SKILLS
        ================================================= */}

        {skillGroups.length > 0 && (
          <section className="mt-section">
            <h2 className="mt-section-title">
              Skills & Expertise
            </h2>

            <div className="mt-skills">
              {skillGroups.map((group) => (
                <div
                  className="mt-skill-group"
                  key={group.title}
                >
                  <h3 className="mt-skill-heading">
                    {group.title}
                  </h3>

                  <div className="mt-skill-list">
                    {group.items.map((skill, index) => (
                      <span
                        className="mt-skill-tag"
                        key={`${group.title}-${index}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================================================
            CERTIFICATIONS
        ================================================= */}

        {resume.certifications.length > 0 && (
          <section className="mt-section">
            <h2 className="mt-section-title">
              Certifications
            </h2>

            <div className="mt-certifications">
              {resume.certifications.map((item, index) => (
                <div
                  className="mt-certification"
                  key={`certification-${index}`}
                >
                  {item.name && (
                    <h3 className="mt-entry-title">
                      {item.name}
                    </h3>
                  )}

                  {(item.issuer || item.year) && (
                    <p className="mt-entry-description">
                      {[item.issuer, item.year]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================================================
            ACHIEVEMENTS
        ================================================= */}

        {resume.achievements.length > 0 && (
          <section className="mt-section">
            <h2 className="mt-section-title">
              Achievements
            </h2>

            <ul className="mt-bullets mt-achievements">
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
          <section className="mt-section">
            <h2 className="mt-section-title">
              Languages
            </h2>

            <p className="mt-entry-description">
              {resume.languages.join(", ")}
            </p>
          </section>
        )}
      </div>
    </article>
  );
}

export default ModernTimeline;
