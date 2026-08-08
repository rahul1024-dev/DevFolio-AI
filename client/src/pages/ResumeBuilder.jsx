import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./ResumeBuilder.css";

function ResumeBuilder() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    objective: "",
    skills: "",
    education: "",
    experience: "",
    projects: "",
    certifications: "",
    achievements: "",
  });

const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:5000/api/resume", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    // Save resume locally for preview
    localStorage.setItem("resumeData", JSON.stringify(formData));

    alert(data.message);

    navigate("/resume-preview");

  } catch (error) {
    console.error(error);
    alert("Server connection failed!");
  }
};

  return (
    <div className="resume-container">
      <div className="resume-card">

        <h1>🚀 AI Resume Builder</h1>
        <p>Create an ATS-friendly professional resume in minutes.</p>

        {/* PERSONAL INFORMATION */}

        <h3>👤 Personal Information</h3>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
        />

        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn Profile"
          value={formData.linkedin}
          onChange={handleChange}
        />

        <input
          type="text"
          name="github"
          placeholder="GitHub Profile"
          value={formData.github}
          onChange={handleChange}
        />

        {/* SUMMARY */}

        <h3>🧠 Professional Summary</h3>

        <textarea
          name="objective"
          placeholder="Write a short professional summary..."
          value={formData.objective}
          onChange={handleChange}
        />

        {/* SKILLS */}

        <h3>💻 Technical Skills</h3>

        <input
          type="text"
          name="skills"
          placeholder="React, Node.js, MongoDB, Express..."
          value={formData.skills}
          onChange={handleChange}
        />

        {/* EDUCATION */}

        <h3>🎓 Education</h3>

        <textarea
          name="education"
          placeholder="College, Degree, CGPA, Graduation Year..."
          value={formData.education}
          onChange={handleChange}
        />

        {/* EXPERIENCE */}

        <h3>💼 Experience</h3>

        <textarea
          name="experience"
          placeholder="Internships / Work Experience..."
          value={formData.experience}
          onChange={handleChange}
        />

        {/* PROJECTS */}

        <h3>🚀 Projects</h3>

        <textarea
          name="projects"
          placeholder="Describe your best projects..."
          value={formData.projects}
          onChange={handleChange}
        />

        {/* CERTIFICATIONS */}

        <h3>📜 Certifications</h3>

        <textarea
          name="certifications"
          placeholder="AWS, Google, Coursera..."
          value={formData.certifications}
          onChange={handleChange}
        />

        {/* ACHIEVEMENTS */}

        <h3>🏆 Achievements</h3>

        <textarea
          name="achievements"
          placeholder="Awards, Hackathons, NSS, etc..."
          value={formData.achievements}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          🚀 Generate ATS Resume
        </button>

      </div>
    </div>
  );
}

export default ResumeBuilder;