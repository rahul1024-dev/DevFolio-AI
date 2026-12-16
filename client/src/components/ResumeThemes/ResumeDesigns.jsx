
import React from "react";
import "./ResumeDesigns.css";
/* =========================================================
   DevFolio-AI | SHARED RESUME COMPONENTS
   File: ResumeDesigns.jsx
========================================================= */

// Convert different values into displayable text.
export const textValue = (value) => {
  if (value === null || value === undefined) return "";

  if (typeof value === "string" || typeof value === "number") {
    return String(value).trim();
  }

  return "";
};

// Remove empty values from lists.
export const cleanList = (items) => {
  if (!Array.isArray(items)) return [];

  return items.filter((item) => {
    if (typeof item === "string") return item.trim() !== "";

    if (item && typeof item === "object") {
      return Object.values(item).some((value) => {
        if (typeof value === "string") return value.trim() !== "";
        if (Array.isArray(value)) return cleanList(value).length > 0;
        return value !== null && value !== undefined && value !== false;
      });
    }

    return false;
  });
};

// Accept skills saved as strings or arrays.
export const skillItems = (value) => {
  if (Array.isArray(value)) {
    return value
      .flatMap((item) =>
        typeof item === "string" ? item.split(",") : []
      )
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

// Format a date without inventing missing information.
export const formatDate = (value) => {
  const raw = textValue(value);
  if (!raw) return "";

  if (/^\d{4}-\d{2}$/.test(raw)) {
    const [year, month] = raw.split("-").map(Number);

    const date = new Date(year, month - 1, 1);

    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    }
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const date = new Date(`${raw}T00:00:00`);

    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      });
    }
  }

  return raw;
};

export const dateRange = (start, end, current = false) => {
  const startText = formatDate(start);
  const endText = current ? "Present" : formatDate(end);

  return [startText, endText].filter(Boolean).join(" – ");
};

// Convert plain text or string arrays into bullet points.
export const bulletItems = (value) => {
  if (Array.isArray(value)) {
    return value
      .filter((item) => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/\r?\n/)
      .map((item) => item.replace(/^[•\-*]\s*/, "").trim())
      .filter(Boolean);
  }

  return [];
};

// =========================================================
// RESUME DATA NORMALIZATION
// =========================================================

export const normalizeResume = (data = {}) => {
  const resume = data || {};

  const skills = resume.skills || {};

  const technicalSkills =
    typeof skills === "object" && !Array.isArray(skills)
      ? skillItems(skills.technical)
      : skillItems(skills);

  const toolSkills =
    typeof skills === "object" && !Array.isArray(skills)
      ? skillItems(skills.tools)
      : [];

  const coreSkills =
    typeof skills === "object" && !Array.isArray(skills)
      ? skillItems(skills.core)
      : [];

  const experience = cleanList(resume.experience).filter(
    (item) =>
      item &&
      typeof item === "object" &&
      (textValue(item.role) ||
        textValue(item.company) ||
        bulletItems(item.bullets).length > 0)
  );

  const projects = cleanList(resume.projects).filter(
    (item) =>
      item &&
      typeof item === "object" &&
      (textValue(item.name) ||
        textValue(item.description) ||
        bulletItems(item.bullets).length > 0)
  );

  const education = cleanList(resume.education).filter(
    (item) =>
      item &&
      typeof item === "object" &&
      (textValue(item.degree) ||
        textValue(item.institution) ||
        textValue(item.branch))
  );

  const certifications = cleanList(resume.certifications).filter(
    (item) =>
      item &&
      typeof item === "object" &&
      (textValue(item.name) || textValue(item.issuer))
  );

  const achievements = bulletItems(resume.achievements);

  const languages = skillItems(resume.languages);

  return {
    fullName: textValue(resume.fullName),
    title: textValue(resume.title),
    email: textValue(resume.email),
    phone: textValue(resume.phone),
    location: textValue(resume.location),
    linkedin: textValue(resume.linkedin),
    github: textValue(resume.github),
    portfolio: textValue(resume.portfolio),
    summary: textValue(resume.summary),

    photo: textValue(
      resume.photo || resume.profilePhoto || resume.profileImage
    ),

    technicalSkills,
    toolSkills,
    coreSkills,

    allSkills: [
      ...new Set([
        ...technicalSkills,
        ...toolSkills,
        ...coreSkills,
      ]),
    ],

    experience,
    projects,
    education,
    certifications,
    achievements,
    languages,
  };
};

