import { useState } from "react";
import "./EducationEditor.css";

function EducationEditor({ portfolio, setPortfolio }) {
  const [education, setEducation] = useState({
    degree: "",
    college: "",
    location: "",
    startYear: "",
    endYear: "",
    cgpa: "",
  });

  const handleChange = (e) => {
    setEducation({
      ...education,
      [e.target.name]: e.target.value,
    });
  };

  const addEducation = () => {
    if (!education.degree.trim()) return;

    setPortfolio({
      ...portfolio,
      education: [...portfolio.education, education],
    });

    setEducation({
      degree: "",
      college: "",
      location: "",
      startYear: "",
      endYear: "",
      cgpa: "",
    });
  };

  const deleteEducation = (index) => {
    const updated = [...portfolio.education];
    updated.splice(index, 1);

    setPortfolio({
      ...portfolio,
      education: updated,
    });
  };

  return (
    <div className="education-editor">

      <h1>🎓 Education</h1>

      <input
        type="text"
        name="degree"
        placeholder="Degree"
        value={education.degree}
        onChange={handleChange}
      />

      <input
        type="text"
        name="college"
        placeholder="College / University"
        value={education.college}
        onChange={handleChange}
      />

      <input
        type="text"
        name="location"
        placeholder="Location"
        value={education.location}
        onChange={handleChange}
      />

      <div className="education-row">

        <input
          type="text"
          name="startYear"
          placeholder="Start Year"
          value={education.startYear}
          onChange={handleChange}
        />

        <input
          type="text"
          name="endYear"
          placeholder="End Year"
          value={education.endYear}
          onChange={handleChange}
        />

      </div>

      <input
        type="text"
        name="cgpa"
        placeholder="CGPA"
        value={education.cgpa}
        onChange={handleChange}
      />

      <button onClick={addEducation}>
        Add Education
      </button>

      <div className="education-list">

        {portfolio.education.length === 0 ? (
          <p className="empty-education">
            No education added yet.
          </p>
        ) : (
          portfolio.education.map((item, index) => (
            <div className="education-card" key={index}>

              <h3>{item.degree}</h3>

              <p>{item.college}</p>

              <p>{item.location}</p>

              <p>
                {item.startYear} - {item.endYear}
              </p>

              <p>CGPA : {item.cgpa}</p>

              <button
                className="delete-btn"
                onClick={() => deleteEducation(index)}
              >
                Delete
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default EducationEditor;