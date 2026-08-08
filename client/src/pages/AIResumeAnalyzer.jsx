import { useState } from "react";
import "./AIResumeAnalyzer.css";

function AIResumeAnalyzer() {
  const [resume, setResume] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!resume.trim()) {
      alert("Please paste your resume.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/ai/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          resumeText: resume,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setAnalysis(data.analysis);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }

    setLoading(false);
  };

  return (
    <div className="ai-container">

      <div className="ai-card">

        <div className="ai-header">
          <h1>🤖 AI Resume Analyzer</h1>
          <p>
            Get an AI-powered ATS review, keyword suggestions,
            and professional improvements for your resume.
          </p>
        </div>

        <textarea
          placeholder="Paste your complete resume here..."
          value={resume}
          onChange={(e) => setResume(e.target.value)}
        />

        <button onClick={handleAnalyze}>
          {loading ? "Analyzing Resume..." : "✨ Analyze Resume"}
        </button>

        {analysis && (
          <div className="result">

            <h2>📊 AI Analysis Report</h2>

            <div className="analysis-box">
              <pre>{analysis}</pre>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default AIResumeAnalyzer;