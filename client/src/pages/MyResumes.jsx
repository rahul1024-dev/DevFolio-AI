import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import "./MyResumes.css";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
function MyResumes() {
  const navigate = useNavigate();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const getCurrentUserId = () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        return payload.id || payload.userId || payload._id || payload.sub || "guest";
      }
      const user = JSON.parse(localStorage.getItem("user") || "null");
      return user?._id || user?.id || user?.userId || "guest";
    } catch { return "guest"; }
  };
  const getSkills = (skills) => {
    if (typeof skills === "string") return skills.split(",").map((skill) => skill.trim()).filter(Boolean);
    if (!skills || typeof skills !== "object") return [];
    if (Array.isArray(skills)) return skills.filter(Boolean);
    return ["technical", "tools", "core"].flatMap((key) => Array.isArray(skills[key]) ? skills[key] : []).filter(Boolean);
  };
  const safeText = (value) => value == null ? "" : typeof value === "string" ? value.trim() : String(value);
  const normalizeResumesResponse = (data) => {
    if (Array.isArray(data)) return data;
    for (const item of [data?.resumes, data?.data, data?.data?.resumes, data?.data?.data, data?.result?.resumes]) {
      if (Array.isArray(item)) return item;
    }
    if (data?.resume) return [data.resume];
    if (data?.data?.resume) return [data.data.resume];
    return [];
  };
  const prepareResumeForPreview = (resume) => {
    try {
      const userId = getCurrentUserId();
      localStorage.setItem(`resumeData_${userId}`, JSON.stringify(resume));
      localStorage.setItem(`resumeTheme_${userId}`, resume.theme || "professional");
      return true;
    } catch {
      setNotice("Unable to open this resume. Please try again.");
      return false;
    }
  };
  const handleView = (resume) => {
    if (!resume?._id || !prepareResumeForPreview(resume)) return;
    navigate("/resume-preview", { state: { resumeId: resume._id, theme: resume.theme || "professional" } });
  };
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) { if (active) setError("Please log in to see your resumes."); return; }
        const response = await fetch(`${API_URL}/api/resume`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await response.json();
        if (!response.ok) throw new Error(data?.message || "Unable to load resumes.");
        if (active) setResumes(normalizeResumesResponse(data));
      } catch (err) { if (active) setError(err.message || "Unable to load resumes."); }
      finally { if (active) setLoading(false); }
    };
    load();
    return () => { active = false; };
  }, []);
  const handleDelete = async () => {
    if (!deleteTarget?._id) return;
    const id = deleteTarget._id;
    setDeletingId(id);
    setNotice("");
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Session expired. Please log in again.");
      const response = await fetch(`${API_URL}/api/resume/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${token}` } });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) throw new Error(data.message || "Failed to delete resume.");
      setResumes((items) => items.filter((resume) => resume._id !== id));
      const userId = getCurrentUserId();
      try {
        const cached = JSON.parse(localStorage.getItem(`resumeData_${userId}`) || "null");
        if (cached?._id === id) {
          localStorage.removeItem(`resumeData_${userId}`);
          localStorage.removeItem(`resumeTheme_${userId}`);
        }
      } catch { /* Ignore invalid cached data. */ }
      setDeleteTarget(null);
      setNotice("Resume deleted successfully.");
    } catch (err) { setNotice(err.message || "Unable to delete resume."); }
    finally { setDeletingId(null); }
  };
  const addWrappedText = (
    doc,
    text,
    x,
    y,
    maxWidth,
    lineHeight = 5
  ) => {
    const cleanText =
      safeText(text);

    if (!cleanText) {
      return y;
    }

    const lines =
      doc.splitTextToSize(
        cleanText,
        maxWidth
      );

    lines.forEach((line) => {
      if (y > 280) {
        doc.addPage();
        y = 18;
      }

      doc.text(
        line,
        x,
        y
      );

      y += lineHeight;
    });

    return y;
  };

  const addSectionHeading = (
    doc,
    title,
    y
  ) => {
    if (y > 270) {
      doc.addPage();
      y = 18;
    }

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(11);

    doc.text(
      title.toUpperCase(),
      18,
      y
    );

    doc.setLineWidth(0.3);

    doc.line(
      18,
      y + 2,
      192,
      y + 2
    );

    return y + 8;
  };

  const addBullet = (
    doc,
    text,
    y
  ) => {
    const cleanText =
      safeText(text);

    if (!cleanText) {
      return y;
    }

    if (y > 275) {
      doc.addPage();
      y = 18;
    }

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(9.5);

    doc.text(
      "•",
      20,
      y
    );

    const lines =
      doc.splitTextToSize(
        cleanText,
        168
      );

    lines.forEach((line) => {
      if (y > 280) {
        doc.addPage();
        y = 18;
      }

      doc.text(
        line,
        25,
        y
      );

      y += 4.7;
    });

    return y + 1;
  };

  // =====================================================
  // DOWNLOAD ATS PDF
  // =====================================================

  const handleDownloadPDF = async (
    resume
  ) => {
    try {
      setDownloadingId(
        resume._id
      );

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = 210;
      const left = 18;
      const right = 18;

      const contentWidth =
        pageWidth -
        left -
        right;

      let y = 18;

      // =================================================
      // HEADER
      // =================================================

      doc.setTextColor(
        17,
        24,
        39
      );

      doc.setFont(
        "helvetica",
        "bold"
      );

      doc.setFontSize(20);

      const fullName =
        safeText(
          resume.fullName
        ) ||
        "Untitled Resume";

      doc.text(
        fullName,
        left,
        y
      );

      y += 7;

      // TITLE
      if (resume.title) {
        doc.setFont(
          "helvetica",
          "bold"
        );

        doc.setFontSize(10.5);

        doc.text(
          safeText(
            resume.title
          ),
          left,
          y
        );

        y += 6;
      }

      // CONTACT
      const contactItems = [
        resume.email,
        resume.phone,
        resume.location,
      ]
        .map(safeText)
        .filter(Boolean);

      if (
        contactItems.length > 0
      ) {
        doc.setFont(
          "helvetica",
          "normal"
        );

        doc.setFontSize(9);

        y =
          addWrappedText(
            doc,
            contactItems.join(
              " | "
            ),
            left,
            y,
            contentWidth,
            4.5
          );
      }

      // LINKS
      const links = [
        resume.linkedin,
        resume.github,
        resume.portfolio,
      ]
        .map(safeText)
        .filter(Boolean);

      if (links.length > 0) {
        y += 1;

        doc.setFont(
          "helvetica",
          "normal"
        );

        doc.setFontSize(8.5);

        y =
          addWrappedText(
            doc,
            links.join(" | "),
            left,
            y,
            contentWidth,
            4.5
          );
      }

      y += 3;

      doc.setLineWidth(0.5);

      doc.line(
        left,
        y,
        pageWidth - right,
        y
      );

      y += 8;

      // =================================================
      // SUMMARY
      // =================================================

      const summary =
        safeText(
          resume.summary
        ) ||
        safeText(
          resume.objective
        );

      if (summary) {
        y =
          addSectionHeading(
            doc,
            "Professional Summary",
            y
          );

        doc.setFont(
          "helvetica",
          "normal"
        );

        doc.setFontSize(9.5);

        y =
          addWrappedText(
            doc,
            summary,
            left,
            y,
            contentWidth,
            4.8
          );

        y += 5;
      }

      // =================================================
      // SKILLS
      // =================================================

      const skills =
        getSkills(
          resume.skills
        );

      if (skills.length > 0) {
        y =
          addSectionHeading(
            doc,
            "Skills",
            y
          );

        doc.setFont(
          "helvetica",
          "normal"
        );

        doc.setFontSize(9.5);

        y =
          addWrappedText(
            doc,
            skills.join(", "),
            left,
            y,
            contentWidth,
            4.8
          );

        y += 5;
      }

      // =================================================
      // EXPERIENCE
      // =================================================

      if (
        Array.isArray(
          resume.experience
        ) &&
        resume.experience.length >
          0
      ) {
        y =
          addSectionHeading(
            doc,
            "Experience",
            y
          );

        resume.experience.forEach(
          (experience) => {
            const role =
              safeText(
                experience.role
              ) ||
              safeText(
                experience.position
              );

            const company =
              safeText(
                experience.company
              ) ||
              safeText(
                experience.organization
              );

            const location =
              safeText(
                experience.location
              );

            const startDate =
              safeText(
                experience.startDate
              );

            const endDate =
              experience.current
                ? "Present"
                : safeText(
                    experience.endDate
                  );

            const dates = [
              startDate,
              endDate,
            ]
              .filter(Boolean)
              .join(" - ");

            if (
              !role &&
              !company &&
              !dates
            ) {
              return;
            }

            if (y > 270) {
              doc.addPage();
              y = 18;
            }

            doc.setFont(
              "helvetica",
              "bold"
            );

            doc.setFontSize(10);

            if (role) {
              doc.text(
                role,
                left,
                y
              );
            }

            if (dates) {
              doc.setFont(
                "helvetica",
                "normal"
              );

              doc.setFontSize(8.8);

              doc.text(
                dates,
                pageWidth -
                  right,
                y,
                {
                  align:
                    "right",
                }
              );
            }

            y += 5;

            if (company) {
              doc.setFont(
                "helvetica",
                "bold"
              );

              doc.setFontSize(9.2);

              doc.text(
                company,
                left,
                y
              );

              y += 4.5;
            }

            if (location) {
              doc.setFont(
                "helvetica",
                "italic"
              );

              doc.setFontSize(8.5);

              doc.text(
                location,
                left,
                y
              );

              y += 4.5;
            }

            if (
              Array.isArray(
                experience.bullets
              )
            ) {
              experience.bullets.forEach(
                (bullet) => {
                  y =
                    addBullet(
                      doc,
                      bullet,
                      y
                    );
                }
              );
            }

            y += 4;
          }
        );
      }

      // =================================================
      // PROJECTS
      // =================================================

      if (
        Array.isArray(
          resume.projects
        ) &&
        resume.projects.length >
          0
      ) {
        y =
          addSectionHeading(
            doc,
            "Projects",
            y
          );

        resume.projects.forEach(
          (project) => {
            const name =
              safeText(
                project.name
              );

            const technologies =
              safeText(
                project.technologies
              );

            const description =
              safeText(
                project.description
              );

            if (
              !name &&
              !technologies &&
              !description &&
              !project.bullets?.length
            ) {
              return;
            }

            if (y > 270) {
              doc.addPage();
              y = 18;
            }

            if (name) {
              doc.setFont(
                "helvetica",
                "bold"
              );

              doc.setFontSize(10);

              doc.text(
                name,
                left,
                y
              );

              y += 5;
            }

            if (technologies) {
              doc.setFont(
                "helvetica",
                "italic"
              );

              doc.setFontSize(8.8);

              y =
                addWrappedText(
                  doc,
                  `Technologies: ${technologies}`,
                  left,
                  y,
                  contentWidth,
                  4.5
                );
            }

            if (description) {
              doc.setFont(
                "helvetica",
                "normal"
              );

              doc.setFontSize(9.2);

              y =
                addWrappedText(
                  doc,
                  description,
                  left,
                  y,
                  contentWidth,
                  4.7
                );
            }

            if (
              Array.isArray(
                project.bullets
              )
            ) {
              project.bullets.forEach(
                (bullet) => {
                  y =
                    addBullet(
                      doc,
                      bullet,
                      y
                    );
                }
              );
            }

            if (project.link) {
              doc.setFont(
                "helvetica",
                "normal"
              );

              doc.setFontSize(8.5);

              y =
                addWrappedText(
                  doc,
                  safeText(
                    project.link
                  ),
                  left,
                  y,
                  contentWidth,
                  4.3
                );
            }

            y += 4;
          }
        );
      }

      // =================================================
      // EDUCATION
      // =================================================

      if (
        Array.isArray(
          resume.education
        ) &&
        resume.education.length >
          0
      ) {
        y =
          addSectionHeading(
            doc,
            "Education",
            y
          );

        resume.education.forEach(
          (education) => {
            const degree =
              safeText(
                education.degree
              );

            const institution =
              safeText(
                education.institution
              );

            const branch =
              safeText(
                education.branch
              );

            const location =
              safeText(
                education.location
              );

            const startDate =
              safeText(
                education.startDate
              );

            const endDate =
              safeText(
                education.endDate
              );

            const dates = [
              startDate,
              endDate,
            ]
              .filter(Boolean)
              .join(" - ");

            if (y > 270) {
              doc.addPage();
              y = 18;
            }

            if (degree) {
              doc.setFont(
                "helvetica",
                "bold"
              );

              doc.setFontSize(10);

              doc.text(
                degree,
                left,
                y
              );

              if (dates) {
                doc.setFont(
                  "helvetica",
                  "normal"
                );

                doc.setFontSize(8.8);

                doc.text(
                  dates,
                  pageWidth -
                    right,
                  y,
                  {
                    align:
                      "right",
                  }
                );
              }

              y += 5;
            }

            if (institution) {
              doc.setFont(
                "helvetica",
                "bold"
              );

              doc.setFontSize(9.2);

              doc.text(
                institution,
                left,
                y
              );

              y += 4.5;
            }

            const educationDetails =
              [
                branch,
                location,
                education.cgpa
                  ? `CGPA: ${safeText(
                      education.cgpa
                    )}`
                  : "",
              ].filter(Boolean);

            if (
              educationDetails.length >
              0
            ) {
              doc.setFont(
                "helvetica",
                "normal"
              );

              doc.setFontSize(8.8);

              y =
                addWrappedText(
                  doc,
                  educationDetails.join(
                    " | "
                  ),
                  left,
                  y,
                  contentWidth,
                  4.5
                );
            }

            y += 4;
          }
        );
      }

      // =================================================
      // CERTIFICATIONS
      // =================================================

      if (
        Array.isArray(
          resume.certifications
        ) &&
        resume.certifications.length >
          0
      ) {
        y =
          addSectionHeading(
            doc,
            "Certifications",
            y
          );

        resume.certifications.forEach(
          (certificate) => {
            const name =
              safeText(
                certificate.name
              );

            const issuer =
              safeText(
                certificate.issuer
              );

            const year =
              safeText(
                certificate.year
              );

            const text = [
              name,
              issuer
                ? `- ${issuer}`
                : "",
              year
                ? `(${year})`
                : "",
            ]
              .filter(Boolean)
              .join(" ");

            y =
              addBullet(
                doc,
                text,
                y
              );
          }
        );

        y += 4;
      }

      // =================================================
      // ACHIEVEMENTS
      // =================================================

      if (
        Array.isArray(
          resume.achievements
        ) &&
        resume.achievements.length >
          0
      ) {
        y =
          addSectionHeading(
            doc,
            "Achievements",
            y
          );

        resume.achievements.forEach(
          (achievement) => {
            y =
              addBullet(
                doc,
                achievement,
                y
              );
          }
        );
      }

      // =================================================
      // PAGE NUMBERS
      // =================================================

      const totalPages =
        doc.internal.getNumberOfPages();

      for (
        let page = 1;
        page <= totalPages;
        page++
      ) {
        doc.setPage(page);

        doc.setFont(
          "helvetica",
          "normal"
        );

        doc.setFontSize(8);

        doc.setTextColor(
          100,
          116,
          139
        );

        doc.text(
          `Page ${page} of ${totalPages}`,
          pageWidth / 2,
          290,
          {
            align: "center",
          }
        );
      }

      // =================================================
      // DOWNLOAD
      // =================================================

      const fileName =
        `${fullName
          .replace(
            /[^a-z0-9]/gi,
            "_"
          )
          .replace(
            /_+/g,
            "_"
          )}_ATS_Resume.pdf`;

      doc.save(fileName);
    } catch (error) {
      console.error(
        "PDF generation error:",
        error
      );

      setNotice("Unable to generate the PDF. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  const themeLabel = (theme) => (theme || "professional").replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  return (
    <main className="my-resumes-page">
      <div className="my-resumes-container">
        <header className="my-resumes-header">
          <div><span className="my-resumes-eyebrow">DEVFOLIO-AI / RESUME MANAGER</span><h1>My Resumes</h1><p>Manage your resumes, update your details, and download when you're ready.</p></div>
          <div className="my-resumes-header-actions"><button type="button" className="mr-btn mr-outline" onClick={() => navigate("/dashboard")}>← Dashboard</button><button type="button" className="mr-btn mr-primary" onClick={() => navigate("/resume")}>+ Create Resume</button></div>
        </header>
        <section className="my-resumes-overview" aria-label="Resume overview">
          <div className="mr-stat"><span>YOUR LIBRARY</span><strong>{resumes.length}</strong><small>Total resumes</small></div>
          <div className="mr-stat"><span>RESUME BUILDER</span><strong>09</strong><small>Available templates</small></div>
          <div className="mr-stat"><span>YOUR WORKSPACE</span><strong>PDF</strong><small>Preview and export</small></div>
        </section>
        {notice && <div className="mr-notice" role="status">{notice}<button type="button" onClick={() => setNotice("")} aria-label="Dismiss message">×</button></div>}
        {error && <div className="mr-error" role="alert">{error}</div>}
        <div className="mr-section-heading"><div><h2>Saved resumes</h2><p>Your resumes are stored in your account.</p></div><span>{resumes.length} {resumes.length === 1 ? "resume" : "resumes"}</span></div>
        {loading ? <div className="mr-empty">Loading your resumes...</div> : !error && resumes.length === 0 ? (
          <div className="mr-empty"><div className="mr-empty-icon">▤</div><h2>No resumes yet</h2><p>Create your first professional resume to see it here.</p><button type="button" className="mr-btn mr-primary" onClick={() => navigate("/resume")}>Create your first resume</button></div>
        ) : (
          <div className="mr-grid">{resumes.map((resume, index) => {
            const skills = getSkills(resume.skills);
            const theme = resume.theme || "professional";
            return (
              <article className="mr-card" key={resume._id || index}>
                <div className="mr-card-top"><div className="mr-document-icon">▤</div><span className="mr-saved">Saved</span></div>
                <h3>{resume.fullName || "Untitled Resume"}</h3>
                <p className="mr-email">{resume.email || "No email added"}</p>
                <div className="mr-meta"><div><span>Professional title</span><strong>{resume.title || "Not added"}</strong></div><div><span>Template</span><strong>{themeLabel(theme)}</strong></div><div><span>Skills</span><strong>{skills.length} selected</strong></div></div>
                {skills.length > 0 && <div className="mr-skills">{skills.slice(0, 5).map((skill, i) => <span key={`${skill}-${i}`}>{skill}</span>)}{skills.length > 5 && <span>+{skills.length - 5} more</span>}</div>}
                <div className="mr-actions"><button type="button" className="mr-btn mr-primary" onClick={() => handleView(resume)}>View / Theme PDF</button><button type="button" className="mr-btn mr-outline" onClick={() => navigate(`/edit/${resume._id}`)}>Edit Resume</button><button type="button" className="mr-btn mr-outline" disabled={downloadingId === resume._id} onClick={() => handleDownloadPDF(resume)}>{downloadingId === resume._id ? "Generating..." : "Download ATS PDF"}</button><button type="button" className="mr-btn mr-danger" onClick={() => setDeleteTarget(resume)}>Delete</button></div>
              </article>
            );
          })}</div>
        )}
      </div>
      {deleteTarget && <div className="mr-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !deletingId) setDeleteTarget(null); }}><div className="mr-modal" role="dialog" aria-modal="true" aria-labelledby="mr-delete-title"><h2 id="mr-delete-title">Delete this resume?</h2><p>You're about to permanently delete <strong>{deleteTarget.fullName || "Untitled Resume"}</strong>. This action cannot be undone.</p><div className="mr-modal-actions"><button type="button" className="mr-btn mr-outline" disabled={!!deletingId} onClick={() => setDeleteTarget(null)}>Cancel</button><button type="button" className="mr-btn mr-danger-solid" disabled={!!deletingId} onClick={handleDelete}>{deletingId ? "Deleting..." : "Delete Resume"}</button></div></div></div>}
    </main>
  );
}
export default MyResumes;
