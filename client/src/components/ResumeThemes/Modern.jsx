import "./Modern.css";

function Modern({ resume }) {
  return (
    <div className="modern-resume">

      <aside className="modern-sidebar">

        <h1>{resume.fullName || "Your Name"}</h1>

        <p>{resume.email}</p>
        <p>{resume.phone}</p>
        <p>{resume.location}</p>

        <hr />

        <h2>Skills</h2>

        <p>{resume.skills || "React, Node.js, MongoDB"}</p>

        <hr />

        <h2>Links</h2>

        <p>{resume.linkedin}</p>
        <p>{resume.github}</p>

      </aside>

      <main className="modern-content">

        <section>

          <h2>Professional Summary</h2>

          <p>
            {resume.objective ||
              "Professional summary goes here."}
          </p>

        </section>

        <section>

          <h2>Education</h2>

          <p>{resume.education}</p>

        </section>

        <section>

          <h2>Experience</h2>

          <p>{resume.experience}</p>

        </section>

        <section>

          <h2>Projects</h2>

          <p>{resume.projects}</p>

        </section>

        <section>

          <h2>Certifications</h2>

          <p>{resume.certifications}</p>

        </section>

        <section>

          <h2>Achievements</h2>

          <p>{resume.achievements}</p>

        </section>

      </main>

    </div>
  );
}

export default Modern;