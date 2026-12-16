import mongoose from "mongoose";
import InterviewSession from "../models/InterviewSession.js";
import AIInterviewUsage from "../models/AIInterviewUsage.js";

// =========================================================
// GET AUTHENTICATED USER ID
// =========================================================

const getAuthenticatedUserId = (req) => {
  const user = req.user;

  if (!user) {
    return null;
  }

  // If req.user itself is a MongoDB ObjectId/string
  if (
    typeof user === "string" &&
    mongoose.Types.ObjectId.isValid(user)
  ) {
    return user;
  }

  // Common authenticated user ID formats
  const userId =
    user._id ||
    user.id ||
    user.userId ||
    user.user_id ||
    null;

  if (
    userId &&
    mongoose.Types.ObjectId.isValid(String(userId))
  ) {
    return String(userId);
  }

  return null;
};

// =========================================================
// AI INTERVIEW DAILY QUOTA
// =========================================================

const DAILY_AI_SESSION_LIMIT = 2;

const AI_USAGE_TIME_ZONE =
  "Asia/Kolkata";

// =========================================================
// NORMALIZE PREPARATION MODE
// =========================================================

const normalizePreparationMode = (
  value
) => {
  const mode =
    String(value || "ai")
      .trim()
      .toLowerCase();

  if (
    mode === "question-bank" ||
    mode === "questionbank" ||
    mode === "bank"
  ) {
    return "question-bank";
  }

  return "ai";
};

// =========================================================
// NORMALIZE INTERVIEW TYPE
// =========================================================

const normalizeInterviewTypeForUsage = (
  value
) => {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 100);
};

// =========================================================
// GET INDIA CALENDAR DAY
// =========================================================

const getIndiaUsageDayKey = (
  date = new Date()
) => {
  return new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone:
        AI_USAGE_TIME_ZONE,

      year:
        "numeric",

      month:
        "2-digit",

      day:
        "2-digit",
    }
  ).format(date);
};

// =========================================================
// GET NEXT INDIA DAY START
// =========================================================

const getNextIndiaDayStart = (
  date = new Date()
) => {
  const usageDayKey =
    getIndiaUsageDayKey(date);

  const nextDay =
    new Date(
      `${usageDayKey}T00:00:00+05:30`
    );

  nextDay.setUTCDate(
    nextDay.getUTCDate() + 1
  );

  return nextDay;
};

// =========================================================
// START INTERVIEW SESSION
// =========================================================

