import { useState } from "react";
import "./ExperienceEditor.css";

function ExperienceEditor({ portfolio, setPortfolio }) {

  const [experience, setExperience] = useState({
    company: "",
    jobTitle: "",
    location: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  const handleChange = (e) => {
    setExperience({
      ...experience,
      [e.target.name]: e.target.value,
    });
  };

  const addExperience = () => {

    if (
      !experience.company.trim() ||
      !experience.jobTitle.trim()
    )
      return;

    setPortfolio({
      ...portfolio,
      experiences: [
        ...portfolio.experiences,
        experience,
      ],
    });

    setExperience({
      company: "",
      jobTitle: "",
      location: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  };

  const deleteExperience = (index) => {

    const updated = [...portfolio.experiences];

    updated.splice(index,1);

    setPortfolio({
      ...portfolio,
      experiences: updated,
    });

  };

  return (

    <div className="experience-editor">

      <h1>💼 Experience</h1>

      <input
        name="jobTitle"
        placeholder="Job Title"
        value={experience.jobTitle}
        onChange={handleChange}
      />

      <input
        name="company"
        placeholder="Company Name"
        value={experience.company}
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Location"
        value={experience.location}
        onChange={handleChange}
      />

      <input
        type="month"
        name="startDate"
        value={experience.startDate}
        onChange={handleChange}
      />

      <input
        type="month"
        name="endDate"
        value={experience.endDate}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Describe your work..."
        value={experience.description}
        onChange={handleChange}
      />

      <button onClick={addExperience}>
        Add Experience
      </button>

      <div className="experience-list">

        {portfolio.experiences.length===0 ? (

          <p className="empty-exp">

            No experience added yet.

          </p>

        ) : (

          portfolio.experiences.map((item,index)=>(

            <div
              className="experience-card"
              key={index}
            >

              <h3>{item.jobTitle}</h3>

              <h4>{item.company}</h4>

              <p>

                {item.startDate} - {item.endDate || "Present"}

              </p>

              <p>{item.location}</p>

              <p>{item.description}</p>

              <button
                className="delete-btn"
                onClick={()=>deleteExperience(index)}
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

export default ExperienceEditor;