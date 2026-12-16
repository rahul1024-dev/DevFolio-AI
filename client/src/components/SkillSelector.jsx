
import { useMemo, useState } from "react";
import skillData from "../data/skillData";
import "./SkillSelector.css";
function SkillSelector({ type, targetRole, selectedSkills = [], onChange }) {
  const [search, setSearch] = useState("");
  const [customSkill, setCustomSkill] = useState("");
  const titleMap = {
    technical: "Technical Skills",
    tools: "Tools & Technologies",
    core: "Core Skills",
  };
  const descriptionMap = {
    technical: "Select the technical skills you actually know or have experience with.",
    tools: "Select the tools, software, platforms and technologies you have used.",
    core: "Select professional and role-related skills that genuinely match your abilities.",
  };
  const title = titleMap[type] || "Skills";
  const description = descriptionMap[type] || "Choose the skills that match your experience.";
  const roleSkills = useMemo(() => {
    if (!targetRole || !skillData[targetRole]) return [];
    return skillData[targetRole][type] || [];
  }, [targetRole, type]);
  const filteredSkills = useMemo(() => {
    const query = search.trim().toLowerCase();
    return roleSkills.filter((skill) => skill.toLowerCase().includes(query));
  }, [roleSkills, search]);
  const isSelected = (skill) => selectedSkills.some(
    (item) => item.toLowerCase() === skill.toLowerCase()
  );
  const addSkill = (skill) => {
    const cleanSkill = skill.trim();
    if (!cleanSkill || isSelected(cleanSkill)) return;
    onChange([...selectedSkills, cleanSkill]);
  };
  const removeSkill = (skill) => {
    onChange(selectedSkills.filter(
      (item) => item.toLowerCase() !== skill.toLowerCase()
    ));
  };
  const addCustomSkill = () => {
    const cleanSkill = customSkill.trim();
    if (!cleanSkill) return;
    addSkill(cleanSkill);
    setCustomSkill("");
    setSearch("");
  };
  return (
    <div className="skill-selector">
      <div className="skill-selector-header">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span className="skill-count">
          {selectedSkills.length} selected
        </span>
      </div>
      <div className="skill-search-wrapper">
        <svg className="skill-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${title.toLowerCase()}...`}
          className="skill-search-input"
          disabled={!targetRole}
          aria-label={`Search ${title.toLowerCase()}`}
        />
      </div>
      {selectedSkills.length > 0 && (
        <div className="selected-skills-section">
          <div className="selected-skills-title">
            <span>Selected Skills</span>
            <span>{selectedSkills.length}</span>
          </div>
          <div className="selected-skill-tags">
            {selectedSkills.map((skill) => (
              <span className="selected-skill-tag" key={skill}>
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove ${skill}`}
                  title={`Remove ${skill}`}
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
          {!targetRole
            ? "Suggested Skills"
            : `Suggested ${title.toLowerCase()} for ${targetRole}`}
        </div>
        {!targetRole ? (
          <div className="skill-empty-message">
            Select a target role above to see personalized skill suggestions.
          </div>
        ) : filteredSkills.length > 0 ? (
          <div className="available-skill-tags">
            {filteredSkills.map((skill) => {
              const selected = isSelected(skill);
              return (
                <button
                  type="button"
                  key={skill}
                  className={`available-skill-tag ${selected ? "skill-selected" : ""}`}
                  onClick={() => selected ? removeSkill(skill) : addSkill(skill)}
                  aria-pressed={selected}
                >
                  <span>{selected ? "✓" : "+"}</span>
                  {skill}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="no-skills-found">
            No matching skills found.
          </div>
        )}
      </div>
      <div className="custom-skill-section">
        <div className="custom-skill-title">Can't find your skill?</div>
        <div className="custom-skill-row">
          <input
            type="text"
            value={customSkill}
            onChange={(e) => setCustomSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustomSkill();
              }
            }}
            placeholder="Enter your own skill"
            className="custom-skill-input"
            aria-label="Enter a custom skill"
          />
          <button
            type="button"
            onClick={addCustomSkill}
            className="custom-skill-button"
            disabled={!customSkill.trim()}
          >
            + Add Skill
          </button>
        </div>
      </div>
    </div>
  );
}
export default SkillSelector;