export const startInterviewSession = async (
  req,
  res
) => {
  try {
    console.log(
      "🚀 START INTERVIEW SESSION REQUEST"
    );

    const userId =
      getAuthenticatedUserId(req);

    console.log(
      "Authenticated user ID:",
      userId
    );

    if (!userId) {
      return res.status(401).json({
        success: false,
        message:
          "Authenticated user ID was not found. Please login again.",
      });
    }

    const {
      experience,
      targetRole,
      interviewType,
      preparationMode,
    } = req.body;

    // -------------------------------------------------------
    // VALIDATE REQUEST
    // -------------------------------------------------------

    if (
      !experience ||
      !targetRole ||
      !interviewType
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Experience, target role, and interview type are required.",
      });
    }

    const safeTargetRole =
      String(targetRole)
        .trim()
        .slice(0, 200);

    const safeInterviewType =
      String(interviewType)
        .trim()
        .slice(0, 100);

    if (!safeTargetRole) {
      return res.status(400).json({
        success: false,
        message:
          "Target role is required.",
      });
    }

    if (!safeInterviewType) {
      return res.status(400).json({
        success: false,
        message:
          "Interview type is required.",
      });
    }

    // -------------------------------------------------------
    // NORMALIZE EXPERIENCE
    // -------------------------------------------------------

    const normalizedExperience =
      String(experience)
        .toLowerCase()
        .trim() === "experienced"
        ? "experienced professional"
        : "fresher";

    // -------------------------------------------------------
    // NORMALIZE PREPARATION MODE
    // -------------------------------------------------------

    const normalizedPreparationMode =
      normalizePreparationMode(
        preparationMode
      );

    const normalizedInterviewType =
      normalizeInterviewTypeForUsage(
        safeInterviewType
      );

    // -------------------------------------------------------
    // AI DAILY QUOTA CHECK
    // -------------------------------------------------------
    //
    // Only COMPLETED AI sessions consume quota.
    //
    // Starting an AI interview does not increment the
    // completed count.
    //
    // Question Bank preparation does not consume AI quota.
    // -------------------------------------------------------

    let aiUsage = null;

    if (
      normalizedPreparationMode ===
      "ai"
    ) {
      const usageDayKey =
        getIndiaUsageDayKey();

      const usage =
        await AIInterviewUsage.findOne({
          user: userId,

          interviewType:
            normalizedInterviewType,

          usageDayKey,
        }).lean();

      const used =
        Number(
          usage?.completedCount || 0
        );

      if (
        used >=
        DAILY_AI_SESSION_LIMIT
      ) {
        return res.status(429).json({
          success: false,

          code:
            "AI_DAILY_LIMIT_REACHED",

          message:
            `You have completed ${DAILY_AI_SESSION_LIMIT} AI ${normalizedInterviewType} interview sessions today. Please try this AI interview type again tomorrow.`,

          interviewType:
            normalizedInterviewType,

          limit:
            DAILY_AI_SESSION_LIMIT,

          used,

          remaining: 0,

          resetAt:
            getNextIndiaDayStart()
              .toISOString(),
        });
      }

      aiUsage = {
        limit:
          DAILY_AI_SESSION_LIMIT,

        used,

        remaining:
          DAILY_AI_SESSION_LIMIT -
          used,

        resetAt:
          getNextIndiaDayStart()
            .toISOString(),
      };
    }

    // -------------------------------------------------------
    // CREATE SESSION
    // -------------------------------------------------------

    const session =
      await InterviewSession.create({
        user: userId,

        experience:
          normalizedExperience,

        targetRole:
          safeTargetRole,

        interviewType:
          safeInterviewType,

        preparationMode:
          normalizedPreparationMode,

        status:
          "in-progress",

        questions: [],

        overallScore: 0,

        startedAt:
          new Date(),
      });

    console.log(
      "✅ Interview session created:",
      session._id
    );

    // -------------------------------------------------------
    // RESPONSE
    // -------------------------------------------------------

    return res.status(201).json({
      success: true,

      message:
        "Interview session started successfully.",

      session: {
        id: session._id,

        experience:
          session.experience,

        targetRole:
          session.targetRole,

        interviewType:
          session.interviewType,

        preparationMode:
          session.preparationMode,

        status:
          session.status,

        startedAt:
          session.startedAt,
      },

      aiUsage,
    });
  } catch (error) {
    console.error(
      "START INTERVIEW SESSION ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to start interview session.",
    });
  }
};

// =========================================================
// SAVE MAIN INTERVIEW QUESTION
// =========================================================

