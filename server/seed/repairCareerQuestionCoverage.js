import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
import CareerQuestion from "../models/CareerQuestion.js";

dotenv.config();

// =========================================================
// DNS FIX
// =========================================================

dns.setServers([
  "8.8.8.8",
  "1.1.1.1",
]);

// =========================================================
// ROLE PROFILES
// =========================================================

const ROLE_PROFILES = {
  "Software Developer": {
    domain: "software development",
    skills:
      "programming, data structures, APIs, debugging, software design, and testing",
    tools:
      "Git, REST APIs, databases, IDEs, and testing tools",
    responsibility:
      "designing, developing, debugging, testing, and maintaining software applications",
  },

  "Frontend Developer": {
    domain: "frontend development",
    skills:
      "HTML, CSS, JavaScript, React, responsive design, accessibility, and browser fundamentals",
    tools:
      "React, browser developer tools, Git, npm, and API clients",
    responsibility:
      "building responsive, accessible, and user-friendly web interfaces",
  },

  "Backend Developer": {
    domain: "backend development",
    skills:
      "server-side programming, APIs, databases, authentication, security, and debugging",
    tools:
      "Node.js, REST APIs, databases, Git, and API testing tools",
    responsibility:
      "building APIs, business logic, integrations, and reliable server-side services",
  },

  "QA / Testing": {
    domain: "software quality assurance",
    skills:
      "test planning, functional testing, regression testing, defect reporting, API testing, and automation fundamentals",
    tools:
      "test management tools, API clients, browser developer tools, and automation frameworks",
    responsibility:
      "verifying software quality and identifying defects before release",
  },
};

// =========================================================
// MISSING COVERAGE
// =========================================================

const MISSING_COVERAGE = [
  {
    role: "Software Developer",
    experienceLevel: "experienced professional",
    interviewType: "Role-Specific",
    category: "Practical Scenario",
    difficulty: "Hard",
    question:
      "As an experienced Software Developer, how would you approach taking ownership of a complex feature from requirements to production?",
    sampleAnswer:
      "I would start by clarifying the business objective, functional requirements, constraints, dependencies, and acceptance criteria. I would break the feature into smaller tasks, identify technical risks, choose an appropriate design, and communicate important trade-offs early. I would implement incrementally, add suitable tests, review the code, validate the feature in a production-like environment, and monitor the release. After deployment, I would review the outcome and address any issues based on evidence.",
    explanation:
      "This evaluates ownership, technical planning, risk management, implementation discipline, and production awareness.",
    keyPoints: [
      "Clarify requirements and acceptance criteria.",
      "Identify dependencies and technical risks.",
      "Break the feature into manageable tasks.",
      "Test and review before release.",
      "Monitor the production outcome.",
    ],
  },

  {
    role: "Software Developer",
    experienceLevel: "experienced professional",
    interviewType: "Group Discussion",
    category: "Technology Discussion",
    difficulty: "Medium",
    question:
      "Group Discussion Topic: Should software teams adopt new technologies quickly or wait until they are proven in production?",
    sampleAnswer:
      "Teams should evaluate new technologies based on the problem they are trying to solve rather than adopting them simply because they are new. Early adoption can provide advantages such as productivity or new capabilities, but it also introduces learning, compatibility, security, and maintenance risks. A practical approach is to run a small proof of concept, define evaluation criteria, and adopt the technology when its benefits are supported by evidence.",
    explanation:
      "This discussion tests balanced technical thinking, risk awareness, and the ability to support an opinion with practical reasoning.",
    keyPoints: [
      "Consider the actual business or technical problem.",
      "Discuss benefits and risks.",
      "Use proof-of-concepts where appropriate.",
      "Evaluate maintainability and security.",
      "Make adoption decisions based on evidence.",
    ],
  },

  {
    role: "Frontend Developer",
    experienceLevel: "experienced professional",
    interviewType: "Group Discussion",
    category: "Technology Discussion",
    difficulty: "Medium",
    question:
      "Group Discussion Topic: Should frontend teams prioritize user experience or application performance when the two create a trade-off?",
    sampleAnswer:
      "User experience and performance are closely connected, so the goal should be to optimize both rather than treat them as competing priorities. A visually attractive interface that loads slowly can still frustrate users, while a very fast interface that is difficult to use can also perform poorly from a product perspective. Teams should identify the most important user journeys, measure performance, and make design decisions based on user needs and evidence.",
    explanation:
      "This evaluates product thinking, technical judgment, communication, and understanding of frontend trade-offs.",
    keyPoints: [
      "Connect performance with user experience.",
      "Identify important user journeys.",
      "Use measurable performance data.",
      "Discuss trade-offs clearly.",
      "Optimize based on actual user needs.",
    ],
  },

  {
    role: "Backend Developer",
    experienceLevel: "experienced professional",
    interviewType: "Group Discussion",
    category: "Technology Discussion",
    difficulty: "Medium",
    question:
      "Group Discussion Topic: Should backend systems prioritize scalability from the beginning or evolve as usage grows?",
    sampleAnswer:
      "Backend systems should be designed with reasonable scalability in mind from the beginning, but they do not necessarily need to be over-engineered for a scale that does not yet exist. Teams should establish sound architecture, clear service boundaries, appropriate database choices, monitoring, and performance testing, while allowing the system to evolve as real usage and business requirements become clearer. This approach balances current simplicity with future growth.",
    explanation:
      "This tests architectural judgment and the ability to balance current requirements with future scalability.",
    keyPoints: [
      "Avoid unnecessary over-engineering.",
      "Establish sound architectural foundations.",
      "Monitor actual usage.",
      "Use performance data to guide scaling.",
      "Plan for incremental growth.",
    ],
  },

  {
    role: "QA / Testing",
    experienceLevel: "experienced professional",
    interviewType: "Group Discussion",
    category: "Quality Discussion",
    difficulty: "Medium",
    question:
      "Group Discussion Topic: Should software testing be treated as a final phase or as a continuous activity throughout development?",
    sampleAnswer:
      "Testing is more effective when it is treated as a continuous activity rather than something performed only at the end. Early testing can reveal requirement misunderstandings and defects before they become expensive to fix. Teams can combine unit, integration, API, UI, regression, and exploratory testing according to the product's risks. Continuous testing also provides faster feedback while still requiring thoughtful test planning and prioritization.",
    explanation:
      "This evaluates understanding of modern quality practices, risk-based thinking, and the role of testing throughout development.",
    keyPoints: [
      "Start validation early.",
      "Use multiple levels of testing.",
      "Prioritize based on product risk.",
      "Provide fast feedback.",
      "Maintain regression coverage.",
    ],
  },
];

