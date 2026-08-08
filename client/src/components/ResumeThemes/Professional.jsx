import "./Professional.css";

function Professional({ data = {} }) {
  return (
    <div className="resume-template">

      <header className="resume-header">
        <h1>{data.fullName || "Your Name"}</h1>

        <p>
          {data.email} | {data.phone}
        </p>

        <p>
          {data.linkedin} | {data.github}
        </p>
      </header>

      <section>
        <h2>Professional Summary</h2>

        <p>
          {data.objective || "Professional Summary"}
        </p>
      </section>

      <section>
        <h2>Skills</h2>

        <p>
          {data.skills || "React, Node.js, MongoDB"}
        </p>
      </section>

      <section>
        <h2>Experience</h2>

        <p>
          {data.experience || "Work Experience"}
        </p>
      </section>

      <section>
        <h2>Projects</h2>

        <p>
          {data.projects || "Projects"}
        </p>
      </section>

      <section>
        <h2>Education</h2>

        <p>
          {data.education || "Education"}
        </p>
      </section>

      <section>
        <h2>Certifications</h2>

        <p>
          {data.certifications || "Certificates"}
        </p>
      </section>

    </div>
  );
}

export default Professional;
