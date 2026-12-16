
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaAws,
  FaAngular,
  FaVuejs,
  FaLinux,
} from "react-icons/fa";
import { FiCode, FiMonitor, FiServer, FiDatabase, FiTool, FiPlus, FiX, FiCheckCircle, FiSearch, FiEdit2, FiSliders, FiCheck } from "react-icons/fi";

import "./SkillsEditor.css";

const categories = [
  {
    key: "languages",
    title: "Programming Languages",
    description: "Languages you use to write code.",
    icon: FiCode,
  },
  {
    key: "frontend",
    title: "Frontend Development",
    description: "Build modern user interfaces.",
    icon: FiMonitor,
  },
  {
    key: "backend",
    title: "Backend Development",
    description: "Server-side frameworks and APIs.",
    icon: FiServer,
  },
  {
    key: "database",
    title: "Databases",
    description: "Data storage and management.",
    icon: FiDatabase,
  },
  {
    key: "tools",
    title: "Tools & Technologies",
    description: "Development tools and platforms.",
    icon: FiTool,
  },
];

const skillLibrary = {
  languages: [
    "JavaScript", "TypeScript", "Python", "Java",
    "C", "C++", "C#", "Go", "Rust", "PHP",
    "Ruby", "Kotlin", "Swift", "Dart", "SQL",
    "R", "MATLAB",
  ],
  frontend: [
    "HTML", "CSS", "React.js", "Next.js",
    "Angular", "Vue.js", "Tailwind CSS",
    "Bootstrap", "Redux", "Vite", "Sass",
    "Framer Motion", "Material UI", "jQuery",
    "React Native", "Flutter", "AOS",
  ],
  backend: [
    "Node.js", "Express.js", "Django", "Flask",
    "FastAPI", "Spring Boot", "ASP.NET",
    "NestJS", "REST API", "GraphQL",
    "JWT", "Socket.IO", "Laravel",
  ],
  database: [
    "MongoDB", "MySQL", "PostgreSQL",
    "SQLite", "Redis", "Firebase",
    "Oracle", "Microsoft SQL Server",
    "Supabase", "Mongoose", "DynamoDB",
  ],
  tools: [
    "Git", "GitHub", "VS Code", "Postman",
    "Docker", "Kubernetes", "AWS", "Azure",
    "Google Cloud", "Linux", "Figma",
    "Vercel", "Netlify", "Jenkins",
    "GitLab", "npm", "Groq SDK",
    "Microsoft Excel", "Power BI",
    "Jira", "Selenium",
  ],
};

const aliases = {
  react: "React.js",
  reactjs: "React.js",
  "react js": "React.js",
  node: "Node.js",
  nodejs: "Node.js",
  "node js": "Node.js",
  express: "Express.js",
  expressjs: "Express.js",
  "express js": "Express.js",
  nextjs: "Next.js",
  "next js": "Next.js",
  vuejs: "Vue.js",
  vue: "Vue.js",
  js: "JavaScript",
  ts: "TypeScript",
  html5: "HTML",
  css3: "CSS",
  mongo: "MongoDB",
  "mongo db": "MongoDB",
  tailwind: "Tailwind CSS",
  tailwindcss: "Tailwind CSS",
  vscode: "VS Code",
  "visual studio code": "VS Code",
  rest: "REST API",
  "rest apis": "REST API",
  postgres: "PostgreSQL",
  github: "GitHub",
};

const skillIcons = {
  "React.js": FaReact,
  "Node.js": FaNodeJs,
  Python: FaPython,
  Java: FaJava,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  JavaScript: FaJs,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Docker: FaDocker,
  AWS: FaAws,
  Angular: FaAngular,
  "Vue.js": FaVuejs,
  Linux: FaLinux,
  MongoDB: FiDatabase,
  MySQL: FiDatabase,
  PostgreSQL: FiDatabase,
};

const allSkills = Object.entries(skillLibrary).flatMap(
  ([category, names]) =>
    names.map((name) => ({ name, category }))
);

const normalize = (value) =>
  String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();

