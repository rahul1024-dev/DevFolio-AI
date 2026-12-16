import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaArrowUp,
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCode,
  FaFolder,
  FaBriefcase,
  FaGraduationCap,
  FaAward,
  FaSearch,
  FaInstagram,
  FaTwitter,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

import "./PortfolioApplications.css";

/* =========================================
   DATA HELPERS
========================================= */

const text = (value) => {
  if (typeof value === "string") {
    return value.trim();
  }

  if (
    typeof value === "number" &&
    Number.isFinite(value)
  ) {
    return String(value);
  }

  return "";
};

const list = (value) =>
  Array.isArray(value)
    ? value.filter(Boolean)
    : [];

const first = (...values) =>
  values.map(text).find(Boolean) || "";

const tags = (value) =>
  (Array.isArray(value)
    ? value
    : text(value).split(",")
  )
    .map((item) =>
      typeof item === "string"
        ? item.trim()
        : first(item?.name, item?.label)
    )
    .filter(Boolean);

function safeUrl(value) {
  try {
    const url = new URL(text(value));

    return ["https:", "http:"].includes(
      url.protocol
    )
      ? url.href
      : "";
  } catch {
    return "";
  }
}

function period(item) {
  return (
    first(
      item.duration,
      item.year,
      item.date
    ) ||
    [
      text(item.startDate),

      item.current || item.isCurrent
        ? "Present"
        : text(item.endDate),
    ]
      .filter(Boolean)
      .join(" — ")
  );
}

function skillGroups(skills) {
  if (Array.isArray(skills)) {
    const values = tags(skills);

    return values.length
      ? [["Technical Skills", values]]
      : [];
  }

  return Object.entries(skills || {})
    .map(([key, values]) => [
      key.replace(
        /([a-z])([A-Z])/g,
        "$1 $2"
      ),

      tags(values),
    ])
    .filter(([, values]) => values.length);
}

/* =========================================
   REUSABLE ANIMATION COMPONENT
========================================= */

