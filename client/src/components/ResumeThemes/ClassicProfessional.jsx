
import React from "react";
import "./ClassicProfessional.css";

import {
  normalizeResume,
  bulletItems,
  dateRange,
  ResumeContact,
  ResumeSummary,
  ResumeExperience,
  ResumeProjects,
  ResumeEducation,
  ResumeSkills,
  ResumeCertifications,
  ResumeAchievements,
  ResumeLanguages,
} from "./ResumeDesigns";

/* =========================================================
   DevFolio-AI | CLASSIC PROFESSIONAL RESUME
   File: ClassicProfessional.jsx
========================================================= */

function ClassicProfessional({ data = {} }) {
  const resume = normalizeResume(data);

  return (
    <article className="rd-resume cp-resume">
      {/* ================================================
          RESUME HEADER
      ================================================= */}

      <header className="cp-header">
        {resume.fullName && (
          <h1 className="cp-name">{resume.fullName}</h1>
        )}

        {resume.title && (
          <p className="cp-job-title">{resume.title}</p>
        )}

        <ResumeContact data={resume} separator=" | " />
      </header>

      {/* ================================================
          PROFESSIONAL SUMMARY
      ================================================= */}

      {resume.summary && (
        <section className="cp-section">
          <h2 className="cp-section-title">
            Professional Summary
          </h2>

          <p className="cp-summary">
            {resume.summary}
          </p>
        </section>
      )}

      {/* ================================================
          PROFESSIONAL EXPERIENCE
      ================================================= */}

      {resume.experience.length > 0 && (
        <section className="cp-section">
          <h2 className="cp-section-title">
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
                className="cp-entry"
                key={`experience-${index}`}
              >
                <div className="cp-entry-heading">
                  <div className="cp-entry-left">
                    {item.role && (
                      <h3 className="cp-entry-title">
                        {item.role}
                      </h3>
                    )}

                    {item.company && (
                      <p className="cp-entry-subtitle">
                        {item.company}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="cp-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.location && (
                  <p className="cp-entry-location">
                    {item.location}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="cp-bullets">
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
        <section className="cp-section">
          <h2 className="cp-section-title">
            Education
          </h2>

          {resume.education.map((item, index) => {
            const dates = dateRange(
              item.startDate,
              item.endDate
            );

            return (
              <div
                className="cp-entry"
                key={`education-${index}`}
              >
                <div className="cp-entry-heading">
                  <div className="cp-entry-left">
                    {item.degree && (
                      <h3 className="cp-entry-title">
                        {item.degree}
                      </h3>
                    )}

                    {item.institution && (
                      <p className="cp-entry-subtitle">
                        {item.institution}
                      </p>
                    )}
                  </div>

                  {dates && (
                    <span className="cp-entry-date">
                      {dates}
                    </span>
                  )}
                </div>

                {item.branch && (
                  <p className="cp-entry-description">
                    {item.branch}
                  </p>
                )}

                {item.cgpa && (
                  <p className="cp-entry-description">
                    CGPA: {item.cgpa}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ================================================
          PROJECTS
      ================================================= */}

      {resume.projects.length > 0 && (
        <section className="cp-section">
          <h2 className="cp-section-title">
            Projects
          </h2>

          {resume.projects.map((item, index) => {
            const bullets = bulletItems(item.bullets);

            const technologies = Array.isArray(item.technologies)
              ? item.technologies.filter(Boolean).join(", ")
              : item.technologies;

            return (
              <div
                className="cp-entry"
                key={`project-${index}`}
              >
                {item.name && (
                  <h3 className="cp-entry-title">
                    {item.name}
                  </h3>
                )}

                {technologies && (
                  <p className="cp-entry-subtitle">
                    {technologies}
                  </p>
                )}

                {item.description && (
                  <p className="cp-entry-description">
                    {item.description}
                  </p>
                )}

                {bullets.length > 0 && (
                  <ul className="cp-bullets">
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

      {resume.allSkills.length > 0 && (
        <section className="cp-section">
          <h2 className="cp-section-title">
            Skills
          </h2>

          <div className="cp-skills">
            {resume.technicalSkills.length > 0 && (
              <p>
                <strong>Technical Skills: </strong>
                {resume.technicalSkills.join(", ")}
              </p>
            )}

            {resume.toolSkills.length > 0 && (
              <p>
                <strong>Tools: </strong>
                {resume.toolSkills.join(", ")}
              </p>
            )}

            {resume.coreSkills.length > 0 && (
              <p>
                <strong>Core Skills: </strong>
                {resume.coreSkills.join(", ")}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ================================================
          CERTIFICATIONS
      ================================================= */}

      {resume.certifications.length > 0 && (
        <section className="cp-section">
          <h2 className="cp-section-title">
            Certifications
          </h2>

          {resume.certifications.map((item, index) => (
            <div
              className="cp-entry cp-compact"
              key={`certification-${index}`}
            >
              {item.name && (
                <h3 className="cp-entry-title">
                  {item.name}
                </h3>
              )}

              {(item.issuer || item.year) && (
                <p className="cp-entry-description">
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
        <section className="cp-section">
          <h2 className="cp-section-title">
            Achievements
          </h2>

          <ul className="cp-bullets">
            {resume.achievements.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ================================================
          LANGUAGES
      ================================================= */}

      {resume.languages.length > 0 && (
        <section className="cp-section">
          <h2 className="cp-section-title">
            Languages
          </h2>

          <p className="cp-entry-description">
            {resume.languages.join(", ")}
          </p>
        </section>
      )}
    </article>
  );
}

export default ClassicProfessional;
