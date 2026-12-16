import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResumeBuilder.css";
import skillData from "../data/skillData";
const createExperience = () => ({
  company: "",
  role: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  bullets: [""],
});
const createProject = () => ({
  name: "",
  technologies: "",
  description: "",
  bullets: [""],
  link: "",
});
const createEducation = () => ({
  degree: "",
  institution: "",
  branch: "",
  location: "",
  startDate: "",
  endDate: "",
  cgpa: "",
});
const createCertification = () => ({
  name: "",
  issuer: "",
  year: "",
});
const createEmptyResume = () => ({
  fullName: "",
  targetRole: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  github: "",
  portfolio: "",
  summary: "",
  skills: {
    technical: [],
    tools: [],
    core: [],
  },
  experience: [],
  projects: [createProject()],
  education: [createEducation()],
  certifications: [],
  achievements: [""],
  theme: "professional",
});
/* =========================================================
   ACCOUNT-SPECIFIC LOCAL STORAGE
   Used ONLY for temporary preview/save data.
   IMPORTANT:
   ResumeBuilder does NOT load old data from here.
\\========================================================= */
const getCurrentUserId = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    return null;
  }
  try {
    const payload = token.split(".")[1];
    if (!payload) {
      return null;
    }
    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const paddedBase64 =
      base64 +
      "=".repeat((4 - (base64.length % 4)) % 4);
    const decoded = JSON.parse(
      atob(paddedBase64)
    );
    return (
      decoded.id ||
      decoded.userId ||
      decoded._id ||
      decoded.sub ||
      null
    );
  } catch (error) {
    console.error(
      "Failed to read user ID from token:",
      error
    );
    return null;
  }
};
const getResumeStorageKey = () => {
  const userId = getCurrentUserId();
  if (!userId) {
    return null;
  }
  return `resumeData_${userId}`;
};
const getResumeThemeStorageKey = () => {
  const userId = getCurrentUserId();
  if (!userId) {
    return null;
  }
  return `resumeTheme_${userId}`;
};
/* =========================================================
   COMPONENT
\\========================================================= */
function RoleSkillPicker({ type, targetRole, selectedSkills, onChange }) {
  const [search, setSearch] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const suggestions = skillData[targetRole]?.[type] || [];
  const visibleSkills = suggestions.filter((skill) =>
    skill.toLowerCase().includes(search.trim().toLowerCase())
  );
  const isSelected = (skill) =>
    selectedSkills.some(
      (selected) => selected.toLowerCase() === skill.toLowerCase()
    );
  const toggleSkill = (skill) => {
    if (isSelected(skill)) {
      onChange(
        selectedSkills.filter(
          (selected) => selected.toLowerCase() !== skill.toLowerCase()
        )
      );
    } else {
      onChange([...selectedSkills, skill]);
    }
  };
  const addCustomSkill = () => {
    const value = customSkill.trim();
    if (!value) return;
    if (!isSelected(value)) onChange([...selectedSkills, value]);
    setCustomSkill("");
  };
  return (
    <div className="skill-selector" style={{ width: "100%", minWidth: 0 }}>
      <div className="skill-search-wrapper">
        <span className="skill-search-icon">🔍</span>
        <input
          className="skill-search-input"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Search ${type === "core" ? "core" : type} skills...`}
          disabled={!targetRole}
        />
      </div>
      {selectedSkills.length > 0 && (
        <div className="selected-skills-section">
          <div className="selected-skills-title">
            Selected Skills ({selectedSkills.length})
          </div>
          <div className="selected-skill-tags">
            {selectedSkills.map((skill) => (
              <span className="selected-skill-tag" key={skill}>
                {skill}
                <button
                  type="button"
                  aria-label={`Remove ${skill}`}
                  onClick={() => toggleSkill(skill)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="available-skills-section">
        <div className="available-skills-title">
          {targetRole
            ? `Suggested skills for ${targetRole}`
            : "Choose a target role above"}
        </div>
        {!targetRole ? (
          <div className="skill-empty-message">
            🎯 Select your target role to display suggested skills.
          </div>
        ) : visibleSkills.length ? (
          <div className="available-skill-tags">
            {visibleSkills.map((skill) => (
              <button
                key={skill}
                type="button"
                className={`available-skill-tag ${
                  isSelected(skill) ? "skill-selected" : ""
                }`}
                onClick={() => toggleSkill(skill)}
              >
                {isSelected(skill) ? "✓" : "+"} {skill}
              </button>
            ))}
          </div>
        ) : (
          <div className="no-skills-found">
            No matching suggestions. You can add your own skill below.
          </div>
        )}
      </div>
      <div className="custom-skill-section">
        <div className="custom-skill-title">Can't find your skill?</div>
        <div className="custom-skill-row">
          <input
            className="custom-skill-input"
            type="text"
            value={customSkill}
            onChange={(event) => setCustomSkill(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addCustomSkill();
              }
            }}
            placeholder="Enter your own skill"
          />
          <button
            className="custom-skill-button"
            type="button"
            onClick={addCustomSkill}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
function ResumeBuilder() {
  const navigate = useNavigate();
  /*
    IMPORTANT:
    Every time /resume is opened, this starts with
    a completely fresh resume.
  */
  const [formData, setFormData] = useState(
    createEmptyResume
  );
  const [activeSection, setActiveSection] =
    useState("personal");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const sections = [
    { id: "personal", label: "Personal Details", icon: "01" },
    { id: "summary", label: "Professional Summary", icon: "02" },
    { id: "skills", label: "Skills", icon: "03" },
    { id: "experience", label: "Experience", icon: "04" },
    { id: "projects", label: "Projects", icon: "05" },
    { id: "education", label: "Education", icon: "06" },
    { id: "certifications", label: "Certifications", icon: "07" },
    { id: "achievements", label: "Achievements", icon: "08" },
    { id: "theme", label: "Resume Theme", icon: "09" },
  ];
  const isFilled = (value) => String(value ?? "").trim().length > 0;
  const sectionComplete = {
    personal: isFilled(formData.fullName) && isFilled(formData.email),
    summary: isFilled(formData.summary),
    skills: Object.values(formData.skills || {}).some((items) =>
      Array.isArray(items) && items.length > 0
    ),
    experience: formData.experience.some((item) =>
      isFilled(item.company) && isFilled(item.role)
    ),
    projects: formData.projects.some((item) => isFilled(item.name)),
    education: formData.education.some((item) =>
      isFilled(item.degree) && isFilled(item.institution)
    ),
    certifications: formData.certifications.some((item) => isFilled(item.name)),
    achievements: formData.achievements.some(isFilled),
    theme: Boolean(formData.theme),
  };
  const completedCount = sections.filter((item) => sectionComplete[item.id]).length;
  const completionPercent = Math.round((completedCount / sections.length) * 100);
  const currentIndex = sections.findIndex((item) => item.id === activeSection);
  const moveSection = (step) => {
    const next = sections[currentIndex + step];
    if (next) {
      setActiveSection(next.id);
      setFormError("");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const validateForPreview = () => {
    if (!formData.fullName.trim() || !formData.email.trim()) {
      setFormError("Please enter your details.");
      return false;
    }
    setFormError("");
    return true;
  };
  const openPreview = () => {
    if (!validateForPreview()) return;
    const resumeKey = getResumeStorageKey();
    const themeKey = getResumeThemeStorageKey();
    if (resumeKey) localStorage.setItem(resumeKey, JSON.stringify(formData));
    if (themeKey) localStorage.setItem(themeKey, formData.theme);
    navigate("/resume-preview");
  };
  /* =========================================================
     BASIC FIELD CHANGE
  ========================================================= */
  const handleChange = (e) => {
    setFormError("");
    const {
      name,
      value,
    } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  /* =========================================================
     EXPERIENCE
  ========================================================= */
  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        createExperience(),
      ],
    }));
  };
  const updateExperience = (
    index,
    field,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.experience,
      ];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return {
        ...prev,
        experience: updated,
      };
    });
  };
  const removeExperience = (index) => {
    setFormData((prev) => ({
      ...prev,
      experience:
        prev.experience.filter(
          (_, i) => i !== index
        ),
    }));
  };
  const addExperienceBullet = (index) => {
    setFormData((prev) => {
      const updated = [
        ...prev.experience,
      ];
      updated[index] = {
        ...updated[index],
        bullets: [
          ...(updated[index].bullets || []),
          "",
        ],
      };
      return {
        ...prev,
        experience: updated,
      };
    });
  };
  const updateExperienceBullet = (
    experienceIndex,
    bulletIndex,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.experience,
      ];
      const bullets = [
        ...(updated[experienceIndex].bullets || []),
      ];
      bullets[bulletIndex] = value;
      updated[experienceIndex] = {
        ...updated[experienceIndex],
        bullets,
      };
      return {
        ...prev,
        experience: updated,
      };
    });
  };
  const removeExperienceBullet = (
    experienceIndex,
    bulletIndex
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.experience,
      ];
      updated[experienceIndex] = {
        ...updated[experienceIndex],
        bullets:
          updated[experienceIndex].bullets.filter(
            (_, i) => i !== bulletIndex
          ),
      };
      return {
        ...prev,
        experience: updated,
      };
    });
  };
  /* =========================================================
     PROJECTS
  ========================================================= */
  const addProject = () => {
    setFormData((prev) => ({
      ...prev,
      projects: [
        ...(prev.projects || []),
        createProject(),
      ],
    }));
  };
  const updateProject = (
    index,
    field,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.projects,
      ];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return {
        ...prev,
        projects: updated,
      };
    });
  };
  const removeProject = (index) => {
    setFormData((prev) => ({
      ...prev,
      projects:
        prev.projects.filter(
          (_, i) => i !== index
        ),
    }));
  };
  const addProjectBullet = (index) => {
    setFormData((prev) => {
      const updated = [
        ...prev.projects,
      ];
      updated[index] = {
        ...updated[index],
        bullets: [
          ...(updated[index].bullets || []),
          "",
        ],
      };
      return {
        ...prev,
        projects: updated,
      };
    });
  };
  const updateProjectBullet = (
    projectIndex,
    bulletIndex,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.projects,
      ];
      const bullets = [
        ...(updated[projectIndex].bullets || []),
      ];
      bullets[bulletIndex] = value;
      updated[projectIndex] = {
        ...updated[projectIndex],
        bullets,
      };
      return {
        ...prev,
        projects: updated,
      };
    });
  };
  const removeProjectBullet = (
    projectIndex,
    bulletIndex
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.projects,
      ];
      updated[projectIndex] = {
        ...updated[projectIndex],
        bullets:
          updated[projectIndex].bullets.filter(
            (_, i) => i !== bulletIndex
          ),
      };
      return {
        ...prev,
        projects: updated,
      };
    });
  };
  /* =========================================================
     EDUCATION
  ========================================================= */
  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        createEducation(),
      ],
    }));
  };
  const updateEducation = (
    index,
    field,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.education,
      ];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return {
        ...prev,
        education: updated,
      };
    });
  };
  const removeEducation = (index) => {
    setFormData((prev) => ({
      ...prev,
      education:
        prev.education.filter(
          (_, i) => i !== index
        ),
    }));
  };
  /* =========================================================
     CERTIFICATIONS
  ========================================================= */
  const addCertification = () => {
    setFormData((prev) => ({
      ...prev,
      certifications: [
        ...(prev.certifications || []),
        createCertification(),
      ],
    }));
  };
  const updateCertification = (
    index,
    field,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.certifications,
      ];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return {
        ...prev,
        certifications: updated,
      };
    });
  };
  const removeCertification = (index) => {
    setFormData((prev) => ({
      ...prev,
      certifications:
        prev.certifications.filter(
          (_, i) => i !== index
        ),
    }));
  };
  /* =========================================================
     ACHIEVEMENTS
  ========================================================= */
  const addAchievement = () => {
    setFormData((prev) => ({
      ...prev,
      achievements: [
        ...(prev.achievements || []),
        "",
      ],
    }));
  };
  const updateAchievement = (
    index,
    value
  ) => {
    setFormData((prev) => {
      const updated = [
        ...prev.achievements,
      ];
      updated[index] = value;
      return {
        ...prev,
        achievements: updated,
      };
    });
  };
  const removeAchievement = (index) => {
    setFormData((prev) => ({
      ...prev,
      achievements:
        prev.achievements.filter(
          (_, i) => i !== index
        ),
    }));
  };
  /* =========================================================
     SAVE / GENERATE
  ========================================================= */
  const handleSubmit = async () => {
    if (!validateForPreview()) return;
    try {
      setSaving(true);
      const token =
        localStorage.getItem("token");
      if (!token) {
        setFormError("Please log in to save your resume.");
        navigate("/login");
        return;
      }
      /*
        Save current form ONLY when user clicks Save.
        This is required so ResumePreview can display
        the resume that was just created.
      */
      const resumeKey =
        getResumeStorageKey();
      const themeKey =
        getResumeThemeStorageKey();
      if (resumeKey) {
        localStorage.setItem(
          resumeKey,
          JSON.stringify(formData)
        );
      }
      if (themeKey) {
        localStorage.setItem(
          themeKey,
          formData.theme
        );
      }
      const response =
        await fetch(
          `${(import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "")}/api/resume`,
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
              Authorization:
                `Bearer ${token}`,
            },
            body: JSON.stringify(
              formData
            ),
          }
        );
      const data =
        await response.json();
      if (!response.ok) {
        console.error(
          "Resume backend error:",
          data
        );
        setFormError(data.message || "Resume saved locally, but server save failed. Please try again.");
          return;
      } else {
        // Successful save: continue directly to Full Preview.
      }
      navigate(
        "/resume-preview"
      );
    } catch (error) {
      console.error(
        "Resume save error:",
        error
      );
      const resumeKey =
        getResumeStorageKey();
      if (resumeKey) {
        localStorage.setItem(
          resumeKey,
          JSON.stringify(formData)
        );
      }
      const themeKey =
        getResumeThemeStorageKey();
      if (themeKey) {
        localStorage.setItem(
          themeKey,
          formData.theme
        );
      }
      setFormError("Could not connect to the server. Your resume is saved locally; please try saving again.");
        return;
    } finally {
      setSaving(false);
    }
  };
  /* =========================================================
     RENDER
  ========================================================= */
  return (
    <div className="rb-app-shell rb-clean-layout">
      <div className="resume-builder-page">
      <div className="resume-builder-container">
        {/* HEADER */}
        <div className="builder-header">
          <div>
            <h1>
              AI Resume Builder
            </h1>
            <p>
              Build a professional,
              structured and
              ATS-friendly resume.
            </p>
          </div>
          <button className="preview-top-button" type="button" onClick={openPreview}>
            ◉ Full Preview
          </button>
        </div>
        {/* DESIGN 3 — GUIDED WORKSPACE */}
        <div className="rb-workspace rb-workspace--no-preview">
          <aside className="rb-steps" aria-label="Resume sections">
            <div className="rb-steps-heading">
              <span className="rb-eyebrow">YOUR RESUME JOURNEY</span>
              <h2>Build your story</h2>
              <p>Complete each section at your own pace.</p>
            </div>
            <div className="rb-progress-info">
              <span>Resume progress</span>
              <strong>{completionPercent}%</strong>
            </div>
            <div className="rb-progress-track" role="progressbar" aria-valuenow={completionPercent} aria-valuemin="0" aria-valuemax="100" aria-label="Resume completion">
              <div style={{ width: `${completionPercent}%` }} />
            </div>
            <nav className="resume-section-tabs">
              {sections.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${activeSection === item.id ? "active" : ""} ${sectionComplete[item.id] ? "completed" : ""}`}
                  aria-current={activeSection === item.id ? "step" : undefined}
                  onClick={() => { setActiveSection(item.id); setFormError(""); }}
                >
                  <span className="rb-step-number">{sectionComplete[item.id] ? "✓" : item.icon}</span>
                  <span className="rb-step-name">{item.label}</span>
                  <span className="rb-step-arrow">›</span>
                </button>
              ))}
            </nav>
            <div className="rb-sidebar-tip">
              <strong>✦ Build with confidence</strong>
              <p>Only include skills and experience you can genuinely demonstrate.</p>
            </div>
          </aside>
          <main className="rb-editor">
            <div className="rb-editor-heading">
              <div>
                <span className="rb-eyebrow">STEP {currentIndex + 1} OF {sections.length}</span>
                <h2>{sections[currentIndex]?.label}</h2>
                <p>Fill in the details below. You can return to any step.</p>
              </div>
              <span className="rb-editor-counter">{String(currentIndex + 1).padStart(2, "0")} / 09</span>
            </div>
        {/* =====================================================
            PERSONAL
        ===================================================== */}
        {activeSection === "personal" && (
          <section className="builder-section">
            <h2>
              Personal Information
            </h2>
            <div className="input-grid">
              <input
                name="fullName"
                value={
                  formData.fullName
                }
                onChange={
                  handleChange
                }
                placeholder="Full Name *"
              />
              <input
                name="title"
                value={
                  formData.title
                }
                onChange={
                  handleChange
                }
                placeholder="Professional Title"
              />
              <input
                type="email"
                name="email"
                value={
                  formData.email
                }
                onChange={
                  handleChange
                }
                placeholder="Email Address *"
              />
              <input
                name="phone"
                value={
                  formData.phone
                }
                onChange={
                  handleChange
                }
                placeholder="Phone Number"
              />
              <input
                name="location"
                value={
                  formData.location
                }
                onChange={
                  handleChange
                }
                placeholder="City, State, Country"
              />
              <input
                name="linkedin"
                value={
                  formData.linkedin
                }
                onChange={
                  handleChange
                }
                placeholder="LinkedIn URL"
              />
              <input
                name="github"
                value={
                  formData.github
                }
                onChange={
                  handleChange
                }
                placeholder="GitHub URL"
              />
              <input
                name="portfolio"
                value={
                  formData.portfolio
                }
                onChange={
                  handleChange
                }
                placeholder="Portfolio URL"
              />
            </div>
          </section>
        )}
        {/* =====================================================
            SUMMARY
        ===================================================== */}
        {activeSection === "summary" && (
          <section className="builder-section">
            <h2>
              Professional Summary
            </h2>
            <textarea
              name="summary"
              value={
                formData.summary
              }
              onChange={
                handleChange
              }
              rows="7"
              placeholder="Write a concise professional summary focused on your background, strengths and career direction..."
            />
            <p className="field-tip">
              Keep your summary
              concise and focused
              on relevant skills and
              career direction.
            </p>
          </section>
        )}
        {/* =====================================================
            SKILLS
        ===================================================== */}
        {activeSection === "skills" && (
          <section className="builder-section skills-page-section">
            <div className="skills-page-header">
              <div className="skills-page-title-row">
                <div className="skills-page-icon">
                  🧠
                </div>
                <div>
                  <h2 className="skills-page-title">
                    Skills
                  </h2>
                  <p>
                    Build a targeted skill
                    profile based on your
                    career direction.
                  </p>
                </div>
              </div>
              <div className="ai-suggestion-badge">
                ✨ Role-Based Suggestions
              </div>
            </div>
            {/* TARGET ROLE */}
            <div className="target-role-card">
              <div className="target-role-heading">
                <span className="target-role-icon">
                  🎯
                </span>
                <div>
                  <h3>
                    Target Role
                  </h3>
                  <p>
                    Select the career path
                    you are targeting.
                  </p>
                </div>
              </div>
              <select
                className="target-role-select"
                value={formData.targetRole}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    targetRole: e.target.value,
                  }));
                }}
              >
                <option value="">Select your target role</option>
                {Object.keys(skillData).map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              {!formData.targetRole && (
                <div className="skills-pro-tip">
                  💡 Select a target role to
                  unlock personalized
                  role-based skill
                  suggestions.
                </div>
              )}
            </div>
            {/* SUGGESTED SKILLS */}
            <div className="suggested-skills-section">
              <div className="suggested-skills-header">
                <div className="suggested-skills-title-row">
                  <span className="suggested-skills-icon">
                    ✨
                  </span>
                  <div>
                    <h3>
                      Suggested Skills
                    </h3>
                    <p>
                      Select only the skills
                      you actually know or
                      have experience with.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="skills-three-column"
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr)",
                  gap: "18px",
                }}
              >
                {[
                  { type: "technical", label: "Technical Skills", icon: "💻", detail: "Role-specific skills" },
                  { type: "tools", label: "Tools & Technologies", icon: "🛠️", detail: "Software and platforms" },
                  { type: "core", label: "Core Skills", icon: "🚀", detail: "Professional abilities" },
                ].map(({ type, label, icon, detail }) => (
                  <div className="skill-category-card" key={type} style={{ minWidth: 0, width: "100%" }}>
                    <div className="skill-category-header">
                      <span className={`skill-category-icon ${type}-icon`}>{icon}</span>
                      <div>
                        <h4>{label}</h4>
                        <span>{detail}</span>
                      </div>
                    </div>
                    <RoleSkillPicker
                      type={type}
                      targetRole={formData.targetRole}
                      selectedSkills={formData.skills?.[type] || []}
                      onChange={(skills) => {
                        setFormData((prev) => ({
                          ...prev,
                          skills: {
                            ...prev.skills,
                            [type]: skills,
                          },
                        }));
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="skills-pro-tip">
              <strong>
                💡 Pro Tip
              </strong>
              <span>
                Choose skills that
                genuinely match your
                experience. DevFolio-AI
                should improve your
                resume, not invent
                qualifications.
              </span>
            </div>
          </section>
        )}
        {/* =====================================================
            EXPERIENCE
        ===================================================== */}
        {activeSection === "experience" && (
          <section className="builder-section">
            <div className="section-heading-row">
              <h2>
                Experience
              </h2>
              <button
                type="button"
                className="add-button"
                onClick={
                  addExperience
                }
              >
                + Add Experience
              </button>
            </div>
            {formData.experience.length === 0 && (
              <div className="empty-section">
                No experience added
                yet.
                <br />
                You can add internships,
                jobs or relevant
                training.
              </div>
            )}
            {formData.experience.map(
              (item, index) => (
                <div
                  className="repeatable-card"
                  key={index}
                >
                  <div className="repeatable-header">
                    <h3>
                      Experience{" "}
                      {index + 1}
                    </h3>
                    <button
                      type="button"
                      className="remove-button"
                      onClick={() =>
                        removeExperience(
                          index
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="input-grid">
                    <input
                      value={
                        item.company
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "company",
                          e.target.value
                        )
                      }
                      placeholder="Company"
                    />
                    <input
                      value={
                        item.role
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "role",
                          e.target.value
                        )
                      }
                      placeholder="Job Title / Role"
                    />
                    <input
                      value={
                        item.location
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "location",
                          e.target.value
                        )
                      }
                      placeholder="Location"
                    />
                    <input
                      type="month"
                      value={
                        item.startDate
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "startDate",
                          e.target.value
                        )
                      }
                    />
                    <input
                      type="month"
                      value={
                        item.endDate
                      }
                      disabled={
                        item.current
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "endDate",
                          e.target.value
                        )
                      }
                    />
                  </div>
                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={
                        item.current
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "current",
                          e.target.checked
                        )
                      }
                    />
                    Currently working here
                  </label>
                  <div className="bullet-editor">
                    <h4>
                      Responsibilities
                      & Achievements
                    </h4>
                    {(item.bullets || []).map(
                      (
                        bullet,
                        bulletIndex
                      ) => (
                        <div
                          className="bullet-row"
                          key={
                            bulletIndex
                          }
                        >
                          <span>
                            •
                          </span>
                          <input
                            value={
                              bullet
                            }
                            onChange={(
                              e
                            ) =>
                              updateExperienceBullet(
                                index,
                                bulletIndex,
                                e.target.value
                              )
                            }
                            placeholder="Describe your responsibility or achievement"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              removeExperienceBullet(
                                index,
                                bulletIndex
                              )
                            }
                          >
                            ×
                          </button>
                        </div>
                      )
                    )}
                    <button
                      type="button"
                      className="small-add-button"
                      onClick={() =>
                        addExperienceBullet(
                          index
                        )
                      }
                    >
                      + Add Bullet
                    </button>
                  </div>
                </div>
              )
            )}
          </section>
        )}
        {/* =====================================================
            PROJECTS
        ===================================================== */}
        {activeSection === "projects" && (
          <section className="builder-section">
            <div className="section-heading-row">
              <h2>
                Projects
              </h2>
              <button
                type="button"
                className="add-button"
                onClick={
                  addProject
                }
              >
                + Add Project
              </button>
            </div>
            {formData.projects.map(
              (project, index) => (
                <div
                  className="repeatable-card"
                  key={index}
                >
                  <div className="repeatable-header">
                    <h3>
                      Project{" "}
                      {index + 1}
                    </h3>
                    {formData.projects.length >
                      1 && (
                      <button
                        type="button"
                        className="remove-button"
                        onClick={() =>
                          removeProject(
                            index
                          )
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    value={
                      project.name
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "name",
                        e.target.value
                      )
                    }
                    placeholder="Project Name"
                  />
                  <input
                    value={
                      project.technologies
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "technologies",
                        e.target.value
                      )
                    }
                    placeholder="Technologies used"
                  />
                  <textarea
                    value={
                      project.description
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                    rows="3"
                    placeholder="Short project description"
                  />
                  <input
                    value={
                      project.link
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "link",
                        e.target.value
                      )
                    }
                    placeholder="Project URL (optional)"
                  />
                  <div className="bullet-editor">
                    <h4>
                      Project Highlights
                    </h4>
                    {(project.bullets || []).map(
                      (
                        bullet,
                        bulletIndex
                      ) => (
                        <div
                          className="bullet-row"
                          key={
                            bulletIndex
                          }
                        >
                          <span>
                            •
                          </span>
                          <input
                            value={
                              bullet
                            }
                            onChange={(
                              e
                            ) =>
                              updateProjectBullet(
                                index,
                                bulletIndex,
                                e.target.value
                              )
                            }
                            placeholder="Describe what you built or contributed"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              removeProjectBullet(
                                index,
                                bulletIndex
                              )
                            }
                          >
                            ×
                          </button>
                        </div>
                      )
                    )}
                    <button
                      type="button"
                      className="small-add-button"
                      onClick={() =>
                        addProjectBullet(
                          index
                        )
                      }
                    >
                      + Add Bullet
                    </button>
                  </div>
                </div>
              )
            )}
          </section>
        )}
        {/* =====================================================
            EDUCATION
        ===================================================== */}
        {activeSection === "education" && (
          <section className="builder-section">
            <div className="section-heading-row">
              <h2>
                Education
              </h2>
              <button
                type="button"
                className="add-button"
                onClick={
                  addEducation
                }
              >
                + Add Education
              </button>
            </div>
            {formData.education.map(
              (item, index) => (
                <div
                  className="repeatable-card"
                  key={index}
                >
                  <div className="repeatable-header">
                    <h3>
                      Education{" "}
                      {index + 1}
                    </h3>
                    {formData.education.length >
                      1 && (
                      <button
                        type="button"
                        className="remove-button"
                        onClick={() =>
                          removeEducation(
                            index
                          )
                        }
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="input-grid">
                    <input
                      value={
                        item.degree
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "degree",
                          e.target.value
                        )
                      }
                      placeholder="Degree"
                    />
                    <input
                      value={
                        item.institution
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "institution",
                          e.target.value
                        )
                      }
                      placeholder="College / University"
                    />
                    <input
                      value={
                        item.branch
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "branch",
                          e.target.value
                        )
                      }
                      placeholder="Branch / Specialization"
                    />
                    <input
                      value={
                        item.location
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "location",
                          e.target.value
                        )
                      }
                      placeholder="Location"
                    />
                    <input
                      type="month"
                      value={
                        item.startDate
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "startDate",
                          e.target.value
                        )
                      }
                    />
                    <input
                      type="month"
                      value={
                        item.endDate
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "endDate",
                          e.target.value
                        )
                      }
                    />
                    <input
                      value={
                        item.cgpa
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "cgpa",
                          e.target.value
                        )
                      }
                      placeholder="CGPA / Percentage"
                    />
                  </div>
                </div>
              )
            )}
          </section>
        )}
        {/* =====================================================
            CERTIFICATIONS
        ===================================================== */}
        {activeSection === "certifications" && (
          <section className="builder-section">
            <div className="section-heading-row">
              <h2>
                Certifications
              </h2>
              <button
                type="button"
                className="add-button"
                onClick={
                  addCertification
                }
              >
                + Add Certification
              </button>
            </div>
            {formData.certifications.length ===
              0 && (
              <div className="empty-section">
                No certifications
                added.
              </div>
            )}
            {formData.certifications.map(
              (item, index) => (
                <div
                  className="repeatable-card"
                  key={index}
                >
                  <div className="repeatable-header">
                    <h3>
                      Certification{" "}
                      {index + 1}
                    </h3>
                    <button
                      type="button"
                      className="remove-button"
                      onClick={() =>
                        removeCertification(
                          index
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="input-grid">
                    <input
                      value={
                        item.name
                      }
                      onChange={(e) =>
                        updateCertification(
                          index,
                          "name",
                          e.target.value
                        )
                      }
                      placeholder="Certification Name"
                    />
                    <input
                      value={
                        item.issuer
                      }
                      onChange={(e) =>
                        updateCertification(
                          index,
                          "issuer",
                          e.target.value
                        )
                      }
                      placeholder="Issuing Organization"
                    />
                    <input
                      value={
                        item.year
                      }
                      onChange={(e) =>
                        updateCertification(
                          index,
                          "year",
                          e.target.value
                        )
                      }
                      placeholder="Year"
                    />
                  </div>
                </div>
              )
            )}
          </section>
        )}
        {/* =====================================================
            ACHIEVEMENTS
        ===================================================== */}
        {activeSection === "achievements" && (
          <section className="builder-section">
            <div className="section-heading-row">
              <h2>
                Achievements
              </h2>
              <button
                type="button"
                className="add-button"
                onClick={
                  addAchievement
                }
              >
                + Add Achievement
              </button>
            </div>
            {formData.achievements.map(
              (
                achievement,
                index
              ) => (
                <div
                  className="achievement-row"
                  key={index}
                >
                  <span>
                    •
                  </span>
                  <input
                    value={
                      achievement
                    }
                    onChange={(e) =>
                      updateAchievement(
                        index,
                        e.target.value
                      )
                    }
                    placeholder="Describe an award, achievement or leadership activity"
                  />
                  {formData.achievements.length >
                    1 && (
                    <button
                      type="button"
                      onClick={() =>
                        removeAchievement(
                          index
                        )
                      }
                    >
                      ×
                    </button>
                  )}
                </div>
              )
            )}
          </section>
        )}
        {/* =====================================================
            THEME
        ===================================================== */}
        {activeSection === "theme" && (
          <section className="builder-section">
            <h2>
              Resume Theme
            </h2>
            <div className="theme-grid">
              {[

                { value: "professional", title: "Professional", description: "Clean, corporate and ATS-focused." },

                { value: "classic-professional", title: "Classic Professional", description: "Traditional and polished resume layout." },

                { value: "bold-corporate", title: "Bold Corporate", description: "Confident headings and strong structure." },

                { value: "modern-timeline", title: "Modern Timeline", description: "A modern career timeline layout." },

                { value: "creative-two-column", title: "Creative Two-Column", description: "Distinctive two-column presentation." },

                { value: "elegant-minimal", title: "Elegant Minimal", description: "Simple, spacious and refined." },

                { value: "photo-resume", title: "Photo Resume", description: "Personalized layout with optional photo." },

                { value: "ats-classic", title: "ATS Classic", description: "Straightforward single-column structure." },

                { value: "executive-two-column", title: "Executive Two-Column", description: "Premium navy executive styling." },

              ].map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={`theme-card ${
                    formData.theme ===
                    item.value
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    setFormData(
                      (prev) => ({
                        ...prev,
                        theme:
                          item.value,
                      })
                    );
                    const themeKey =
                      getResumeThemeStorageKey();
                    if (themeKey) {
                      localStorage.setItem(
                        themeKey,
                        item.value
                      );
                    }
                  }}
                >
                  <h3>
                    {item.title}
                  </h3>
                  <p>
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
            <div className="theme-note">

              <strong>ATS tip:</strong>{" "}

              Professional, Classic Professional and ATS Classic use conservative layouts. For automated screening, always verify that the exported PDF contains selectable text.

            </div>
          </section>
        )}
        <div className="rb-step-footer">
          <button type="button" className="rb-secondary-action" onClick={() => moveSection(-1)} disabled={currentIndex === 0}>
            ← Previous
          </button>
          <span>Step {currentIndex + 1} of {sections.length}</span>
          <button type="button" className="rb-primary-action" onClick={() => moveSection(1)} disabled={currentIndex === sections.length - 1}>
            Next Step →
          </button>
        </div>
        {/* Existing save handler and backend integration retained */}
        {formError && (
            <div className="rb-inline-error" role="alert">
              <span aria-hidden="true">⚠</span>
              <span>{formError}</span>
              <button type="button" aria-label="Dismiss error" onClick={() => setFormError("")}>×</button>
            </div>
          )}
          <div className="generate-section">
          <button className="generate-button" type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving Resume..." : "Save & Preview Resume"}
          </button>
        </div>
          </main>
        </div>
      </div>
      </div>
    </div>
  );
}
export default ResumeBuilder;




