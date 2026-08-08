import { useState } from "react";
import "./SkillsEditor.css";

function SkillsEditor({ portfolio, setPortfolio }) {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("frontend");

  const categories = [
    {
      key: "languages",
      title: "Programming Languages",
    },
    {
      key: "frontend",
      title: "Frontend",
    },
    {
      key: "backend",
      title: "Backend",
    },
    {
      key: "database",
      title: "Database",
    },
    {
      key: "tools",
      title: "Tools",
    },
  ];

  const addSkill = () => {
    const skill = input.trim();

    if (!skill) return;

    if (portfolio.skills[category].includes(skill)) {
      setInput("");
      return;
    }

    setPortfolio({
      ...portfolio,
      skills: {
        ...portfolio.skills,
        [category]: [...portfolio.skills[category], skill],
      },
    });

    setInput("");
  };

  const removeSkill = (cat, index) => {
    const updated = [...portfolio.skills[cat]];
    updated.splice(index, 1);

    setPortfolio({
      ...portfolio,
      skills: {
        ...portfolio.skills,
        [cat]: updated,
      },
    });
  };

  return (
    <div className="skills-editor">

      <h1>⚡ Skills</h1>

      <label>Select Category</label>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((item) => (
          <option key={item.key} value={item.key}>
            {item.title}
          </option>
        ))}
      </select>

      <div className="skill-input">
        <input
          type="text"
          placeholder="Enter a skill..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addSkill();
            }
          }}
        />

        <button onClick={addSkill}>
          Add Skill
        </button>
      </div>

      {categories.map((item) => (
        <div key={item.key} className="skill-category">

          <h3>{item.title}</h3>

          <div className="skill-tags">

            {portfolio.skills[item.key].length === 0 ? (
              <p className="empty-skill">
                No skills added yet.
              </p>
            ) : (
              portfolio.skills[item.key].map((skill, index) => (
                <div
                  key={index}
                  className="skill-tag"
                >
                  {skill}

                  <span
                    onClick={() =>
                      removeSkill(item.key, index)
                    }
                  >
                    ✕
                  </span>
                </div>
              ))
            )}

          </div>

        </div>
      ))}

    </div>
  );
}

export default SkillsEditor;