
import { apiFetch } from "../api/apiClient";
import { useEffect, useState } from "react";
import "./AIResumeAnalyzer.css";

function AIResumeAnalyzer() {
  const [resumes, setResumes] = useState([]);
  const [selectedResume, setSelectedResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [notice, setNotice] = useState("");

  // =========================================================
  // ASK AI STATE
  // =========================================================

  const [aiQuestion, setAiQuestion] = useState("");
  const [aiConversation, setAiConversation] = useState([]);
  const [askingAI, setAskingAI] = useState(false);

  // =========================================================
  // FETCH USER RESUMES
  // =========================================================

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setLoadingResumes(true);


        const response = await apiFetch(
          "/api/resume",
          {
            headers: {

            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load resumes."
          );
        }

        setResumes(data.resumes || []);
      } catch (error) {
        console.error(
          "Fetch resumes error:",
          error
        );

        setNotice(error.message || "Unable to load your resumes.");
      } finally {
        setLoadingResumes(false);
      }
    };

    fetchResumes();
  }, []);

  // =========================================================
  // ANALYZE RESUME
  // =========================================================

  const handleAnalyze = async () => {
    if (!selectedResume) {
      setNotice("Please select a resume before analyzing.");
      return;
    }

    try {
      setNotice("");
      setLoading(true);
      setAnalysis(null);

      // Clear previous AI conversation
      setAiConversation([]);
      setAiQuestion("");


      const response = await apiFetch(
        "/api/ai/analyze",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",

          },

          body: JSON.stringify({
            resumeId: selectedResume,
            jobDescription,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to analyze resume."
        );
      }

      setAnalysis(data);
    } catch (error) {
      console.error(
        "Analyzer error:",
        error
      );

      setNotice(error.message || "Unable to analyze resume.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // ASK AI ABOUT RESULTS
  // =========================================================

  const handleAskAI = async () => {
    const question = aiQuestion.trim();

    if (!question) {
      return;
    }

    if (!selectedResume) {
      setNotice("Please select a resume first.");
      return;
    }

    if (!analysis) {
      setNotice("Analyze your resume before asking AI.");
      return;
    }

    try {
      setNotice("");
      setAskingAI(true);


      const userMessage = {
        role: "user",
        content: question,
      };

      // Show user's question immediately
      setAiConversation((prev) => [
        ...prev,
        userMessage,
      ]);

      setAiQuestion("");

      const response = await apiFetch(
        "/api/ai/ask",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",

          },

          body: JSON.stringify({
            resumeId: selectedResume,
            jobDescription,
            atsScore: analysis.ats?.score || 0,
            keywordMatch:
              analysis.ats?.keywordMatch || 0,
            analysis: analysis.analysis || {},
            conversation: [
              ...aiConversation,
              userMessage,
            ],
            question,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to get AI response."
        );
      }

      setAiConversation((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.answer ||
            "I couldn't generate an answer.",
        },
      ]);
    } catch (error) {
      console.error(
        "Ask AI error:",
        error
      );

      // Remove the question if request failed
      setAiConversation((prev) => {
        if (
          prev.length > 0 &&
          prev[prev.length - 1].role === "user"
        ) {
          return prev.slice(0, -1);
        }

        return prev;
      });

      setNotice(error.message || "Unable to get AI response.");
    } finally {
      setAskingAI(false);
    }
  };

  // =========================================================
  // ENTER KEY
  // =========================================================

  const handleAIKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (!askingAI) {
        handleAskAI();
      }
    }
  };

  // =========================================================
  // HELPERS
  // =========================================================

  const getScoreClass = (score) => {
    if (score >= 80) return "score-good";
    if (score >= 60) return "score-average";
    return "score-low";
  };

  const renderList = (items) => {
    if (
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return (
        <p className="empty-analysis">
          No specific points identified.
        </p>
      );
    }

    return (
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="ai-container">

      <div className="ai-card">

        {/* HEADER */}
        <div className="ai-header">

          <h1>
            AI Resume Analyzer
          </h1>

          <p>
            Analyze your saved resume, check ATS
            compatibility, compare it with a job
            description, and get actionable AI
            recommendations.
          </p>

        </div>

        {notice && (
          <div className="ai-notice" role="alert">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message">×</button>
          </div>
        )}

        {/* RESUME SELECTOR */}
        <div className="ai-section">

          <label>
            Select Resume
          </label>

          {loadingResumes ? (
            <p>
              Loading your resumes...
            </p>
          ) : resumes.length === 0 ? (
            <p>
              No saved resumes found. Create a
              resume first.
            </p>
          ) : (
            <select
              value={selectedResume}
              onChange={(e) => {
                setSelectedResume(
                  e.target.value
                );

                setNotice("");
                setAnalysis(null);
                setAiConversation([]);
                setAiQuestion("");
              }}
            >
              <option value="">
                Select a resume
              </option>

              {resumes.map((resume) => (
                <option
                  key={resume._id}
                  value={resume._id}
                >
                  {resume.title
                    ? `${resume.fullName} — ${resume.title}`
                    : resume.fullName}
                </option>
              ))}
            </select>
          )}

        </div>

        {/* JOB DESCRIPTION */}
        <div className="ai-section">

          <label>
            Job Description
            <span>
              {" "}
              (Optional)
            </span>
          </label>

          <textarea
            className="job-description"
            placeholder="Paste the job description here to compare your resume against the role..."
            value={jobDescription}
            onChange={(e) =>
              setJobDescription(
                e.target.value
              )
            }
          />

        </div>

        {/* ANALYZE BUTTON */}
        <button
          className="analyze-button"
          onClick={handleAnalyze}
          disabled={
            loading ||
            loadingResumes ||
            resumes.length === 0
          }
        >
          {loading
            ? "Analyzing Resume..."
            : "Analyze Resume"}
        </button>

        {/* ===================================================
            RESULTS
        =================================================== */}

        {analysis && (
          <div className="analysis-results">

            <h2>
              Resume Analysis Report
            </h2>

            {/* SCORE */}
            <div className="score-grid">

              <div className="score-card">

                <span>
                  ATS Score
                </span>

                <strong
                  className={getScoreClass(
                    analysis.ats?.score || 0
                  )}
                >
                  {analysis.ats?.score || 0}
                  <small>/100</small>
                </strong>

              </div>

              <div className="score-card">

                <span>
                  Job Match
                </span>

                <strong
                  className={getScoreClass(
                    analysis.ats?.keywordMatch || 0
                  )}
                >
                  {analysis.ats?.keywordMatch || 0}
                  <small>%</small>
                </strong>

              </div>

              <div className="score-card">

                <span>
                  Overall Rating
                </span>

                <strong>
                  {analysis.analysis
                    ?.overallRating ||
                    "Not available"}
                </strong>

              </div>

            </div>

            {/* STRENGTHS */}
            <div className="analysis-section">

              <h3>
                Strengths
              </h3>

              {renderList(
                analysis.analysis?.strengths
              )}

            </div>

            {/* WEAKNESSES */}
            <div className="analysis-section">

              <h3>
                Areas to Improve
              </h3>

              {renderList(
                analysis.analysis?.weaknesses
              )}

            </div>

            {/* MISSING SKILLS */}
            <div className="analysis-section">

              <h3>
                Missing Skills / Keywords
              </h3>

              {renderList(
                analysis.analysis
                  ?.missingSkills
              )}

            </div>

            {/* GRAMMAR */}
            <div className="analysis-section">

              <h3>
                Grammar & Formatting
              </h3>

              {renderList(
                analysis.analysis
                  ?.grammarFormatting
              )}

            </div>

            {/* PROJECT REVIEW */}
            <div className="analysis-section">

              <h3>
                Project Review
              </h3>

              {renderList(
                analysis.analysis
                  ?.projectReview
              )}

            </div>

            {/* IMPROVED SUMMARY */}
            <div className="analysis-section">

              <h3>
                Improved Professional Summary
              </h3>

              <div className="summary-result">

                {analysis.analysis
                  ?.improvedSummary ||
                  "No improved summary generated."}

              </div>

            </div>

            {/* JOB MATCH */}
            {jobDescription.trim() && (
              <div className="analysis-section">

                <h3>
                  Job Description Match
                </h3>

                <p>
                  {analysis.analysis
                    ?.jobMatchExplanation ||
                    "No additional explanation available."}
                </p>

              </div>
            )}

            {/* FINAL SUGGESTIONS */}
            <div className="analysis-section">

              <h3>
                Final Suggestions
              </h3>

              {renderList(
                analysis.analysis
                  ?.suggestions
              )}

            </div>

            {/* =================================================
                ASK AI
            ================================================= */}

            <div className="ask-ai-section">

              <div className="ask-ai-header">

                <div>
                  <h2>
                    Ask AI About Your Results
                  </h2>

                  <p>
                    Ask questions about your ATS
                    score, job match, weaknesses,
                    missing keywords, or ways to
                    improve your resume.
                  </p>
                </div>

              </div>

              {/* CONVERSATION */}

              {aiConversation.length > 0 && (
                <div className="ai-chat">

                  {aiConversation.map(
                    (message, index) => (
                      <div
                        key={index}
                        className={`ai-message ${
                          message.role === "user"
                            ? "ai-message-user"
                            : "ai-message-assistant"
                        }`}
                      >

                        <div className="ai-message-label">
                          {message.role === "user"
                            ? "You"
                            : "DevFolio AI"}
                        </div>

                        <div className="ai-message-content">
                          {message.content}
                        </div>

                      </div>
                    )
                  )}

                  {askingAI && (
                    <div className="ai-message ai-message-assistant">

                      <div className="ai-message-label">
                        DevFolio AI
                      </div>

                      <div className="ai-typing">
                        Thinking...
                      </div>

                    </div>
                  )}

                </div>
              )}

              {/* INPUT */}

              <div className="ask-ai-input-area">

                <textarea
                  className="ask-ai-input"
                  placeholder="Ask something about your results..."
                  value={aiQuestion}
                  onChange={(e) =>
                    setAiQuestion(
                      e.target.value
                    )
                  }
                  onKeyDown={
                    handleAIKeyDown
                  }
                  disabled={askingAI}
                  rows={3}
                />

                <button
                  className="ask-ai-button"
                  onClick={handleAskAI}
                  disabled={
                    askingAI ||
                    !aiQuestion.trim()
                  }
                >
                  {askingAI
                    ? "Thinking..."
                    : "Ask AI"}
                </button>

              </div>

              <div className="ask-ai-examples">

                <span>
                  Try asking:
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setAiQuestion(
                      "My job match score is low. What parts of my resume should I improve?"
                    )
                  }
                >
                  Improve my job match
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setAiQuestion(
                      "What are the biggest weaknesses in my resume?"
                    )
                  }
                >
                  Biggest weaknesses
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setAiQuestion(
                      "Which missing keywords should I consider adding if they are genuinely relevant to my experience?"
                    )
                  }
                >
                  Missing keywords
                </button>

              </div>

              <div className="ask-ai-note">
                AI explains your results using the
                resume and job description you provided.
                It won't invent experience or make the
                decision for you.
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default AIResumeAnalyzer;