export const saveInterviewQuestion =
  async (req, res) => {
    try {
      const {
        sessionId,
      } = req.params;

      const {
        questionNumber,
        question,
        questionType,
        difficulty,
        answer,
        evaluation,
      } = req.body;

      // -----------------------------------------------------
      // AUTHENTICATION
      // -----------------------------------------------------

      const userId =
        getAuthenticatedUserId(req);

      if (!userId) {
        return res.status(401).json({
          success: false,
          message:
            "Authenticated user ID was not found. Please login again.",
        });
      }

      // -----------------------------------------------------
      // SESSION ID VALIDATION
      // -----------------------------------------------------

      if (!sessionId) {
        return res.status(400).json({
          success: false,
          message:
            "Interview session ID is required.",
        });
      }

      if (
        !mongoose.Types.ObjectId.isValid(
          sessionId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid interview session ID.",
        });
      }

      // -----------------------------------------------------
      // QUESTION NUMBER VALIDATION
      // -----------------------------------------------------

      const parsedQuestionNumber =
        Number(questionNumber);

      if (
        !Number.isInteger(
          parsedQuestionNumber
        ) ||
        parsedQuestionNumber < 1 ||
        parsedQuestionNumber > 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Interview question number must be between 1 and 5.",
        });
      }

      // -----------------------------------------------------
      // BASIC DATA VALIDATION
      // -----------------------------------------------------

      if (
        !question ||
        !String(question).trim()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Interview question is required.",
        });
      }

      if (
        !answer ||
        !String(answer).trim()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Interview answer is required.",
        });
      }

      if (
        !evaluation ||
        typeof evaluation !== "object"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Interview evaluation is required.",
        });
      }

      // -----------------------------------------------------
      // FIND SESSION OWNED BY USER
      // -----------------------------------------------------

      const session =
        await InterviewSession.findOne({
          _id: sessionId,
          user: userId,
        });

      if (!session) {
        return res.status(404).json({
          success: false,
          message:
            "Interview session not found.",
        });
      }

      // -----------------------------------------------------
      // SESSION STATUS
      // -----------------------------------------------------

      if (
        session.status !==
        "in-progress"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "This interview session is no longer active.",
        });
      }

      // -----------------------------------------------------
      // DUPLICATE QUESTION PROTECTION
      // -----------------------------------------------------

      const existingQuestion =
        session.questions.find(
          (item) =>
            Number(
              item.questionNumber
            ) ===
            parsedQuestionNumber
        );

      if (existingQuestion) {
        return res.status(409).json({
          success: false,
          message:
            "This question has already been saved for this interview.",
        });
      }

      // -----------------------------------------------------
      // LIMIT MAIN QUESTION COUNT
      // -----------------------------------------------------

      if (
        session.questions.length >= 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "All five main interview questions have already been saved.",
        });
      }

      // -----------------------------------------------------
      // NORMALIZE EVALUATION
      // -----------------------------------------------------

      const score = Math.min(
        Math.max(
          Math.round(
            Number(
              evaluation.score
            ) || 0
          ),
          0
        ),
        100
      );

      const allowedRatings =
        new Set([
          "Excellent",
          "Good",
          "Average",
          "Needs Improvement",
        ]);

      const rating =
        allowedRatings.has(
          evaluation.rating
        )
          ? evaluation.rating
          : score >= 85
          ? "Excellent"
          : score >= 70
          ? "Good"
          : score >= 50
          ? "Average"
          : "Needs Improvement";

      const strengths =
        Array.isArray(
          evaluation.strengths
        )
          ? evaluation.strengths
              .map((item) =>
                String(item || "")
                  .trim()
                  .slice(0, 1000)
              )
              .filter(Boolean)
              .slice(0, 8)
          : [];

      const improvements =
        Array.isArray(
          evaluation.improvements
        )
          ? evaluation.improvements
              .map((item) =>
                String(item || "")
                  .trim()
                  .slice(0, 1000)
              )
              .filter(Boolean)
              .slice(0, 8)
          : [];

      const betterApproach =
        String(
          evaluation.betterApproach ||
            ""
        )
          .trim()
          .slice(0, 3000);

      const sampleImprovedAnswer =
        String(
          evaluation.sampleImprovedAnswer ||
            ""
        )
          .trim()
          .slice(0, 8000);

      const followUpQuestion =
        String(
          evaluation.followUpQuestion ||
            ""
        )
          .trim()
          .slice(0, 2000);

      // -----------------------------------------------------
      // CREATE QUESTION DATA
      // -----------------------------------------------------

      const questionData = {
        questionNumber:
          parsedQuestionNumber,

        question:
          String(question)
            .trim()
            .slice(0, 5000),

        questionType:
          String(
            questionType || ""
          )
            .trim()
            .slice(0, 200),

        difficulty:
          String(
            difficulty || "Medium"
          )
            .trim()
            .slice(0, 50),

        answer:
          String(answer)
            .trim()
            .slice(0, 8000),

        score,

        rating,

        strengths,

        improvements,

        betterApproach,

        sampleImprovedAnswer,

        followUpQuestion,

        followUpAnswer: "",
      };

      // -----------------------------------------------------
      // SAVE QUESTION
      // -----------------------------------------------------

      session.questions.push(
        questionData
      );

      await session.save();

      console.log(
        "✅ Interview question saved:",
        questionData.questionNumber
      );

      return res.status(200).json({
        success: true,

        message:
          "Interview question saved successfully.",

        question:
          questionData,
      });
    } catch (error) {
      console.error(
        "SAVE INTERVIEW QUESTION ERROR:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to save interview question.",
      });
    }
  };

