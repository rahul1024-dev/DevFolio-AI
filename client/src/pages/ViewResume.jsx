import jsPDF from "jspdf";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ViewResume.css";

function ViewResume() {
  const { id } =useParams();
  const [resume, setResume] = useState(null);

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
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchResume();
  }, [id]);

  const downloadPDF = () => {
  const doc = new jsPDF();

  let y = 20;

  // Helper function
  const addSection = (title, content) => {
    if (!content) return;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(title, 15, y);

    y += 3;
    doc.line(15, y, 195, y);

    y += 7;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(content, 180);

    doc.text(lines, 15, y);

    y += lines.length * 6 + 8;

    // Prevent overflow
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  };

  // ================= HEADER =================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(resume.fullName.toUpperCase(), 105, y, { align: "center" });

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  const contact =
    `${resume.email} | ${resume.phone}` +
    (resume.location ? ` | ${resume.location}` : "");

  doc.text(contact, 105, y, { align: "center" });

  y += 6;

  if (resume.linkedin) {
    doc.text(resume.linkedin, 105, y, { align: "center" });
    y += 5;
  }

  if (resume.github) {
    doc.text(resume.github, 105, y, { align: "center" });
    y += 8;
  }

  // ================= SUMMARY =================

  addSection("PROFESSIONAL SUMMARY", resume.objective);

  // ================= EDUCATION =================

  addSection("EDUCATION", resume.education);

  // ================= SKILLS =================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("TECHNICAL SKILLS", 15, y);

  y += 3;
  doc.line(15, y, 195, y);

  y += 7;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);

  const skills = resume.skills.split(",");

  skills.forEach((skill) => {
    doc.text("• " + skill.trim(), 20, y);
    y += 6;
  });

  y += 5;

  if (y > 270) {
    doc.addPage();
    y = 20;
  }

  // ================= EXPERIENCE =================

  addSection("EXPERIENCE", resume.experience);

  // ================= PROJECTS =================

  addSection("PROJECTS", resume.projects);

  // ================= CERTIFICATIONS =================

  addSection("CERTIFICATIONS", resume.certifications);

  // ================= ACHIEVEMENTS =================

  addSection("ACHIEVEMENTS", resume.achievements);

  doc.save(`${resume.fullName}_ATS_Resume.pdf`);
};
    

  if (!resume) {
    return <h2 style={{ color: "white", textAlign: "center" }}>Loading...</h2>;
  }

  return (
    <div className="viewResume">
      <div className="resumeCard">

        <h1>{resume.fullName}</h1>

        <p>{resume.email}</p>

        <p>{resume.phone}</p>

        {resume.location && <p>{resume.location}</p>}

        {resume.linkedin && <p>{resume.linkedin}</p>}

        {resume.github && <p>{resume.github}</p>}

        <hr />

        <h2>Professional Summary</h2>
        <p>{resume.objective}</p>

        <h2>Education</h2>
        <p>{resume.education}</p>

        <h2>Technical Skills</h2>
        <p>{resume.skills}</p>

        <h2>Experience</h2>
        <p>{resume.experience}</p>

        <h2>Projects</h2>
        <p>{resume.projects}</p>

        {resume.certifications && (
          <>
            <h2>Certifications</h2>
            <p>{resume.certifications}</p>
          </>
        )}

        {resume.achievements && (
          <>
            <h2>Achievements</h2>
            <p>{resume.achievements}</p>
          </>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <button className="backBtn" onClick={downloadPDF}>
            📄 Download ATS PDF
          </button>

          <Link to={`/edit/${resume._id}`}>
            <button className="backBtn">
              ✏ Edit Resume
            </button>
          </Link>

          <Link to="/dashboard">
            <button className="backBtn">
              ⬅ Back
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ViewResume;