function Reveal({
  children,
  index = 0,
  className = "",
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              y: 12,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduced ? 0 : 0.4,

        delay: reduced
          ? 0
          : Math.min(index * 0.05, 0.3),

        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   APPLICATION HEADING
========================================= */

function Heading({
  number,
  label,
  title,
  description,
}) {
  return (
    <Reveal className="esa-heading">
      <div className="esa-kicker">
        <span>{number}</span>

        {label}
      </div>

      <h1>{title}</h1>

      {description && (
        <p>{description}</p>
      )}
    </Reveal>
  );
}

/* =========================================
   EMPTY STATE
========================================= */

function Empty({
  icon: Icon,
  message,
}) {
  return (
    <div className="esa-empty">
      <Icon />

      <p>{message}</p>
    </div>
  );
}

/* =========================================
   SAFE EXTERNAL LINK
========================================= */

function ExternalLink({
  href,
  children,
}) {
  const url = safeUrl(href);

  if (!url) return null;

  return (
    <a
      className="esa-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}

      <FaArrowUp />
    </a>
  );
}

/* =========================================
   IMAGE HANDLING
========================================= */

function Media({
  src,
  alt,
  fallback,
}) {
  const [failed, setFailed] =
    useState("");

  const source = text(src);

  const valid =
    safeUrl(source) ||
    (/^\/(?!\/)/.test(source)
      ? source
      : "") ||
    (/^data:image\/(png|jpeg|webp|gif);base64,/i.test(
      source
    )
      ? source
      : "");

  return valid && failed !== valid ? (
    <img
      src={valid}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(valid)}
    />
  ) : (
    fallback
  );
}

/* =========================================
   01 — ABOUT APPLICATION
========================================= */

function About({ data, openApp }) {
  const name = text(data.fullName);

  const role = text(data.title);

  const biography = text(data.about);

  const objective = text(data.objective);

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const statistics = [
    {
      value: list(data.projects).length,
      label: "Projects",
      app: "Projects",
    },

    {
      value: skillGroups(data.skills).reduce(
        (total, [, values]) =>
          total + values.length,
        0
      ),

      label: "Skills",
      app: "Skills",
    },

    {
      value: list(data.experiences).length,
      label: "Experience",
      app: "Experience",
    },

    {
      value: list(data.certificates).length,
      label: "Certifications",
      app: "Certifications",
    },
  ];

  return (
    <>
      <Heading
        number="01"
        label="THE INDIVIDUAL"
        title="Behind the work."
        description="A closer look at my professional identity."
      />

      <div className="esa-about-grid">
        <Reveal className="esa-portrait">
          <Media
            src={data.profileImage}
            alt={name || "Profile"}
            fallback={
              <div className="esa-monogram">
                {initials || <FaCode />}
              </div>
            }
          />

          <span>
            PERSONAL PROFILE / 01
          </span>
        </Reveal>

        <Reveal
          index={1}
          className="esa-biography"
        >
          <small>HELLO, I AM</small>

          <h2>
            {name || "Personal profile"}
          </h2>

          {role && <h3>{role}</h3>}

          {text(data.location) && (
            <div className="esa-location">
              <FaMapMarkerAlt />

              {data.location}
            </div>
          )}

          <p>
            {biography ||
              objective ||
              "No biography has been added yet."}
          </p>

          {biography &&
            objective &&
            biography !== objective && (
              <div className="esa-objective">
                <small>
                  CAREER OBJECTIVE
                </small>

                <p>{objective}</p>
              </div>
            )}

          <button
            type="button"
            className="esa-primary"
            onClick={() =>
              openApp?.("Contact")
            }
          >
            Get in touch

            <FaArrowRight />
          </button>
        </Reveal>
      </div>

      <div className="esa-statistics">
        {statistics.map((item, index) => (
          <Reveal
            key={item.label}
            index={index}
          >
            <button
              type="button"
              className="esa-stat"
              onClick={() =>
                openApp?.(item.app)
              }
            >
              <strong>
                {String(item.value).padStart(
                  2,
                  "0"
                )}
              </strong>

              <span>{item.label}</span>

              <FaArrowUp />
            </button>
          </Reveal>
        ))}
      </div>
    </>
  );
}

/* =========================================
   02 — PROJECT EXPLORER
========================================= */

function Projects({ data }) {
  const projects = list(data.projects);

  const [query, setQuery] =
    useState("");

  const [selected, setSelected] =
    useState(null);

  const filtered = projects.filter(
    (project) =>
      [
        project.title,
        project.name,
        project.description,

        ...tags(
          project.technologies ||
            project.techStack ||
            project.technology
        ),
      ]
        .map(text)
        .join(" ")
        .toLowerCase()
        .includes(
          query.trim().toLowerCase()
        )
  );

  return (
    <>
      <Heading
        number="02"
        label="PROJECT EXPLORER"
        title="Selected work."
        description="Ideas transformed into meaningful experiences."
      />

      {projects.length > 0 && (
        <div className="esa-toolbar">
          <span>
            <FaFolder />

            {projects.length} Projects
          </span>

          <label className="esa-search">
            <FaSearch />

            <input
              type="search"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Search projects..."
              aria-label="Search projects"
            />
          </label>
        </div>
      )}

      {!filtered.length && (
        <Empty
          icon={FaFolder}
          message={
            projects.length
              ? "No matching projects."
              : "No projects have been added yet."
          }
        />
      )}

      <div className="esa-project-grid">
        {filtered.map((project, index) => {
          const projectId =
            project._id ||
            projects.indexOf(project);

          const expanded =
            selected === projectId;

          const title =
            first(
              project.title,
              project.name
            ) || "Untitled project";

          const technologies = tags(
            project.technologies ||
              project.techStack ||
              project.technology
          );

          const github = first(
            project.github,
            project.githubUrl,
            project.githubLink,
            project.repository,
            project.repositoryUrl
          );

          const live = first(
            project.live,
            project.liveUrl,
            project.liveLink,
            project.demoUrl,
            project.projectUrl,
            project.link,
            project.url
          );

          return (
            <Reveal
              key={projectId}
              index={index}
            >
              <article className="esa-project-card">
                <div className="esa-project-cover">
                  <Media
                    src={first(
                      project.image,
                      project.imageUrl,
                      project.thumbnail
                    )}
                    alt={title}
                    fallback={
                      <>
                        <span className="esa-cover-number">
                          {String(
                            projects.indexOf(
                              project
                            ) + 1
                          ).padStart(2, "0")}
                        </span>

                        <FaCode />
                      </>
                    }
                  />
                </div>

                <div className="esa-project-body">
                  <small>
                    PROJECT /{" "}
                    {String(
                      projects.indexOf(
                        project
                      ) + 1
                    ).padStart(2, "0")}
                  </small>

                  <h2>{title}</h2>

                  {text(
                    project.description
                  ) && (
                    <p
                      className={
                        expanded
                          ? ""
                          : "esa-clamped"
                      }
                    >
                      {project.description}
                    </p>
                  )}

                  {technologies.length > 0 && (
                    <div className="esa-tags">
                      {technologies.map(
                        (technology, i) => (
                          <span key={i}>
                            {technology}
                          </span>
                        )
                      )}
                    </div>
                  )}

                  <div className="esa-project-actions">
                    <ExternalLink href={github}>
                      <FaGithub />

                      Source code
                    </ExternalLink>

                    <ExternalLink href={live}>
                      <FaGlobe />

                      Live project
                    </ExternalLink>

                    {text(
                      project.description
                    ).length > 100 && (
                      <button
                        type="button"
                        className="esa-text-button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setSelected(
                            expanded
                              ? null
                              : projectId
                          )
                        }
                      >
                        {expanded
                          ? "Show less"
                          : "View details"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

/* =========================================
   03 — TECHNICAL SKILLS
========================================= */

function Skills({ data }) {
  const groups = skillGroups(
    data.skills
  );

  const [query, setQuery] =
    useState("");

  const normalizedQuery =
    query.trim().toLowerCase();

  const totalSkills = groups.reduce(
    (total, [, values]) =>
      total + values.length,
    0
  );

  const filteredGroups = groups
    .map(([category, values]) => [
      category,

      category
        .toLowerCase()
        .includes(normalizedQuery)
        ? values
        : values.filter((skill) =>
            skill
              .toLowerCase()
              .includes(normalizedQuery)
          ),
    ])
    .filter(([, values]) => values.length);

  return (
    <>
      <Heading
        number="03"
        label="TECHNICAL TOOLKIT"
        title="Tools of the trade."
        description="Technologies, capabilities and technical expertise."
      />

      {totalSkills > 0 && (
        <div className="esa-toolbar">
          <span>
            <FaCode />

            {totalSkills} Skills
          </span>

          <label className="esa-search">
            <FaSearch />

            <input
              type="search"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Search skills..."
              aria-label="Search skills"
            />
          </label>
        </div>
      )}

      {!filteredGroups.length && (
        <Empty
          icon={FaCode}
          message={
            totalSkills
              ? "No matching skills."
              : "No technical skills have been added yet."
          }
        />
      )}

      <div className="esa-skill-grid">
        {filteredGroups.map(
          ([category, values], index) => (
            <Reveal
              key={category}
              index={index}
              className="esa-skill-group"
            >
              <div className="esa-skill-header">
                <div className="esa-category-icon">
                  <FaCode />
                </div>

                <span>
                  {values.length} Skills
                </span>
              </div>

              <h2>{category}</h2>

              <div className="esa-skill-list">
                {values.map((skill, i) => (
                  <div
                    key={`${skill}-${i}`}
                    className="esa-skill"
                  >
                    <span className="esa-skill-letter">
                      {skill
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>

                    {skill}
                  </div>
                ))}
              </div>
            </Reveal>
          )
        )}
      </div>
    </>
  );
}

/* =========================================
   04 — CAREER EXPERIENCE
========================================= */

function Experience({ data }) {
  const experiences = list(
    data.experiences
  );

  return (
    <>
      <Heading
        number="04"
        label="CAREER JOURNEY"
        title="Experience in motion."
        description="Professional milestones and meaningful contributions."
      />

      {!experiences.length && (
        <Empty
          icon={FaBriefcase}
          message="No professional experience has been added yet."
        />
      )}

      <div className="esa-timeline">
        {experiences.map((item, index) => (
          <Reveal
            key={item._id || index}
            index={index}
            className="esa-timeline-item"
          >
            <div className="esa-timeline-dot" />

            <article className="esa-experience-card">
              <div className="esa-record-top">
                <div className="esa-category-icon">
                  <FaBriefcase />
                </div>

                <span>
                  {period(item)}
                </span>
              </div>

              <h2>
                {first(
                  item.role,
                  item.title,
                  item.position
                ) ||
                  "Professional experience"}
              </h2>

              {first(
                item.company,
                item.organization
              ) && (
                <h3>
                  {first(
                    item.company,
                    item.organization
                  )}
                </h3>
              )}

              {text(item.location) && (
                <div className="esa-location">
                  <FaMapMarkerAlt />

                  {item.location}
                </div>
              )}

              {text(item.description) && (
                <p>
                  {item.description}
                </p>
              )}

              {list(
                item.responsibilities
              ).length > 0 && (
                <ul>
                  {list(
                    item.responsibilities
                  )
                    .map(text)
                    .filter(Boolean)
                    .map((value, i) => (
                      <li key={i}>
                        {value}
                      </li>
                    ))}
                </ul>
              )}

              {tags(
                item.technologies ||
                  item.skills
              ).length > 0 && (
                <div className="esa-tags">
                  {tags(
                    item.technologies ||
                      item.skills
                  ).map((value, i) => (
                    <span key={i}>
                      {value}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}

/* =========================================
   05 — EDUCATION
========================================= */

function Education({ data }) {
  const education = list(
    data.education
  );

  return (
    <>
      <Heading
        number="05"
        label="ACADEMIC RECORDS"
        title="The foundation."
        description="A journey of learning and academic growth."
      />

      {!education.length && (
        <Empty
          icon={FaGraduationCap}
          message="No education details have been added yet."
        />
      )}

      <div className="esa-education-grid">
        {education.map((item, index) => {
          const score = first(
            item.cgpa,
            item.grade,
            item.percentage,
            item.score
          );

          const institution = first(
            item.institution,
            item.college,
            item.school,
            item.university
          );

          const branch = first(
            item.branch,
            item.field,
            item.specialization
          );

          return (
            <Reveal
              key={item._id || index}
              index={index}
              className="esa-education-card"
            >
              <div className="esa-record-top">
                <div className="esa-category-icon">
                  <FaGraduationCap />
                </div>

                <span>
                  {period(item)}
                </span>
              </div>

              <small>
                ACADEMIC RECORD /{" "}
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </small>

              <h2>
                {first(
                  item.degree,
                  item.qualification
                ) || "Education"}
              </h2>

              {institution && (
                <h3>{institution}</h3>
              )}

              {branch && (
                <p>{branch}</p>
              )}

              {score && (
                <div className="esa-grade">
                  <small>
                    {text(item.cgpa)
                      ? "CGPA"
                      : text(item.percentage)
                        ? "PERCENTAGE"
                        : "ACADEMIC SCORE"}
                  </small>

                  <strong>
                    {score}
                  </strong>
                </div>
              )}

              {text(item.description) && (
                <p>
                  {item.description}
                </p>
              )}
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

/* =========================================
   06 — CERTIFICATION GALLERY
========================================= */

function Certifications({ data }) {
  const certificates = list(
    data.certificates
  );

  return (
    <>
      <Heading
        number="06"
        label="CREDENTIAL ARCHIVE"
        title="Recognition."
        description="Professional credentials and continuous learning."
      />

      {!certificates.length && (
        <Empty
          icon={FaAward}
          message="No certifications have been added yet."
        />
      )}

      <div className="esa-certificate-grid">
        {certificates.map(
          (certificate, index) => {
            const title =
              first(
                certificate.title,
                certificate.name,
                certificate.certificateName
              ) || "Certification";

            const issuer = first(
              certificate.issuer,
              certificate.organization,
              certificate.provider,
              certificate.institution
            );

            const image = first(
              certificate.image,
              certificate.imageUrl,
              certificate.certificateImage,
              certificate.thumbnail
            );

            const credential = first(
              certificate.credentialUrl,
              certificate.credentialLink,
              certificate.certificateUrl,
              certificate.link,
              certificate.url
            );

            return (
              <Reveal
                key={
                  certificate._id || index
                }
                index={index}
              >
                <article className="esa-certificate-card">
                  <div className="esa-certificate-cover">
                    <Media
                      src={image}
                      alt={title}
                      fallback={
                        <>
                          <FaAward />

                          <span>
                            PROFESSIONAL
                            CREDENTIAL
                          </span>
                        </>
                      }
                    />
                  </div>

                  <div className="esa-certificate-body">
                    <small>
                      CREDENTIAL /{" "}
                      {String(
                        index + 1
                      ).padStart(2, "0")}
                    </small>

                    <h2>{title}</h2>

                    {issuer && (
                      <h3>{issuer}</h3>
                    )}

                    {period(certificate) && (
                      <p>
                        {period(certificate)}
                      </p>
                    )}

                    {text(
                      certificate.description
                    ) && (
                      <p>
                        {
                          certificate.description
                        }
                      </p>
                    )}

                    <ExternalLink
                      href={credential}
                    >
                      View credential
                    </ExternalLink>
                  </div>
                </article>
              </Reveal>
            );
          }
        )}
      </div>
    </>
  );
}

/* =========================================
   07 — CONTACT APPLICATION
========================================= */

function Contact({ data }) {
  const [copyStatus, setCopyStatus] =
    useState("");

  const email = text(data.email);

  const phone = text(data.phone);

  const validEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email
    ) &&
    !/[\r\n?&#]/.test(email);

  const normalizedPhone =
    phone.replace(/[^\d+]/g, "");

  const dialNumber =
    /^\+?\d{7,15}$/.test(
      normalizedPhone
    )
      ? normalizedPhone
      : "";

  const socialLinks =
    data.socialLinks || {};

  const socials = [
    [
      "GitHub",
      first(
        data.github,
        socialLinks.github
      ),
      FaGithub,
    ],

    [
      "LinkedIn",
      first(
        data.linkedin,
        socialLinks.linkedin
      ),
      FaLinkedin,
    ],

    [
      "Website",
      first(
        data.website,
        socialLinks.website
      ),
      FaGlobe,
    ],

    [
      "Instagram",
      first(
        data.instagram,
        socialLinks.instagram
      ),
      FaInstagram,
    ],

    [
      "Twitter / X",
      first(
        data.twitter,
        socialLinks.twitter
      ),
      FaTwitter,
    ],

    [
      "LeetCode",
      first(
        data.leetcode,
        socialLinks.leetcode
      ),
      FaCode,
    ],

    [
      "HackerRank",
      first(
        data.hackerrank,
        socialLinks.hackerrank
      ),
      FaCode,
    ],

    [
      "CodeChef",
      first(
        data.codechef,
        socialLinks.codechef
      ),
      FaCode,
    ],

    [
      "Codeforces",
      first(
        data.codeforces,
        socialLinks.codeforces
      ),
      FaCode,
    ],
  ].filter(([, url]) =>
    safeUrl(url)
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(
        email
      );

      setCopyStatus("Email copied");
    } catch {
      setCopyStatus(
        "Unable to copy. Please select the email."
      );
    }
  }

  return (
    <>
      <Heading
        number="07"
        label="COMMUNICATION CENTER"
        title="Let's connect."
        description="Every meaningful collaboration begins with a conversation."
      />

      <Reveal className="esa-contact-hero">
        <div className="esa-contact-decoration">
          <FaEnvelope />
        </div>

        <small>
          OPEN A CONVERSATION
        </small>

        <h2>
          Good ideas begin

          <br />

          <em>with a hello.</em>
        </h2>

        {validEmail && (
          <a
            className="esa-contact-cta"
            href={`mailto:${email}`}
          >
            Send an email

            <FaArrowRight />
          </a>
        )}
      </Reveal>

      <div className="esa-contact-grid">
        {validEmail && (
          <Reveal className="esa-contact-item">
            <FaEnvelope />

            <div>
              <small>
                EMAIL ADDRESS
              </small>

              <a href={`mailto:${email}`}>
                {email}
              </a>
            </div>

            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email"
            >
              {copyStatus ===
              "Email copied" ? (
                <FaCheck />
              ) : (
                <FaCopy />
              )}
            </button>
          </Reveal>
        )}

        {dialNumber && (
          <Reveal
            index={1}
            className="esa-contact-item"
          >
            <FaPhone />

            <div>
              <small>PHONE</small>

              <a href={`tel:${dialNumber}`}>
                {phone}
              </a>
            </div>
          </Reveal>
        )}

        {text(data.location) && (
          <Reveal
            index={2}
            className="esa-contact-item"
          >
            <FaMapMarkerAlt />

            <div>
              <small>LOCATION</small>

              <strong>
                {data.location}
              </strong>
            </div>
          </Reveal>
        )}
      </div>

      <p
        className="esa-copy-status"
        role="status"
        aria-live="polite"
      >
        {copyStatus}
      </p>

      {socials.length > 0 && (
        <>
          <h3 className="esa-social-heading">
            Find me elsewhere.
          </h3>

          <div className="esa-social-grid">
            {socials.map(
              ([name, url, Icon], index) => (
                <Reveal
                  key={name}
                  index={index}
                >
                  <a
                    className="esa-social"
                    href={safeUrl(url)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon />

                    <span>{name}</span>

                    <FaArrowUp />
                  </a>
                </Reveal>
              )
            )}
          </div>
        </>
      )}

      {!validEmail &&
        !dialNumber &&
        !socials.length && (
          <Empty
            icon={FaEnvelope}
            message="No contact links have been added yet."
          />
        )}
    </>
  );
}

/* =========================================
   APPLICATION ROUTER
========================================= */

const applications = {
  About,
  Projects,
  Skills,
  Experience,
  Education,
  Certifications,
  Contact,
};

/* =========================================
   MAIN PORTFOLIO APPLICATIONS COMPONENT
========================================= */

export default function PortfolioApplications({
  activeApp,
  data = {},
  openApp,
}) {
  const Application =
    Object.prototype.hasOwnProperty.call(
      applications,
      activeApp
    )
      ? applications[activeApp]
      : null;

  if (!Application) {
    return null;
  }

  return (
    <div
      className="esa-root"
      key={activeApp}
    >
      <Application
        data={data || {}}
        openApp={openApp}
      />
    </div>
  );
}
