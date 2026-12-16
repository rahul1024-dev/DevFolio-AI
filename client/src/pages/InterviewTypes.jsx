import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import "./InterviewTypes.css";

function InterviewTypes() {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  // =========================================================
  // CONTEXT
  // =========================================================

  const experience =
    searchParams.get("experience") ||
    "fresher";

  const role =
    searchParams.get("role") ||
    "your target role";

  const mode =
    searchParams.get("mode") ||
    "ai";

  // =========================================================
  // PREPARATION MODE
  // =========================================================

  const isAI =
    mode === "ai";

  const isQuestionBank =
    mode === "question-bank";

  // =========================================================
  // INTERVIEW TYPES
  // =========================================================

  const interviewTypes = [
    {
      icon: "🎤",
      title: "HR Interview",
      description:
        "Practice common HR questions about yourself, your background, goals, strengths, weaknesses, and career plans.",
      available: true,
    },

    {
      icon: "💻",
      title: "Technical Interview",
      description:
        "Prepare for technical questions based on your target role, skills, projects, education, and technical knowledge.",
      available: true,
    },

    {
      icon: "💼",
      title: "Role-Specific Interview",
      description:
        "Practice questions specifically designed around the responsibilities and skills expected for your target role.",
      available: true,
    },

    {
      icon: "🧠",
      title: "Behavioral Interview",
      description:
        "Practice situation-based questions that explore how you approach challenges, teamwork, communication, and problem-solving.",
      available: true,
    },

    {
      icon: "🧑‍💼",
      title: "Managerial Interview",
      description:
        "Prepare for questions involving decision-making, leadership, teamwork, ownership, and workplace situations.",
      available: true,
    },

    {
      icon: "🗣️",
      title: "Group Discussion",
      description:
        "Improve communication, confidence, idea presentation, listening, counter-argument handling, and participation through structured practice.",
      available: true,
    },
  ];

  // =========================================================
  // BACK TO PREPARATION METHOD
  // =========================================================

  const handleBack = () => {
    navigate(
      `/career-preparation/interview/method?experience=${encodeURIComponent(
        experience
      )}&role=${encodeURIComponent(
        role
      )}`
    );
  };

  // =========================================================
  // START SELECTED INTERVIEW TYPE
  // =========================================================

  const handleStart = (item) => {
    if (!item.available) {
      return;
    }

    const encodedExperience =
      encodeURIComponent(
        experience
      );

    const encodedRole =
      encodeURIComponent(
        role
      );

    const encodedInterviewType =
      encodeURIComponent(
        item.title
      );

    // =======================================================
    // AI PREPARATION
    // =======================================================

    if (isAI) {
      /*
        Group Discussion keeps its existing
        dedicated AI flow.
      */

      if (
        item.title ===
        "Group Discussion"
      ) {
        navigate(
          `/group-discussion?experience=${encodedExperience}&role=${encodedRole}&interviewType=${encodedInterviewType}&mode=ai`
        );

        return;
      }

      navigate(
        `/career-preparation/interview/practice?experience=${encodedExperience}&role=${encodedRole}&interviewType=${encodedInterviewType}&mode=ai`
      );

      return;
    }

    // =======================================================
    // QUESTION BANK PREPARATION
    // =======================================================

    if (isQuestionBank) {
      navigate(
        `/career-preparation/interview/question-bank?experience=${encodedExperience}&role=${encodedRole}&interviewType=${encodedInterviewType}&mode=question-bank`
      );

      return;
    }
  };

  // =========================================================
  // MODE DISPLAY
  // =========================================================

  const preparationTitle =
    isAI
      ? "AI Preparation"
      : "Question Bank Preparation";

  const preparationDescription =
    isAI
      ? "Choose an interview type to begin your personalized AI-powered practice."
      : "Choose an interview type to begin unlimited practice.";

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="interview-types-page">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="interview-bg interview-bg-one"></div>

      <div className="interview-bg interview-bg-two"></div>

      {/* =================================================
          MAIN CONTAINER
      ================================================= */}

      <div className="interview-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="interview-header">

          <button
            className="interview-back-btn"
            onClick={
              handleBack
            }
          >
            ← Preparation Method
          </button>

          <div className="interview-header-content">

            <span className="interview-badge">

              {isAI
                ? "🤖 AI Preparation"
                : "📚 Question Bank Preparation"}

            </span>

            <h1>

              Choose Your
              <span>
                {" "}Interview Type
              </span>

            </h1>

            <p>
              {preparationDescription}
            </p>

          </div>

        </header>

        {/* =================================================
            CONTEXT
        ================================================= */}

        <section className="interview-context">

          <div className="context-item">

            <span>
              Experience Level
            </span>

            <strong>

              {experience ===
              "fresher"
                ? "🎓 Fresher"
                : "💼 Working Professional"}

            </strong>

          </div>

          <div className="context-divider"></div>

          <div className="context-item">

            <span>
              Target Role
            </span>

            <strong>
              🎯 {role}
            </strong>

          </div>

          <div className="context-divider"></div>

          <div className="context-item">

            <span>
              Preparation
            </span>

            <strong>

              {isAI
                ? "🤖 AI Preparation"
                : "📚 Question Bank"}

            </strong>

          </div>

        </section>

        {/* =================================================
            PREPARATION MODE INFO
        ================================================= */}

        <section
          className={`interview-mode-info ${
            isAI
              ? "interview-mode-ai"
              : "interview-mode-bank"
          }`}
        >

          <div className="interview-mode-info-icon">

            {isAI
              ? "🤖"
              : "📚"}

          </div>

          <div>

            <span>
              {isAI
                ? "AI PREPARATION"
                : "QUESTION BANK PREPARATION"}
            </span>

            <h2>
              {preparationTitle}
            </h2>

            <p>

              {isAI ? (
                <>
                  Get personalized
                  interview practice with
                  AI-powered questions,
                  answer evaluation and
                  detailed feedback.
                  <strong>
                    {" "}2 AI interview
                    sessions per day for
                    each type of interview.
                  </strong>
                </>
              ) : (
                <>
                  Practice commonly asked
                  interview questions with
                  sample answers, explanations
                  and key points.
                  <strong>
                    {" "}Unlimited practice.
                  </strong>
                </>
              )}

            </p>

          </div>

        </section>

        {/* =================================================
            INTERVIEW TYPE SECTION
        ================================================= */}

        <section className="interview-section">

          <div className="interview-section-heading">

            <h2>
              What do you want to practice?
            </h2>

            <p>
              Select one of the six interview
              types below.
            </p>

          </div>

          {/* =================================================
              INTERVIEW GRID
          ================================================= */}

          <div className="interview-grid">

            {interviewTypes.map(
              (item) => (

                <div
                  className={`interview-card ${
                    !item.available
                      ? "interview-card-coming-soon"
                      : ""
                  }`}
                  key={item.title}
                  onClick={() =>
                    handleStart(
                      item
                    )
                  }
                >

                  {/* ICON */}

                  <div className="interview-card-icon">

                    {item.icon}

                  </div>

                  {/* CONTENT */}

                  <div className="interview-card-content">

                    <div className="interview-card-title-row">

                      <h3>
                        {item.title}
                      </h3>

                    </div>

                    <p>
                      {item.description}
                    </p>

                    {/* START BUTTON */}

                    {item.available && (

                      <button
                        className="interview-start-btn"
                        onClick={(
                          event
                        ) => {

                          event.stopPropagation();

                          handleStart(
                            item
                          );

                        }}
                      >

                        {item.title ===
                        "Group Discussion"
                          ? isAI
                            ? "Start Group Discussion"
                            : "Start Preparation"
                          : "Start Preparation"}

                        <span>
                          →
                        </span>

                      </button>

                    )}

                  </div>

                </div>

              )
            )}

          </div>

        </section>

        {/* =================================================
            PREPARATION REMINDER
        ================================================= */}

        <section
          className={`interview-ai-section ${
            isQuestionBank
              ? "interview-bank-section"
              : ""
          }`}
        >

          <div className="interview-ai-icon">

            {isAI
              ? "🤖"
              : "📚"}

          </div>

          <div className="interview-ai-content">

            <span>

              {isAI
                ? "AI-POWERED PREPARATION"
                : "QUESTION BANK PREPARATION"}

            </span>

            <h2>

              {isAI
                ? "Your preparation will be personalized."
                : "Practice at your own pace."}

            </h2>

            <p>

              {isAI
                ? "DevFolio-AI will use your experience level, target role, resume, portfolio, and selected interview type to provide personalized interview practice and feedback."
                : "Work through commonly asked questions, review sample answers, understand key points, and practice as many times as you need."}

            </p>

          </div>

        </section>

      </div>

    </div>
  );
}

export default InterviewTypes;