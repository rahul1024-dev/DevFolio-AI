import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
import CareerQuestion from "../models/CareerQuestion.js";

dotenv.config();

// =========================================================
// DNS FIX FOR MONGODB ATLAS
// =========================================================

dns.setServers([
  "8.8.8.8",
  "1.1.1.1",
]);

// =========================================================
// OFFICIAL ROLES
// =========================================================

const ROLES = [
  "Software Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "QA / Testing",
  "DevOps Engineer",
  "AI Engineer",
  "Cybersecurity Engineer",
  "Cybersecurity Analyst",
  "Cloud Engineer",
  "Cloud Architect",
  "Data Analyst",
  "Business Analyst",
  "Business Development Executive",
  "Data Scientist",
  "Product Analyst",
  "Data Engineer",
  "Machine Learning Engineer",
  "Embedded Engineer",
  "Electronics Engineer",
  "Electrical Engineer",
  "VLSI Engineer",
  "Robotics Engineer",
  "HR / Recruiter",
  "Marketing Executive",
  "Project Coordinator",
  "Operations Executive",
  "Product Manager",
  "Sustainability / Environmental Specialist",
  "Renewable Energy Engineer",
];

const EXPERIENCE_LEVELS = [
  "fresher",
  "experienced professional",
];

const INTERVIEW_TYPES = [
  "HR",
  "Technical",
  "Role-Specific",
  "Behavioral",
  "Managerial",
  "Group Discussion",
];

// =========================================================
// EXPECTED QUESTION BANK STRUCTURE
// =========================================================

// 30 roles
const EXPECTED_ROLES = 30;

// 2 experience levels
const EXPECTED_EXPERIENCE_LEVELS = 2;

// 25 questions per role + experience level
const QUESTIONS_PER_ROLE_EXPERIENCE = 25;

// 30 × 2 × 25 = 1500
const EXPECTED_TOTAL_QUESTIONS =
  EXPECTED_ROLES *
  EXPECTED_EXPERIENCE_LEVELS *
  QUESTIONS_PER_ROLE_EXPERIENCE;

// =========================================================
// EXPECTED INTERVIEW-TYPE DISTRIBUTION
//
// The seed/expansion structure is intended to produce:
//
// HR                 = 5
// Technical          = 4
// Role-Specific      = 4
// Behavioral         = 4
// Managerial         = 4
// Group Discussion   = 4
//
// Total              = 25
// =========================================================

const EXPECTED_TYPE_COUNTS = {
  HR: 5,
  Technical: 4,
  "Role-Specific": 4,
  Behavioral: 4,
  Managerial: 4,
  "Group Discussion": 4,
};

// =========================================================
// CONNECT DATABASE
// =========================================================

async function connectDB() {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error(
      "MONGO_URI is missing from .env"
    );
  }

  await mongoose.connect(mongoURI);

  console.log("✅ MongoDB Connected");
}

// =========================================================
// CLEAN ARRAY
// =========================================================

function cleanStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) =>
      String(item || "").trim()
    )
    .filter(Boolean);
}

// =========================================================
// CHECK REFERENCE POINTS
// =========================================================
//
// Every Question Bank question must have its own
// question-specific referencePoints array.
//
// We require at least 4 non-empty reference points.
// =========================================================

function hasValidReferencePoints(
  referencePoints
) {
  const cleaned =
    cleanStringArray(referencePoints);

  return cleaned.length >= 4;
}

// =========================================================
// MAIN AUDIT
// =========================================================

