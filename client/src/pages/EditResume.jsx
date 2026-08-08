import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    objective: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    certifications: "",
    achievements: "",
  });

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/resume/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (data.success) {
          setResume(data.resume);
        } else {
          alert(data.message);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchResume();
  }, [id]);

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/resume/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(resume),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Resume Updated Successfully!");
        navigate(`/resume/${id}`);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Update Failed!");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Edit Resume</h1>

        <form onSubmit={handleSubmit}>

          <input type="text" name="fullName" value={resume.fullName} onChange={handleChange} placeholder="Full Name" />

          <input type="email" name="email" value={resume.email} onChange={handleChange} placeholder="Email" />

          <input type="text" name="phone" value={resume.phone} onChange={handleChange} placeholder="Phone" />

          <input type="text" name="location" value={resume.location} onChange={handleChange} placeholder="Location" />

          <input type="text" name="linkedin" value={resume.linkedin} onChange={handleChange} placeholder="LinkedIn URL" />

          <input type="text" name="github" value={resume.github} onChange={handleChange} placeholder="GitHub URL" />

          <textarea name="objective" value={resume.objective} onChange={handleChange} placeholder="Career Objective" />

          <input type="text" name="education" value={resume.education} onChange={handleChange} placeholder="Education" />

          <input type="text" name="skills" value={resume.skills} onChange={handleChange} placeholder="Skills" />

          <input type="text" name="experience" value={resume.experience} onChange={handleChange} placeholder="Experience" />

          <textarea name="projects" value={resume.projects} onChange={handleChange} placeholder="Projects" />

          <textarea name="certifications" value={resume.certifications} onChange={handleChange} placeholder="Certifications" />

          <textarea name="achievements" value={resume.achievements} onChange={handleChange} placeholder="Achievements" />

          <button type="submit">
            Update Resume
          </button>

        </form>
      </div>
    </div>
  );
}

export default EditResume;