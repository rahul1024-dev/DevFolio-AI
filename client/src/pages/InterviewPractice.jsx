import { apiFetch } from "../api/apiClient";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useSearchParams,
  useNavigate,
} from "react-router-dom";

import "./InterviewPractice.css";

function InterviewPractice() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const experience =
    searchParams.get("experience") || "fresher";

  const role =
    searchParams.get("role") || "General";

  const interviewType =
    searchParams.get("interviewType") ||
    "HR Interview";

  const rawPreparationMode =
    searchParams.get("mode") || "ai";

  const preparationMode =
    String(rawPreparationMode)
      .toLowerCase()
      .trim() === "question-bank"
      ? "question-bank"
      : "ai";

  const TOTAL_QUESTIONS = 5;

  const AI_API_URL =
    "/api/ai";

  const INTERVIEW_API_URL =
    "/api/interview";

  const CAREER_QUESTIONS_API_URL =
    "/api/career-questions";

  // =========================================================
  // SESSION
  // =========================================================

  const [sessionId, setSessionId] =
    useState("");

  const [sessionStarting, setSessionStarting] =
    useState(true);

  const [completingInterview, setCompletingInterview] =
    useState(false);

  const sessionStartedRef =
    useRef(false);

  const submittingAnswerRef =
    useRef(false);

  // =========================================================
  // QUESTION
  // =========================================================

  const [question, setQuestion] =
    useState("");

  const [questionType, setQuestionType] =
    useState("");

  const [difficulty, setDifficulty] =
    useState("");

  const [questionReason, setQuestionReason] =
    useState("");

  const [questionReferencePoints, setQuestionReferencePoints] =
    useState([]);

  const [questionNumber, setQuestionNumber] =
    useState(1);

  const [isFollowUp, setIsFollowUp] =
    useState(false);

  // =========================================================
  // QUESTION BANK STATE
  // =========================================================

  const [questionSource, setQuestionSource] =
    useState("");

  const [questionBankAnswer, setQuestionBankAnswer] =
    useState("");

  const [questionBankExplanation, setQuestionBankExplanation] =
    useState("");

  const [questionBankKeyPoints, setQuestionBankKeyPoints] =
    useState([]);

  const [showBankReference, setShowBankReference] =
    useState(false);

  const questionBankCacheRef =
    useRef([]);

  const questionBankLoadedRef =
    useRef(false);

  const usedBankQuestionIdsRef =
    useRef(new Set());

  // =========================================================
  // ANSWER
  // =========================================================

  const [answer, setAnswer] =
    useState("");

  // =========================================================
  // EVALUATION
  // =========================================================

  const [evaluation, setEvaluation] =
    useState(null);

  const [interviewEvaluations, setInterviewEvaluations] =
    useState([]);

  // =========================================================
  // CONVERSATION
  // =========================================================

  const [conversation, setConversation] =
    useState([]);

  // =========================================================
  // LOADING
  // =========================================================

  const [loadingQuestion, setLoadingQuestion] =
    useState(false);

  const [evaluating, setEvaluating] =
    useState(false);

  const [error, setError] =
    useState("");

  const [completedQuestions, setCompletedQuestions] =
    useState(0);

  // =========================================================
  // AI IMPROVED ANSWER
  // =========================================================

  const [showImprovedAnswer, setShowImprovedAnswer] =
    useState(false);

  // =========================================================
  // TOKEN
  // =========================================================


  // =========================================================
  // RESPONSE PARSER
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

  // =========================================================
  // NORMALIZE EXPERIENCE FOR QUESTION BANK
  // =========================================================

  const getQuestionBankExperience = () => {
    return (
      String(experience)
        .toLowerCase()
        .trim() === "experienced"
        ? "experienced professional"
        : "fresher"
    );
  };

  // =========================================================
  // NORMALIZE INTERVIEW TYPE FOR QUESTION BANK
  // =========================================================

  const getQuestionBankInterviewType = () => {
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
  // NORMALIZE REFERENCE POINTS
  // =========================================================

  const normalizeReferencePoints = (
    value
  ) => {
    if (!Array.isArray(value)) {
      return [];
    }

    return value
      .map((item) =>
        String(item || "").trim()
      )
      .filter(Boolean);
  };

  // =========================================================
  // LOAD QUESTION BANK
  // =========================================================

  const loadQuestionBank = async () => {
    if (
      questionBankLoadedRef.current
    ) {
      return questionBankCacheRef.current;
    }

    const bankInterviewType =
      getQuestionBankInterviewType();

    if (
      !bankInterviewType ||
      !role.trim()
    ) {
      questionBankCacheRef.current =
        [];

      questionBankLoadedRef.current =
        true;

      return [];
    }

    try {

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

      if (
        response.status === 404
      ) {
        questionBankCacheRef.current =
          [];

        questionBankLoadedRef.current =
          true;

        return [];
      }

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
            "Failed to load Question Bank."
        );
      }

      const questions =
        Array.isArray(
          data.questions
        )
          ? data.questions.filter(
              (item) =>
                item &&
                item._id &&
                item.question
            )
          : [];

      questionBankCacheRef.current =
        questions;

      questionBankLoadedRef.current =
        true;

      console.log(
        `📚 Question Bank loaded: ${questions.length} questions`
      );

      return questions;
    } catch (error) {
      console.error(
        "Question Bank loading error:",
        error
      );

      questionBankCacheRef.current =
        [];

      questionBankLoadedRef.current =
        true;

      return [];
    }
  };

  // =========================================================
  // GET NEXT QUESTION FROM QUESTION BANK
  // =========================================================

  const getQuestionFromBank = async () => {
    if (
      preparationMode !==
      "question-bank"
    ) {
      return null;
    }

    const bankInterviewType =
      getQuestionBankInterviewType();

    if (
      !bankInterviewType ||
      !role.trim()
    ) {
      return null;
    }

    const questions =
      await loadQuestionBank();

    if (!questions.length) {
      return null;
    }

    const availableQuestions =
      questions.filter(
        (item) =>
          item &&
          item._id &&
          !usedBankQuestionIdsRef.current.has(
            String(item._id)
          )
      );

    if (
      !availableQuestions.length
    ) {
      console.log(
        "📚 Question Bank exhausted."
      );

      return null;
    }

    const randomIndex =
      Math.floor(
        Math.random() *
          availableQuestions.length
      );

    const selectedQuestion =
      availableQuestions[
        randomIndex
      ];

    usedBankQuestionIdsRef.current.add(
      String(
        selectedQuestion._id
      )
    );

    console.log(
      "📚 Using Question Bank question:",
      selectedQuestion.question
    );

    return selectedQuestion;
  };

  // =========================================================
  // START INTERVIEW SESSION
  // =========================================================

  const startInterviewSession =
    async () => {
      try {
        setSessionStarting(true);
        setError("");


        const response =
          await apiFetch(
            `${INTERVIEW_API_URL}/session`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

              },

              body:
                JSON.stringify({
                  experience,

                  targetRole:
                    role,

                  interviewType,

                  preparationMode,
                }),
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
              "Failed to start interview session."
          );
        }

        const newSessionId =
          data.session?.id ||
          data.session?._id;

        if (!newSessionId) {
          throw new Error(
            "Interview session was created but no session ID was returned."
          );
        }

        setSessionId(
          newSessionId
        );

        console.log(
          "✅ Interview session started:",
          {
            sessionId:
              newSessionId,

            preparationMode,

            interviewType,
          }
        );

        return newSessionId;
      } catch (error) {
        console.error(
          "Start interview session error:",
          error
        );

        setError(
          error.message ||
            "Unable to start interview session."
        );

        return null;
      } finally {
        setSessionStarting(
          false
        );
      }
    };

  // =========================================================
  // SAVE QUESTION TO MONGODB
  // =========================================================

  const saveQuestionToMongoDB =
    async ({
      currentSessionId,
      currentQuestionNumber,
      currentQuestion,
      currentQuestionType,
      currentDifficulty,
      currentAnswer,
      currentEvaluation,
    }) => {
      try {
        if (!currentSessionId) {
          return false;
        }


        const response =
          await apiFetch(
            `${INTERVIEW_API_URL}/session/${currentSessionId}/question`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

              },

              body:
                JSON.stringify({
                  questionNumber:
                    currentQuestionNumber,

                  question:
                    currentQuestion,

                  questionType:
                    currentQuestionType,

                  difficulty:
                    currentDifficulty,

                  answer:
                    currentAnswer,

                  evaluation:
                    currentEvaluation,
                }),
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
              "Failed to save interview question."
          );
        }

        return true;
      } catch (error) {
        console.error(
          "Save interview question error:",
          error
        );

        return false;
      }
    };

  // =========================================================
  // COMPLETE INTERVIEW SESSION
  // =========================================================

  const completeInterviewSession =
    async (
      currentSessionId
    ) => {
      try {
        if (
          !currentSessionId
        ) {
          throw new Error(
            "Interview session ID is missing."
          );
        }


        setCompletingInterview(
          true
        );

        const response =
          await apiFetch(
            `${INTERVIEW_API_URL}/session/${currentSessionId}/complete`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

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
              "Failed to complete interview session."
          );
        }

        return (
          data.session || null
        );
      } catch (error) {
        console.error(
          "Complete interview session error:",
          error
        );

        setError(
          error.message ||
            "Unable to complete interview session."
        );

        return null;
      } finally {
        setCompletingInterview(
          false
        );
      }
    };

  // =========================================================
  // LOAD QUESTION
  // =========================================================

  const loadQuestion =
    async (
      number,
      currentConversation
    ) => {
      try {
        if (
          number < 1 ||
          number > TOTAL_QUESTIONS
        ) {
          return;
        }

        setLoadingQuestion(
          true
        );

        setError("");

        setEvaluation(
          null
        );

        setAnswer("");

        setShowImprovedAnswer(
          false
        );

        setShowBankReference(
          false
        );

        setQuestionSource(
          ""
        );

        setQuestionBankAnswer(
          ""
        );

        setQuestionBankExplanation(
          ""
        );

        setQuestionBankKeyPoints(
          []
        );

        setQuestionReferencePoints(
          []
        );

        setQuestionReason(
          ""
        );

        setIsFollowUp(
          false
        );

        setQuestionNumber(
          number
        );


        // =====================================================
        // QUESTION BANK PREPARATION
        // =====================================================

        if (
          preparationMode ===
          "question-bank"
        ) {
          console.log(
            "📚 Loading Question Bank preparation."
          );

          const bankQuestion =
            await getQuestionFromBank();

          if (!bankQuestion) {
            throw new Error(
              "A matching Question Bank question could not be found. Please try again."
            );
          }

          setQuestion(
            bankQuestion.question
          );

          setQuestionType(
            bankQuestion.questionType ||
              bankQuestion.interviewType ||
              bankQuestion.category ||
              getQuestionBankInterviewType() ||
              "Question Bank"
          );

          setDifficulty(
            bankQuestion.difficulty ||
              "Medium"
          );

          setQuestionReason(
            ""
          );

          setQuestionSource(
            "Question Bank"
          );

          setQuestionReferencePoints(
            normalizeReferencePoints(
              bankQuestion.referencePoints
            )
          );

          setQuestionBankAnswer(
            bankQuestion.sampleAnswer ||
              ""
          );

          setQuestionBankExplanation(
            bankQuestion.explanation ||
              ""
          );

          setQuestionBankKeyPoints(
            Array.isArray(
              bankQuestion.keyPoints
            )
              ? bankQuestion.keyPoints
              : []
          );

          setQuestionNumber(
            number
          );

          return;
        }

        // =====================================================
        // AI PREPARATION
        // =====================================================

        console.log(
          "🤖 Loading AI interview preparation."
        );

        const response =
          await apiFetch(
            `${AI_API_URL}/interview/question`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

              },

              body:
                JSON.stringify({
                  experience,

                  role,

                  interviewType,

                  questionNumber:
                    number,

                  conversation:
                    currentConversation ||
                    [],
                }),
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
              "Failed to generate interview question."
          );
        }

        const generatedQuestion =
          data.question?.question ||
          "";

        setQuestion(
          generatedQuestion
        );

        setQuestionType(
          data.question?.questionType ||
            "General"
        );

        setDifficulty(
          data.question?.difficulty ||
            "Medium"
        );

        setQuestionReason(
          data.question?.reason ||
            ""
        );

        setQuestionReferencePoints(
          normalizeReferencePoints(
            data.question?.referencePoints
          )
        );

        setQuestionSource(
          "AI Generated"
        );

        setQuestionBankAnswer(
          ""
        );

        setQuestionBankExplanation(
          ""
        );

        setQuestionBankKeyPoints(
          []
        );

        setQuestionNumber(
          data.context?.questionNumber ||
            number
        );

        setIsFollowUp(
          false
        );
      } catch (error) {
        console.error(
          "Load interview question error:",
          error
        );

        setError(
          error.message ||
            "Unable to load interview question."
        );
      } finally {
        setLoadingQuestion(
          false
        );
      }
    };

  // =========================================================
  // INITIALIZE INTERVIEW
  // =========================================================

  useEffect(() => {
    const initializeInterview =
      async () => {
        if (
          sessionStartedRef.current
        ) {
          return;
        }

        sessionStartedRef.current =
          true;

        const newSessionId =
          await startInterviewSession();

        if (
          !newSessionId
        ) {
          return;
        }

        await loadQuestion(
          1,
          []
        );
      };

    initializeInterview();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================================================
  // SUBMIT ANSWER
  // =========================================================

  const handleSubmitAnswer =
    async () => {
      const trimmedAnswer =
        answer.trim();

      if (!trimmedAnswer) {
        setError(
          "Please write an answer before submitting."
        );

        return;
      }

      if (!question) {
        setError(
          "There is no interview question to answer."
        );

        return;
      }

      if (
        submittingAnswerRef.current
      ) {
        return;
      }

      submittingAnswerRef.current =
        true;

      try {
        setEvaluating(
          true
        );

        setError("");

        setEvaluation(
          null
        );

        setShowImprovedAnswer(
          false
        );


        const currentQuestionNumber =
          questionNumber;

        const currentQuestion =
          question;

        const currentQuestionType =
          questionType;

        const currentDifficulty =
          difficulty;

        const currentIsFollowUp =
          isFollowUp;

        const response =
          await apiFetch(
            `${AI_API_URL}/interview/evaluate`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

              },

              body:
                JSON.stringify({
                  experience,

                  role,

                  interviewType,

                  question:
                    currentQuestion,

                  answer:
                    trimmedAnswer,
                }),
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
              "Failed to evaluate your answer."
          );
        }

        const result =
          data.evaluation ||
          {};

        setEvaluation(
          result
        );

        if (
          !currentIsFollowUp
        ) {
          setInterviewEvaluations(
            (prev) => [
              ...prev,

              {
                questionNumber:
                  currentQuestionNumber,

                question:
                  currentQuestion,

                questionType:
                  currentQuestionType,

                difficulty:
                  currentDifficulty,

                answer:
                  trimmedAnswer,

                evaluation:
                  result,
              },
            ]
          );

          if (sessionId) {
            await saveQuestionToMongoDB(
              {
                currentSessionId:
                  sessionId,

                currentQuestionNumber:
                  currentQuestionNumber,

                currentQuestion:
                  currentQuestion,

                currentQuestionType:
                  currentQuestionType,

                currentDifficulty:
                  currentDifficulty,

                currentAnswer:
                  trimmedAnswer,

                currentEvaluation:
                  result,
              }
            );
          }
        }

        setConversation(
          (prev) => [
            ...prev,

            {
              role:
                "assistant",

              content:
                currentQuestion,

              questionType:
                currentIsFollowUp
                  ? "Follow-up Question"
                  : currentQuestionType,
            },

            {
              role:
                "user",

              content:
                trimmedAnswer,
            },
          ]
        );

        if (
          !currentIsFollowUp
        ) {
          setCompletedQuestions(
            (prev) =>
              Math.min(
                prev + 1,
                TOTAL_QUESTIONS
              )
          );
        }
      } catch (error) {
        console.error(
          "Evaluate interview answer error:",
          error
        );

        setError(
          error.message ||
            "Unable to evaluate your answer."
        );
      } finally {
        submittingAnswerRef.current =
          false;

        setEvaluating(
          false
        );
      }
    };

  // =========================================================
  // NEXT QUESTION
  // =========================================================

  const handleNextQuestion =
    async () => {
      if (
        loadingQuestion ||
        evaluating ||
        completingInterview
      ) {
        return;
      }

      if (
        questionNumber >=
        TOTAL_QUESTIONS
      ) {
        return;
      }

      const nextNumber =
        questionNumber + 1;

      await loadQuestion(
        nextNumber,
        conversation
      );
    };

  // =========================================================
  // FOLLOW-UP
  // =========================================================

  const handleFollowUpQuestion =
    () => {
      if (
        !evaluation?.followUpQuestion
      ) {
        return;
      }

      const followUp =
        evaluation.followUpQuestion;

      setQuestion(
        followUp
      );

      setQuestionType(
        "Follow-up Question"
      );

      setDifficulty(
        "Medium"
      );

      setQuestionReason(
        "This follow-up is based on your previous answer."
      );

      setQuestionReferencePoints(
        []
      );

      setQuestionSource(
        "AI Generated"
      );

      setQuestionBankAnswer(
        ""
      );

      setQuestionBankExplanation(
        ""
      );

      setQuestionBankKeyPoints(
        []
      );

      setShowBankReference(
        false
      );

      setAnswer(
        ""
      );

      setEvaluation(
        null
      );

      setShowImprovedAnswer(
        false
      );

      setError(
        ""
      );

      setIsFollowUp(
        true
      );
    };

  // =========================================================
  // FINISH INTERVIEW
  // =========================================================

  const handleFinishInterview =
    async () => {
      if (
        completedQuestions <
        TOTAL_QUESTIONS
      ) {
        setError(
          "Please complete all five main interview questions before finishing the interview."
        );

        return;
      }

      if (!sessionId) {
        setError(
          "Interview session ID is missing. Please restart the interview."
        );

        return;
      }

      if (
        evaluating ||
        completingInterview
      ) {
        return;
      }

      const completedSession =
        await completeInterviewSession(
          sessionId
        );

      if (
        !completedSession
      ) {
        return;
      }

      navigate(
        "/career-preparation/interview/results",
        {
          state: {
            sessionId,

            experience,

            role,

            interviewType,

            preparationMode,

            evaluations:
              interviewEvaluations,

            session:
              completedSession,
          },
        }
      );
    };

  // =========================================================
  // SCORE CLASS
  // =========================================================

  const getScoreClass =
    (score) => {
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

  // =========================================================
  // LIST RENDERER
  // =========================================================

  const renderList =
    (
      items,
      emptyText
    ) => {
      if (
        !Array.isArray(items) ||
        items.length === 0
      ) {
        return (
          <p className="interview-empty">
            {emptyText}
          </p>
        );
      }

      return (
        <ul className="interview-list">
          {items.map(
            (
              item,
              index
            ) => (
              <li
                key={index}
              >
                {item}
              </li>
            )
          )}
        </ul>
      );
    };

  // =========================================================
  // PROGRESS
  // =========================================================

  const progress =
    Math.min(
      (completedQuestions /
        TOTAL_QUESTIONS) *
        100,
      100
    );

  const showFinishButton =
    completedQuestions ===
      TOTAL_QUESTIONS &&
    Boolean(evaluation);

  // =========================================================
  // REFERENCE CARD VISIBILITY
  // =========================================================

  const hasAIReference =
    preparationMode === "ai" &&
    !isFollowUp &&
    (
      questionReferencePoints.length > 0 ||
      Boolean(questionReason)
    );

  const hasQuestionBankReference =
    preparationMode === "question-bank" &&
    (
      questionReferencePoints.length > 0 ||
      Boolean(questionBankAnswer) ||
      Boolean(questionBankExplanation) ||
      questionBankKeyPoints.length > 0
    );

  const showReferenceCard =
    !loadingQuestion &&
    !sessionStarting &&
    question &&
    !isFollowUp &&
    (
      hasAIReference ||
      hasQuestionBankReference
    );

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="interview-practice-page">

      <div className="interview-practice-container">

        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="interview-practice-header">

          <button
            className="interview-back-button"
            onClick={() =>
              navigate(
                `/career-preparation/interview/types?experience=${encodeURIComponent(
                  experience
                )}&role=${encodeURIComponent(
                  role
                )}&mode=${encodeURIComponent(
                  preparationMode
                )}`
              )
            }
            disabled={
              evaluating ||
              completingInterview
            }
          >
            ← Back
          </button>

          <div className="interview-header-content">

            <div className="interview-icon">

              {preparationMode ===
              "question-bank"
                ? "📚"
                : "🤖"}

            </div>

            <div className="interview-heading">

              <div className="interview-ai-label">

                {preparationMode ===
                "question-bank"
                  ? "DEVFOLIO QUESTION BANK"
                  : "DEVFOLIO AI"}

              </div>

              <h1>

                {preparationMode ===
                "question-bank"
                  ? "Question Bank Practice"
                  : "AI Interview Practice"}

              </h1>

              <p>

                {preparationMode ===
                  "question-bank" && (
                    <>
                      Practice curated{" "}
                      <strong>
                        {interviewType}
                      </strong>{" "}
                      questions for the{" "}
                      <strong>
                        {role}
                      </strong>{" "}
                      role.
                    </>
                  )}

                {preparationMode ===
                  "ai" && (
                    <>
                      Practice a realistic{" "}
                      <strong>
                        {interviewType}
                      </strong>{" "}
                      for the{" "}
                      <strong>
                        {role}
                      </strong>{" "}
                      role.
                    </>
                  )}

              </p>

            </div>

          </div>

        </header>

        {/* ===================================================
            CONTEXT
        =================================================== */}

        <section className="interview-context-card">

          <div className="context-item">

            <span>
              Experience
            </span>

            <strong>
              {experience ===
              "experienced"
                ? "Experienced Professional"
                : "Fresher"}
            </strong>

          </div>

          <div className="context-divider" />

          <div className="context-item">

            <span>
              Target Role
            </span>

            <strong>
              {role}
            </strong>

          </div>

          <div className="context-divider" />

          <div className="context-item">

            <span>
              Interview
            </span>

            <strong>
              {interviewType}
            </strong>

          </div>

          <div className="context-divider" />

          <div className="context-item">

            <span>
              Completed
            </span>

            <strong>
              {completedQuestions}/
              {TOTAL_QUESTIONS}
            </strong>

          </div>

        </section>

        {/* ===================================================
            SESSION STARTING
        =================================================== */}

        {sessionStarting && (

          <div className="interview-error">

            <div className="error-icon">
              ⏳
            </div>

            <div className="error-content">

              <strong>
                Starting interview session
              </strong>

              <p>
                Preparing your secure interview
                session...
              </p>

            </div>

          </div>

        )}

        {/* ===================================================
            PROGRESS
        =================================================== */}

        <div className="interview-progress">

          <div className="progress-top">

            <span>
              Interview Progress
            </span>

            <strong>
              {Math.round(
                progress
              )}
              %
            </strong>

          </div>

          <div className="progress-track">

            <div
              className="progress-fill"
              style={{
                width:
                  `${progress}%`,
              }}
            />

          </div>

        </div>

        {/* ===================================================
            ERROR
        =================================================== */}

        {error && (

          <div className="interview-error">

            <div className="error-icon">
              ⚠️
            </div>

            <div className="error-content">

              <strong>
                Something went wrong
              </strong>

              <p>
                {error}
              </p>

            </div>

            <button
              className="error-retry-button"
              onClick={() => {

                setError("");

                loadQuestion(
                  questionNumber,
                  conversation
                );

              }}
              disabled={
                loadingQuestion ||
                evaluating ||
                completingInterview
              }
            >
              Try Again
            </button>

          </div>

        )}

        {/* ===================================================
            QUESTION
        =================================================== */}

        <section className="interview-question-card">

          <div className="question-card-top">

            <div className="question-meta">

              <span className="question-number">

                {isFollowUp
                  ? `Follow-up • Question ${questionNumber}`
                  : `Question ${questionNumber}`}

              </span>

              {questionType && (

                <span className="question-type">

                  {questionType}

                </span>

              )}

              {questionSource && (

                <span className="question-source">

                  {questionSource ===
                  "Question Bank"
                    ? "📚 Question Bank"
                    : "🤖 AI Generated"}

                </span>

              )}

            </div>

            {difficulty && (

              <span
                className={`difficulty-badge difficulty-${difficulty.toLowerCase()}`}
              >
                {difficulty}
              </span>

            )}

          </div>

          {loadingQuestion ||
          sessionStarting ? (

            <div className="question-loading">

              <div className="loading-spinner">
                <span />
              </div>

              <h3>
                Loading your interview question
              </h3>

              <p>
                Finding a question for your{" "}
                <strong>
                  {role}
                </strong>{" "}
                {interviewType.toLowerCase()}.
              </p>

            </div>

          ) : (

            <>

              <div className="ai-question-label">

                {questionSource ===
                "Question Bank"
                  ? "📚 DEVFOLIO QUESTION BANK"
                  : "🤖 AI INTERVIEWER"}

              </div>

              <div className="question-content">

                <h2>

                  {question ||
                    "Your interview question will appear here."}

                </h2>

              </div>

            </>

          )}

        </section>

        {/* ===================================================
            SHARED REFERENCE / GUIDANCE
        =================================================== */}

        {showReferenceCard && (

          <section
            className={`interview-reference-card ${
              preparationMode ===
              "ai"
                ? "reference-ai"
                : "reference-question-bank"
            }`}
          >

            {/* =================================================
                REFERENCE HEADER
            ================================================= */}

            <div className="interview-reference-header">

              <div className="interview-reference-heading">

                <div className="interview-reference-label">

                  {preparationMode ===
                  "ai"
                    ? "🤖 AI INTERVIEWER"
                    : "📚 QUESTION BANK"}

                </div>

                <h3>

                  {preparationMode ===
                  "ai"
                    ? "Think first. Use the reference points to structure your answer."
                    : "Think first. Reveal the reference when you're ready."}

                </h3>

                <p>

                  {preparationMode ===
                  "ai"
                    ? "These points are specific to this question and are meant to guide your thinking without giving you the answer."
                    : "The reference helps you compare and improve your answer. Your answer can still be different."}

                </p>

              </div>

              <button
                type="button"
                className="interview-reference-toggle"
                onClick={() =>
                  setShowBankReference(
                    (prev) =>
                      !prev
                  )
                }
              >

                {showBankReference
                  ? "Hide Reference"
                  : preparationMode ===
                    "ai"
                  ? "Show Guidance"
                  : "Show Reference"}

              </button>

            </div>

            {/* =================================================
                REFERENCE CONTENT
            ================================================= */}

            {showBankReference && (

              <div className="interview-reference-content">

                {/* =================================================
                    AI REFERENCE POINTS
                ================================================= */}

                {preparationMode ===
                  "ai" && (

                    <div className="interview-reference-item">

                      <div className="interview-reference-item-title">

                        <span>
                          📌
                        </span>

                        <h4>
                          Reference Points
                        </h4>

                      </div>

                      {questionReferencePoints.length >
                      0 ? (

                        renderList(
                          questionReferencePoints,
                          "No reference points available for this question."
                        )

                      ) : (

                        <div className="interview-reference-text">

                          {questionReason ||
                            "Think about the main responsibility, relevant skills, practical examples, and the outcome you would discuss in your answer."}

                        </div>

                      )}

                    </div>

                )}

                {/* =================================================
                    AI QUESTION REASON
                ================================================= */}

                {preparationMode ===
                  "ai" &&
                  questionReason && (

                    <div className="interview-reference-item">

                      <div className="interview-reference-item-title">

                        <span>
                          💡
                        </span>

                        <h4>
                          Why this question?
                        </h4>

                      </div>

                      <div className="interview-reference-text">

                        {questionReason}

                      </div>

                    </div>

                )}

                {/* =================================================
                    QUESTION BANK REFERENCE POINTS
                ================================================= */}

                {preparationMode ===
                  "question-bank" &&
                  questionReferencePoints.length >
                    0 && (

                    <div className="interview-reference-item">

                      <div className="interview-reference-item-title">

                        <span>
                          📌
                        </span>

                        <h4>
                          Reference Points
                        </h4>

                      </div>

                      {renderList(
                        questionReferencePoints,
                        "No reference points available."
                      )}

                    </div>

                )}

                {/* =================================================
                    QUESTION BANK SAMPLE ANSWER
                ================================================= */}

                {preparationMode ===
                  "question-bank" &&
                  questionBankAnswer && (

                    <div className="interview-reference-item">

                      <div className="interview-reference-item-title">

                        <span>
                          📝
                        </span>

                        <h4>
                          Sample Answer
                        </h4>

                      </div>

                      <div className="interview-reference-text">

                        {questionBankAnswer}

                      </div>

                    </div>

                )}

                {/* =================================================
                    QUESTION BANK EXPLANATION
                ================================================= */}

                {preparationMode ===
                  "question-bank" &&
                  questionBankExplanation && (

                    <div className="interview-reference-item">

                      <div className="interview-reference-item-title">

                        <span>
                          💡
                        </span>

                        <h4>
                          Explanation
                        </h4>

                      </div>

                      <div className="interview-reference-text">

                        {questionBankExplanation}

                      </div>

                    </div>

                )}

                {/* =================================================
                    QUESTION BANK KEY POINTS
                ================================================= */}

                {preparationMode ===
                  "question-bank" &&
                  questionBankKeyPoints.length >
                    0 && (

                    <div className="interview-reference-item">

                      <div className="interview-reference-item-title">

                        <span>
                          🎯
                        </span>

                        <h4>
                          Key Points
                        </h4>

                      </div>

                      {renderList(
                        questionBankKeyPoints,
                        "No key points available."
                      )}

                    </div>

                )}

              </div>

            )}

          </section>

        )}

        {/* ===================================================
            ANSWER
        =================================================== */}

        {!loadingQuestion &&
          !sessionStarting &&
          question &&
          !evaluation && (

            <section className="answer-card">

              <div className="answer-header">

                <div>

                  <div className="answer-label">

                    {isFollowUp
                      ? "YOUR FOLLOW-UP RESPONSE"
                      : "YOUR RESPONSE"}

                  </div>

                  <h2>

                    {isFollowUp
                      ? "Continue the conversation"
                      : "Tell the interviewer"}

                  </h2>

                  <p>
                    Answer naturally using only
                    your real background and
                    experience.
                  </p>

                </div>

                <span className="answer-limit">
                  {answer.length}/8000
                </span>

              </div>

              <textarea
                className="interview-answer-input"
                value={answer}
                onChange={(e) =>
                  setAnswer(
                    e.target.value
                  )
                }
                placeholder={
                  isFollowUp
                    ? "Answer the follow-up question here..."
                    : "Type your answer here..."
                }
                maxLength={8000}
                disabled={
                  evaluating ||
                  completingInterview
                }
              />

              <div className="answer-actions">

                <span className="answer-hint">
                  💡 Take your time. A clear,
                  honest answer is better than a
                  perfect-sounding answer.
                </span>

                <button
                  className="submit-answer-button"
                  onClick={
                    handleSubmitAnswer
                  }
                  disabled={
                    evaluating ||
                    completingInterview ||
                    !answer.trim()
                  }
                >

                  {evaluating
                    ? "🤖 Evaluating..."
                    : "Submit Answer →"}

                </button>

              </div>

            </section>

          )}

        {/* ===================================================
            EVALUATION
        =================================================== */}

        {evaluation && (

          <section className="evaluation-card">

            <div className="evaluation-header">

              <div>

                <div className="evaluation-label">
                  AI EVALUATION
                </div>

                <h2>
                  Your Answer Review
                </h2>

                <div className="evaluation-rating">

                  {evaluation.rating ||
                    "Not available"}

                </div>

              </div>

              <div
                className={`evaluation-score ${getScoreClass(
                  evaluation.score || 0
                )}`}
              >

                <strong>
                  {evaluation.score || 0}
                </strong>

                <span>
                  /100
                </span>

              </div>

            </div>

            {/* =================================================
                STRENGTHS / IMPROVEMENTS
            ================================================= */}

            <div className="evaluation-grid">

              <div className="evaluation-section strengths-section">

                <h3>

                  <span>
                    💪
                  </span>

                  What You Did Well

                </h3>

                {renderList(
                  evaluation.strengths,
                  "No specific strengths identified."
                )}

              </div>

              <div className="evaluation-section improvements-section">

                <h3>

                  <span>
                    🔧
                  </span>

                  What You Can Improve

                </h3>

                {renderList(
                  evaluation.improvements,
                  "No specific improvements identified."
                )}

              </div>

            </div>

            {/* =================================================
                BETTER APPROACH
            ================================================= */}

            {evaluation.betterApproach && (

              <div className="evaluation-section full-section">

                <h3>
                  🎯 Better Approach
                </h3>

                <div className="evaluation-text-box">

                  {evaluation.betterApproach}

                </div>

              </div>

            )}

            {/* =================================================
                AI IMPROVED ANSWER
            ================================================= */}

            {evaluation.sampleImprovedAnswer && (

              <div className="evaluation-section full-section">

                <div className="sample-answer-header">

                  <h3>
                    📝 Example Improved Answer
                  </h3>

                  <button
                    type="button"
                    onClick={() =>
                      setShowImprovedAnswer(
                        (prev) =>
                          !prev
                      )
                    }
                  >

                    {showImprovedAnswer
                      ? "Hide"
                      : "Show"}

                  </button>

                </div>

                {showImprovedAnswer && (

                  <div className="evaluation-text-box sample-answer">

                    {
                      evaluation.sampleImprovedAnswer
                    }

                  </div>

                )}

              </div>

            )}

            {/* =================================================
                FOLLOW-UP
            ================================================= */}

            {evaluation.followUpQuestion && (

              <div className="follow-up-card">

                <div>

                  <div className="follow-up-label">
                    🤖 AI FOLLOW-UP
                  </div>

                  <h3>
                    {evaluation.followUpQuestion}
                  </h3>

                </div>

                <button
                  onClick={
                    handleFollowUpQuestion
                  }
                  disabled={
                    evaluating ||
                    completingInterview
                  }
                >
                  Answer Follow-up →
                </button>

              </div>

            )}

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="evaluation-actions">

              {questionNumber <
                TOTAL_QUESTIONS && (

                <button
                  className="next-question-button"
                  onClick={
                    handleNextQuestion
                  }
                  disabled={
                    evaluating ||
                    completingInterview
                  }
                >
                  Next Question →
                </button>

              )}

              {showFinishButton && (

                <button
                  className="finish-interview-button"
                  onClick={
                    handleFinishInterview
                  }
                  disabled={
                    completingInterview ||
                    evaluating
                  }
                >

                  {completingInterview
                    ? "Completing Interview..."
                    : "Finish Interview"}

                </button>

              )}

            </div>

          </section>

        )}

        {/* ===================================================
            SAFETY
        =================================================== */}

        <div className="interview-safety-note">

          <span>
            🛡️
          </span>

          <p>

            <strong>
              Practice with your real information.
            </strong>{" "}

            DevFolio AI will never invent your
            experience, skills, projects,
            achievements, or responsibilities.

          </p>

        </div>

      </div>

    </div>
  );
}

export default InterviewPractice;