// =========================================================
// BUILD QUESTION-SPECIFIC REFERENCE POINTS
//
// Reference points are shown before the candidate answers.
// They are derived from the exact question's key points so
// every question receives guidance relevant to that question.
//
// We do not copy sample answers into reference points.
// =========================================================

function buildReferencePoints({
  question,
  keyPoints,
  category,
  interviewType,
}) {
  const normalizedKeyPoints = Array.isArray(keyPoints)
    ? keyPoints
        .map((point) => String(point || "").trim())
        .filter(Boolean)
    : [];

  const referencePoints = [];

  for (const point of normalizedKeyPoints) {
    referencePoints.push(`Think about: ${point}`);
  }

  // ---------------------------------------------------------
  // Safety fallback for older questions with too few points
  // ---------------------------------------------------------

  if (referencePoints.length < 4) {
    referencePoints.push(
      `Address the main requirement or decision raised by the question: ${question}`
    );
  }

  if (referencePoints.length < 4) {
    referencePoints.push(
      `Connect your response to the ${category || interviewType || "interview"} context.`
    );
  }

  if (referencePoints.length < 4) {
    referencePoints.push(
      "Use a clear structure and explain your reasoning."
    );
  }

  return referencePoints
    .map((point) => point.trim())
    .filter(Boolean)
    .slice(0, 6);
}

// =========================================================
// FIND A SURPLUS QUESTION TO REBALANCE
// =========================================================

