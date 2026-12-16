import {
  useState,
} from "react";

import {
  useSearchParams,
  useNavigate,
} from "react-router-dom";

import "./InterviewPreparationMethod.css";

function InterviewPreparationMethod() {
  const [searchParams] =
    useSearchParams();

  const navigate =
    useNavigate();

  const experience =
    searchParams.get("experience") ||
    "fresher";

  const role =
    searchParams.get("role") ||
    "";

  const [selectedMode, setSelectedMode] =
    useState("");

  // =========================================================
  // START PREPARATION
  // =========================================================

  const handleStartPreparation = () => {
    if (!selectedMode) {
      return;
    }

    if (!role.trim()) {
      alert(
        "Please select a target role before continuing."
      );

      return;
    }

    const encodedRole =
      encodeURIComponent(role);

    const encodedExperience =
      encodeURIComponent(experience);

    navigate(
      `/career-preparation/interview/types?experience=${encodedExperience}&role=${encodedRole}&mode=${selectedMode}`
    );
  };

  // =========================================================
  // BACK TO TARGET ROLE
  // =========================================================

  const handleBack = () => {
    const encodedRole =
      encodeURIComponent(role);

    const encodedExperience =
      encodeURIComponent(experience);

    navigate(
      `/career-preparation/interview/role?experience=${encodedExperience}&role=${encodedRole}`
    );
  };

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="interview-method-page">

      <div className="interview-method-glow interview-method-glow-one" />

      <div className="interview-method-glow interview-method-glow-two" />

      <div className="interview-method-container">

        {/* ===================================================
            BACK
        =================================================== */}

        <button
          type="button"
          className="interview-method-back"
          onClick={handleBack}
        >
          ← Target Role
        </button>

        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="interview-method-header">

          <div className="interview-method-step">
            STEP 3
          </div>

          <h1>
            Choose your{" "}
            <span>
              preparation method
            </span>
          </h1>

          <p>
            Choose how you want to prepare
            for your interviews.
          </p>

        </header>

        {/* ===================================================
            CONTEXT
        =================================================== */}

        <section className="interview-method-context">

          <div className="interview-method-context-item">

            <span>
              EXPERIENCE
            </span>

            <strong>
              {experience === "fresher"
                ? "🎓 Fresher"
                : "💼 Working Professional"}
            </strong>

          </div>

          <div className="interview-method-context-divider" />

          <div className="interview-method-context-item">

            <span>
              TARGET ROLE
            </span>

            <strong>
              {role || "No role selected"}
            </strong>

          </div>

        </section>

        {/* ===================================================
            PREPARATION OPTIONS
        =================================================== */}

        <section className="interview-method-options">

          {/* =================================================
              AI PREPARATION
          ================================================= */}

          <button
            type="button"
            className={`interview-method-card ${
              selectedMode === "ai"
                ? "selected"
                : ""
            }`}
            onClick={() =>
              setSelectedMode("ai")
            }
          >

            <div className="interview-method-card-top">

              <div className="interview-method-icon interview-method-icon-ai">
                🤖
              </div>

              <div className="interview-method-radio">

                <span
                  className={
                    selectedMode === "ai"
                      ? "active"
                      : ""
                  }
                />

              </div>

            </div>

            <div className="interview-method-card-label">
              AI PREPARATION
            </div>

            <h2>
              AI Interview Preparation
            </h2>

            <p className="interview-method-card-description">
              Practice with personalized
              AI-powered interview questions,
              answer evaluation and detailed
              feedback.
            </p>

            <div className="interview-method-highlight">

              <span className="highlight-icon">
                ⚡
              </span>

              <div>

                <strong>
                  2 AI sessions per day
                </strong>

                <p>
                  Available separately for
                  each type of interview.
                </p>

              </div>

            </div>

            <div className="interview-method-features">

              <span>
                ✓ Personalized practice
              </span>

              <span>
                ✓ AI answer evaluation
              </span>

              <span>
                ✓ Feedback and improvement guidance
              </span>

            </div>

          </button>

          {/* =================================================
              QUESTION BANK
          ================================================= */}

          <button
            type="button"
            className={`interview-method-card question-bank-card ${
              selectedMode === "question-bank"
                ? "selected"
                : ""
            }`}
            onClick={() =>
              setSelectedMode(
                "question-bank"
              )
            }
          >

            <div className="interview-method-card-top">

              <div className="interview-method-icon interview-method-icon-bank">
                📚
              </div>

              <div className="interview-method-radio">

                <span
                  className={
                    selectedMode === "question-bank"
                      ? "active"
                      : ""
                  }
                />

              </div>

            </div>

            <div className="interview-method-card-label bank-label">
              QUESTION BANK
            </div>

            <h2>
              Question Bank Preparation
            </h2>

            <p className="interview-method-card-description">
              Practice commonly asked interview
              questions with sample answers,
              explanations and key points.
            </p>

            <div className="interview-method-highlight bank-highlight">

              <span className="highlight-icon">
                ♾️
              </span>

              <div>

                <strong>
                  Unlimited practice
                </strong>

                <p>
                  Practice anytime and repeat
                  questions as often as needed.
                </p>

              </div>

            </div>

            <div className="interview-method-features">

              <span>
                ✓ Commonly asked questions
              </span>

              <span>
                ✓ Sample answers
              </span>

              <span>
                ✓ Explanations and key points
              </span>

            </div>

          </button>

        </section>

        {/* ===================================================
            SELECTION STATUS
        =================================================== */}

        <section className="interview-method-selection">

          <div className="interview-method-selection-info">

            <span>
              SELECTED PREPARATION
            </span>

            <strong>
              {selectedMode === "ai"
                ? "🤖 AI Preparation"
                : selectedMode === "question-bank"
                ? "📚 Question Bank Preparation"
                : "Choose a preparation method"}
            </strong>

          </div>

          <button
            type="button"
            className="interview-method-start"
            onClick={handleStartPreparation}
            disabled={
              !selectedMode ||
              !role.trim()
            }
          >
            Start Preparation

            <span>
              →
            </span>

          </button>

        </section>

        {/* ===================================================
            INFORMATION NOTE
        =================================================== */}

        <div className="interview-method-note">

          <span>
            💡
          </span>

          <p>
            You can choose a different
            preparation method whenever you
            start another interview practice.
          </p>

        </div>

      </div>

    </div>
  );
}

export default InterviewPreparationMethod;