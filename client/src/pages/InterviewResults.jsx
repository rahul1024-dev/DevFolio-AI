import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./InterviewResults.css";

function InterviewResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state || {};

  const experience = state.experience || "fresher";
  const role = state.role || "General";
  const interviewType =
    state.interviewType || "HR Interview";

  const session = state.session || null;

  /* =========================================================
     EVALUATIONS
  ========================================================= */

  const evaluations = useMemo(() => {
    if (
      Array.isArray(session?.questions) &&
      session.questions.length > 0
    ) {
      return session.questions;
    }

    if (
      Array.isArray(session?.evaluations) &&
      session.evaluations.length > 0
    ) {
      return session.evaluations;
    }

    if (Array.isArray(state.evaluations)) {
      return state.evaluations;
    }

    return [];
  }, [session, state.evaluations]);

  /* =========================================================
     HELPER FUNCTIONS
  ========================================================= */

  const normalizeFeedbackItems = (value) => {
    if (Array.isArray(value)) {
      return value
        .flatMap((item) => {
          if (
            typeof item === "string" ||
            typeof item === "number"
          ) {
            return [String(item)];
          }

          if (item && typeof item === "object") {
            return [
              item.text,
              item.message,
              item.point,
              item.description,
              item.content,
              item.feedback,
            ].filter(Boolean);
          }

          return [];
        })
        .map((item) =>
          String(item)
            .trim()
            .replace(/^[-*•]\s*/, "")
        )
        .filter(Boolean);
    }

    if (
      typeof value === "string" ||
      typeof value === "number"
    ) {
      return String(value)
        .split(/\r?\n|•|·/)
        .map((item) =>
          item
            .replace(/^[-*]\s*/, "")
            .trim()
        )
        .filter(Boolean);
    }

    if (value && typeof value === "object") {
      return [
        value.text,
        value.message,
        value.point,
        value.description,
        value.content,
        value.feedback,
      ]
        .filter(Boolean)
        .map((item) => String(item).trim())
        .filter(Boolean);
    }

    return [];
  };

  /*
   * Recursively searches nested objects for a specific key.
   * This handles responses such as:
   *
   * evaluation.strengths
   * evaluation.feedback.strengths
   * evaluation.result.strengths
   * result.evaluation.strengths
   * etc.
   */
  const collectByKey = (
    value,
    targetKey,
    results = [],
    seen = new WeakSet()
  ) => {
    if (!value || typeof value !== "object") {
      return results;
    }

    if (seen.has(value)) {
      return results;
    }

    seen.add(value);

    if (Array.isArray(value)) {
      value.forEach((item) =>
        collectByKey(
          item,
          targetKey,
          results,
          seen
        )
      );

      return results;
    }

    Object.entries(value).forEach(
      ([key, nestedValue]) => {
        if (
          key.toLowerCase() ===
          targetKey.toLowerCase()
        ) {
          if (Array.isArray(nestedValue)) {
            results.push(...nestedValue);
          } else {
            results.push(nestedValue);
          }
        }

        if (
          nestedValue &&
          typeof nestedValue === "object"
        ) {
          collectByKey(
            nestedValue,
            targetKey,
            results,
            seen
          );
        }
      }
    );

    return results;
  };

  const uniqueItems = (items, limit = 8) => {
    return [
      ...new Set(
        items
          .map((item) =>
            String(item)
              .trim()
              .replace(/^[-*•]\s*/, "")
          )
          .filter(Boolean)
      ),
    ].slice(0, limit);
  };

  /* =========================================================
     SCORE CALCULATIONS
  ========================================================= */

  const scoreData = useMemo(() => {
    const scores = evaluations
      .map((item) =>
        Number(
          item?.evaluation?.score ??
            item?.score ??
            item?.evaluation?.result?.score ??
            item?.result?.score ??
            0
        )
      )
      .filter((score) => Number.isFinite(score));

    if (scores.length === 0) {
      return {
        average: 0,
        highest: 0,
        lowest: 0,
      };
    }

    const total = scores.reduce(
      (sum, score) => sum + score,
      0
    );

    return {
      average: Math.round(
        total / scores.length
      ),
      highest: Math.max(...scores),
      lowest: Math.min(...scores),
    };
  }, [evaluations]);

  const overallScore = scoreData.average;

  /* =========================================================
     STRENGTHS
  ========================================================= */

  const strengths = useMemo(() => {
    const allStrengths = [];

    evaluations.forEach((item) => {
      const possibleValues = [
        ...collectByKey(
          item,
          "strengths"
        ),
        ...collectByKey(
          item,
          "strength"
        ),
        ...collectByKey(
          item,
          "whatYouDidWell"
        ),
        ...collectByKey(
          item,
          "whatWentWell"
        ),
      ];

      possibleValues.forEach((value) => {
        allStrengths.push(
          ...normalizeFeedbackItems(value)
        );
      });
    });

    return uniqueItems(allStrengths);
  }, [evaluations]);

  /* =========================================================
     IMPROVEMENTS
  ========================================================= */

  const improvements = useMemo(() => {
    const allImprovements = [];

    evaluations.forEach((item) => {
      const possibleValues = [
        ...collectByKey(
          item,
          "improvements"
        ),
        ...collectByKey(
          item,
          "improvement"
        ),
        ...collectByKey(
          item,
          "areasForImprovement"
        ),
        ...collectByKey(
          item,
          "areasToImprove"
        ),
        ...collectByKey(
          item,
          "developmentAreas"
        ),
      ];

      possibleValues.forEach((value) => {
        allImprovements.push(
          ...normalizeFeedbackItems(value)
        );
      });
    });

    return uniqueItems(allImprovements);
  }, [evaluations]);

  /* =========================================================
     RECOMMENDATIONS
  ========================================================= */

  const recommendations = useMemo(() => {
    const result = [];

    if (overallScore < 50) {
      result.push(
        `Practice more ${role} interview questions and focus on giving clear, structured answers.`
      );
    } else if (overallScore < 70) {
      result.push(
        `Continue practicing ${role} interviews and improve the clarity, relevance, and depth of your answers.`
      );
    } else if (overallScore < 85) {
      result.push(
        `You have a good foundation. Practice more realistic ${role} interview scenarios to improve consistency.`
      );
    } else {
      result.push(
        `Your answers were strong overall. Continue practicing realistic ${role} interview scenarios to maintain consistency.`
      );
    }

    if (improvements.length > 0) {
      result.push(
        "Review the improvement areas identified in your answer evaluations and apply them in your next practice session."
      );
    }

    result.push(
      "Keep your answers connected to your actual experience, projects, skills, education, and responsibilities."
    );

    return result;
  }, [
    overallScore,
    role,
    improvements.length,
  ]);

  /* =========================================================
     SCORE LABEL
  ========================================================= */

  const getScoreLabel = (score) => {
    if (score >= 85) {
      return "Excellent";
    }

    if (score >= 70) {
      return "Good";
    }

    if (score >= 50) {
      return "Needs Improvement";
    }

    return "Needs More Practice";
  };

  /* =========================================================
     SCORE CLASS
  ========================================================= */

  const getScoreClass = (score) => {
    if (score >= 85) {
      return "excellent";
    }

    if (score >= 70) {
      return "good";
    }

    if (score >= 50) {
      return "average";
    }

    return "needs-improvement";
  };

  /* =========================================================
     PRACTICE AGAIN
  ========================================================= */

  const handlePracticeAgain = () => {
    navigate(
      `/career-preparation/interview/practice?experience=${encodeURIComponent(
        experience
      )}&role=${encodeURIComponent(
        role
      )}&interviewType=${encodeURIComponent(
        interviewType
      )}`
    );
  };

  /* =========================================================
     BACK TO CAREER
  ========================================================= */

  const handleBackToCareer = () => {
    navigate("/career-preparation");
  };

  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (evaluations.length === 0) {
    return (
      <div className="interview-results-page">
        <div className="interview-results-container">
          <div className="results-empty-card">
            <div className="results-empty-icon">
              📊
            </div>

            <h1>
              No Interview Results Found
            </h1>

            <p>
              Complete an interview session to
              view your performance report.
            </p>

            <button
              onClick={handleBackToCareer}
            >
              Back to Career Preparation
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="interview-results-page">
      <div className="interview-results-container">

        {/* HEADER */}

        <header className="results-header">
          <div className="results-ai-label">
            DEVFOLIO AI
          </div>

          <div className="results-icon">
            🎉
          </div>

          <h1>
            Interview Completed
          </h1>

          <p>
            You have completed your{" "}
            <strong>
              {interviewType}
            </strong>{" "}
            practice session for the{" "}
            <strong>
              {role}
            </strong>{" "}
            role.
          </p>

          <div className="results-context">
            <span>
              {experience === "experienced" ||
              experience ===
                "experienced professional"
                ? "Experienced Professional"
                : "Fresher"}
            </span>

            <span>•</span>

            <span>{role}</span>

            <span>•</span>

            <span>{interviewType}</span>
          </div>
        </header>

        {/* OVERALL SCORE */}

        <section className="overall-score-card">
          <div className="overall-score-content">

            <div className="overall-score-label">
              OVERALL PERFORMANCE
            </div>

            <div
              className={`overall-score-circle ${getScoreClass(
                overallScore
              )}`}
            >
              <strong>
                {overallScore}
              </strong>

              <span>
                /100
              </span>
            </div>

            <h2>
              {getScoreLabel(
                overallScore
              )}
            </h2>

            <p>
              Based on{" "}
              {evaluations.length}{" "}
              completed main interview
              question
              {evaluations.length === 1
                ? ""
                : "s"}.
            </p>

          </div>
        </section>

        {/* PERFORMANCE STATS */}

        <section className="results-stats-grid">

          <div className="result-stat-card">
            <span className="result-stat-icon">
              💬
            </span>

            <span className="result-stat-label">
              Questions Completed
            </span>

            <strong>
              {evaluations.length}/5
            </strong>
          </div>

          <div className="result-stat-card">
            <span className="result-stat-icon">
              🏆
            </span>

            <span className="result-stat-label">
              Highest Answer
            </span>

            <strong>
              {scoreData.highest}/100
            </strong>
          </div>

          <div className="result-stat-card">
            <span className="result-stat-icon">
              📉
            </span>

            <span className="result-stat-label">
              Lowest Answer
            </span>

            <strong>
              {scoreData.lowest}/100
            </strong>
          </div>

          <div className="result-stat-card">
            <span className="result-stat-icon">
              📈
            </span>

            <span className="result-stat-label">
              Average Score
            </span>

            <strong>
              {scoreData.average}/100
            </strong>
          </div>

        </section>

        {/* STRENGTHS */}

        <section className="results-section">
          <div className="results-section-heading">

            <span className="results-section-icon">
              💪
            </span>

            <div>
              <div className="results-section-label">
                YOUR STRENGTHS
              </div>

              <h2>
                What You Did Well
              </h2>
            </div>

          </div>

          {strengths.length > 0 ? (
            <ul className="results-list strengths-list">
              {strengths.map(
                (item, index) => (
                  <li key={index}>
                    <span>✓</span>

                    <p>{item}</p>
                  </li>
                )
              )}
            </ul>
          ) : (
            <p className="results-empty-text">
              No specific strengths were
              identified across the completed
              answers.
            </p>
          )}
        </section>

        {/* IMPROVEMENTS */}

        <section className="results-section">
          <div className="results-section-heading">

            <span className="results-section-icon">
              🔧
            </span>

            <div>
              <div className="results-section-label">
                DEVELOPMENT AREAS
              </div>

              <h2>
                What You Can Improve
              </h2>
            </div>

          </div>

          {improvements.length > 0 ? (
            <ul className="results-list improvements-list">
              {improvements.map(
                (item, index) => (
                  <li key={index}>
                    <span>!</span>

                    <p>{item}</p>
                  </li>
                )
              )}
            </ul>
          ) : (
            <p className="results-empty-text">
              No major improvement areas were
              identified across the completed
              answers.
            </p>
          )}
        </section>

        {/* RECOMMENDATIONS */}

        <section className="results-section recommendations-section">
          <div className="results-section-heading">

            <span className="results-section-icon">
              💡
            </span>

            <div>
              <div className="results-section-label">
                DEVFOLIO AI RECOMMENDATIONS
              </div>

              <h2>
                What to Practice Next
              </h2>
            </div>

          </div>

          <ul className="results-list recommendations-list">
            {recommendations.map(
              (item, index) => (
                <li key={index}>
                  <span>
                    {index + 1}
                  </span>

                  <p>{item}</p>
                </li>
              )
            )}
          </ul>
        </section>

        {/* QUESTION BREAKDOWN */}

        <section className="results-section">
          <div className="results-section-heading">

            <span className="results-section-icon">
              📋
            </span>

            <div>
              <div className="results-section-label">
                INTERVIEW BREAKDOWN
              </div>

              <h2>
                Question Performance
              </h2>
            </div>

          </div>

          <div className="question-results-list">
            {evaluations.map(
              (item, index) => {
                const score =
                  Number(
                    item?.evaluation?.score ??
                      item?.score ??
                      item?.evaluation?.result?.score ??
                      item?.result?.score ??
                      0
                  );

                const questionNumber =
                  item?.questionNumber ||
                  index + 1;

                const questionType =
                  item?.questionType ||
                  item?.evaluation?.questionType ||
                  item?.evaluation?.type ||
                  "Interview Question";

                return (
                  <div
                    className="question-result-item"
                    key={
                      item?._id ||
                      item?.id ||
                      `${questionNumber}-${index}`
                    }
                  >
                    <div className="question-result-number">
                      Q{questionNumber}
                    </div>

                    <div className="question-result-content">
                      <h3>
                        {item?.question ||
                          item?.questionText ||
                          "Interview question"}
                      </h3>

                      <span>
                        {questionType}
                      </span>
                    </div>

                    <div
                      className={`question-result-score ${getScoreClass(
                        score
                      )}`}
                    >
                      {score}/100
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </section>

        {/* ACTIONS */}

        <div className="results-actions">

          <button
            className="practice-again-button"
            onClick={handlePracticeAgain}
          >
            🔄 Practice Again
          </button>

          <button
            className="back-career-button"
            onClick={handleBackToCareer}
          >
            ← Back to Career Preparation
          </button>

        </div>

      </div>
    </div>
  );
}

export default InterviewResults;