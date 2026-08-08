import { useState } from "react";
import ResumePreview from "../components/ResumeThemes/ResumePreview";

function ResumePreviewPage() {

  const resume =
    JSON.parse(localStorage.getItem("resumeData")) || {};

  const [theme, setTheme] = useState("professional");

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        padding: "40px",
      }}
    >

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "30px",
        }}
      >

        <button onClick={() => setTheme("professional")}>
          Professional
        </button>

        <button onClick={() => setTheme("modern")}>
          Modern
        </button>

        <button onClick={() => setTheme("minimal")}>
          Minimal
        </button>

      </div>

      <ResumePreview
        theme={theme}
        resume={resume}
      />

    </div>

  );

}

export default ResumePreviewPage;