async function findDonorQuestion(
  role,
  missingInterviewType,
  targetExperienceLevel = null
) {
  const match = {
    role,
    isActive: true,
    interviewType: {
      $ne: missingInterviewType,
    },
  };

  if (targetExperienceLevel) {
    match.experienceLevel = targetExperienceLevel;
  }

  const counts = await CareerQuestion.aggregate([
    {
      $match: match,
    },
    {
      $group: {
        _id: {
          experienceLevel: "$experienceLevel",
          interviewType: "$interviewType",
        },
        count: { $sum: 1 },
      },
    },
    {
      $match: {
        count: { $gt: 2 },
      },
    },
    {
      $sort: {
        count: -1,
      },
    },
    {
      $limit: 1,
    },
  ]);

  if (!counts.length) {
    return null;
  }

  return counts[0]._id;
}

// =========================================================
// REPAIR EXISTING QUESTIONS WITH REFERENCE POINTS
//
// This updates only questions whose referencePoints field is
// missing or has fewer than 4 useful points.
//
// It does NOT change question text, answer, explanation,
// role, experience level, interview type, or key points.
// =========================================================

async function repairMissingReferencePoints() {
  const questions = await CareerQuestion.find({
    isActive: true,
    $or: [
      {
        referencePoints: {
          $exists: false,
        },
      },
      {
        $expr: {
          $eq: [
            {
              $size: {
                $ifNull: [
                  "$referencePoints",
                  [],
                ],
              },
            },
            0,
          ],
        },
      },
    ],
  }).lean();

  console.log(
    `\n🔎 Questions requiring reference-point repair: ${questions.length}`
  );

  if (!questions.length) {
    console.log(
      "✅ All active questions already have reference points."
    );

    return 0;
  }

  let repaired = 0;

  for (const item of questions) {
    const referencePoints = buildReferencePoints({
      question: item.question,
      keyPoints: item.keyPoints,
      category: item.category,
      interviewType: item.interviewType,
    });

    if (referencePoints.length < 4) {
      console.log(
        `⚠️ Could not create enough reference points for ${item._id}`
      );

      continue;
    }

    const result =
      await CareerQuestion.updateOne(
        {
          _id: item._id,
          isActive: true,
        },
        {
          $set: {
            referencePoints,
          },
        }
      );

    if (result.modifiedCount === 1) {
      repaired++;
    }
  }

  console.log(
    `✅ Reference points repaired: ${repaired}`
  );

  return repaired;
}

// =========================================================
// REPAIR ANY QUESTIONS WITH INCOMPLETE REFERENCE POINTS
//
// Older documents may have 1-3 points rather than 0 points.
// This catches those as well.
// =========================================================

async function repairIncompleteReferencePoints() {
  const questions = await CareerQuestion.find({
    isActive: true,
    referencePoints: {
      $exists: true,
      $type: "array",
    },
  })
    .lean();

  let repaired = 0;

  for (const item of questions) {
    const existingReferencePoints =
      Array.isArray(item.referencePoints)
        ? item.referencePoints
            .map((point) =>
              String(point || "").trim()
            )
            .filter(Boolean)
        : [];

    if (existingReferencePoints.length >= 4) {
      continue;
    }

    const referencePoints =
      buildReferencePoints({
        question: item.question,
        keyPoints: item.keyPoints,
        category: item.category,
        interviewType: item.interviewType,
      });

    if (referencePoints.length < 4) {
      continue;
    }

    const result =
      await CareerQuestion.updateOne(
        {
          _id: item._id,
          isActive: true,
        },
        {
          $set: {
            referencePoints,
          },
        }
      );

    if (result.modifiedCount === 1) {
      repaired++;
    }
  }

  console.log(
    `🛠️ Incomplete reference-point documents repaired: ${repaired}`
  );

  return repaired;
}

// =========================================================
// MAIN REPAIR FUNCTION
// =========================================================