// =========================================================
// REUSABLE SECTION HEADING
// =========================================================

export function ResumeSection({ title, children, className = "" }) {
  if (!children) return null;

  return (
    <section className={`rd-section ${className}`}>
      <h2 className="rd-section-title">{title}</h2>
      <div className="rd-section-body">{children}</div>
    </section>
  );
}

// =========================================================
// CONTACT INFORMATION
// =========================================================

export function ResumeContact({ data, separator = " • " }) {
  const contact = [
    data.email,
    data.phone,
    data.location,
    data.linkedin,
    data.github,
    data.portfolio,
  ].filter(Boolean);

  if (!contact.length) return null;

  return (
    <div className="rd-contact">
      {contact.map((item, index) => (
        <React.Fragment key={`${item}-${index}`}>
          {index > 0 && (
            <span className="rd-contact-separator">{separator}</span>
          )}
          <span className="rd-contact-item">{item}</span>
        </React.Fragment>
      ))}
    </div>
  );
}

// =========================================================
// SUMMARY
// =========================================================

export function ResumeSummary({ data }) {
  if (!data.summary) return null;

  return (
    <ResumeSection title="Professional Summary">
      <p className="rd-summary">{data.summary}</p>
    </ResumeSection>
  );
}

// =========================================================
// EXPERIENCE
// =========================================================