// =========================================================
// SAVE FOLLOW-UP ANSWER
// =========================================================

export const saveFollowUpAnswer =
  async (req, res) => {
    try {
      const {
        sessionId,
      } = req.params;

      const {
        questionNumber,
        followUpAnswer,
      } = req.body;

      // -----------------------------------------------------
      // AUTHENTICATION
      // -----------------------------------------------------

      const userId =
        getAuthenticatedUserId(req);

      if (!userId) {
        return res.status(401).json({
          success: false,
          message:
            "Authenticated user ID was not found. Please login again.",
        });
      }

      // -----------------------------------------------------
      // SESSION ID
      // -----------------------------------------------------

      if (!sessionId) {
        return res.status(400).json({
          success: false,
          message:
            "Interview session ID is required.",
        });
      }

      if (
        !mongoose.Types.ObjectId.isValid(
          sessionId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid interview session ID.",
        });
      }

      // -----------------------------------------------------
      // QUESTION NUMBER
      // -----------------------------------------------------

      const parsedQuestionNumber =
        Number(questionNumber);

      if (
        !Number.isInteger(
          parsedQuestionNumber
        ) ||
        parsedQuestionNumber < 1 ||
        parsedQuestionNumber > 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Interview question number must be between 1 and 5.",
        });
      }

      // -----------------------------------------------------
      // FOLLOW-UP ANSWER
      // -----------------------------------------------------

      const safeFollowUpAnswer =
        String(
          followUpAnswer || ""
        )
          .trim()
          .slice(0, 8000);

      if (!safeFollowUpAnswer) {
        return res.status(400).json({
          success: false,
          message:
            "Follow-up answer is required.",
        });
      }

      // -----------------------------------------------------
      // FIND USER'S SESSION
      // -----------------------------------------------------

      const session =
        await InterviewSession.findOne({
          _id: sessionId,
          user: userId,
        });

      if (!session) {
        return res.status(404).json({
          success: false,
          message:
            "Interview session not found.",
        });
      }

      // -----------------------------------------------------
      // SESSION STATUS
      // -----------------------------------------------------

      if (
        session.status !==
        "in-progress"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "This interview session is no longer active.",
        });
      }

      // -----------------------------------------------------
      // FIND MAIN QUESTION
      // -----------------------------------------------------

      const mainQuestion =
        session.questions.find(
          (item) =>
            Number(
              item.questionNumber
            ) ===
            parsedQuestionNumber
        );

      if (!mainQuestion) {
        return res.status(404).json({
          success: false,
          message:
            "Main interview question was not found.",
        });
      }

      // -----------------------------------------------------
      // ENSURE FOLLOW-UP EXISTS
      // -----------------------------------------------------

      if (
        !mainQuestion.followUpQuestion
      ) {
        return res.status(400).json({
          success: false,
          message:
            "No follow-up question exists for this interview question.",
        });
      }

      // -----------------------------------------------------
      // DUPLICATE FOLLOW-UP PROTECTION
      // -----------------------------------------------------

      if (
        mainQuestion.followUpAnswer
      ) {
        return res.status(409).json({
          success: false,
          message:
            "A follow-up answer has already been saved for this question.",
        });
      }

      // -----------------------------------------------------
      // SAVE FOLLOW-UP ANSWER
      // -----------------------------------------------------

      mainQuestion.followUpAnswer =
        safeFollowUpAnswer;

      await session.save();

      console.log(
        "✅ Interview follow-up answer saved:",
        parsedQuestionNumber
      );

      return res.status(200).json({
        success: true,

        message:
          "Follow-up answer saved successfully.",
      });
    } catch (error) {
      console.error(
        "SAVE FOLLOW-UP ANSWER ERROR:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to save follow-up answer.",
      });
    }
  };

// =========================================================
// COMPLETE INTERVIEW SESSION
// =========================================================

