import { apiFetch } from "../api/apiClient";
import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import "./QuestionBankPreparation.css";

function QuestionBankPreparation() {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  // =========================================================
  // URL CONTEXT
  // =========================================================

  const experience =
    searchParams.get("experience") ||
    "fresher";

  const role =
    searchParams.get("role") ||
    "";

  const interviewType =
    searchParams.get("interviewType") ||
    "HR Interview";

  // =========================================================
  // API
  // =========================================================

  const CAREER_QUESTIONS_API_URL =
    "/api/career-questions";

  // =========================================================
  // STATE
  // =========================================================

  const [questions, setQuestions] =
    useState([]);

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [showReference, setShowReference] =
    useState(false);

  // =========================================================
  // HELPERS
  // =========================================================


  const parseResponse = async (
    response
  ) => {
    const contentType =
      response.headers.get(
        "content-type"
      ) || "";

    const rawText =
      await response.text();

    if (
      !contentType.includes(
        "application/json"
      )
    ) {
      console.error(
        "Unexpected API response:",
        rawText
      );

      throw new Error(
        `Server returned an unexpected response (${response.status}). Please check your connection and try again.`
      );
    }

    try {
      return JSON.parse(
        rawText
      );
    } catch (error) {
      console.error(
        "Invalid JSON response:",
        rawText
      );

      throw new Error(
        "The server returned invalid JSON. Please try again later."
      );
    }
  };

  const getQuestionBankExperience =
    () => {
      return (
        String(experience)
          .toLowerCase()
          .trim() ===
        "experienced"
          ? "experienced professional"
          : "fresher"
      );
    };

  const getQuestionBankInterviewType =
    () => {
      const type =
        String(interviewType)
          .toLowerCase()
          .trim();

      if (
        type.includes("technical")
      ) {
        return "Technical";
      }

      if (
        type.includes("role-specific") ||
        type.includes("role specific")
      ) {
        return "Role-Specific";
      }

      if (
        type.includes("behavioral") ||
        type.includes("behavioural")
      ) {
        return "Behavioral";
      }

      if (
        type.includes("managerial")
      ) {
        return "Managerial";
      }

      if (
        type.includes("group discussion")
      ) {
        return "Group Discussion";
      }

      if (
        type.includes("hr")
      ) {
        return "HR";
      }

      return "";
    };

  // =========================================================
  // LOAD QUESTIONS
  // =========================================================

  const loadQuestions =
    async () => {
      try {
        setLoading(true);
        setError("");


        if (!role.trim()) {
          throw new Error(
            "Target role is missing. Please select your target role again."
          );
        }

        const bankInterviewType =
          getQuestionBankInterviewType();

        if (!bankInterviewType) {
          throw new Error(
            "Interview type is invalid."
          );
        }

        const params =
          new URLSearchParams({
            role,
            experienceLevel:
              getQuestionBankExperience(),
            interviewType:
              bankInterviewType,
            limit: "100",
          });

        const response =
          await apiFetch(
            `${CAREER_QUESTIONS_API_URL}?${params.toString()}`,
            {
              method: "GET",

              headers: {

              },
            }
          );

        const data =
          await parseResponse(
            response
          );

        if (
          !response.ok ||
          !data.success
        ) {
          throw new Error(
            data.message ||
              "Unable to load Question Bank."
          );
        }

        const loadedQuestions =
          Array.isArray(
            data.questions
          )
            ? data.questions.filter(
                (item) =>
                  item &&
                  item.question
              )
            : [];

        /*
          Keep the question order returned
          by the backend for now.

          Later, when our 750-question bank
          is populated, we can add more advanced
          ordering and filtering.
        */

        setQuestions(
          loadedQuestions
        );

        setCurrentIndex(0);

        setAnswer("");

        setShowReference(false);

        if (
          loadedQuestions.length === 0
        ) {
          setError(
            "No questions are currently available for this role, experience level and interview type."
          );
        }
      } catch (error) {
        console.error(
          "Question Bank loading error:",
          error
        );

        setError(
          error.message ||
            "Unable to load Question Bank."
        );
      } finally {
        setLoading(false);
      }
    };

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    loadQuestions();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    experience,
    role,
    interviewType,
  ]);

  // =========================================================
  // CURRENT QUESTION
  // =========================================================

  const currentQuestion =
    questions[currentIndex] ||
    null;

  // =========================================================
  // NEXT QUESTION
  // =========================================================

  const handleNextQuestion =
    () => {
      if (
        currentIndex >=
        questions.length - 1
      ) {
        /*
          We reached the end of the currently
          loaded question set.

          Since Question Bank preparation is
          unlimited, start again from Question 1.
        */

        setCurrentIndex(0);

        setAnswer("");

        setShowReference(false);

        return;
      }

      setCurrentIndex(
        (prev) =>
          prev + 1
      );

      setAnswer("");

      setShowReference(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

  // =========================================================
  // PREVIOUS QUESTION
  // =========================================================

  const handlePreviousQuestion =
    () => {
      if (
        currentIndex <= 0
      ) {
        return;
      }

      setCurrentIndex(
        (prev) =>
          prev - 1
      );

      setAnswer("");

      setShowReference(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

  // =========================================================
  // RESTART QUESTIONS
  // =========================================================

  const handleRestart =
    () => {
      setCurrentIndex(0);

      setAnswer("");

      setShowReference(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

  // =========================================================
  // BACK
  // =========================================================

  const handleBack =
    () => {
      navigate(
        `/career-preparation/interview/types?experience=${encodeURIComponent(
          experience
        )}&role=${encodeURIComponent(
          role
        )}&mode=question-bank`
      );
    };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="question-bank-page">

        <div className="question-bank-container">

          <div className="question-bank-loading">

            <div className="question-bank-spinner" />

            <h2>
              Preparing your Question Bank
            </h2>

            <p>
              Finding commonly asked questions
              for your selected role and interview
              type...
            </p>

          </div>

        </div>

      </div>
    );
  }

  // =========================================================
  // ERROR / EMPTY
  // =========================================================

  if (
    error ||
    !currentQuestion
  ) {
    return (
      <div className="question-bank-page">

        <div className="question-bank-container">

          <button
            className="question-bank-back-button"
            onClick={handleBack}
          >
            ← Interview Types
          </button>

          <section className="question-bank-empty">

            <div className="question-bank-empty-icon">
              📚
            </div>

            <span className="question-bank-eyebrow">
              QUESTION BANK PREPARATION
            </span>

            <h1>
              Questions aren't available yet
            </h1>

            <p>
              {error ||
                "No questions are currently available for this selection."}
            </p>

            <button
              className="question-bank-primary-button"
              onClick={loadQuestions}
            >
              Try Again
            </button>

            <button
              className="question-bank-secondary-button"
              onClick={handleBack}
            >
              ← Change Interview Type
            </button>

          </section>

        </div>

      </div>
    );
  }

  // =========================================================
  // PROGRESS
  // =========================================================

  const displayNumber =
    currentIndex + 1;

  const totalQuestions =
    questions.length;

  const progress =
    totalQuestions > 0
      ? (displayNumber /
          totalQuestions) *
        100
      : 0;

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="question-bank-page">

      <div className="question-bank-glow question-bank-glow-one" />

      <div className="question-bank-glow question-bank-glow-two" />

      <div className="question-bank-container">

        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="question-bank-header">

          <button
            className="question-bank-back-button"
            onClick={handleBack}
          >
            ← Interview Types
          </button>

          <div className="question-bank-header-main">

            <div className="question-bank-icon">
              📚
            </div>

            <div>

              <span className="question-bank-eyebrow">
                DEVFOLIO AI
              </span>

              <h1>
                Question Bank Preparation
              </h1>

              <p>
                Practice commonly asked interview
                questions at your own pace.
              </p>

            </div>

          </div>

        </header>

        {/* ===================================================
            CONTEXT
        =================================================== */}

        <section className="question-bank-context">

          <div className="question-bank-context-item">

            <span>
              EXPERIENCE
            </span>

            <strong>
              {experience ===
              "experienced"
                ? "💼 Working Professional"
                : "🎓 Fresher"}
            </strong>

          </div>

          <div className="question-bank-context-divider" />

          <div className="question-bank-context-item">

            <span>
              TARGET ROLE
            </span>

            <strong>
              🎯 {role}
            </strong>

          </div>

          <div className="question-bank-context-divider" />

          <div className="question-bank-context-item">

            <span>
              INTERVIEW TYPE
            </span>

            <strong>
              {interviewType}
            </strong>

          </div>

        </section>

        {/* ===================================================
            UNLIMITED PRACTICE
        =================================================== */}

        <section className="question-bank-benefit">

          <div className="question-bank-benefit-icon">
            ♾️
          </div>

          <div>

            <span>
              UNLIMITED PRACTICE
            </span>

            <h2>
              Build confidence through repetition.
            </h2>

            <p>
              Review commonly asked questions,
              compare your response with the sample
              answer, understand the explanation,
              and practice again whenever you need.
            </p>

          </div>

        </section>

        {/* ===================================================
            PROGRESS
        =================================================== */}

        <section className="question-bank-progress-section">

          <div className="question-bank-progress-top">

            <div>

              <span>
                QUESTION
              </span>

              <strong>
                {displayNumber} /{" "}
                {totalQuestions}
              </strong>

            </div>

            <button
              type="button"
              className="question-bank-restart"
              onClick={handleRestart}
            >
              ↻ Restart
            </button>

          </div>

          <div className="question-bank-progress-track">

            <div
              className="question-bank-progress-fill"
              style={{
                width:
                  `${progress}%`,
              }}
            />

          </div>

        </section>

        {/* ===================================================
            QUESTION CARD
        =================================================== */}

        <section className="question-bank-question-card">

          <div className="question-bank-question-top">

            <div className="question-bank-question-meta">

              <span className="question-bank-number">
                Question {displayNumber}
              </span>

              {currentQuestion.category && (
                <span className="question-bank-category">
                  {currentQuestion.category}
                </span>
              )}

            </div>

            {currentQuestion.difficulty && (
              <span
                className={`question-bank-difficulty question-bank-difficulty-${String(
                  currentQuestion.difficulty
                ).toLowerCase()}`}
              >
                {currentQuestion.difficulty}
              </span>
            )}

          </div>

          <div className="question-bank-label">
            📚 COMMONLY ASKED QUESTION
          </div>

          <h2 className="question-bank-question">
            {currentQuestion.question}
          </h2>

        </section>

        {/* ===================================================
            YOUR ANSWER
        =================================================== */}

        <section className="question-bank-answer-card">

          <div className="question-bank-answer-header">

            <div>

              <span>
                YOUR RESPONSE
              </span>

              <h2>
                Think before revealing the reference
              </h2>

              <p>
                Try answering this question yourself
                before checking the sample answer.
              </p>

            </div>

            <span className="question-bank-answer-count">
              {answer.length}/8000
            </span>

          </div>

          <textarea
            className="question-bank-answer-input"
            value={answer}
            onChange={(event) =>
              setAnswer(
                event.target.value
              )
            }
            placeholder="Type your answer here..."
            maxLength={8000}
          />

        </section>

        {/* ===================================================
            REFERENCE
        =================================================== */}

        <section className="question-bank-reference-card">

          <div className="question-bank-reference-header">

            <div>

              <span>
                📚 QUESTION BANK REFERENCE
              </span>

              <h2>
                Sample Answer & Learning Guide
              </h2>

              <p>
                Use this after attempting the
                question yourself.
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                setShowReference(
                  (prev) =>
                    !prev
                )
              }
            >
              {showReference
                ? "Hide Reference"
                : "Show Reference"}
            </button>

          </div>

          {showReference && (

            <div className="question-bank-reference-content">

              {/* SAMPLE ANSWER */}

              {currentQuestion.sampleAnswer && (
                <div className="question-bank-reference-block">

                  <div className="question-bank-reference-block-title">
                    📝 Sample Answer
                  </div>

                  <div className="question-bank-reference-text">
                    {currentQuestion.sampleAnswer}
                  </div>

                </div>
              )}

              {/* EXPLANATION */}

              {currentQuestion.explanation && (
                <div className="question-bank-reference-block">

                  <div className="question-bank-reference-block-title">
                    💡 Explanation
                  </div>

                  <div className="question-bank-reference-text">
                    {currentQuestion.explanation}
                  </div>

                </div>
              )}

              {/* KEY POINTS */}

              {Array.isArray(
                currentQuestion.keyPoints
              ) &&
                currentQuestion.keyPoints.length >
                  0 && (

                  <div className="question-bank-reference-block">

                    <div className="question-bank-reference-block-title">
                      🎯 Key Points
                    </div>

                    <ul className="question-bank-key-points">

                      {currentQuestion.keyPoints.map(
                        (
                          point,
                          index
                        ) => (

                          <li
                            key={index}
                          >
                            {point}
                          </li>

                        )
                      )}

                    </ul>

                  </div>

                )}

            </div>

          )}

        </section>

        {/* ===================================================
            NAVIGATION
        =================================================== */}

        <div className="question-bank-navigation">

          <button
            type="button"
            className="question-bank-previous-button"
            onClick={
              handlePreviousQuestion
            }
            disabled={
              currentIndex === 0
            }
          >
            ← Previous
          </button>

          <div className="question-bank-navigation-info">
            {displayNumber} of{" "}
            {totalQuestions}
          </div>

          <button
            type="button"
            className="question-bank-next-button"
            onClick={
              handleNextQuestion
            }
          >
            {currentIndex ===
            totalQuestions - 1
              ? "Practice Again →"
              : "Next Question →"}
          </button>

        </div>

        {/* ===================================================
            FOOTER NOTE
        =================================================== */}

        <div className="question-bank-footer-note">

          <span>
            💡
          </span>

          <p>
            There can be many good ways to answer
            an interview question. Use the sample
            answer as a learning reference rather
            than trying to memorize it word for word.
          </p>

        </div>

      </div>

    </div>
  );
}

export default QuestionBankPreparation;