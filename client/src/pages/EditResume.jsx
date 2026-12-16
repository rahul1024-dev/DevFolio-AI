import { apiFetch } from "../api/apiClient";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SkillSelector from "../components/SkillSelector";
import "./EditResume.css";

/* =========================================================
   FACTORY FUNCTIONS
========================================================= */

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
   NORMALIZE RESUME
========================================================= */

const normalizeResume = (resume = {}) => {
  return {
    ...createEmptyResume(),

    ...resume,

    fullName: resume.fullName || "",

    targetRole: resume.targetRole || "",

    title: resume.title || "",

    email: resume.email || "",

    phone: resume.phone || "",

    location: resume.location || "",

    linkedin: resume.linkedin || "",

    github: resume.github || "",

    portfolio: resume.portfolio || "",

    summary:
      resume.summary ||
      resume.objective ||
      "",

    skills:
      resume.skills &&
      typeof resume.skills === "object" &&
      !Array.isArray(resume.skills)
        ? {
            technical: Array.isArray(
              resume.skills.technical
            )
              ? resume.skills.technical
              : [],

            tools: Array.isArray(
              resume.skills.tools
            )
              ? resume.skills.tools
              : [],

            core: Array.isArray(
              resume.skills.core
            )
              ? resume.skills.core
              : [],
          }
        : {
            technical: [],
            tools: [],
            core: [],
          },

    experience: Array.isArray(resume.experience)
      ? resume.experience.map((item) => ({
          ...createExperience(),
          ...item,

          bullets: Array.isArray(item.bullets)
            ? item.bullets
            : item.bullets
            ? [String(item.bullets)]
            : [""],
        }))
      : [],

    projects: Array.isArray(resume.projects)
      ? resume.projects.map((item) => ({
          ...createProject(),
          ...item,

          bullets: Array.isArray(item.bullets)
            ? item.bullets
            : item.bullets
            ? [String(item.bullets)]
            : [""],
        }))
      : [createProject()],

    education: Array.isArray(resume.education)
      ? resume.education.map((item) => ({
          ...createEducation(),
          ...item,
        }))
      : [createEducation()],

    certifications: Array.isArray(
      resume.certifications
    )
      ? resume.certifications.map((item) => ({
          ...createCertification(),
          ...item,
        }))
      : [],

    achievements: Array.isArray(
      resume.achievements
    )
      ? resume.achievements
      : resume.achievements
      ? [String(resume.achievements)]
      : [""],

    theme:
      resume.theme || "professional",
  };
};

/* =========================================================
   ACCOUNT-SPECIFIC LOCAL STORAGE HELPERS
========================================================= */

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
      "=".repeat(
        (4 - (base64.length % 4)) % 4
      );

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
      "Failed to read user ID:",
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
   MAIN COMPONENT
========================================================= */

function EditResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState(createEmptyResume);

  const [activeSection, setActiveSection] =
    useState("personal");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);
  const [notice, setNotice] = useState("");

  /* =======================================================
     LOAD RESUME
  ======================================================= */

  useEffect(() => {
    const fetchResume = async () => {
      try {

        const response = await apiFetch(
          `/api/resume/${id}`,
          {
            headers: {

            },
          }
        );

        const data =
          await response.json();

        if (
          !response.ok ||
          !data.success
        ) {
          setNotice(data.message ||
              "Unable to load resume.");

          navigate("/my-resumes");
          return;
        }

        const normalizedResume =
          normalizeResume(
            { ...data.resume, _id: data.resume?._id || id }
          );

        setFormData(
          normalizedResume
        );

        /* -----------------------------------------------
           Synchronize account-specific preview storage
        ------------------------------------------------ */

        const resumeKey =
          getResumeStorageKey();

        const themeKey =
          getResumeThemeStorageKey();

        if (resumeKey) {
          localStorage.setItem(
            resumeKey,
            JSON.stringify(
              normalizedResume
            )
          );
        }

        if (themeKey) {
          localStorage.setItem(
            themeKey,
            normalizedResume.theme
          );
        }
      } catch (error) {
        console.error(
          "Load resume error:",
          error
        );

        setNotice("Unable to load the resume.");

        navigate("/my-resumes");
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id, navigate]);

  /* =======================================================
     BASIC FIELD CHANGE
  ======================================================= */

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =======================================================
     EXPERIENCE
  ======================================================= */

  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,

      experience: [
        ...(prev.experience || []),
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
        ...(prev.experience || []),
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

  const removeExperience = (
    index
  ) => {
    setFormData((prev) => ({
      ...prev,

      experience: (
        prev.experience || []
      ).filter(
        (_, i) => i !== index
      ),
    }));
  };

  const addExperienceBullet = (
    index
  ) => {
    setFormData((prev) => {
      const updated = [
        ...(prev.experience || []),
      ];

      updated[index] = {
        ...updated[index],

        bullets: [
          ...(updated[index]
            ?.bullets || []),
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
        ...(prev.experience || []),
      ];

      const bullets = [
        ...(updated[
          experienceIndex
        ]?.bullets || []),
      ];

      bullets[bulletIndex] =
        value;

      updated[
        experienceIndex
      ] = {
        ...updated[
          experienceIndex
        ],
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
        ...(prev.experience || []),
      ];

      updated[
        experienceIndex
      ] = {
        ...updated[
          experienceIndex
        ],

        bullets: (
          updated[
            experienceIndex
          ]?.bullets || []
        ).filter(
          (_, i) =>
            i !== bulletIndex
        ),
      };

      return {
        ...prev,
        experience: updated,
      };
    });
  };

  /* =======================================================
     PROJECTS
  ======================================================= */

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
        ...(prev.projects || []),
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

  const removeProject = (
    index
  ) => {
    setFormData((prev) => ({
      ...prev,

      projects: (
        prev.projects || []
      ).filter(
        (_, i) => i !== index
      ),
    }));
  };

  const addProjectBullet = (
    index
  ) => {
    setFormData((prev) => {
      const updated = [
        ...(prev.projects || []),
      ];

      updated[index] = {
        ...updated[index],

        bullets: [
          ...(updated[index]
            ?.bullets || []),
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
        ...(prev.projects || []),
      ];

      const bullets = [
        ...(updated[
          projectIndex
        ]?.bullets || []),
      ];

      bullets[bulletIndex] =
        value;

      updated[
        projectIndex
      ] = {
        ...updated[
          projectIndex
        ],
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
        ...(prev.projects || []),
      ];

      updated[
        projectIndex
      ] = {
        ...updated[
          projectIndex
        ],

        bullets: (
          updated[
            projectIndex
          ]?.bullets || []
        ).filter(
          (_, i) =>
            i !== bulletIndex
        ),
      };

      return {
        ...prev,
        projects: updated,
      };
    });
  };

  /* =======================================================
     EDUCATION
  ======================================================= */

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
        ...(prev.education || []),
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

  const removeEducation = (
    index
  ) => {
    setFormData((prev) => ({
      ...prev,

      education: (
        prev.education || []
      ).filter(
        (_, i) => i !== index
      ),
    }));
  };

  /* =======================================================
     CERTIFICATIONS
  ======================================================= */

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
        ...(prev.certifications || []),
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

  const removeCertification = (
    index
  ) => {
    setFormData((prev) => ({
      ...prev,

      certifications: (
        prev.certifications || []
      ).filter(
        (_, i) => i !== index
      ),
    }));
  };

  /* =======================================================
     ACHIEVEMENTS
  ======================================================= */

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
        ...(prev.achievements || []),
      ];

      updated[index] =
        value;

      return {
        ...prev,
        achievements: updated,
      };
    });
  };

  const removeAchievement = (
    index
  ) => {
    setFormData((prev) => ({
      ...prev,

      achievements: (
        prev.achievements || []
      ).filter(
        (_, i) => i !== index
      ),
    }));
  };

  /* =======================================================
     THEME
  ======================================================= */

  const handleThemeChange = (selectedTheme) => {
    const normalizedTheme = String(selectedTheme).toLowerCase();
    const updated = { ...formData, theme: normalizedTheme };
    setFormData(updated);
    const themeKey = getResumeThemeStorageKey();
    const resumeKey = getResumeStorageKey();
    if (themeKey) localStorage.setItem(themeKey, normalizedTheme);
    if (resumeKey) localStorage.setItem(resumeKey, JSON.stringify(updated));
  };

  /* =======================================================
     PREVIEW
  ======================================================= */

  const handlePreview = () => {
    const resumeKey =
      getResumeStorageKey();

    const themeKey =
      getResumeThemeStorageKey();

    if (!resumeKey) {
      setNotice("Unable to identify your account. Please login again.");

      navigate("/login");
      return;
    }

    /*
     * IMPORTANT:
     * ResumePreview reads the account-specific
     * resumeData_USER_ID key.
     *
     * Therefore we MUST save to the same key.
     */
    localStorage.setItem(
      resumeKey,
      JSON.stringify(formData)
    );

    if (themeKey) {
      localStorage.setItem(
        themeKey,
        formData.theme
      );
    }

    navigate("/resume-preview");
  };

  /* =======================================================
     SAVE UPDATE
  ======================================================= */

  const handleSubmit = async () => {
    setNotice("");
    if (
      !formData.fullName.trim()
    ) {
      setNotice("Please enter your full name.");

      setActiveSection(
        "personal"
      );

      return;
    }

    if (
      !formData.email.trim()
    ) {
      setNotice("Please enter your email.");

      setActiveSection(
        "personal"
      );

      return;
    }

    try {
      setSaving(true);


      const payload = {
        ...formData,

        targetRole:
          formData.targetRole || "",

        achievements: (
          formData.achievements ||
          []
        )
          .map((item) =>
            String(item).trim()
          )
          .filter(Boolean),

        experience: (
          formData.experience ||
          []
        ).map((item) => ({
          ...item,

          bullets: (
            item.bullets || []
          )
            .map((bullet) =>
              String(bullet).trim()
            )
            .filter(Boolean),
        })),

        projects: (
          formData.projects || []
        ).map((item) => ({
          ...item,

          bullets: (
            item.bullets || []
          )
            .map((bullet) =>
              String(bullet).trim()
            )
            .filter(Boolean),
        })),
      };

      const response = await apiFetch(
        `/api/resume/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",

          },

          body: JSON.stringify(
            payload
          ),
        }
      );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        console.error(
          "Resume update error:",
          data
        );

        setNotice(data.message ||
            "Resume update failed.");

        return;
      }

      const updatedResume =
        normalizeResume(
          { ...(data.resume || payload), _id: data.resume?._id || id, theme: payload.theme }
        );

      /* -----------------------------------------------
         Synchronize account-specific preview storage
      ------------------------------------------------ */

      const resumeKey =
        getResumeStorageKey();

      const themeKey =
        getResumeThemeStorageKey();

      if (resumeKey) {
        localStorage.setItem(
          resumeKey,
          JSON.stringify(
            updatedResume
          )
        );
      }

      if (themeKey) {
        localStorage.setItem(
          themeKey,
          updatedResume.theme
        );
      }

      setNotice("");

      navigate("/resume-preview");
    } catch (error) {
      console.error(
        "Resume update error:",
        error
      );

      setNotice("Unable to update resume. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <div className="edit-resume-loading">
        <div>
          <div className="edit-loading-spinner">
            ⟳
          </div>

          <h2>
            Loading Resume...
          </h2>

          <p>
            Preparing your resume
            editor.
          </p>
        </div>
      </div>
    );
  }

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="edit-resume-page">
      <div className="edit-resume-container">
        {notice && <div className="df-inline-notice" role="alert">{notice}</div>}

        {/* HEADER */}

        <div className="edit-resume-header">
          <div>
            <span className="edit-resume-eyebrow">
              DEVFOLIO-AI / RESUME EDITOR
            </span>

            <h1>
              Edit your resume
            </h1>

            <p>
              Refine your experience, skills and achievements in one place.
            </p>
          </div>

          <div className="edit-resume-header-actions">
            <button
              type="button"
              className="edit-resume-button secondary"
              onClick={() =>
                navigate(
                  "/my-resumes"
                )
              }
            >
              ← My Resumes
            </button>

            <button
              type="button"
              className="edit-resume-button preview"
              onClick={
                handlePreview
              }
            >
              Preview Resume →
            </button>
          </div>
        </div>

        <div className="edit-resume-workspace">
          <aside className="edit-resume-sidebar" aria-label="Resume sections">
            <div className="edit-sidebar-heading"><span>RESUME SECTIONS</span><small>09 STEPS</small></div>
            <nav className="edit-resume-tabs">
              {[
                ["personal", "Personal Information", "01"],
                ["summary", "Professional Summary", "02"],
                ["skills", "Technical Skills", "03"],
                ["experience", "Experience", "04"],
                ["projects", "Projects", "05"],
                ["education", "Education", "06"],
                ["certifications", "Certifications", "07"],
                ["achievements", "Achievements", "08"],
                ["theme", "Resume Theme", "09"],
              ].map(([value, label, number]) => (
                <button type="button" key={value} className={activeSection === value ? "active" : ""} aria-current={activeSection === value ? "step" : undefined} onClick={() => setActiveSection(value)}>
                  <span className="edit-step-number">{number}</span><span>{label}</span><span className="edit-step-arrow">›</span>
                </button>
              ))}
            </nav>
            <div className="edit-sidebar-tip"><strong>Build your best resume</strong><p>Choose a section, update your details, and preview your changes.</p></div>
          </aside>
          <main className="edit-resume-main">
            <div className="edit-section-progress"><span>EDITING YOUR RESUME</span><span>STEP {String(["personal","summary","skills","experience","projects","education","certifications","achievements","theme"].indexOf(activeSection)+1).padStart(2,"0")} OF 09</span></div>
        {/* PERSONAL */}

        {activeSection ===
          "personal" && (
          <section className="edit-resume-section">
            <h2>
              Personal Information
            </h2>

            <p className="edit-resume-section-description">
              Add the contact information
              recruiters need to identify
              and reach you.
            </p>

            <div className="edit-input-grid">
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

        {/* SUMMARY */}

        {activeSection ===
          "summary" && (
          <section className="edit-resume-section">
            <h2>
              Professional Summary
            </h2>

            <p className="edit-resume-section-description">
              Keep this short,
              specific and focused
              on your actual
              experience and career
              direction.
            </p>

            <textarea
              name="summary"
              value={
                formData.summary
              }
              onChange={
                handleChange
              }
              rows="8"
              placeholder="Write a concise professional summary..."
            />
          </section>
        )}

        {/* SKILLS */}

        {activeSection ===
          "skills" && (
          <section className="edit-resume-section">
            <h2>
              Skills
            </h2>

            <p className="edit-resume-section-description">
              Select your target role
              first. DevFolio-AI will
              suggest relevant skills
              for that career path.
              You can also add your
              own skills.
            </p>

            <div className="target-role-section">
              <label htmlFor="targetRole">
                Target Role
              </label>

              <select
                id="targetRole"
                value={
                  formData.targetRole
                }
                onChange={(e) => {
                  setFormData(
                    (prev) => ({
                      ...prev,
                      targetRole:
                        e.target.value,
                    })
                  );
                }}
              >
                <option value="">
                  Select your target role
                </option>

                <option value="IT & Software">
                  IT & Software
                </option>

                <option value="Data & Analytics">
                  Data & Analytics
                </option>

                <option value="ECE / Core Engineering">
                  ECE / Core Engineering
                </option>

                <option value="Sales / BDA / BDE">
                  Sales / BDA / BDE
                </option>

                <option value="BPO / Customer Support">
                  BPO / Customer Support
                </option>

                <option value="HR / Recruitment">
                  HR / Recruitment
                </option>

                <option value="Marketing">
                  Marketing
                </option>

                <option value="Finance / Accounting">
                  Finance / Accounting
                </option>

                <option value="Design">
                  Design
                </option>
              </select>
            </div>

            {!formData.targetRole && (
              <div className="skill-role-tip">
                💡 Select a target role
                to get personalized
                skill suggestions.
              </div>
            )}

            <SkillSelector
              type="technical"
              targetRole={
                formData.targetRole
              }
              selectedSkills={
                formData.skills
                  ?.technical || []
              }
              onChange={(skills) => {
                setFormData(
                  (prev) => ({
                    ...prev,

                    skills: {
                      ...prev.skills,

                      technical:
                        skills,
                    },
                  })
                );
              }}
            />

            <SkillSelector
              type="tools"
              targetRole={
                formData.targetRole
              }
              selectedSkills={
                formData.skills
                  ?.tools || []
              }
              onChange={(skills) => {
                setFormData(
                  (prev) => ({
                    ...prev,

                    skills: {
                      ...prev.skills,

                      tools:
                        skills,
                    },
                  })
                );
              }}
            />

            <SkillSelector
              type="core"
              targetRole={
                formData.targetRole
              }
              selectedSkills={
                formData.skills
                  ?.core || []
              }
              onChange={(skills) => {
                setFormData(
                  (prev) => ({
                    ...prev,

                    skills: {
                      ...prev.skills,

                      core:
                        skills,
                    },
                  })
                );
              }}
            />
          </section>
        )}

        {/* EXPERIENCE */}

        {activeSection ===
          "experience" && (
          <section className="edit-resume-section">
            <div className="edit-repeatable-header">
              <div>
                <h2>
                  Experience
                </h2>

                <p className="edit-resume-section-description">
                  Add internships,
                  jobs or relevant
                  professional
                  training.
                </p>
              </div>

              <button
                type="button"
                className="edit-add-button"
                onClick={
                  addExperience
                }
              >
                + Add Experience
              </button>
            </div>

            {formData.experience
              .length === 0 && (
              <div className="edit-empty-section">
                No experience added
                yet.
                <br />
                Add your internship
                or work experience.
              </div>
            )}

            {formData.experience.map(
              (
                item,
                index
              ) => (
                <div
                  className="edit-repeatable-card"
                  key={index}
                >
                  <div className="edit-repeatable-header">
                    <h3>
                      Experience{" "}
                      {index + 1}
                    </h3>

                    <button
                      type="button"
                      className="edit-remove-button"
                      onClick={() =>
                        removeExperience(
                          index
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>

                  <div className="edit-input-grid">
                    <input
                      value={
                        item.company ||
                        ""
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "company",
                          e.target
                            .value
                        )
                      }
                      placeholder="Company"
                    />

                    <input
                      value={
                        item.role ||
                        ""
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "role",
                          e.target
                            .value
                        )
                      }
                      placeholder="Job Title / Role"
                    />

                    <input
                      value={
                        item.location ||
                        ""
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "location",
                          e.target
                            .value
                        )
                      }
                      placeholder="Location"
                    />

                    <input
                      type="month"
                      value={
                        item.startDate ||
                        ""
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "startDate",
                          e.target
                            .value
                        )
                      }
                    />

                    <input
                      type="month"
                      value={
                        item.endDate ||
                        ""
                      }
                      disabled={
                        item.current
                      }
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "endDate",
                          e.target
                            .value
                        )
                      }
                    />
                  </div>

                  <label className="edit-checkbox-row">
                    <input
                      type="checkbox"
                      checked={Boolean(
                        item.current
                      )}
                      onChange={(e) =>
                        updateExperience(
                          index,
                          "current",
                          e.target
                            .checked
                        )
                      }
                    />

                    Currently working
                    here
                  </label>

                  <div className="edit-bullet-editor">
                    <h4>
                      Responsibilities &
                      Achievements
                    </h4>

                    {(
                      item.bullets ||
                      []
                    ).map(
                      (
                        bullet,
                        bulletIndex
                      ) => (
                        <div
                          className="edit-bullet-row"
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
                                e.target
                                  .value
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
                      className="edit-small-add-button"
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

        {/* PROJECTS */}

        {activeSection ===
          "projects" && (
          <section className="edit-resume-section">
            <div className="edit-repeatable-header">
              <div>
                <h2>
                  Projects
                </h2>

                <p className="edit-resume-section-description">
                  Show practical work
                  you have actually
                  completed.
                </p>
              </div>

              <button
                type="button"
                className="edit-add-button"
                onClick={
                  addProject
                }
              >
                + Add Project
              </button>
            </div>

            {formData.projects.map(
              (
                project,
                index
              ) => (
                <div
                  className="edit-repeatable-card"
                  key={index}
                >
                  <div className="edit-repeatable-header">
                    <h3>
                      Project{" "}
                      {index + 1}
                    </h3>

                    {formData.projects
                      .length >
                      1 && (
                      <button
                        type="button"
                        className="edit-remove-button"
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
                      project.name ||
                      ""
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "name",
                        e.target
                          .value
                      )
                    }
                    placeholder="Project Name"
                  />

                  <input
                    value={
                      project.technologies ||
                      ""
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "technologies",
                        e.target
                          .value
                      )
                    }
                    placeholder="Technologies Used"
                  />

                  <textarea
                    value={
                      project.description ||
                      ""
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "description",
                        e.target
                          .value
                      )
                    }
                    rows="4"
                    placeholder="Short project description"
                  />

                  <input
                    value={
                      project.link ||
                      ""
                    }
                    onChange={(e) =>
                      updateProject(
                        index,
                        "link",
                        e.target
                          .value
                      )
                    }
                    placeholder="Project URL (optional)"
                  />

                  <div className="edit-bullet-editor">
                    <h4>
                      Project Highlights
                    </h4>

                    {(
                      project.bullets ||
                      []
                    ).map(
                      (
                        bullet,
                        bulletIndex
                      ) => (
                        <div
                          className="edit-bullet-row"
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
                                e.target
                                  .value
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
                      className="edit-small-add-button"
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

        {/* EDUCATION */}

        {activeSection ===
          "education" && (
          <section className="edit-resume-section">
            <div className="edit-repeatable-header">
              <div>
                <h2>
                  Education
                </h2>

                <p className="edit-resume-section-description">
                  Add your academic
                  qualifications.
                </p>
              </div>

              <button
                type="button"
                className="edit-add-button"
                onClick={
                  addEducation
                }
              >
                + Add Education
              </button>
            </div>

            {formData.education.map(
              (
                item,
                index
              ) => (
                <div
                  className="edit-repeatable-card"
                  key={index}
                >
                  <div className="edit-repeatable-header">
                    <h3>
                      Education{" "}
                      {index + 1}
                    </h3>

                    {formData
                      .education
                      .length >
                      1 && (
                      <button
                        type="button"
                        className="edit-remove-button"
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

                  <div className="edit-input-grid">
                    <input
                      value={
                        item.degree ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "degree",
                          e.target
                            .value
                        )
                      }
                      placeholder="Degree"
                    />

                    <input
                      value={
                        item.institution ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "institution",
                          e.target
                            .value
                        )
                      }
                      placeholder="College / University"
                    />

                    <input
                      value={
                        item.branch ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "branch",
                          e.target
                            .value
                        )
                      }
                      placeholder="Branch / Specialization"
                    />

                    <input
                      value={
                        item.location ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "location",
                          e.target
                            .value
                        )
                      }
                      placeholder="Location"
                    />

                    <input
                      type="month"
                      value={
                        item.startDate ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "startDate",
                          e.target
                            .value
                        )
                      }
                    />

                    <input
                      type="month"
                      value={
                        item.endDate ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "endDate",
                          e.target
                            .value
                        )
                      }
                    />

                    <input
                      value={
                        item.cgpa ||
                        ""
                      }
                      onChange={(e) =>
                        updateEducation(
                          index,
                          "cgpa",
                          e.target
                            .value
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

        {/* CERTIFICATIONS */}

        {activeSection ===
          "certifications" && (
          <section className="edit-resume-section">
            <div className="edit-repeatable-header">
              <div>
                <h2>
                  Certifications
                </h2>

                <p className="edit-resume-section-description">
                  Add relevant
                  certifications and
                  credentials.
                </p>
              </div>

              <button
                type="button"
                className="edit-add-button"
                onClick={
                  addCertification
                }
              >
                + Add Certification
              </button>
            </div>

            {formData
              .certifications
              .length === 0 && (
              <div className="edit-empty-section">
                No certifications
                added yet.
              </div>
            )}

            {formData.certifications.map(
              (
                item,
                index
              ) => (
                <div
                  className="edit-repeatable-card"
                  key={index}
                >
                  <div className="edit-repeatable-header">
                    <h3>
                      Certification{" "}
                      {index + 1}
                    </h3>

                    <button
                      type="button"
                      className="edit-remove-button"
                      onClick={() =>
                        removeCertification(
                          index
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>

                  <div className="edit-input-grid">
                    <input
                      value={
                        item.name ||
                        ""
                      }
                      onChange={(e) =>
                        updateCertification(
                          index,
                          "name",
                          e.target
                            .value
                        )
                      }
                      placeholder="Certification Name"
                    />

                    <input
                      value={
                        item.issuer ||
                        ""
                      }
                      onChange={(e) =>
                        updateCertification(
                          index,
                          "issuer",
                          e.target
                            .value
                        )
                      }
                      placeholder="Issuing Organization"
                    />

                    <input
                      value={
                        item.year ||
                        ""
                      }
                      onChange={(e) =>
                        updateCertification(
                          index,
                          "year",
                          e.target
                            .value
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

        {/* ACHIEVEMENTS */}

        {activeSection ===
          "achievements" && (
          <section className="edit-resume-section">
            <div className="edit-repeatable-header">
              <div>
                <h2>
                  Achievements
                </h2>

                <p className="edit-resume-section-description">
                  Add awards,
                  leadership activities
                  or other genuine
                  achievements.
                </p>
              </div>

              <button
                type="button"
                className="edit-add-button"
                onClick={
                  addAchievement
                }
              >
                + Add Achievement
              </button>
            </div>

            {(formData.achievements ||
              []).map(
              (
                achievement,
                index
              ) => (
                <div
                  className="edit-bullet-row"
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
                        e.target
                          .value
                      )
                    }
                    placeholder="Describe an award, achievement or leadership activity"
                  />

                  {formData
                    .achievements
                    .length >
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

        {/* THEME */}

        {activeSection ===
          "theme" && (
          <section className="edit-resume-section">
            <h2>
              Resume Theme
            </h2>

            <p className="edit-resume-section-description">
              Choose the visual style
              for your resume. Your
              content remains structured
              regardless of the theme.
            </p>

            <div className="edit-theme-grid">
              {[
                { value: "professional", title: "Professional", description: "Clean, structured and recruiter-friendly." },
                { value: "classic-professional", title: "Classic Professional", description: "Traditional, polished resume layout." },
                { value: "bold-corporate", title: "Bold Corporate", description: "Strong headings and corporate styling." },
                { value: "modern-timeline", title: "Modern Timeline", description: "Contemporary timeline-inspired design." },
                { value: "creative-two-column", title: "Creative Two-Column", description: "Two-column layout for visual impact." },
                { value: "elegant-minimal", title: "Elegant Minimal", description: "Refined typography and spacious layout." },
                { value: "photo-resume", title: "Photo Resume", description: "Profile-photo resume design." },
                { value: "ats-classic", title: "ATS Classic", description: "Simple, ATS-focused single-column layout." },
                { value: "executive-two-column", title: "Executive Two-Column", description: "Premium executive-style two-column layout." },
              ].map(
                (item) => (
                  <button
                    type="button"
                    key={
                      item.value
                    }
                    className={`edit-theme-card ${
                      formData.theme ===
                      item.value
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      handleThemeChange(
                        item.value
                      )
                    }
                  >
                    <div>
                      <h3>
                        {
                          item.title
                        }
                      </h3>

                      <p>
                        {
                          item.description
                        }
                      </p>
                    </div>

                    {formData.theme ===
                      item.value && (
                      <span className="theme-selected-badge">
                        ✓ Selected
                      </span>
                    )}
                  </button>
                )
              )}
            </div>

            <div className="edit-theme-note"><strong>ATS note:</strong>{" "}ATS Classic and Professional prioritize straightforward layouts. Two-column and photo designs are more visual and may be less suitable for some ATS systems.</div>
          </section>
        )}

        {/* SAVE BAR */}

        <div className="edit-save-section">
          <div>
            <strong>
              Ready to update?
            </strong>

            <span className="edit-save-theme">
              Selected theme:{" "}
              <b>
                {formData.theme}
              </b>
            </span>
          </div>

          <button
            type="button"
            className="edit-save-button"
            onClick={
              handleSubmit
            }
            disabled={saving}
          >
            {saving
              ? "Updating Resume..."
              : "Save Changes & View Resume"}
          </button>
        </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default EditResume;