async function repairCareerQuestionCoverage() {
  try {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
      throw new Error(
        "MONGO_URI is missing from .env"
      );
    }

    await mongoose.connect(mongoURI);

    console.log("✅ MongoDB Connected");

    console.log(
      "\n========================================"
    );

    console.log(
      "QUESTION BANK COVERAGE + REFERENCE REPAIR"
    );

    console.log(
      "========================================"
    );

    let repaired = 0;

    // =====================================================
    // 1. REPAIR EXISTING QUESTIONS WITH MISSING REFERENCES
    // =====================================================

    repaired +=
      await repairMissingReferencePoints();

    repaired +=
      await repairIncompleteReferencePoints();

    // =====================================================
    // 2. REPAIR MISSING COVERAGE
    // =====================================================

    for (const target of MISSING_COVERAGE) {
      const {
        role,
        experienceLevel,
        interviewType,
        category,
        difficulty,
        question,
        sampleAnswer,
        explanation,
        keyPoints,
      } = target;

      const profile =
        ROLE_PROFILES[role];

      if (!profile) {
        console.log(
          `❌ No profile found for ${role}`
        );

        continue;
      }

      // ---------------------------------------------------
      // Check whether coverage already exists
      // ---------------------------------------------------

      const existingTarget =
        await CareerQuestion.countDocuments({
          role,
          experienceLevel,
          interviewType,
          isActive: true,
        });

      if (existingTarget > 0) {
        console.log(
          `⏭️ ${role} | ${experienceLevel} | ${interviewType} already covered`
        );

        continue;
      }

      // ---------------------------------------------------
      // Find surplus combination
      // ---------------------------------------------------

      let donor =
        await findDonorQuestion(
          role,
          interviewType,
          experienceLevel
        );

      if (!donor) {
        console.log(
          `⚠️ No same-experience surplus question found for ${role} | ${experienceLevel} | ${interviewType}.`
        );

        // Try any experience level only as a fallback.
        const fallbackDonor =
          await findDonorQuestion(
            role,
            interviewType
          );

        if (!fallbackDonor) {
          console.log(
            `❌ Could not find a surplus question for ${role}`
          );

          continue;
        }

        donor = fallbackDonor;
      }

      // ---------------------------------------------------
      // Find one actual document from donor combination
      // ---------------------------------------------------

      const donorQuestion =
        await CareerQuestion.findOne({
          role,
          experienceLevel:
            donor.experienceLevel,
          interviewType:
            donor.interviewType,
          isActive: true,
        }).sort({
          createdAt: -1,
        });

      if (!donorQuestion) {
        console.log(
          `❌ Donor question not found for ${role}`
        );

        continue;
      }

      // ---------------------------------------------------
      // Build question-specific reference points
      // ---------------------------------------------------

      const referencePoints =
        buildReferencePoints({
          question,
          keyPoints,
          category,
          interviewType,
        });

      // ---------------------------------------------------
      // Replace donor question with missing coverage
      // ---------------------------------------------------

      donorQuestion.experienceLevel =
        experienceLevel;

      donorQuestion.interviewType =
        interviewType;

      donorQuestion.category =
        category;

      donorQuestion.difficulty =
        difficulty;

      donorQuestion.question =
        question;

      donorQuestion.sampleAnswer =
        sampleAnswer;

      donorQuestion.explanation =
        explanation;

      donorQuestion.keyPoints =
        keyPoints;

      donorQuestion.referencePoints =
        referencePoints;

      donorQuestion.tags = [
        role.toLowerCase(),
        profile.domain.toLowerCase(),
        interviewType.toLowerCase(),
        experienceLevel,
        "coverage-repair",
      ];

      donorQuestion.version =
        (donorQuestion.version || 1) + 1;

      await donorQuestion.save();

      repaired++;

      console.log(
        `✅ Repaired: ${role} | ${experienceLevel} | ${interviewType}`
      );

      console.log(
        `   ↪ Rebalanced from: ${donor.experienceLevel} | ${donor.interviewType}`
      );

      console.log(
        `   📌 Reference points: ${referencePoints.length}`
      );
    }

    // =====================================================
    // 3. FINAL TOTAL
    // =====================================================

    const totalQuestions =
      await CareerQuestion.countDocuments({
        isActive: true,
      });

    // Official DevFolio-AI structure:
    // 30 roles × 2 experience levels × 25 questions = 1500
    const expectedTotal = 30 * 2 * 25;

    // =====================================================
    // 4. VERIFY REFERENCE-POINT COVERAGE
    // =====================================================

    const missingReferenceQuestions =
      await CareerQuestion.countDocuments({
        isActive: true,
        $or: [
          {
            referencePoints: {
              $exists: false,
            },
          },
          {
            referencePoints: {
              $size: 0,
            },
          },
        ],
      });

    const incompleteReferenceQuestions =
      await CareerQuestion.countDocuments({
        isActive: true,
        referencePoints: {
          $exists: true,
        },
        $expr: {
          $and: [
            {
              $isArray: "$referencePoints",
            },
            {
              $lt: [
                {
                  $size: "$referencePoints",
                },
                4,
              ],
            },
          ],
        },
      });

    // =====================================================
    // 5. VERIFY OFFICIAL ROLE + EXPERIENCE GROUPS
    // =====================================================

    let roleExperienceGroups = 0;
    let invalidGroups = 0;

    const officialRoles =
      Object.keys(
        ROLE_PROFILES
      );

    // This repair file historically contains only four role
    // profiles because its original purpose was targeted
    // coverage repair. The complete 30-role target is still
    // verified through the database totals below.
    //
    // For the targeted roles in this file, verify their groups.
    for (const role of officialRoles) {
      for (const experienceLevel of [
        "fresher",
        "experienced professional",
      ]) {
        roleExperienceGroups++;

        const count =
          await CareerQuestion.countDocuments({
            role,
            experienceLevel,
            isActive: true,
          });

        if (
          count === 25
        ) {
          console.log(
            `✅ ${role} | ${experienceLevel}: ${count}/25`
          );
        } else {
          invalidGroups++;

          console.log(
            `⚠️ ${role} | ${experienceLevel}: ${count}/25`
          );
        }
      }
    }

    // =====================================================
    // 6. VERIFY THE SIX INTERVIEW TYPES FOR TARGETED ROLES
    // =====================================================

    const interviewTypes = [
      "HR",
      "Technical",
      "Role-Specific",
      "Behavioral",
      "Managerial",
      "Group Discussion",
    ];

    for (const role of officialRoles) {
      for (const experienceLevel of [
        "fresher",
        "experienced professional",
      ]) {
        for (
          const interviewType of
            interviewTypes
        ) {
          const typeCount =
            await CareerQuestion.countDocuments({
              role,
              experienceLevel,
              interviewType,
              isActive: true,
            });

          if (
            typeCount < 2
          ) {
            console.log(
              `⚠️ ${role} | ${experienceLevel} | ${interviewType}: ${typeCount}`
            );
          }
        }
      }
    }

    // =====================================================
    // 7. FINAL RESULT
    // =====================================================

    console.log(
      "\n========================================"
    );

    console.log(
      "REPAIR COMPLETE"
    );

    console.log(
      "========================================"
    );

    console.log(
      `🔧 Records changed: ${repaired}`
    );

    console.log(
      `📚 Total active questions: ${totalQuestions}`
    );

    console.log(
      `🎯 Expected total: ${expectedTotal}`
    );

    console.log(
      `📌 Missing referencePoints: ${missingReferenceQuestions}`
    );

    console.log(
      `📌 Incomplete referencePoints (<4): ${incompleteReferenceQuestions}`
    );

    console.log(
      `🔢 Targeted role + experience groups checked: ${roleExperienceGroups}`
    );

    console.log(
      `⚠️ Targeted groups not at 25: ${invalidGroups}`
    );

    if (
      totalQuestions === expectedTotal &&
      missingReferenceQuestions === 0 &&
      incompleteReferenceQuestions === 0
    ) {
      console.log(
        "\n🎉 QUESTION BANK REFERENCE REPAIR PASSED"
      );

      console.log(
        "✅ 1500 active questions are present."
      );

      console.log(
        "✅ Every active question has at least 4 reference points."
      );
    } else {
      console.log(
        "\n⚠️ QUESTION BANK STILL NEEDS ATTENTION"
      );

      if (
        totalQuestions !== expectedTotal
      ) {
        console.log(
          `   Expected ${expectedTotal} active questions but found ${totalQuestions}.`
        );
      }

      if (
        missingReferenceQuestions > 0 ||
        incompleteReferenceQuestions > 0
      ) {
        console.log(
          "   Some active questions still need reference-point repair."
        );
      }
    }

    console.log(
      "========================================\n"
    );
  } catch (error) {
    console.error(
      "\n❌ Coverage repair failed:"
    );

    console.error(error);

    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();

    console.log(
      "🔌 MongoDB connection closed."
    );
  }
}

// =========================================================
// RUN
// =========================================================

repairCareerQuestionCoverage();
