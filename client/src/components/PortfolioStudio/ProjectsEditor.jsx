import { useState } from "react";
import "./ProjectsEditor.css";

function ProjectsEditor({ portfolio, setPortfolio }) {

  const [project, setProject] = useState({
    title: "",
    tech: "",
    github: "",
    live: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const addProject = () => {

    if (
      !project.title.trim() ||
      !project.tech.trim()
    ) {
      alert("Please enter Project Name and Tech Stack");
      return;
    }

    setPortfolio({
      ...portfolio,
      projects: [
        ...portfolio.projects,
        project,
      ],
    });

    setProject({
      title: "",
      tech: "",
      github: "",
      live: "",
      image: "",
      description: "",
    });

  };

  const deleteProject = (index) => {

    const updatedProjects = [...portfolio.projects];

    updatedProjects.splice(index, 1);

    setPortfolio({
      ...portfolio,
      projects: updatedProjects,
    });

  };

  return (

    <div className="projects-editor">

      <h1>🚀 Projects</h1>

      <input
        type="text"
        name="title"
        placeholder="Project Name"
        value={project.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="tech"
        placeholder="Tech Stack (React • Node • MongoDB)"
        value={project.tech}
        onChange={handleChange}
      />

      <input
        type="text"
        name="github"
        placeholder="GitHub Repository URL"
        value={project.github}
        onChange={handleChange}
      />

      <input
        type="text"
        name="live"
        placeholder="Live Demo URL"
        value={project.live}
        onChange={handleChange}
      />

      <input
        type="text"
        name="image"
        placeholder="Project Image URL (Optional)"
        value={project.image}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Project Description"
        value={project.description}
        onChange={handleChange}
      />

      <button onClick={addProject}>
        + Add Project
      </button>

      <div className="project-list">

        {portfolio.projects.length === 0 ? (

          <p className="empty-project">
            No projects added yet.
          </p>

        ) : (

          portfolio.projects.map((item, index) => (

            <div
              className="project-card"
              key={index}
            >

              <h3>{item.title}</h3>

              <p>
                <strong>🛠 Tech Stack:</strong>
                <br />
                {item.tech}
              </p>

              <p>
                <strong>📝 Description:</strong>
                <br />
                {item.description}
              </p>

              {item.github && (
                <p>
                  <strong>🐙 GitHub:</strong>
                  <br />
                  {item.github}
                </p>
              )}

              {item.live && (
                <p>
                  <strong>🌐 Live Demo:</strong>
                  <br />
                  {item.live}
                </p>
              )}

              <button
                className="delete-btn"
                onClick={() => deleteProject(index)}
              >
                Delete Project
              </button>

            </div>

          ))

        )}

      </div>

    </div>

  );

}

export default ProjectsEditor;