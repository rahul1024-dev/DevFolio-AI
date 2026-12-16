
import {
  FiUser,
  FiFileText,
  FiTarget,
  FiInfo,
} from "react-icons/fi";

import "./AboutEditor.css";

const aboutSections = [
  {
    name: "about",
    id: "about-summary",
    title: "Professional Summary",
    description:
      "Introduce your background, expertise and achievements.",
    label: "Your professional summary",
    placeholder:
      "I'm a passionate software developer focused on building modern, scalable and user-friendly applications...",
    tip: "Highlight your strongest skills and achievements.",
    icon: FiFileText,
    rows: 6,
  },
  {
    name: "objective",
    id: "about-objective",
    title: "Career Objective",
    description:
      "Define your professional ambitions and future goals.",
    label: "Your career objective",
    placeholder:
      "My goal is to contribute to meaningful projects, solve real-world problems and continuously grow as a professional...",
    tip: "Keep your goals clear, specific and professional.",
    icon: FiTarget,
    rows: 4,
  },
];

function AboutEditor({ portfolio, setPortfolio }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setPortfolio((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="about-editor">
      {/* PAGE HEADER */}

      <div className="about-editor-header">
        <div className="about-header-icon">
          <FiUser />
        </div>

        <div>
          <h1>About Information</h1>

          <p>
            Tell your story and define your professional identity.
          </p>
        </div>
      </div>

      {/* ABOUT SECTIONS */}

      {aboutSections.map((section, index) => {
        const Icon = section.icon;
        const value = portfolio[section.name] || "";

        return (
          <section
            className="about-editor-card"
            key={section.name}
            style={{
              "--about-index": index,
            }}
          >
            <div className="about-card-heading">
              <div className="about-card-icon">
                <Icon />
              </div>

              <div className="about-heading-content">
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>

              <span
                className={`about-section-status ${
                  value.trim() ? "has-content" : ""
                }`}
              >
                <span className="about-status-dot" />

                {value.trim()
                  ? "Added"
                  : "Not started"}
              </span>
            </div>

            <div className="about-field">
              <label htmlFor={section.id}>
                {section.label}
              </label>

              <textarea
                id={section.id}
                name={section.name}
                rows={section.rows}
                placeholder={section.placeholder}
                value={value}
                onChange={handleChange}
                aria-describedby={`${section.id}-help`}
              />

              <div className="about-field-footer">
                <span id={`${section.id}-help`}>
                  {section.tip}
                </span>

                <span className="about-character-count">
                  {value.length.toLocaleString()} characters
                </span>
              </div>
            </div>
          </section>
        );
      })}

      {/* WRITING GUIDANCE */}

      <div className="about-tip">
        <div className="about-tip-icon">
          <FiInfo />
        </div>

        <div className="about-tip-content">
          <h3>Make your introduction count.</h3>

          <p>
            Focus on your strongest skills, meaningful
            projects and professional goals. Keep your
            introduction authentic, concise and relevant
            to the opportunities you are looking for.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutEditor;