export const completeInterviewSession =
  async (req, res) => {
    try {
      const {
        sessionId,
      } = req.params;

      // -----------------------------------------------------
      // AUTHENTICATION
      // -----------------------------------------------------

      const userId =
        getAuthenticatedUserId(req);

      if (!userId) {
        return res.status(401).json({
          success: false,
          message:
            "Authenticated user ID was not found. Please login again.",
        });
      }

      // -----------------------------------------------------
      // SESSION ID VALIDATION
      // -----------------------------------------------------

      if (!sessionId) {
        return res.status(400).json({
          success: false,
          message:
            "Interview session ID is required.",
        });
      }

      if (
        !mongoose.Types.ObjectId.isValid(
          sessionId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid interview session ID.",
        });
      }

      // -----------------------------------------------------
      // FIND USER'S SESSION
      // -----------------------------------------------------

      const session =
        await InterviewSession.findOne({
          _id: sessionId,
          user: userId,
        });

      if (!session) {
        return res.status(404).json({
          success: false,
          message:
            "Interview session not found.",
        });
      }

      // -----------------------------------------------------
      // ALREADY COMPLETED
      // -----------------------------------------------------

      if (
        session.status ===
        "completed"
      ) {
        return res.status(200).json({
          success: true,

          message:
            "Interview was already completed.",

          session,
        });
      }

      // -----------------------------------------------------
      // SESSION MUST BE ACTIVE
      // -----------------------------------------------------

      if (
        session.status !==
        "in-progress"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "This interview session cannot be completed.",
        });
      }

      // -----------------------------------------------------
      // REQUIRE EXACTLY 5 MAIN QUESTIONS
      // -----------------------------------------------------

      if (
        session.questions.length !== 5
      ) {
        return res.status(400).json({
          success: false,
          message:
            "The interview can only be completed after all five main questions have been evaluated.",
        });
      }

      // -----------------------------------------------------
      // VERIFY QUESTION NUMBERS
      // -----------------------------------------------------

      const questionNumbers =
        session.questions.map(
          (item) =>
            Number(
              item.questionNumber
            )
        );

      const expectedNumbers = [
        1,
        2,
        3,
        4,
        5,
      ];

      const hasAllQuestions =
        expectedNumbers.every(
          (number) =>
            questionNumbers.includes(
              number
            )
        );

      if (!hasAllQuestions) {
        return res.status(400).json({
          success: false,
          message:
            "The interview session must contain evaluated questions 1 through 5 before completion.",
        });
      }

      // -----------------------------------------------------
      // CALCULATE OVERALL SCORE
      // -----------------------------------------------------

      const totalScore =
        session.questions.reduce(
          (total, item) =>
            total +
            (Number(
              item.score
            ) || 0),
          0
        );

      const overallScore =
        Math.round(
          totalScore / 5
        );

      // -----------------------------------------------------
      // SAVE FINAL SCORE
      // -----------------------------------------------------

      session.overallScore =
        Math.min(
          Math.max(
            overallScore,
            0
          ),
          100
        );

      // =====================================================
      // AI DAILY QUOTA
      // =====================================================
      //
      // Only COMPLETED AI interviews consume the quota.
      //
      // Question Bank interviews do not consume it.
      // =====================================================

      const sessionPreparationMode =
        normalizePreparationMode(
          session.preparationMode
        );

      let aiUsage = null;

      if (
        sessionPreparationMode ===
        "ai"
      ) {
        const usageDayKey =
          getIndiaUsageDayKey();

        const normalizedInterviewType =
          normalizeInterviewTypeForUsage(
            session.interviewType
          );

        // ---------------------------------------------------
        // FIND OR CREATE TODAY'S USAGE DOCUMENT
        // ---------------------------------------------------

        let usage =
          await AIInterviewUsage.findOne({
            user: userId,

            interviewType:
              normalizedInterviewType,

            usageDayKey,
          });

        if (!usage) {
          try {
            usage =
              await AIInterviewUsage.create({
                user: userId,

                interviewType:
                  normalizedInterviewType,

                usageDayKey,

                completedCount: 0,

                completedSessionIds: [],

                lastCompletedAt:
                  null,
              });
          } catch (createError) {
            // Handle simultaneous creation safely.

            if (
              createError?.code ===
              11000
            ) {
              usage =
                await AIInterviewUsage.findOne({
                  user: userId,

                  interviewType:
                    normalizedInterviewType,

                  usageDayKey,
                });
            } else {
              throw createError;
            }
          }
        }

        // ---------------------------------------------------
        // CHECK WHETHER THIS SESSION WAS ALREADY COUNTED
        // ---------------------------------------------------

        const alreadyCounted =
          usage.completedSessionIds.some(
            (completedSessionId) =>
              String(
                completedSessionId
              ) ===
              String(
                session._id
              )
          );

        if (
          alreadyCounted
        ) {
          aiUsage = {
            limit:
              DAILY_AI_SESSION_LIMIT,

            used:
              usage.completedCount,

            remaining:
              Math.max(
                DAILY_AI_SESSION_LIMIT -
                  usage.completedCount,
                0
              ),

            resetAt:
              getNextIndiaDayStart()
                .toISOString(),
          };
        } else {

          // -------------------------------------------------
          // ATOMIC QUOTA INCREMENT
          // -------------------------------------------------

          const updatedUsage =
            await AIInterviewUsage.findOneAndUpdate(
              {
                _id:
                  usage._id,

                completedCount: {
                  $lt:
                    DAILY_AI_SESSION_LIMIT,
                },

                completedSessionIds: {
                  $ne:
                    session._id,
                },
              },
              {
                $inc: {
                  completedCount: 1,
                },

                $addToSet: {
                  completedSessionIds:
                    session._id,
                },

                $set: {
                  lastCompletedAt:
                    new Date(),
                },
              },
              {
                new: true,
              }
            );

          // -------------------------------------------------
          // QUOTA EXHAUSTED
          // -------------------------------------------------

          if (!updatedUsage) {
            return res.status(429).json({
              success: false,

              code:
                "AI_DAILY_LIMIT_REACHED",

              message:
                `You have already completed ${DAILY_AI_SESSION_LIMIT} AI ${normalizedInterviewType} interview sessions today. This interview cannot be completed again today.`,

              interviewType:
                normalizedInterviewType,

              limit:
                DAILY_AI_SESSION_LIMIT,

              used:
                DAILY_AI_SESSION_LIMIT,

              remaining: 0,

              resetAt:
                getNextIndiaDayStart()
                  .toISOString(),
            });
          }

          aiUsage = {
            limit:
              DAILY_AI_SESSION_LIMIT,

            used:
              updatedUsage.completedCount,

            remaining:
              Math.max(
                DAILY_AI_SESSION_LIMIT -
                  updatedUsage.completedCount,
                0
              ),

            resetAt:
              getNextIndiaDayStart()
                .toISOString(),
          };
        }
      }

      // -----------------------------------------------------
      // MARK SESSION COMPLETED
      // -----------------------------------------------------

      session.status =
        "completed";

      session.completedAt =
        new Date();

      await session.save();

      console.log(
        "✅ Interview session completed:",
        session._id
      );

      return res.status(200).json({
        success: true,

        message:
          "Interview completed successfully.",

        session,

        aiUsage,
      });
    } catch (error) {
      console.error(
        "COMPLETE INTERVIEW SESSION ERROR:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to complete interview session.",
      });
    }
  };

