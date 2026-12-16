import { apiFetch } from "../api/apiClient";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import "./GroupDiscussion.css";



function GroupDiscussion() {
  const navigate = useNavigate();

  const [searchParams, setSearchParams] =
    useSearchParams();

  // =========================================================
  // DEVFOLIO-AI CONTEXT
  // =========================================================

  const experience =
    searchParams.get("experience") || "fresher";

  const role =
    searchParams.get("role") || "";

  // =========================================================
  // SESSION
  // =========================================================

  const [session, setSession] = useState(null);

  const [messages, setMessages] = useState([]);

  const [userMessage, setUserMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [starting, setStarting] = useState(true);

  const [completing, setCompleting] = useState(false);

  const [evaluation, setEvaluation] = useState(null);

  const [error, setError] = useState("");

  const sessionStartedRef = useRef(false);

  const messagesEndRef = useRef(null);

  // =========================================================
  // PARTICIPANTS
  // =========================================================

  const participants = [
    {
      id: "participant1",
      name: "Participant 1",
      role: "Practical Thinker",
      avatar: "P1",
      icon: "💬",
    },
    {
      id: "participant2",
      name: "Participant 2",
      role: "Critical Thinker",
      avatar: "P2",
      icon: "🧠",
    },
    {
      id: "participant3",
      name: "Participant 3",
      role: "Balanced Contributor",
      avatar: "P3",
      icon: "🤝",
    },
    {
      id: "moderator",
      name: "Moderator",
      role: "Discussion Moderator",
      avatar: "AI",
      icon: "🤖",
    },
  ];

  // =========================================================
  // TOKEN
  // =========================================================


  // =========================================================
  // SESSION NORMALIZER
  // =========================================================

  const normalizeSession = (sessionData) => {
    if (!sessionData) {
      return null;
    }

    return {
      ...sessionData,
      id: sessionData.id || sessionData._id,
    };
  };

  // =========================================================
  // AUTO SCROLL
  // =========================================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // =========================================================
  // START OR RESTORE DISCUSSION
  // =========================================================

  const startDiscussion = async () => {
    try {
      setStarting(true);
      setError("");


      // -----------------------------------------------------
      // CHECK FOR AN EXISTING SESSION
      // -----------------------------------------------------

      const existingSessionId =
        searchParams.get("sessionId");

      if (existingSessionId) {
        const response = await apiFetch(
          `/api/group-discussion/session/${encodeURIComponent(
            existingSessionId
          )}`,
          {
            method: "GET",
            headers: {

            },
          }
        );

        const data = await response.json();

        if (
          !response.ok ||
          !data.success ||
          !data.session
        ) {
          throw new Error(
            data.message ||
              "Unable to restore your previous discussion."
          );
        }

        const restoredSession =
          normalizeSession(data.session);

        if (!restoredSession?.id) {
          throw new Error(
            "The restored session does not contain a valid ID."
          );
        }

        setSession(restoredSession);

        setMessages(
          restoredSession.discussion || []
        );

        // Show results again if the session is completed.
        if (
          restoredSession.status === "completed"
        ) {
          setEvaluation(
            restoredSession.evaluation || null
          );
        } else {
          setEvaluation(null);
        }

        console.log(
          "Existing Group Discussion restored:",
          restoredSession.id
        );

        return;
      }

      // -----------------------------------------------------
      // START A NEW SESSION
      // -----------------------------------------------------

      if (!role.trim()) {
        throw new Error(
          "Target role was not selected. Please return to Career Preparation and select a role."
        );
      }

      const normalizedExperience =
        experience.toLowerCase().trim() ===
        "experienced"
          ? "experienced"
          : "fresher";

      console.log(
        "Starting DevFolio-AI Group Discussion:",
        {
          experience: normalizedExperience,
          targetRole: role.trim(),
        }
      );

      const response = await apiFetch(
        `/api/group-discussion/start`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",

          },
          body: JSON.stringify({
            experience: normalizedExperience,
            targetRole: role.trim(),
          }),
        }
      );

      const data = await response.json();

      if (
        !response.ok ||
        !data.success ||
        !data.session
      ) {
        throw new Error(
          data.message ||
            "Failed to start group discussion."
        );
      }

      const newSession =
        normalizeSession(data.session);

      if (!newSession?.id) {
        throw new Error(
          "The server did not return a valid session ID."
        );
      }

      setSession(newSession);

      setMessages([]);

      setEvaluation(null);

      // -----------------------------------------------------
      // SAVE SESSION ID IN URL
      // -----------------------------------------------------

      setSearchParams(
        (previousParams) => {
          const nextParams =
            new URLSearchParams(previousParams);

          nextParams.set(
            "sessionId",
            newSession.id
          );

          return nextParams;
        },
        {
          replace: true,
        }
      );

    } catch (error) {
      console.error(
        "Start or restore discussion error:",
        error
      );

      setError(
        error.message ||
          "Failed to start or restore group discussion."
      );
    } finally {
      setStarting(false);
    }
  };

  // =========================================================
  // START OR RESTORE ONCE
  // =========================================================

  useEffect(() => {
    if (sessionStartedRef.current) {
      return;
    }

    sessionStartedRef.current = true;

    startDiscussion();
  }, []);

  // =========================================================
  // SEND MESSAGE
  // =========================================================

  const sendMessage = async () => {
    const message = userMessage.trim();

    if (
      !message ||
      !session ||
      loading ||
      completing
    ) {
      return;
    }

    try {
      setLoading(true);
      setError("");


      const sessionId =
        session.id || session._id;

      if (!sessionId) {
        throw new Error(
          "Discussion session ID is missing."
        );
      }

      const studentMessage = {
        speaker: "student",
        speakerName: "You",
        message,
        timestamp: new Date().toISOString(),
      };

      setMessages((previous) => [
        ...previous,
        studentMessage,
      ]);

      setUserMessage("");

      const response = await apiFetch(
        `/api/group-discussion/message`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",

          },
          body: JSON.stringify({
            sessionId,
            message,
          }),
        }
      );

      const data = await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Failed to generate AI response."
        );
      }

      if (data.responses?.length) {
        const aiMessages =
          data.responses.map((item) => ({
            ...item,
            timestamp:
              item.timestamp ||
              new Date().toISOString(),
          }));

        setMessages((previous) => [
          ...previous,
          ...aiMessages,
        ]);
      }
    } catch (error) {
      console.error(
        "Send message error:",
        error
      );

      setError(
        error.message ||
          "Failed to send your response."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // COMPLETE DISCUSSION
  // =========================================================

  const completeDiscussion = async () => {
    if (
      !session ||
      completing ||
      loading
    ) {
      return;
    }

    try {
      setCompleting(true);
      setError("");


      const sessionId =
        session.id || session._id;

      if (!sessionId) {
        throw new Error(
          "Discussion session ID is missing."
        );
      }

      const response = await apiFetch(
        `/api/group-discussion/complete/${encodeURIComponent(
          sessionId
        )}`,
        {
          method: "POST",
          headers: {

          },
        }
      );

      const data = await response.json();

      if (
        !response.ok ||
        !data.success ||
        !data.session
      ) {
        throw new Error(
          data.message ||
            "Failed to complete discussion."
        );
      }

      const completedSession =
        normalizeSession(data.session);

      setSession(completedSession);

      setEvaluation(
        completedSession.evaluation || null
      );

      setMessages(
        completedSession.discussion || []
      );

      // Keep the session ID in the URL.
      // Refreshing this page will restore these results.
      setSearchParams(
        (previousParams) => {
          const nextParams =
            new URLSearchParams(previousParams);

          nextParams.set(
            "sessionId",
            completedSession.id
          );

          return nextParams;
        },
        {
          replace: true,
        }
      );

    } catch (error) {
      console.error(
        "Complete discussion error:",
        error
      );

      setError(
        error.message ||
          "Failed to complete discussion."
      );
    } finally {
      setCompleting(false);
    }
  };

  // =========================================================
  // BACK TO INTERVIEW PREPARATION
  // =========================================================

  const handleBack = () => {
    navigate(
      `/career-preparation/interview/prepare?experience=${encodeURIComponent(
        experience
      )}&role=${encodeURIComponent(role)}`
    );
  };

  // =========================================================
  // ENTER KEY
  // =========================================================

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      sendMessage();
    }
  };

  // =========================================================
  // GET PARTICIPANT INFO
  // =========================================================

  const getParticipant = (speaker) => {
    return (
      participants.find(
        (participant) =>
          participant.id === speaker
      ) || {
        id: speaker,
        name: speaker,
        role: "AI Participant",
        avatar: "AI",
        icon: "🤖",
      }
    );
  };

  // =========================================================
  // STARTING SCREEN
  // =========================================================

  if (starting) {
    return (
      <div className="gd-page gd-loading-page">
        <div className="gd-loading-card">
          <div className="gd-loading-logo">
            🤖
          </div>

          <div className="gd-ai-label">
            DEVFOLIO-AI
          </div>

          <h1>
            Preparing your Group Discussion
          </h1>

          <p>
            AI is creating a realistic discussion
            environment based on your selected role
            and experience level.
          </p>

          <div className="gd-loader"></div>

          <div className="gd-loading-context">
            <div>
              <span>
                Experience
              </span>

              <strong>
                {experience === "fresher"
                  ? "🎓 Fresher"
                  : "💼 Experienced Professional"}
              </strong>
            </div>

            <div>
              <span>
                Target Role
              </span>

              <strong>
                🎯 {role || "Selected Role"}
              </strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR SCREEN WHEN SESSION CANNOT BE RESTORED
  // =========================================================

  if (error && !session) {
    return (
      <div className="gd-page gd-loading-page">
        <div className="gd-loading-card">
          <div className="gd-loading-logo">
            ⚠️
          </div>

          <div className="gd-ai-label">
            DEVFOLIO-AI
          </div>

          <h1>
            Unable to load discussion
          </h1>

          <p>
            {error}
          </p>

          <button
            className="gd-primary-button"
            onClick={handleBack}
          >
            Back to Career Preparation
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // RESULTS SCREEN
  // =========================================================

  if (evaluation) {
    return (
      <div className="gd-page">
        <div className="gd-results-container">
          <div className="gd-results-header">
            <button
              className="gd-text-button"
              onClick={handleBack}
            >
              ← Back to Career Preparation
            </button>

            <div className="gd-results-brand">
              <span className="gd-brand-mark">
                D
              </span>

              <span>
                DevFolio-AI
              </span>
            </div>

            <div className="gd-results-title-row">
              <div>
                <span className="gd-ai-label">
                  AI GROUP DISCUSSION
                </span>

                <h1>
                  Discussion Results
                </h1>

                <p>
                  Here's how your performance was
                  evaluated during this session.
                </p>
              </div>

              <div className="gd-result-role-card">
                <span>
                  TARGET ROLE
                </span>

                <strong>
                  {role || session?.targetRole}
                </strong>

                <small>
                  {experience === "fresher"
                    ? "🎓 Fresher"
                    : "💼 Experienced Professional"}
                </small>
              </div>
            </div>
          </div>

          <div className="gd-result-topic-card">
            <div className="gd-section-label">
              DISCUSSION TOPIC
            </div>

            <h2>
              {session?.topic}
            </h2>
          </div>

          <div className="gd-overall-grid">
            <div className="gd-overall-score-card">
              <span>
                OVERALL SCORE
              </span>

              <div className="gd-big-score">
                {evaluation.overallScore}
                <small>
                  /100
                </small>
              </div>

              <p>
                Based on your complete
                group discussion.
              </p>
            </div>

            <div className="gd-result-summary">
              <div className="gd-summary-item">
                <span>
                  PARTICIPATION
                </span>

                <strong>
                  {evaluation.participation}
                </strong>
              </div>

              <div className="gd-summary-item">
                <span>
                  COMMUNICATION
                </span>

                <strong>
                  {evaluation.communication}
                </strong>
              </div>

              <div className="gd-summary-item">
                <span>
                  COLLABORATION
                </span>

                <strong>
                  {evaluation.collaboration}
                </strong>
              </div>

              <div className="gd-summary-item">
                <span>
                  REASONING
                </span>

                <strong>
                  {evaluation.reasoning}
                </strong>
              </div>
            </div>
          </div>

          <section className="gd-results-section">
            <div className="gd-results-section-heading">
              <span>
                PERFORMANCE
              </span>

              <h2>
                Performance Breakdown
              </h2>

              <p>
                Detailed scores across the major
                group discussion skills.
              </p>
            </div>

            <div className="gd-performance-grid">
              <Score
                label="Communication"
                value={evaluation.communication}
              />

              <Score
                label="Clarity"
                value={evaluation.clarity}
              />

              <Score
                label="Relevance"
                value={evaluation.relevance}
              />

              <Score
                label="Reasoning"
                value={evaluation.reasoning}
              />

              <Score
                label="Opinion Support"
                value={evaluation.opinionSupport}
              />

              <Score
                label="Counter Argument"
                value={evaluation.counterArgumentHandling}
              />

              <Score
                label="Listening"
                value={evaluation.listeningResponsiveness}
              />

              <Score
                label="Participation"
                value={evaluation.participation}
              />

              <Score
                label="Collaboration"
                value={evaluation.collaboration}
              />

              <Score
                label="Professional Behavior"
                value={evaluation.professionalBehavior}
              />

              <Score
                label="Adaptability"
                value={evaluation.adaptability}
              />
            </div>
          </section>

          <div className="gd-feedback-grid">
            <FeedbackCard
              icon="💪"
              title="Your Strengths"
              items={evaluation.strengths}
            />

            <FeedbackCard
              icon="🎯"
              title="Areas to Improve"
              items={evaluation.improvements}
            />
          </div>

          <div className="gd-large-feedback">
            <FeedbackCard
              icon="📝"
              title="Discussion Summary"
              text={
                evaluation.discussionSummary ||
                evaluation.summary
              }
            />

            <FeedbackCard
              icon="🔎"
              title="Detailed Feedback"
              text={
                evaluation.detailedFeedback ||
                evaluation.feedback
              }
            />

            <FeedbackCard
              icon="🚀"
              title="Better Approach"
              text={evaluation.betterApproach}
            />

            <FeedbackCard
              icon="💡"
              title="Recommendations"
              items={evaluation.recommendations}
            />
          </div>

          <div className="gd-result-actions">
            <button
              className="gd-secondary-button"
              onClick={handleBack}
            >
              Practice Another Interview
            </button>

            <button
              className="gd-primary-button"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN GROUP DISCUSSION PAGE
  // =========================================================

  return (
    <div className="gd-page">
      <div className="gd-shell">

        {/* TOP NAV */}

        <header className="gd-topbar">
          <div className="gd-brand">
            <div className="gd-brand-mark">
              D
            </div>

            <div>
              <strong>
                DevFolio-AI
              </strong>

              <span>
                Career Preparation
              </span>
            </div>
          </div>

          <div className="gd-topbar-center">
            <div className="gd-breadcrumb">
              Career Preparation
              <span>
                /
              </span>
              Group Discussion
            </div>
          </div>

          <button
            className="gd-exit-button"
            onClick={handleBack}
            disabled={loading || completing}
          >
            Exit
          </button>
        </header>

        {/* MAIN AREA */}

        <main className="gd-main">

          {/* HERO */}

          <section className="gd-hero">
            <div>
              <div className="gd-live-pill">
                <span className="gd-live-dot"></span>
                LIVE DISCUSSION
              </div>

              <h1>
                Group Discussion Practice
              </h1>

              <p>
                Present your ideas, respond to different
                viewpoints, and demonstrate professional
                communication in a realistic AI-powered
                discussion.
              </p>
            </div>

            <div className="gd-context-cards">
              <div className="gd-context-card">
                <span>
                  EXPERIENCE
                </span>

                <strong>
                  {experience === "fresher"
                    ? "🎓 Fresher"
                    : "💼 Experienced"}
                </strong>
              </div>

              <div className="gd-context-card">
                <span>
                  TARGET ROLE
                </span>

                <strong>
                  🎯 {role || session?.targetRole}
                </strong>
              </div>
            </div>
          </section>

          {/* TOPIC */}

          <section className="gd-topic-card">
            <div className="gd-topic-left">
              <div className="gd-topic-icon">
                💡
              </div>

              <div>
                <span>
                  TODAY'S DISCUSSION TOPIC
                </span>

                <h2>
                  {session?.topic}
                </h2>
              </div>
            </div>

            <div className="gd-topic-status">
              AI Generated
            </div>
          </section>

          {/* CONTENT GRID */}

          <div className="gd-content-grid">

            {/* LEFT SIDEBAR */}

            <aside className="gd-sidebar">
              <div className="gd-sidebar-card">
                <div className="gd-sidebar-heading">
                  <span>
                    PARTICIPANTS
                  </span>

                  <div className="gd-participant-count">
                    4
                  </div>
                </div>

                <div className="gd-participants">
                  {participants.map((participant) => (
                    <div
                      className="gd-participant"
                      key={participant.id}
                    >
                      <div className="gd-avatar">
                        {participant.avatar}
                      </div>

                      <div className="gd-participant-info">
                        <strong>
                          {participant.name}
                        </strong>

                        <span>
                          {participant.role}
                        </span>
                      </div>
                    </div>
                  ))}

                  <div className="gd-you-participant">
                    <div className="gd-you-avatar">
                      YOU
                    </div>

                    <div className="gd-participant-info">
                      <strong>
                        You
                      </strong>

                      <span>
                        Candidate
                      </span>
                    </div>

                    <span className="gd-you-live">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>

              <div className="gd-sidebar-card">
                <div className="gd-sidebar-heading">
                  <span>
                    DISCUSSION TIPS
                  </span>
                </div>

                <div className="gd-tips">
                  <div>
                    <span>01</span>

                    <p>
                      State your opinion clearly.
                    </p>
                  </div>

                  <div>
                    <span>02</span>

                    <p>
                      Support your ideas with reasoning.
                    </p>
                  </div>

                  <div>
                    <span>03</span>

                    <p>
                      Listen and respond to others.
                    </p>
                  </div>

                  <div>
                    <span>04</span>

                    <p>
                      Keep the discussion professional.
                    </p>
                  </div>
                </div>
              </div>

              <div className="gd-ai-note">
                <div className="gd-ai-note-icon">
                  🤖
                </div>

                <div>
                  <strong>
                    AI Evaluation
                  </strong>

                  <p>
                    Your performance will be evaluated
                    after you finish the discussion.
                  </p>
                </div>
              </div>
            </aside>

            {/* MAIN CHAT */}

            <section className="gd-discussion-card">
              <div className="gd-discussion-header">
                <div>
                  <div className="gd-discussion-title">
                    <span className="gd-online-dot"></span>
                    Discussion Room
                  </div>

                  <p>
                    Respond naturally as the discussion
                    develops.
                  </p>
                </div>

                <div className="gd-message-count">
                  {messages.length}

                  <span>
                    contributions
                  </span>
                </div>
              </div>

              <div className="gd-chat-area">
                {messages.length === 0 && (
                  <div className="gd-empty-state">
                    <div className="gd-empty-icon">
                      🗣️
                    </div>

                    <h3>
                      You're opening the discussion
                    </h3>

                    <p>
                      Start by sharing your position on
                      the topic. Avoid one-line answers
                      and explain why you think that way.
                    </p>
                  </div>
                )}

                {messages.map((message, index) => {
                  const isStudent =
                    message.speaker === "student";

                  const participant =
                    getParticipant(message.speaker);

                  return (
                    <div
                      key={`${
                        message.timestamp || index
                      }-${index}`}
                      className={
                        isStudent
                          ? "gd-message-row gd-message-student-row"
                          : "gd-message-row"
                      }
                    >
                      {!isStudent && (
                        <div className="gd-message-avatar">
                          {participant.avatar}
                        </div>
                      )}

                      <div
                        className={
                          isStudent
                            ? "gd-message-bubble gd-message-bubble-student"
                            : "gd-message-bubble"
                        }
                      >
                        <div className="gd-message-meta">
                          <strong>
                            {isStudent
                              ? "You"
                              : participant.name}
                          </strong>

                          {!isStudent && (
                            <span>
                              {participant.role}
                            </span>
                          )}
                        </div>

                        <p>
                          {message.message}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="gd-message-row">
                    <div className="gd-message-avatar">
                      AI
                    </div>

                    <div className="gd-thinking-bubble">
                      <span></span>
                      <span></span>
                      <span></span>

                      <small>
                        AI participants are thinking
                      </small>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* COMPOSER */}

              <div className="gd-composer">
                <div className="gd-composer-label">
                  YOUR RESPONSE
                </div>

                <textarea
                  value={userMessage}
                  onChange={(event) =>
                    setUserMessage(event.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  placeholder="Share your thoughts with the group..."
                  disabled={loading || completing}
                  rows={4}
                />

                <div className="gd-composer-footer">
                  <span>
                    Enter to send · Shift + Enter
                    for a new line
                  </span>

                  <button
                    className="gd-send-button"
                    onClick={sendMessage}
                    disabled={
                      !userMessage.trim() ||
                      loading ||
                      completing
                    }
                  >
                    {loading
                      ? "Sending..."
                      : "Send Response"}

                    <span>
                      →
                    </span>
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* BOTTOM ACTION */}

          <div className="gd-bottom-action">
            <div>
              <strong>
                Ready to finish?
              </strong>

              <p>
                Your complete discussion will be
                analyzed by DevFolio-AI.
              </p>
            </div>

            <button
              className="gd-finish-button"
              onClick={completeDiscussion}
              disabled={
                completing ||
                loading ||
                messages.length === 0
              }
            >
              {completing
                ? "Generating Evaluation..."
                : "Finish Discussion →"}
            </button>
          </div>

          {/* ERROR */}

          {error && (
            <div className="gd-error">
              <strong>
                Something went wrong
              </strong>

              <span>
                {error}
              </span>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// =========================================================
// SCORE COMPONENT
// =========================================================

function Score({
  label,
  value,
}) {
  const safeValue =
    Number.isFinite(Number(value))
      ? Math.max(0, Math.min(100, Number(value)))
      : 0;

  return (
    <div className="gd-score-card">
      <div className="gd-score-top">
        <span>
          {label}
        </span>

        <strong>
          {safeValue}
          <small>
            /100
          </small>
        </strong>
      </div>

      <div className="gd-progress-track">
        <div
          className="gd-progress-fill"
          style={{
            width: `${safeValue}%`,
          }}
        ></div>
      </div>
    </div>
  );
}

// =========================================================
// FEEDBACK CARD
// =========================================================

function FeedbackCard({
  icon,
  title,
  items,
  text,
}) {
  if (
    !text &&
    (!Array.isArray(items) || items.length === 0)
  ) {
    return null;
  }

  return (
    <div className="gd-feedback-card">
      <div className="gd-feedback-heading">
        <div className="gd-feedback-icon">
          {icon}
        </div>

        <h3>
          {title}
        </h3>
      </div>

      {text && (
        <p className="gd-feedback-text">
          {text}
        </p>
      )}

      {Array.isArray(items) &&
        items.length > 0 && (
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {item}
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}

export default GroupDiscussion;

