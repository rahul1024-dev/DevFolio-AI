import "./AboutEditor.css";

function AboutEditor({ portfolio, setPortfolio }) {

  const handleChange = (e) => {
    setPortfolio({
      ...portfolio,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="about-editor">

      <h1>📝 About Information</h1>

      <div className="editor-group">
        <label>Professional Summary</label>

        <textarea
          name="about"
          rows="8"
          placeholder="Tell recruiters about yourself..."
          value={portfolio.about}
          onChange={handleChange}
        />
      </div>

      <div className="editor-group">
        <label>Career Objective</label>

        <textarea
          name="objective"
          rows="4"
          placeholder="What are your career goals?"
          value={portfolio.objective || ""}
          onChange={handleChange}
        />
      </div>

    </div>
  );
}

export default AboutEditor;