function formatSkill(value) {
  const cleaned = String(value || "")
    .trim()
    .replace(/\s+/g, " ");

  const key = normalize(cleaned);

  if (Object.prototype.hasOwnProperty.call(aliases, key)) return aliases[key];

  const match = allSkills.find(
    (skill) => normalize(skill.name) === key
  );

  return match ? match.name : cleaned;
}

function detectCategory(skill) {
  return (
    allSkills.find(
      (item) => normalize(item.name) === normalize(skill)
    )?.category || "tools"
  );
}

function parseSkills(value) {
  return value
    .split(/[,;\n]+/)
    .map(formatSkill)
    .filter(Boolean);
}

function SkillsEditor({ portfolio, setPortfolio }) {
  const reduced = useReducedMotion();
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("auto");
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [editCategory, setEditCategory] = useState("");

  const skills = portfolio.skills || {};

  const getSkills = (key) =>
    Array.isArray(skills[key]) ? skills[key] : [];

  const existingSkills = categories.flatMap(
    ({ key }) => getSkills(key)
  );

  const totalSkills = existingSkills.length;

  const activeCategories = categories.filter(
    ({ key }) => getSkills(key).length > 0
  ).length;

  const existingNames = new Set(
    existingSkills.map((skill) =>
      normalize(formatSkill(skill))
    )
  );

  const searchTerm = normalize(
    input.split(/[,;\n]+/).pop()
  );

  const suggestions = allSkills
    .filter((item) => {
      const matchesCategory =
        category === "auto" || item.category === category;

      const matchesSearch =
        !searchTerm ||
        normalize(item.name).includes(searchTerm) ||
        normalize(item.name) ===
          normalize(formatSkill(searchTerm));

      return (
        matchesCategory &&
        matchesSearch &&
        !existingNames.has(normalize(item.name))
      );
    })
    .slice(0, 10);

  const addSkills = (value = input) => {
    const parsed = parseSkills(value);

    if (!parsed.length) {
      setMessage("Please enter at least one skill.");
      return;
    }

    const seen = new Set(existingNames);
    const additions = [];
    let duplicates = 0;

    parsed.forEach((name) => {
      const key = normalize(name);

      if (seen.has(key)) {
        duplicates++;
        return;
      }

      seen.add(key);

      additions.push({
        name,
        category:
          category === "auto"
            ? detectCategory(name)
            : category,
      });
    });

    if (!additions.length) {
      setMessage("These skills are already in your portfolio.");
      return;
    }

    setPortfolio((prev) => {
      const nextSkills = { ...(prev.skills || {}) };

      const latestNames = new Set(
        categories.flatMap(({ key }) =>
          (Array.isArray(nextSkills[key])
            ? nextSkills[key]
            : []
          ).map((name) => normalize(formatSkill(name)))
        )
      );

      additions.forEach(({ name, category: cat }) => {
        if (latestNames.has(normalize(name))) return;

        latestNames.add(normalize(name));

        nextSkills[cat] = [
          ...(Array.isArray(nextSkills[cat])
            ? nextSkills[cat]
            : []),
          name,
        ];
      });

      return { ...prev, skills: nextSkills };
    });

    setInput("");

    setMessage(
      `${additions.length} skill${
        additions.length === 1 ? "" : "s"
      } added successfully.${
        duplicates ? ` ${duplicates} duplicate(s) skipped.` : ""
      }`
    );
  };

  const selectSuggestion = (name) => {
    const parts = input.split(/[,;\n]+/);

    parts[parts.length - 1] = name;

    addSkills(parts.join(","));
  };

  const removeSkill = (cat, index) => {
    setPortfolio((prev) => ({
      ...prev,
      skills: {
        ...(prev.skills || {}),
        [cat]: (prev.skills?.[cat] || []).filter(
          (_, i) => i !== index
        ),
      },
    }));

    setEditing(null);
    setMessage("Skill removed.");
  };

  const startEditing = (cat, index, skill) => {
    setEditing({ cat, index, original: skill });
    setEditValue(skill);
    setEditCategory(cat);
    setMessage("");
  };

  const saveEdit = () => {
    if (!editing) return;

    const name = formatSkill(editValue);

    if (!name) {
      setMessage("Skill name cannot be empty.");
      return;
    }

    const duplicate = categories.some(({ key }) =>
      getSkills(key).some(
        (skill, index) =>
          !(key === editing.cat && index === editing.index) &&
          normalize(formatSkill(skill)) === normalize(name)
      )
    );

    if (duplicate) {
      setMessage("This skill already exists.");
      return;
    }

    const { cat, index, original } = editing;

    setPortfolio((prev) => {
      const nextSkills = { ...(prev.skills || {}) };
      const source = [...(nextSkills[cat] || [])];

      if (source[index] !== original) return prev;

      if (cat === editCategory) {
        source[index] = name;
        nextSkills[cat] = source;
      } else {
        source.splice(index, 1);
        nextSkills[cat] = source;
        nextSkills[editCategory] = [
          ...(nextSkills[editCategory] || []),
          name,
        ];
      }

      return { ...prev, skills: nextSkills };
    });

    setEditing(null);
    setMessage("Skill updated successfully.");
  };

  return (
    <motion.div
      className="skills-editor"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.35 }}
    >
      {/* Header */}

      <div className="skills-editor-header">
        <div className="skills-header-icon">
          <FiCode />
        </div>

        <div>


          <h1>Technical Skills</h1>

          <p>
            Showcase your expertise, technologies
            and professional capabilities.
          </p>
        </div>
      </div>

      {/* Overview */}

      <div className="skills-overview">
        <div className="skills-overview-card">
          <FiCode />
          <span>Total Skills</span>
          <strong>{totalSkills}</strong>
        </div>

        <div className="skills-overview-card">
          <FiMonitor />
          <span>Active Categories</span>
          <strong>{activeCategories} / 5</strong>
        </div>

        <div className="skills-overview-card">
          <FiSliders />
          <span>Categorization</span>
          <strong className="skills-mode-text">
            {category === "auto" ? "Automatic" : "Manual"}
          </strong>
        </div>
      </div>

      {/* Add Skills */}

      <div className="skills-editor-card">
        <div className="skills-card-heading">
          <div>
            <h2>Add Your Skills</h2>
            <p>
              Add individual skills or multiple technologies
              at once.
            </p>
          </div>

          <span className="skills-smart-badge">
            <FiSliders /> Skill manager
          </span>
        </div>

        <div className="skills-form">
          <div className="skills-field">
            <label htmlFor="skill-category">
              Skill Category
            </label>

            <select
              id="skill-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setMessage("");
              }}
            >
              <option value="auto">
                Automatic Categorization (Recommended)
              </option>

              {categories.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="skills-field">
            <label htmlFor="skill-name">
              Enter Skills
            </label>

            <div className="skills-input-row">
              <div className="skills-search-wrapper">
                <FiSearch />

                <input
                  id="skill-name"
                  type="text"
                  value={input}
                  placeholder="React.js, Node.js, Python..."
                  onChange={(e) => {
                    setInput(e.target.value);
                    setMessage("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkills();
                    }
                  }}
                />
              </div>

              <button
                type="button"
                className="skills-add-btn"
                onClick={() => addSkills()}
              >
                <FiPlus /> Add Skills
              </button>
            </div>
          </div>
        </div>

        <p className="skills-helper">
          <FiCheckCircle />
          Separate multiple skills with commas.
          Unknown skills go into Tools in automatic mode.
        </p>

        {/* Suggestions */}

        <div className="skills-suggestions">
          <div className="skills-suggestion-heading">
            <FiSliders />
            <span>
              {input ? "Matching Skills" : "Suggested Skills"}
            </span>
          </div>

          <div className="skills-suggestion-list">
            {suggestions.length ? (
              suggestions.map(({ name, category: cat }) => {
                const Icon =
                  skillIcons[name] ||
                  categories.find((item) => item.key === cat)
                    ?.icon ||
                  FiCode;

                return (
                  <motion.button
                    type="button"
                    key={name}
                    className="skills-suggestion-btn"
                    whileHover={reduced ? undefined : { y: -2 }}
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    onClick={() => selectSuggestion(name)}
                  >
                    <Icon />
                    {name}
                    <FiPlus className="suggestion-plus" />
                  </motion.button>
                );
              })
            ) : (
              <span className="empty-skill">
                No matching suggestions. You can add a custom skill.
              </span>
            )}
          </div>
        </div>

        <AnimatePresence>
          {message && (
            <motion.p
              className="skills-message"
              role="status"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Category List */}

      <div className="skills-list-header">
        <div>
          <h2>Your Skill Collection</h2>
          <p>
            Manage and organize your technical expertise.
          </p>
        </div>

        <span className="skills-total-badge">
          {totalSkills} Skills
        </span>
      </div>

      <div className="skills-category-grid">
        {categories.map((item, cardIndex) => {
          const Icon = item.icon;
          const categorySkills = getSkills(item.key);

          return (
            <motion.div
              key={item.key}
              className="skill-category"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduced ? 0 : cardIndex * 0.04 }}
            >
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  <Icon />
                </div>

                <div className="skill-category-heading">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="skill-category-count">
                  {categorySkills.length}
                </span>
              </div>

              <div className="skill-tags">
                {!categorySkills.length && (
                  <div className="skills-empty-state">
                    <Icon />
                    <p>No skills added yet.</p>

                    <button
                      type="button"
                      onClick={() => {
                        setCategory(item.key);
                        document
                          .getElementById("skill-name")
                          ?.focus();
                      }}
                    >
                      <FiPlus /> Add a skill
                    </button>
                  </div>
                )}

                <AnimatePresence>
                  {categorySkills.map((skill, index) => {
                    const SkillIcon =
                      skillIcons[formatSkill(skill)] || Icon;

                    return (
                      <motion.div
                        layout={!reduced}
                        key={`${item.key}-${skill}-${index}`}
                        className="skill-tag"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                      >
                        <SkillIcon className="skill-tech-icon" />

                        <span className="skill-tag-name">
                          {skill}
                        </span>

                        <button
                          type="button"
                          className="skill-edit-btn"
                          aria-label={`Edit ${skill}`}
                          title={`Edit ${skill}`}
                          onClick={() =>
                            startEditing(item.key, index, skill)
                          }
                        >
                          <FiEdit2 />
                        </button>

                        <button
                          type="button"
                          className="skill-remove-btn"
                          aria-label={`Remove ${skill}`}
                          title={`Remove ${skill}`}
                          onClick={() =>
                            removeSkill(item.key, index)
                          }
                        >
                          <FiX />
                        </button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Edit Skill */}

      <AnimatePresence>
        {editing && (
          <motion.div
            className="skills-edit-overlay"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEditing(null)}
          >
            <motion.div
              className="skills-edit-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-skill-title"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === "Escape") setEditing(null);
              }}
            >
              <div className="skills-modal-header">
                <h2 id="edit-skill-title">Edit Skill</h2>

                <button
                  type="button"
                  aria-label="Close edit dialog"
                  onClick={() => setEditing(null)}
                >
                  <FiX />
                </button>
              </div>

              <div className="skills-field">
                <label htmlFor="edit-skill-name">
                  Skill Name
                </label>

                <input
                  id="edit-skill-name"
                  autoFocus
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      saveEdit();
                    }
                  }}
                />
              </div>

              <div className="skills-field">
                <label htmlFor="edit-skill-category">
                  Category
                </label>

                <select
                  id="edit-skill-category"
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                >
                  {categories.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              {message && (
                <p className="skills-message" role="status">
                  {message}
                </p>
              )}

              <div className="skills-modal-actions">
                <button
                  type="button"
                  className="skills-cancel-btn"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="skills-add-btn"
                  onClick={saveEdit}
                >
                  <FiCheck /> Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default SkillsEditor;