async function auditCareerQuestionBank() {
  try {
    await connectDB();

    console.log(
      "\n========================================"
    );

    console.log(
      "DEVFOLIO-AI QUESTION BANK AUDIT"
    );

    console.log(
      "========================================"
    );

    console.log(
      `\n🎯 Expected roles: ${EXPECTED_ROLES}`
    );

    console.log(
      `🎯 Expected experience levels: ${EXPECTED_EXPERIENCE_LEVELS}`
    );

    console.log(
      `🎯 Questions per role + experience: ${QUESTIONS_PER_ROLE_EXPERIENCE}`
    );

    console.log(
      `🎯 Expected total questions: ${EXPECTED_TOTAL_QUESTIONS}`
    );

    // =====================================================
    // BASIC CONFIGURATION CHECK
    // =====================================================

    if (ROLES.length !== EXPECTED_ROLES) {
      throw new Error(
        `ROLES contains ${ROLES.length} entries, expected ${EXPECTED_ROLES}.`
      );
    }

    if (
      EXPERIENCE_LEVELS.length !==
      EXPECTED_EXPERIENCE_LEVELS
    ) {
      throw new Error(
        `EXPERIENCE_LEVELS contains ${EXPERIENCE_LEVELS.length} entries, expected ${EXPECTED_EXPERIENCE_LEVELS}.`
      );
    }

    if (
      INTERVIEW_TYPES.length !== 6
    ) {
      throw new Error(
        `INTERVIEW_TYPES contains ${INTERVIEW_TYPES.length} entries, expected 6.`
      );
    }

    // =====================================================
    // TOTAL ACTIVE QUESTIONS
    // =====================================================

    const total =
      await CareerQuestion.countDocuments({
        role: {
          $in: ROLES,
        },
        isActive: true,
      });

    console.log(
      `\n📚 Total active official-role questions: ${total}`
    );

    // =====================================================
    // TOTAL QUESTIONS OUTSIDE OFFICIAL ROLES
    // =====================================================

    const activeOutsideOfficialRoles =
      await CareerQuestion.countDocuments({
        role: {
          $nin: ROLES,
        },
        isActive: true,
      });

    console.log(
      `📦 Active questions outside official roles: ${activeOutsideOfficialRoles}`
    );

    // =====================================================
    // LOAD ALL OFFICIAL QUESTIONS ONCE
    // =====================================================

    const allQuestions =
      await CareerQuestion.find({
        role: {
          $in: ROLES,
        },
        isActive: true,
      })
        .select({
          _id: 1,
          role: 1,
          experienceLevel: 1,
          interviewType: 1,
          category: 1,
          difficulty: 1,
          question: 1,
          referencePoints: 1,
          keyPoints: 1,
        })
        .lean();

    // =====================================================
    // REFERENCE POINT COVERAGE
    // =====================================================

    let questionsWithReferences = 0;
    let questionsWithoutReferences = 0;
    let totalReferencePoints = 0;

    const missingReferenceQuestions = [];

    for (const item of allQuestions) {
      const referencePoints =
        cleanStringArray(
          item.referencePoints
        );

      if (
        hasValidReferencePoints(
          referencePoints
        )
      ) {
        questionsWithReferences++;

        totalReferencePoints +=
          referencePoints.length;
      } else {
        questionsWithoutReferences++;

        missingReferenceQuestions.push(
          item
        );
      }
    }

    const averageReferencePoints =
      allQuestions.length > 0
        ? (
            totalReferencePoints /
            allQuestions.length
          ).toFixed(2)
        : "0.00";

    // =====================================================
    // ROLE COVERAGE
    // =====================================================

    let invalidRoleTotals = 0;
    let invalidExperienceGroups = 0;
    let invalidInterviewTypeGroups = 0;
    let invalidDistributions = 0;

    const roleCoverageFailures = [];
    const experienceCoverageFailures = [];
    const interviewTypeCoverageFailures = [];
    const distributionFailures = [];

    console.log(
      "\n========================================"
    );

    console.log(
      "ROLE / EXPERIENCE / INTERVIEW COVERAGE"
    );

    console.log(
      "========================================"
    );

    for (const role of ROLES) {
      const roleQuestions =
        allQuestions.filter(
          (item) => item.role === role
        );

      const roleTotal =
        roleQuestions.length;

      const expectedRoleTotal =
        EXPECTED_EXPERIENCE_LEVELS *
        QUESTIONS_PER_ROLE_EXPERIENCE;

      const roleStatus =
        roleTotal === expectedRoleTotal
          ? "✅"
          : "❌";

      console.log(
        `\n${roleStatus} ${role}: ${roleTotal}/${expectedRoleTotal}`
      );

      if (
        roleTotal !==
        expectedRoleTotal
      ) {
        invalidRoleTotals++;

        roleCoverageFailures.push({
          role,
          actual: roleTotal,
          expected: expectedRoleTotal,
        });
      }

      // ===================================================
      // EXPERIENCE COVERAGE
      // ===================================================

      for (
        const experienceLevel of EXPERIENCE_LEVELS
      ) {
        const experienceQuestions =
          roleQuestions.filter(
            (item) =>
              item.experienceLevel ===
              experienceLevel
          );

        const experienceTotal =
          experienceQuestions.length;

        const experienceStatus =
          experienceTotal ===
          QUESTIONS_PER_ROLE_EXPERIENCE
            ? "✅"
            : "❌";

        console.log(
          `   ${experienceStatus} ${experienceLevel}: ${experienceTotal}/${QUESTIONS_PER_ROLE_EXPERIENCE}`
        );

        if (
          experienceTotal !==
          QUESTIONS_PER_ROLE_EXPERIENCE
        ) {
          invalidExperienceGroups++;

          experienceCoverageFailures.push({
            role,
            experienceLevel,
            actual: experienceTotal,
            expected:
              QUESTIONS_PER_ROLE_EXPERIENCE,
          });
        }

        // ===============================================
        // INTERVIEW TYPE COVERAGE
        // ===============================================

        const actualTypeCounts = {};

        for (
          const interviewType of
            INTERVIEW_TYPES
        ) {
          const count =
            experienceQuestions.filter(
              (item) =>
                item.interviewType ===
                interviewType
            ).length;

          actualTypeCounts[
            interviewType
          ] = count;
        }

        for (
          const interviewType of
            INTERVIEW_TYPES
        ) {
          const count =
            actualTypeCounts[
              interviewType
            ];

          const expectedTypeCount =
            EXPECTED_TYPE_COUNTS[
              interviewType
            ];

          const typeStatus =
            count ===
            expectedTypeCount
              ? "✅"
              : "❌";

          console.log(
            `      ${typeStatus} ${interviewType}: ${count}/${expectedTypeCount}`
          );

          if (
            count !==
            expectedTypeCount
          ) {
            invalidInterviewTypeGroups++;

            interviewTypeCoverageFailures.push({
              role,
              experienceLevel,
              interviewType,
              actual: count,
              expected:
                expectedTypeCount,
            });
          }
        }

        // ===============================================
        // DISTRIBUTION CHECK
        // ===============================================

        const distributionMatches =
          INTERVIEW_TYPES.every(
            (interviewType) =>
              actualTypeCounts[
                interviewType
              ] ===
              EXPECTED_TYPE_COUNTS[
                interviewType
              ]
          );

        if (
          !distributionMatches
        ) {
          invalidDistributions++;

          distributionFailures.push({
            role,
            experienceLevel,
            counts:
              actualTypeCounts,
          });
        }
      }
    }

    // =====================================================
    // REFERENCE POINT REPORT
    // =====================================================

    console.log(
      "\n========================================"
    );

    console.log(
      "REFERENCE POINT COVERAGE"
    );

    console.log(
      "========================================"
    );

    console.log(
      `📌 Questions with 4+ reference points: ${questionsWithReferences}`
    );

    console.log(
      `❌ Questions with missing/incomplete reference points: ${questionsWithoutReferences}`
    );

    console.log(
      `📌 Total stored reference points: ${totalReferencePoints}`
    );

    console.log(
      `📌 Average reference points per question: ${averageReferencePoints}`
    );

    // =====================================================
    // SHOW MISSING / INCOMPLETE REFERENCES
    // =====================================================

    if (
      missingReferenceQuestions.length >
      0
    ) {
      console.log(
        "\n⚠️ QUESTIONS MISSING / INCOMPLETE REFERENCE POINTS:"
      );

      for (
        const item of
          missingReferenceQuestions
      ) {
        console.log(
          `\n❌ ID: ${item._id}`
        );

        console.log(
          `   Role: ${item.role}`
        );

        console.log(
          `   Experience: ${item.experienceLevel}`
        );

        console.log(
          `   Interview Type: ${item.interviewType}`
        );

        console.log(
          `   Reference count: ${
            cleanStringArray(
              item.referencePoints
            ).length
          }`
        );

        console.log(
          `   Question: ${item.question}`
        );
      }
    }

    // =====================================================
    // DATA QUALITY CHECKS
    // =====================================================

    let invalidExperienceValues = 0;
    let invalidInterviewTypeValues = 0;
    let emptyQuestionTexts = 0;

    for (const item of allQuestions) {
      if (
        !EXPERIENCE_LEVELS.includes(
          item.experienceLevel
        )
      ) {
        invalidExperienceValues++;
      }

      if (
        !INTERVIEW_TYPES.includes(
          item.interviewType
        )
      ) {
        invalidInterviewTypeValues++;
      }

      if (
        !String(
          item.question || ""
        ).trim()
      ) {
        emptyQuestionTexts++;
      }
    }

    console.log(
      "\n========================================"
    );

    console.log(
      "DATA QUALITY"
    );

    console.log(
      "========================================"
    );

    console.log(
      `✅ Valid experience-level values: ${
        allQuestions.length -
        invalidExperienceValues
      }`
    );

    console.log(
      `❌ Invalid experience-level values: ${invalidExperienceValues}`
    );

    console.log(
      `✅ Valid interview-type values: ${
        allQuestions.length -
        invalidInterviewTypeValues
      }`
    );

    console.log(
      `❌ Invalid interview-type values: ${invalidInterviewTypeValues}`
    );

    console.log(
      `❌ Empty question texts: ${emptyQuestionTexts}`
    );

    // =====================================================
    // DUPLICATE QUESTION CHECK
    // =====================================================

    const questionMap =
      new Map();

    for (const item of allQuestions) {
      const normalized =
        String(
          item.question || ""
        )
          .trim()
          .toLowerCase();

      if (!normalized) {
        continue;
      }

      if (
        !questionMap.has(
          normalized
        )
      ) {
        questionMap.set(
          normalized,
          []
        );
      }

      questionMap
        .get(normalized)
        .push(item);
    }

    const duplicateQuestionGroups =
      Array.from(
        questionMap.entries()
      ).filter(
        ([, items]) =>
          items.length > 1
      );

    console.log(
      "\n========================================"
    );

    console.log(
      "DUPLICATE QUESTION CHECK"
    );

    console.log(
      "========================================"
    );

    console.log(
      `🔎 Duplicate question groups: ${duplicateQuestionGroups.length}`
    );

    if (
      duplicateQuestionGroups.length >
      0
    ) {
      for (
        const [
          questionText,
          items,
        ] of duplicateQuestionGroups
      ) {
        console.log(
          `\n⚠️ Duplicate: ${questionText}`
        );

        for (
          const item of items
        ) {
          console.log(
            `   ${item.role} | ${item.experienceLevel} | ${item.interviewType} | ${item._id}`
          );
        }
      }
    }

    // =====================================================
    // GLOBAL COMPLETENESS
    // =====================================================

    const referencesComplete =
      total ===
        EXPECTED_TOTAL_QUESTIONS &&
      questionsWithReferences ===
        EXPECTED_TOTAL_QUESTIONS &&
      questionsWithoutReferences === 0;

    const structureComplete =
      total ===
        EXPECTED_TOTAL_QUESTIONS &&
      invalidRoleTotals === 0 &&
      invalidExperienceGroups === 0 &&
      invalidInterviewTypeGroups === 0 &&
      invalidDistributions === 0;

    const dataQualityComplete =
      invalidExperienceValues === 0 &&
      invalidInterviewTypeValues === 0 &&
      emptyQuestionTexts === 0;

    const overallAuditPassed =
      referencesComplete &&
      structureComplete &&
      dataQualityComplete;

    // =====================================================
    // FINAL AUDIT SUMMARY
    // =====================================================

    console.log(
      "\n========================================"
    );

    console.log(
      "AUDIT SUMMARY"
    );

    console.log(
      "========================================"
    );

    console.log(
      `📚 Expected active official-role questions: ${EXPECTED_TOTAL_QUESTIONS}`
    );

    console.log(
      `📚 Actual active official-role questions: ${total}`
    );

    console.log(
      `✅ Questions with 4+ reference points: ${questionsWithReferences}`
    );

    console.log(
      `❌ Questions with missing/incomplete reference points: ${questionsWithoutReferences}`
    );

    console.log(
      `❌ Roles with incorrect totals: ${invalidRoleTotals}`
    );

    console.log(
      `❌ Role + experience groups with incorrect totals: ${invalidExperienceGroups}`
    );

    console.log(
      `❌ Interview-type distribution failures: ${invalidInterviewTypeGroups}`
    );

    console.log(
      `❌ Distribution failures: ${invalidDistributions}`
    );

    console.log(
      `❌ Invalid experience values: ${invalidExperienceValues}`
    );

    console.log(
      `❌ Invalid interview-type values: ${invalidInterviewTypeValues}`
    );

    console.log(
      `❌ Empty question texts: ${emptyQuestionTexts}`
    );

    console.log(
      `🔎 Duplicate question groups: ${duplicateQuestionGroups.length}`
    );

    // =====================================================
    // FINAL STATUS
    // =====================================================

    if (
      overallAuditPassed
    ) {
      console.log(
        "\n🎉 QUESTION BANK AUDIT PASSED"
      );

      console.log(
        "✅ All 30 official roles are covered."
      );

      console.log(
        "✅ Both experience levels are covered."
      );

      console.log(
        "✅ Each role + experience combination has exactly 25 questions."
      );

      console.log(
        "✅ Each role + experience combination has the expected 5/4/4/4/4/4 interview-type distribution."
      );

      console.log(
        "✅ Total active official-role Question Bank size is exactly 1,500."
      );

      console.log(
        "✅ Every active official-role question has at least 4 reference points."
      );

      console.log(
        "✅ All experience-level and interview-type values are valid."
      );

      console.log(
        "✅ No active official-role question has empty text."
      );
    } else {
      console.log(
        "\n⚠️ QUESTION BANK AUDIT NEEDS ATTENTION"
      );

      if (
        total !==
        EXPECTED_TOTAL_QUESTIONS
      ) {
        console.log(
          `⚠️ Expected ${EXPECTED_TOTAL_QUESTIONS} active official-role questions but found ${total}.`
        );
      }

      if (
        invalidRoleTotals >
        0
      ) {
        console.log(
          `⚠️ ${invalidRoleTotals} roles do not have the expected question count.`
        );
      }

      if (
        invalidExperienceGroups >
        0
      ) {
        console.log(
          `⚠️ ${invalidExperienceGroups} role + experience groups do not have exactly 25 questions.`
        );
      }

      if (
        invalidInterviewTypeGroups >
        0
      ) {
        console.log(
          `⚠️ ${invalidInterviewTypeGroups} interview-type counts do not match the expected distribution.`
        );
      }

      if (
        questionsWithoutReferences >
        0
      ) {
        console.log(
          `⚠️ ${questionsWithoutReferences} questions still need at least 4 reference points.`
        );
      }

      if (
        invalidExperienceValues >
        0 ||
        invalidInterviewTypeValues >
        0
      ) {
        console.log(
          "⚠️ Some questions contain invalid enum values."
        );
      }

      if (
        emptyQuestionTexts >
        0
      ) {
        console.log(
          `⚠️ ${emptyQuestionTexts} active official-role questions have empty question text.`
        );
      }
    }

    // =====================================================
    // OPTIONAL FAILURE DETAILS
    // =====================================================

    if (
      roleCoverageFailures.length >
      0
    ) {
      console.log(
        "\n⚠️ ROLE COVERAGE FAILURES:"
      );

      for (
        const failure of
          roleCoverageFailures
      ) {
        console.log(
          `   ${failure.role}: ${failure.actual}/${failure.expected}`
        );
      }
    }

    if (
      experienceCoverageFailures.length >
      0
    ) {
      console.log(
        "\n⚠️ EXPERIENCE COVERAGE FAILURES:"
      );

      for (
        const failure of
          experienceCoverageFailures
      ) {
        console.log(
          `   ${failure.role} | ${failure.experienceLevel}: ${failure.actual}/${failure.expected}`
        );
      }
    }

    if (
      interviewTypeCoverageFailures.length >
      0
    ) {
      console.log(
        "\n⚠️ INTERVIEW TYPE FAILURES:"
      );

      for (
        const failure of
          interviewTypeCoverageFailures
      ) {
        console.log(
          `   ${failure.role} | ${failure.experienceLevel} | ${failure.interviewType}: ${failure.actual}/${failure.expected}`
        );
      }
    }

    console.log(
      "\n========================================\n"
    );
  } catch (error) {
    console.error(
      "\n❌ Audit failed:"
    );

    console.error(error);

    process.exitCode = 1;
  } finally {
    if (
      mongoose.connection.readyState !== 0
    ) {
      await mongoose.connection.close();

      console.log(
        "🔌 MongoDB connection closed."
      );
    }
  }
}

// =========================================================
// RUN
// =========================================================

auditCareerQuestionBank();