export function ResumeExperience({ data }) {
  if (!data.experience.length) return null;

  return (
    <ResumeSection title="Professional Experience">
      {data.experience.map((item, index) => {
        const bullets = bulletItems(item.bullets);
        const dates = dateRange(
          item.startDate,
          item.endDate,
          item.current
        );

        return (
          <div className="rd-entry" key={`experience-${index}`}>
            <div className="rd-entry-heading">
              <div>
                {item.role && (
                  <h3 className="rd-entry-title">{item.role}</h3>
                )}

                {item.company && (
                  <div className="rd-entry-subtitle">
                    {item.company}
                  </div>
                )}
              </div>

              {dates && (
                <span className="rd-entry-date">{dates}</span>
              )}
            </div>

            {item.location && (
              <div className="rd-entry-location">
                {item.location}
              </div>
            )}

            {bullets.length > 0 && (
              <ul className="rd-bullets">
                {bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </ResumeSection>
  );
}

// =========================================================
// PROJECTS
// =========================================================

export function ResumeProjects({ data }) {
  if (!data.projects.length) return null;

  return (
    <ResumeSection title="Projects">
      {data.projects.map((item, index) => {
        const bullets = bulletItems(item.bullets);

        return (
          <div className="rd-entry" key={`project-${index}`}>
            {item.name && (
              <h3 className="rd-entry-title">{item.name}</h3>
            )}

            {item.technologies && (
              <div className="rd-entry-subtitle">
                {Array.isArray(item.technologies)
                  ? item.technologies.filter(Boolean).join(", ")
                  : item.technologies}
              </div>
            )}

            {item.description && (
              <p className="rd-entry-description">
                {item.description}
              </p>
            )}

            {bullets.length > 0 && (
              <ul className="rd-bullets">
                {bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </ResumeSection>
  );
}

// =========================================================
// EDUCATION
// =========================================================

export function ResumeEducation({ data }) {
  if (!data.education.length) return null;

  return (
    <ResumeSection title="Education">
      {data.education.map((item, index) => {
        const dates = dateRange(
          item.startDate,
          item.endDate
        );

        return (
          <div className="rd-entry" key={`education-${index}`}>
            <div className="rd-entry-heading">
              <div>
                {item.degree && (
                  <h3 className="rd-entry-title">
                    {item.degree}
                  </h3>
                )}

                {item.institution && (
                  <div className="rd-entry-subtitle">
                    {item.institution}
                  </div>
                )}
              </div>

              {dates && (
                <span className="rd-entry-date">{dates}</span>
              )}
            </div>

            {item.branch && (
              <p className="rd-entry-description">
                {item.branch}
              </p>
            )}

            {item.cgpa && (
              <p className="rd-entry-description">
                CGPA: {item.cgpa}
              </p>
            )}
          </div>
        );
      })}
    </ResumeSection>
  );
}

// =========================================================
// SKILLS
// =========================================================

export function ResumeSkills({ data }) {
  if (!data.allSkills.length) return null;

  const groups = [
    { label: "Technical", items: data.technicalSkills },
    { label: "Tools", items: data.toolSkills },
    { label: "Core", items: data.coreSkills },
  ].filter((group) => group.items.length > 0);

  return (
    <ResumeSection title="Skills">
      <div className="rd-skill-groups">
        {groups.map((group) => (
          <div className="rd-skill-group" key={group.label}>
            <strong>{group.label}:</strong>
            <span>{group.items.join(", ")}</span>
          </div>
        ))}
      </div>
    </ResumeSection>
  );
}

// =========================================================
// CERTIFICATIONS
// =========================================================

export function ResumeCertifications({ data }) {
  if (!data.certifications.length) return null;

  return (
    <ResumeSection title="Certifications">
      {data.certifications.map((item, index) => (
        <div className="rd-entry rd-compact" key={`certificate-${index}`}>
          {item.name && (
            <h3 className="rd-entry-title">{item.name}</h3>
          )}

          {(item.issuer || item.year) && (
            <p className="rd-entry-description">
              {[item.issuer, item.year].filter(Boolean).join(" • ")}
            </p>
          )}
        </div>
      ))}
    </ResumeSection>
  );
}

// =========================================================
// ACHIEVEMENTS
// =========================================================

export function ResumeAchievements({ data }) {
  if (!data.achievements.length) return null;

  return (
    <ResumeSection title="Achievements">
      <ul className="rd-bullets">
        {data.achievements.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </ResumeSection>
  );
}

// =========================================================
// LANGUAGES
// =========================================================

export function ResumeLanguages({ data }) {
  if (!data.languages.length) return null;

  return (
    <ResumeSection title="Languages">
      <p className="rd-entry-description">
        {data.languages.join(", ")}
      </p>
    </ResumeSection>
  );
}

// =========================================================
// REUSABLE FULL RESUME BODY
// =========================================================

export default function ResumeDesigns({
  data = {},
  className = "",
  sectionOrder = [
    "summary",
    "experience",
    "projects",
    "education",
    "skills",
    "certifications",
    "achievements",
    "languages",
  ],
}) {
  const resume = normalizeResume(data);

  const sections = {
    summary: <ResumeSummary data={resume} />,
    experience: <ResumeExperience data={resume} />,
    projects: <ResumeProjects data={resume} />,
    education: <ResumeEducation data={resume} />,
    skills: <ResumeSkills data={resume} />,
    certifications: <ResumeCertifications data={resume} />,
    achievements: <ResumeAchievements data={resume} />,
    languages: <ResumeLanguages data={resume} />,
  };

  return (
    <article className={`rd-resume ${className}`}>
      <header className="rd-header">
        {resume.fullName && (
          <h1 className="rd-name">{resume.fullName}</h1>
        )}

        {resume.title && (
          <p className="rd-job-title">{resume.title}</p>
        )}

        <ResumeContact data={resume} />
      </header>

      <main className="rd-content">
        {sectionOrder.map((section) => (
          <React.Fragment key={section}>
            {sections[section] || null}
          </React.Fragment>
        ))}
      </main>
    </article>
  );
}
