import "./Minimal.css";

function Minimal({ resume }) {

  return (

    <div className="minimal-resume">

      <header className="minimal-header">

        <h1>
          {resume.fullName || "Your Name"}
        </h1>

        <p>
          {resume.email} | {resume.phone}
        </p>

        <p>
          {resume.location}
        </p>

        <p>
          {resume.linkedin} | {resume.github}
        </p>

      </header>

      <section>

        <h2>Professional Summary</h2>

        <p>
          {resume.objective ||
            "Professional Summary"}
        </p>

      </section>

      <section>

        <h2>Skills</h2>

        <p>
          {resume.skills}
        </p>

      </section>

      <section>

        <h2>Education</h2>

        <p>
          {resume.education}
        </p>

      </section>

      <section>

        <h2>Experience</h2>

        <p>
          {resume.experience}
        </p>

      </section>

      <section>

        <h2>Projects</h2>

        <p>
          {resume.projects}
        </p>

      </section>

      <section>

        <h2>Certifications</h2>

        <p>
          {resume.certifications}
        </p>

      </section>

      <section>

        <h2>Achievements</h2>

        <p>
          {resume.achievements}
        </p>

      </section>

    </div>

  );

}

export default Minimal;