// =========================================================
// GET INTERVIEW SESSION
// =========================================================

export const getInterviewSession =
  async (req, res) => {
    try {
      const {
        sessionId,
      } = req.params;

      // -----------------------------------------------------
      // AUTHENTICATION
      // -----------------------------------------------------

      const userId =
        getAuthenticatedUserId(req);

      if (!userId) {
        return res.status(401).json({
          success: false,
          message:
            "Authenticated user ID was not found. Please login again.",
        });
      }

      // -----------------------------------------------------
      // SESSION ID VALIDATION
      // -----------------------------------------------------

      if (!sessionId) {
        return res.status(400).json({
          success: false,
          message:
            "Interview session ID is required.",
        });
      }

      if (
        !mongoose.Types.ObjectId.isValid(
          sessionId
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid interview session ID.",
        });
      }

      // -----------------------------------------------------
      // FIND SESSION OWNED BY USER
      // -----------------------------------------------------

      const session =
        await InterviewSession.findOne({
          _id: sessionId,
          user: userId,
        }).lean();

      if (!session) {
        return res.status(404).json({
          success: false,
          message:
            "Interview session not found.",
        });
      }

      return res.status(200).json({
        success: true,
        session,
      });
    } catch (error) {
      console.error(
        "GET INTERVIEW SESSION ERROR:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch interview session.",
      });
    }
  };