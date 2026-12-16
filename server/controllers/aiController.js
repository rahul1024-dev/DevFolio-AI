import Resume from "../models/Resume.js";
import {
  generateAICompletion,
} from "../services/aiProvider.js";

// =========================================================
// CONSTANTS
// =========================================================

const MAX_JOB_DESCRIPTION_LENGTH = 12000;
const MAX_QUESTION_LENGTH = 2000;
const MAX_CONVERSATION_MESSAGES = 10;

const MAX_INTERVIEW_ANSWER_LENGTH = 8000;
const MAX_INTERVIEW_CONTEXT_LENGTH = 6000;
const MAX_INTERVIEW_CONVERSATION = 8;

// =========================================================
// HELPERS
// =========================================================

const cleanText = (value) => {
  if (!value) return "";
  return String(value).trim();
};

const safeArray = (value) => {
  return Array.isArray(value) ? value : [];
};

const limitText = (value, maxLength) => {
  const text = cleanText(value);

  if (text.length <= maxLength) {
    return text;
  }

  return text.slice(0, maxLength);
};

const normalizeText = (value) => {
  return String(value || "")
    .toLowerCase()
    .replace(/[^\w+#.\- ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

// =========================================================
// ATS SKILL LIBRARY
// =========================================================

const ATS_SKILL_LIBRARY = [
  // Programming Languages
  "javascript",
  "typescript",
  "python",
  "java",
  "c",
  "c++",
  "c#",
  "sql",
  "html",
  "css",
  "php",
  "go",
  "rust",

  // Frontend
  "react",
  "react.js",
  "reactjs",
  "angular",
  "vue",
  "vue.js",
  "next.js",
  "nextjs",
  "bootstrap",
  "tailwind",
  "tailwind css",

  // Backend
  "node.js",
  "nodejs",
  "express",
  "express.js",
  "django",
  "flask",
  "spring",
  "spring boot",
  "rest api",
  "rest apis",
  "restful api",
  "api development",

  // Databases
  "mongodb",
  "mysql",
  "postgresql",
  "postgres",
  "oracle",
  "firebase",
  "redis",

  // Tools
  "git",
  "github",
  "gitlab",
  "docker",
  "kubernetes",
  "postman",
  "vs code",
  "visual studio code",

  // Cloud
  "aws",
  "amazon web services",
  "azure",
  "google cloud",
  "gcp",

  // AI / Data
  "artificial intelligence",
  "machine learning",
  "deep learning",
  "data analysis",
  "data analytics",
  "pandas",
  "numpy",
  "scikit-learn",
  "tensorflow",
  "pytorch",
  "power bi",
  "tableau",

  // General Professional Skills
  "communication",
  "leadership",
  "problem solving",
  "problem-solving",
  "teamwork",
  "time management",
  "analytical skills",
  "critical thinking",
];

// =========================================================
// SKILL NORMALIZATION
// =========================================================

const normalizeSkill = (skill) => {
  return normalizeText(skill)
    .replace(/\s+/g, " ")
    .trim();
};

// =========================================================
// EXTRACT JD KEYWORDS
// =========================================================

const extractJDKeywords = (jobDescription = "") => {
  const normalizedJD = normalizeText(jobDescription);

  const matchedSkills = ATS_SKILL_LIBRARY.filter((skill) => {
    const normalizedSkill = normalizeSkill(skill);

    return normalizedJD.includes(normalizedSkill);
  });

  return [...new Set(matchedSkills)];
};

// =========================================================
// CHECK WHETHER RESUME CONTAINS A SKILL
// =========================================================

const resumeContainsSkill = (resumeText, skill) => {
  const normalizedResume = normalizeText(resumeText);
  const normalizedSkill = normalizeSkill(skill);

  return normalizedResume.includes(normalizedSkill);
};

// =========================================================
// CONVERT RESUME TO TEXT
// =========================================================

const resumeToText = (resume) => {
  const sections = [];

  sections.push(
    `Name: ${cleanText(resume.fullName)}`
  );

  sections.push(
    `Title: ${cleanText(resume.title)}`
  );

  sections.push(
    `Email: ${cleanText(resume.email)}`
  );

  sections.push(
    `Phone: ${cleanText(resume.phone)}`
  );

  sections.push(
    `Location: ${cleanText(resume.location)}`
  );

  if (resume.linkedin) {
    sections.push(
      `LinkedIn: ${cleanText(resume.linkedin)}`
    );
  }

  if (resume.github) {
    sections.push(
      `GitHub: ${cleanText(resume.github)}`
    );
  }

  if (resume.portfolio) {
    sections.push(
      `Portfolio: ${cleanText(resume.portfolio)}`
    );
  }

  if (resume.summary) {
    sections.push(
      `\nPROFESSIONAL SUMMARY:\n${cleanText(
        resume.summary
      )}`
    );
  }

  if (resume.objective) {
    sections.push(
      `\nOBJECTIVE:\n${cleanText(
        resume.objective
      )}`
    );
  }

  const technicalSkills = safeArray(
    resume.skills?.technical
  );

  const tools = safeArray(
    resume.skills?.tools
  );

  const coreSkills = safeArray(
    resume.skills?.core
  );

  if (technicalSkills.length) {
    sections.push(
      `\nTECHNICAL SKILLS:\n${technicalSkills.join(
        ", "
      )}`
    );
  }

  if (tools.length) {
    sections.push(
      `\nTOOLS:\n${tools.join(", ")}`
    );
  }

  if (coreSkills.length) {
    sections.push(
      `\nCORE SKILLS:\n${coreSkills.join(", ")}`
    );
  }

  if (safeArray(resume.experience).length) {
    const experienceText = resume.experience
      .map((item) => {
        const bullets = safeArray(item.bullets)
          .filter(Boolean)
          .map(
            (bullet) => `- ${cleanText(bullet)}`
          )
          .join("\n");

        return `
Role: ${cleanText(item.role)}
Company: ${cleanText(item.company)}
Location: ${cleanText(item.location)}
Start Date: ${cleanText(item.startDate)}
End Date: ${cleanText(item.endDate)}
Current: ${item.current ? "Yes" : "No"}
${bullets}
`;
      })
      .join("\n");

    sections.push(
      `\nEXPERIENCE:\n${experienceText}`
    );
  }

  if (safeArray(resume.projects).length) {
    const projectText = resume.projects
      .map((project) => {
        const bullets = safeArray(project.bullets)
          .filter(Boolean)
          .map(
            (bullet) => `- ${cleanText(bullet)}`
          )
          .join("\n");

        return `
Project: ${cleanText(project.name)}
Technologies: ${cleanText(
          project.technologies
        )}
Description: ${cleanText(
          project.description
        )}
${bullets}
`;
      })
      .join("\n");

    sections.push(
      `\nPROJECTS:\n${projectText}`
    );
  }

  if (safeArray(resume.education).length) {
    const educationText = resume.education
      .map((item) => {
        return `
Degree: ${cleanText(item.degree)}
Institution: ${cleanText(
          item.institution
        )}
Branch: ${cleanText(item.branch)}
CGPA: ${cleanText(item.cgpa)}
Start Date: ${cleanText(item.startDate)}
End Date: ${cleanText(item.endDate)}
`;
      })
      .join("\n");

    sections.push(
      `\nEDUCATION:\n${educationText}`
    );
  }

  if (safeArray(resume.certifications).length) {
    const certifications = resume.certifications
      .map((item) => {
        return `${cleanText(
          item.name
        )} - ${cleanText(
          item.issuer
        )} (${cleanText(item.year)})`;
      })
      .join("\n");

    sections.push(
      `\nCERTIFICATIONS:\n${certifications}`
    );
  }

  if (safeArray(resume.achievements).length) {
    sections.push(
      `\nACHIEVEMENTS:\n- ${resume.achievements
        .filter(Boolean)
        .map(cleanText)
        .join("\n- ")}`
    );
  }

  return sections.join("\n");
};

// =========================================================
// ATS SCORE
// =========================================================

function calculateATSScore(
  resume,
  jobDescription = ""
) {
  let score = 0;

  const resumeText = resumeToText(resume);

  // CONTACT INFORMATION - 15

  if (cleanText(resume.email)) {
    score += 5;
  }

  if (cleanText(resume.phone)) {
    score += 5;
  }

  if (
    cleanText(resume.linkedin) ||
    cleanText(resume.github) ||
    cleanText(resume.portfolio)
  ) {
    score += 5;
  }

  // SUMMARY - 10

  const summary = cleanText(resume.summary);

  if (summary.length >= 50) {
    score += 10;
  } else if (summary.length > 0) {
    score += 5;
  }

  // SKILLS - 20

  const technicalSkills = safeArray(
    resume.skills?.technical
  );

  const tools = safeArray(
    resume.skills?.tools
  );

  const coreSkills = safeArray(
    resume.skills?.core
  );

  const totalSkills =
    technicalSkills.length +
    tools.length +
    coreSkills.length;

  if (totalSkills >= 8) {
    score += 20;
  } else if (totalSkills >= 5) {
    score += 15;
  } else if (totalSkills >= 3) {
    score += 10;
  } else if (totalSkills > 0) {
    score += 5;
  }

  // EXPERIENCE - 15

  const experienceCount =
    safeArray(resume.experience).length;

  if (experienceCount >= 2) {
    score += 15;
  } else if (experienceCount === 1) {
    score += 10;
  }

  // PROJECTS - 15

  const projectCount =
    safeArray(resume.projects).length;

  if (projectCount >= 2) {
    score += 15;
  } else if (projectCount === 1) {
    score += 10;
  }

  // EDUCATION - 10

  if (safeArray(resume.education).length > 0) {
    score += 10;
  }

  // CERTIFICATIONS / ACHIEVEMENTS - 5

  if (
    safeArray(resume.certifications).length > 0 ||
    safeArray(resume.achievements).some(Boolean)
  ) {
    score += 5;
  }

  // JOB DESCRIPTION MATCH - 10

  let keywordMatch = 0;

  const normalizedJobDescription =
    limitText(
      jobDescription,
      MAX_JOB_DESCRIPTION_LENGTH
    );

  if (normalizedJobDescription.trim()) {
    const jdKeywords = extractJDKeywords(
      normalizedJobDescription
    );

    if (jdKeywords.length > 0) {
      const matchedKeywords =
        jdKeywords.filter((keyword) =>
          resumeContainsSkill(
            resumeText,
            keyword
          )
        );

      keywordMatch = Math.round(
        (matchedKeywords.length /
          jdKeywords.length) *
          100
      );

      score += Math.round(
        (keywordMatch / 100) * 10
      );
    }
  }

  return {
    score: Math.min(
      Math.max(Math.round(score), 0),
      100
    ),

    keywordMatch: Math.min(
      Math.max(Math.round(keywordMatch), 0),
      100
    ),
  };
}

// =========================================================
// NORMALIZE AI ANALYSIS
// =========================================================

const normalizeAIAnalysis = (
  analysis = {}
) => {
  const allowedRatings = new Set([
    "Excellent",
    "Good",
    "Average",
    "Needs Improvement",
  ]);

  const overallRating =
    allowedRatings.has(
      cleanText(analysis.overallRating)
    )
      ? cleanText(
          analysis.overallRating
        )
      : "Average";

  return {
    overallRating,

    strengths: safeArray(
      analysis.strengths
    )
      .map(cleanText)
      .filter(Boolean)
      .slice(0, 10),

    weaknesses: safeArray(
      analysis.weaknesses
    )
      .map(cleanText)
      .filter(Boolean)
      .slice(0, 10),

    missingSkills: safeArray(
      analysis.missingSkills
    )
      .map(cleanText)
      .filter(Boolean)
      .slice(0, 15),

    grammarFormatting: safeArray(
      analysis.grammarFormatting
    )
      .map(cleanText)
      .filter(Boolean)
      .slice(0, 10),

    projectReview: safeArray(
      analysis.projectReview
    )
      .map(cleanText)
      .filter(Boolean)
      .slice(0, 10),

    improvedSummary: cleanText(
      analysis.improvedSummary
    ).slice(0, 3000),

    suggestions: safeArray(
      analysis.suggestions
    )
      .map(cleanText)
      .filter(Boolean)
      .slice(0, 15),

    jobMatchExplanation: cleanText(
      analysis.jobMatchExplanation
    ).slice(0, 3000),
  };
};

// =========================================================
// DEFAULT AI ANALYSIS
// =========================================================

const getFallbackAnalysis = () => {
  return {
    overallRating: "Average",

    strengths: [],

    weaknesses: [
      "The AI analysis could not be completed.",
    ],

    missingSkills: [],

    grammarFormatting: [],

    projectReview: [],

    improvedSummary: "",

    suggestions: [
      "Please run the analysis again.",
    ],

    jobMatchExplanation: "",
  };
};

// =========================================================
// ANALYZE RESUME
// =========================================================

export const analyzeResume = async (
  req,
  res
) => {
  try {
    const {
      resumeId,
      jobDescription = "",
    } = req.body;

    if (!resumeId) {
      return res.status(400).json({
        success: false,
        message: "Resume ID is required.",
      });
    }

    const safeJobDescription =
      limitText(
        jobDescription,
        MAX_JOB_DESCRIPTION_LENGTH
      );

    const resume =
      await Resume.findOne({
        _id: resumeId,
        user: req.user.id,
      }).lean();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    const resumeText =
      resumeToText(resume);

    const atsResult =
      calculateATSScore(
        resume,
        safeJobDescription
      );

    const jdSkills =
      extractJDKeywords(
        safeJobDescription
      );

    const prompt = `
You are a Senior Technical Recruiter,
ATS Specialist, and Professional Resume Reviewer
inside DevFolio-AI.

Analyze the user's resume using ONLY the information
provided below.

IMPORTANT FACTUAL RULES:

1. Do NOT invent experience.
2. Do NOT invent skills.
3. Do NOT invent achievements.
4. Do NOT invent numbers or metrics.
5. Do NOT claim the candidate has a skill that is not
   clearly present in the resume.
6. Do NOT fabricate job titles, companies, projects,
   responsibilities, education, certifications or results.
7. Do NOT change factual information.
8. Do NOT recommend falsely adding a skill merely because
   it appears in the job description.
9. If a skill is missing, say that it is missing.
10. Suggestions must be based on the actual resume.
11. If information is insufficient, clearly say so.
12. Keep suggestions realistic for an early-career
    candidate or fresher when applicable.
13. If there is no job description, do not invent
    job-specific missing skills.
14. An ATS score is an indicator, not a final judgment.
15. Do not make hiring decisions or guarantees.

JOB DESCRIPTION SKILLS DETECTED BY THE SYSTEM:

${
  jdSkills.length
    ? jdSkills.join(", ")
    : "No specific recognized skills detected."
}

RETURN ONLY VALID JSON.

Use exactly this structure:

{
  "overallRating": "Excellent | Good | Average | Needs Improvement",
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "grammarFormatting": [],
  "projectReview": [],
  "improvedSummary": "",
  "suggestions": [],
  "jobMatchExplanation": ""
}

Resume:

${resumeText}

Job Description:

${
  safeJobDescription ||
  "No job description provided."
}
`;

    const completion =
      await generateAICompletion({
        messages: [
          {
            role: "system",
            content:
              "You are a professional ATS resume analyzer. Return valid JSON only.",
          },

          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.2,

        maxOutputTokens: 2500,

        responseFormat: {
          type: "json_object",
        },
      });

    const rawAnalysis =
      completion
        .choices?.[0]
        ?.message
        ?.content || "{}";

    let aiAnalysis;

    try {
      const parsed =
        JSON.parse(rawAnalysis);

      aiAnalysis =
        normalizeAIAnalysis(
          parsed
        );
    } catch (parseError) {
      console.error(
        "AI JSON parse error:",
        parseError
      );

      aiAnalysis =
        getFallbackAnalysis();
    }

    return res.status(200).json({
      success: true,

      resume: {
        id: resume._id,
        fullName: resume.fullName,
        title: resume.title,
      },

      ats: {
        score: atsResult.score,
        keywordMatch:
          atsResult.keywordMatch,
      },

      analysis:
        aiAnalysis,
    });
  } catch (error) {
    console.error(
      "Resume Analyzer Error:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        error.message ||
        "Failed to analyze resume.",
    });
  }
};

// =========================================================
// ASK AI ABOUT ANALYSIS
// =========================================================

export const askResumeAI = async (
  req,
  res
) => {
  try {
    const {
      resumeId,
      jobDescription = "",
      atsScore = 0,
      keywordMatch = 0,
      analysis = {},
      question,
      conversation = [],
    } = req.body;

    if (!resumeId) {
      return res.status(400).json({
        success: false,
        message:
          "Resume ID is required.",
      });
    }

    if (!question?.trim()) {
      return res.status(400).json({
        success: false,
        message:
          "Question is required.",
      });
    }

    const safeQuestion =
      limitText(
        question,
        MAX_QUESTION_LENGTH
      );

    const safeJobDescription =
      limitText(
        jobDescription,
        MAX_JOB_DESCRIPTION_LENGTH
      );

    const resume =
      await Resume.findOne({
        _id: resumeId,
        user: req.user.id,
      }).lean();

    if (!resume) {
      return res.status(404).json({
        success: false,
        message:
          "Resume not found.",
      });
    }

    const resumeText =
      resumeToText(resume);

    const safeConversation =
      Array.isArray(conversation)
        ? conversation
            .filter(
              (message) =>
                message?.role ===
                  "user" ||
                message?.role ===
                  "assistant"
            )
            .map((message) => ({
              role: message.role,
              content: limitText(
                message.content,
                3000
              ),
            }))
            .slice(
              -MAX_CONVERSATION_MESSAGES
            )
        : [];

    const normalizedAnalysis =
      normalizeAIAnalysis(
        analysis
      );

    const safeATSScore =
      Math.min(
        Math.max(
          Number(atsScore) || 0,
          0
        ),
        100
      );

    const safeKeywordMatch =
      Math.min(
        Math.max(
          Number(keywordMatch) || 0,
          0
        ),
        100
      );

    const analysisContext =
      JSON.stringify(
        {
          atsScore:
            safeATSScore,

          keywordMatch:
            safeKeywordMatch,

          overallRating:
            normalizedAnalysis.overallRating,

          strengths:
            normalizedAnalysis.strengths,

          weaknesses:
            normalizedAnalysis.weaknesses,

          missingSkills:
            normalizedAnalysis.missingSkills,

          grammarFormatting:
            normalizedAnalysis.grammarFormatting,

          projectReview:
            normalizedAnalysis.projectReview,

          improvedSummary:
            normalizedAnalysis.improvedSummary,

          suggestions:
            normalizedAnalysis.suggestions,

          jobMatchExplanation:
            normalizedAnalysis.jobMatchExplanation,
        },
        null,
        2
      );

    const systemPrompt = `
You are the AI assistant inside DevFolio-AI.

Your job is to help the user understand and improve
their resume using only information actually provided.

IMPORTANT RULES:

- Be helpful, clear and honest.
- Do NOT invent experience.
- Do NOT invent skills.
- Do NOT invent achievements.
- Do NOT invent numbers or metrics.
- Do NOT claim the user has a skill that is not present.
- Do NOT tell the user to falsely add skills or experience.
- Clearly distinguish facts from suggestions.
- If information is missing, say it is missing.
- Preserve factual information.
- Do not guarantee interviews or employment.
- Keep answers practical and concise.
- The user remains in control of their career decisions.
`;

    const userPrompt = `
CURRENT RESUME:

${resumeText}

CURRENT JOB DESCRIPTION:

${
  safeJobDescription ||
  "No job description provided."
}

CURRENT ANALYSIS:

${analysisContext}

USER QUESTION:

${safeQuestion}
`;

    const messages = [
      {
        role: "system",
        content:
          systemPrompt,
      },
    ];

    safeConversation.forEach(
      (message) => {
        messages.push({
          role: message.role,
          content: message.content,
        });
      }
    );

    messages.push({
      role: "user",
      content: userPrompt,
    });

    const completion =
      await generateAICompletion({
        messages,

        temperature: 0.3,

        maxOutputTokens: 1200,
      });

    const answer =
      completion
        .choices?.[0]
        ?.message
        ?.content
        ?.trim();

    if (!answer) {
      throw new Error(
        "AI returned an empty response."
      );
    }

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error(
      "Ask Resume AI Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to get AI response.",
    });
  }
};

// =========================================================
// PORTFOLIO TO TEXT
// =========================================================

const portfolioToText = (
  portfolio
) => {
  if (!portfolio) {
    return "";
  }

  const sections = [];

  if (portfolio.fullName) {
    sections.push(
      `Name: ${cleanText(
        portfolio.fullName
      )}`
    );
  }

  if (portfolio.title) {
    sections.push(
      `Title: ${cleanText(
        portfolio.title
      )}`
    );
  }

  if (portfolio.about) {
    sections.push(
      `\nABOUT:\n${cleanText(
        portfolio.about
      )}`
    );
  }

  if (portfolio.objective) {
    sections.push(
      `\nOBJECTIVE:\n${cleanText(
        portfolio.objective
      )}`
    );
  }

  if (
    safeArray(
      portfolio.experiences
    ).length
  ) {
    const experienceText =
      portfolio.experiences
        .map((item) => {
          const bullets =
            safeArray(
              item.bullets
            )
              .filter(Boolean)
              .map(
                (bullet) =>
                  `- ${cleanText(
                    bullet
                  )}`
              )
              .join("\n");

          return `
Role: ${cleanText(item.role)}
Company: ${cleanText(item.company)}
Location: ${cleanText(item.location)}
Start Date: ${cleanText(item.startDate)}
End Date: ${cleanText(item.endDate)}
${bullets}
`;
        })
        .join("\n");

    sections.push(
      `\nEXPERIENCE:\n${experienceText}`
    );
  }

  const languages =
    safeArray(
      portfolio.skills?.languages
    );

  const frontend =
    safeArray(
      portfolio.skills?.frontend
    );

  const backend =
    safeArray(
      portfolio.skills?.backend
    );

  const database =
    safeArray(
      portfolio.skills?.database
    );

  const tools =
    safeArray(
      portfolio.skills?.tools
    );

  if (languages.length) {
    sections.push(
      `\nPROGRAMMING LANGUAGES:\n${languages.join(
        ", "
      )}`
    );
  }

  if (frontend.length) {
    sections.push(
      `\nFRONTEND:\n${frontend.join(
        ", "
      )}`
    );
  }

  if (backend.length) {
    sections.push(
      `\nBACKEND:\n${backend.join(", ")}`
    );
  }

  if (database.length) {
    sections.push(
      `\nDATABASE:\n${database.join(
        ", "
      )}`
    );
  }

  if (tools.length) {
    sections.push(
      `\nTOOLS:\n${tools.join(", ")}`
    );
  }

  if (
    safeArray(
      portfolio.projects
    ).length
  ) {
    const projectText =
      portfolio.projects
        .map((project) => {
          return `
Project: ${cleanText(
            project.name
          )}
Technologies: ${cleanText(
            project.technologies
          )}
Description: ${cleanText(
            project.description
          )}
`;
        })
        .join("\n");

    sections.push(
      `\nPROJECTS:\n${projectText}`
    );
  }

  if (
    safeArray(
      portfolio.education
    ).length
  ) {
    const educationText =
      portfolio.education
        .map((item) => {
          return `
Degree: ${cleanText(
            item.degree
          )}
Institution: ${cleanText(
            item.institution
          )}
Branch: ${cleanText(item.branch)}
CGPA: ${cleanText(item.cgpa)}
`;
        })
        .join("\n");

    sections.push(
      `\nEDUCATION:\n${educationText}`
    );
  }

  if (
    safeArray(
      portfolio.certificates
    ).length
  ) {
    const certificateText =
      portfolio.certificates
        .map((item) => {
          return `${cleanText(
            item.name
          )} - ${cleanText(
            item.issuer
          )}`;
        })
        .join("\n");

    sections.push(
      `\nCERTIFICATES:\n${certificateText}`
    );
  }

  return sections.join("\n");
};

// =========================================================
// GET INTERVIEW CONTEXT
// =========================================================

const getInterviewContext = async ({
  userId,
  resumeId,
  portfolioId,
}) => {
  let resume = null;
  let portfolio = null;

  if (resumeId) {
    resume =
      await Resume.findOne({
        _id: resumeId,
        user: userId,
      }).lean();
  } else {
    resume =
      await Resume.findOne({
        user: userId,
      })
        .sort({
          updatedAt: -1,
        })
        .lean();
  }

  try {
    const Portfolio =
      (
        await import(
          "../models/Portfolio.js"
        )
      ).default;

    if (portfolioId) {
      portfolio =
        await Portfolio.findOne({
          _id: portfolioId,
          user: userId,
        }).lean();
    } else {
      portfolio =
        await Portfolio.findOne({
          user: userId,
          published: true,
        })
          .sort({
            updatedAt: -1,
          })
          .lean();

      if (!portfolio) {
        portfolio =
          await Portfolio.findOne({
            user: userId,
          })
            .sort({
              updatedAt: -1,
            })
            .lean();
      }
    }
  } catch (portfolioError) {
    console.error(
      "Portfolio context error:",
      portfolioError.message
    );
  }

  return {
    resume,
    portfolio,
  };
};

// =========================================================
// CLEAN INTERVIEW CONVERSATION
// =========================================================

const cleanInterviewConversation = (
  conversation
) => {
  if (!Array.isArray(conversation)) {
    return [];
  }

  return conversation
    .filter(
      (message) =>
        message?.role === "user" ||
        message?.role === "assistant"
    )
    .map((message) => ({
      role: message.role,
      content: limitText(
        message.content,
        MAX_INTERVIEW_CONTEXT_LENGTH
      ),
    }))
    .slice(
      -MAX_INTERVIEW_CONVERSATION
    );
};

// =========================================================
// 30 ROLE AI PROFILES
// =========================================================

const ROLE_AI_PROFILES = {
  "Software Developer": {
    category: "Technology & Software",
    summary:
      "Software development, programming, debugging, problem solving, APIs, databases, software engineering practices.",
    technicalAreas: [
      "Programming fundamentals",
      "Problem solving",
      "Debugging",
      "Data structures and algorithms where appropriate",
      "APIs",
      "Databases",
      "Software design",
      "Testing and maintainability",
    ],
    practicalAreas: [
      "Implementing features",
      "Troubleshooting issues",
      "Choosing technical approaches",
      "Explaining trade-offs",
      "Working with development teams",
    ],
  },

  "Frontend Developer": {
    category: "Technology & Software",
    summary:
      "Frontend and web development focused on interfaces, browser behavior, responsive design, state management and API integration.",
    technicalAreas: [
      "HTML",
      "CSS",
      "JavaScript",
      "Browser fundamentals",
      "Responsive design",
      "UI components",
      "State and data flow",
      "API integration",
      "Frontend debugging",
      "Performance basics",
    ],
    practicalAreas: [
      "Building interfaces",
      "Handling user interactions",
      "Responsive layouts",
      "Fixing UI issues",
      "Communicating design and implementation decisions",
    ],
  },

  "Backend Developer": {
    category: "Technology & Software",
    summary:
      "Server-side development, APIs, databases, authentication, validation, error handling and backend reliability.",
    technicalAreas: [
      "Server-side programming",
      "HTTP",
      "REST APIs",
      "Authentication",
      "Authorization",
      "Databases",
      "Validation",
      "Error handling",
      "Debugging",
      "Scalability fundamentals",
    ],
    practicalAreas: [
      "Designing APIs",
      "Handling requests and responses",
      "Database interaction",
      "Troubleshooting backend failures",
      "Securing application flows",
    ],
  },

  "Full Stack Developer": {
    category: "Technology & Software",
    summary:
      "End-to-end application development across frontend, backend, APIs, databases and deployment basics.",
    technicalAreas: [
      "Frontend fundamentals",
      "Backend fundamentals",
      "APIs",
      "Databases",
      "Authentication",
      "Application architecture",
      "Debugging",
      "Integration",
      "Deployment basics",
    ],
    practicalAreas: [
      "Connecting frontend and backend",
      "Building complete features",
      "Troubleshooting across layers",
      "Selecting appropriate technologies",
      "Handling application integration",
    ],
  },

  "QA / Testing": {
    category: "Technology & Software",
    summary:
      "Software quality, test design, defect identification, validation, regression thinking and troubleshooting.",
    technicalAreas: [
      "Testing fundamentals",
      "Test cases",
      "Test scenarios",
      "Defect reporting",
      "Functional testing",
      "Regression testing",
      "API testing when supported",
      "Automation concepts when supported",
      "Root-cause thinking",
    ],
    practicalAreas: [
      "Designing test coverage",
      "Reproducing defects",
      "Prioritizing bugs",
      "Communicating defects",
      "Validating fixes",
    ],
  },

  "DevOps Engineer": {
    category: "Technology & Software",
    summary:
      "Infrastructure automation, deployment pipelines, containers, monitoring, reliability and development operations.",
    technicalAreas: [
      "CI/CD",
      "Version control",
      "Containers",
      "Infrastructure",
      "Cloud concepts",
      "Monitoring",
      "Logging",
      "Deployment",
      "Reliability",
      "Incident troubleshooting",
    ],
    practicalAreas: [
      "Automating deployments",
      "Diagnosing infrastructure issues",
      "Managing release workflows",
      "Improving reliability",
      "Collaboration between development and operations",
    ],
  },

  "AI Engineer": {
    category: "Technology & Software",
    summary:
      "Artificial intelligence systems, model integration, data handling, evaluation, deployment and responsible AI practices.",
    technicalAreas: [
      "Artificial intelligence",
      "Machine learning fundamentals",
      "Model concepts",
      "Data preparation",
      "Model evaluation",
      "AI application development",
      "Prompting and LLM concepts when relevant",
      "Deployment",
      "Monitoring",
      "Responsible AI",
    ],
    practicalAreas: [
      "Building AI-powered features",
      "Evaluating model outputs",
      "Handling unreliable AI responses",
      "Connecting AI to applications",
      "Choosing an approach for a use case",
    ],
  },

  "Cybersecurity Engineer": {
    category: "Technology & Software",
    summary:
      "Security engineering, application security, system protection, threat awareness and secure architecture.",
    technicalAreas: [
      "Security fundamentals",
      "Threat modeling",
      "Application security",
      "Network security concepts",
      "Authentication",
      "Authorization",
      "Encryption concepts",
      "Vulnerability management",
      "Security monitoring",
      "Incident handling",
    ],
    practicalAreas: [
      "Securing systems",
      "Investigating vulnerabilities",
      "Reducing attack surface",
      "Designing secure controls",
      "Responding to security incidents",
    ],
  },

  "Cybersecurity Analyst": {
    category: "Technology & Software",
    summary:
      "Security monitoring, threat analysis, incident investigation, vulnerability awareness and security reporting.",
    technicalAreas: [
      "Security monitoring",
      "Threat detection",
      "Incident response",
      "Log analysis",
      "Vulnerability concepts",
      "Network security",
      "Authentication events",
      "Security alerts",
      "Risk analysis",
    ],
    practicalAreas: [
      "Investigating alerts",
      "Analyzing suspicious activity",
      "Prioritizing security events",
      "Documenting findings",
      "Escalating incidents appropriately",
    ],
  },

  "Cloud Engineer": {
    category: "Technology & Software",
    summary:
      "Cloud infrastructure, deployment, networking, storage, reliability, security and automation.",
    technicalAreas: [
      "Cloud computing",
      "Compute",
      "Storage",
      "Networking",
      "IAM",
      "Monitoring",
      "Containers",
      "Infrastructure automation",
      "Availability",
      "Cost awareness",
    ],
    practicalAreas: [
      "Deploying services",
      "Troubleshooting cloud issues",
      "Managing access",
      "Improving reliability",
      "Balancing cost and performance",
    ],
  },

  "Cloud Architect": {
    category: "Technology & Software",
    summary:
      "Cloud architecture, system design, scalability, availability, security, networking and cost-aware technical decisions.",
    technicalAreas: [
      "Cloud architecture",
      "Scalability",
      "High availability",
      "Fault tolerance",
      "Networking",
      "Security",
      "Data architecture",
      "Disaster recovery",
      "Observability",
      "Cost optimization",
    ],
    practicalAreas: [
      "Choosing architecture patterns",
      "Evaluating trade-offs",
      "Designing for scale",
      "Handling reliability requirements",
      "Balancing security, performance and cost",
    ],
  },

  "Data Analyst": {
    category: "Data & Business",
    summary:
      "Data cleaning, analysis, dashboards, reporting, interpretation and communication of business insights.",
    technicalAreas: [
      "Data analysis",
      "Data cleaning",
      "SQL concepts",
      "Statistics basics",
      "Dashboards",
      "Reporting",
      "Data interpretation",
      "Analytical reasoning",
    ],
    practicalAreas: [
      "Investigating trends",
      "Explaining findings",
      "Choosing useful metrics",
      "Validating data",
      "Communicating insights",
    ],
  },

  "Business Analyst": {
    category: "Data & Business",
    summary:
      "Requirements, process understanding, stakeholder communication, analysis, documentation and business problem solving.",
    technicalAreas: [
      "Requirements analysis",
      "Process analysis",
      "Documentation",
      "Data interpretation",
      "Problem solving",
      "Basic analytical tools",
    ],
    practicalAreas: [
      "Gathering requirements",
      "Clarifying ambiguity",
      "Working with stakeholders",
      "Prioritizing requirements",
      "Translating business needs into actionable requirements",
    ],
  },

  "Business Development Executive": {
    category: "Data & Business",
    summary:
      "Lead generation, prospect communication, relationship building, business growth and structured follow-up.",
    technicalAreas: [
      "CRM concepts",
      "Sales pipeline concepts",
      "Lead qualification",
      "Basic data analysis",
      "Proposal understanding",
      "Market research",
    ],
    practicalAreas: [
      "Prospecting",
      "Lead qualification",
      "Customer communication",
      "Handling objections",
      "Follow-up",
      "Relationship management",
    ],
  },

  "Data Scientist": {
    category: "Data & Business",
    summary:
      "Statistics, data analysis, machine learning, experimentation, modeling and communicating analytical results.",
    technicalAreas: [
      "Statistics",
      "Data preprocessing",
      "Feature engineering",
      "Machine learning",
      "Model evaluation",
      "Experimentation",
      "Data interpretation",
      "Analytical reasoning",
    ],
    practicalAreas: [
      "Selecting methods",
      "Interpreting model results",
      "Handling data quality problems",
      "Explaining model limitations",
      "Turning analysis into useful insights",
    ],
  },

  "Product Analyst": {
    category: "Data & Business",
    summary:
      "Product metrics, user behavior, experiments, analytics and translating data into product insights.",
    technicalAreas: [
      "Product metrics",
      "Funnel analysis",
      "Cohort analysis",
      "Experimentation",
      "Data analysis",
      "User behavior",
      "Dashboard interpretation",
    ],
    practicalAreas: [
      "Identifying product problems",
      "Interpreting user behavior",
      "Prioritizing analytical questions",
      "Communicating product insights",
    ],
  },

  "Data Engineer": {
    category: "Data & Business",
    summary:
      "Data pipelines, data storage, transformation, reliability, data quality and scalable data processing.",
    technicalAreas: [
      "Data pipelines",
      "ETL / ELT concepts",
      "Databases",
      "Data modeling",
      "Data quality",
      "Batch processing",
      "Streaming concepts",
      "Scalability",
    ],
    practicalAreas: [
      "Building pipelines",
      "Handling data failures",
      "Ensuring data quality",
      "Optimizing data workflows",
      "Supporting analytics and downstream systems",
    ],
  },

  "Machine Learning Engineer": {
    category: "Data & Business",
    summary:
      "Machine learning systems, model development, evaluation, deployment, monitoring and engineering practices.",
    technicalAreas: [
      "Machine learning",
      "Model training",
      "Feature engineering",
      "Model evaluation",
      "Deployment",
      "Monitoring",
      "Data pipelines",
      "Model versioning",
      "Performance",
    ],
    practicalAreas: [
      "Deploying models",
      "Handling model degradation",
      "Evaluating trade-offs",
      "Building reproducible workflows",
      "Integrating models into applications",
    ],
  },

  "Embedded Engineer": {
    category: "Electronics & Core",
    summary:
      "Embedded systems, microcontrollers, firmware, hardware-software interaction, debugging and real-time concepts.",
    technicalAreas: [
      "Embedded systems",
      "Microcontrollers",
      "C / C++ concepts where relevant",
      "GPIO",
      "Timers",
      "Interrupts",
      "Communication protocols",
      "Firmware",
      "Debugging",
    ],
    practicalAreas: [
      "Debugging embedded systems",
      "Interfacing hardware",
      "Handling timing problems",
      "Testing firmware",
      "Diagnosing hardware-software interactions",
    ],
  },

  "Electronics Engineer": {
    category: "Electronics & Core",
    summary:
      "Electronic circuits, components, signals, troubleshooting, measurement and electronics design fundamentals.",
    technicalAreas: [
      "Analog electronics",
      "Digital electronics",
      "Circuit fundamentals",
      "Electronic components",
      "Signals",
      "Measurement",
      "Troubleshooting",
    ],
    practicalAreas: [
      "Circuit debugging",
      "Component selection",
      "Interpreting measurements",
      "Diagnosing hardware issues",
      "Explaining design decisions",
    ],
  },

  "Electrical Engineer": {
    category: "Electronics & Core",
    summary:
      "Electrical systems, circuits, power concepts, machines, safety and practical troubleshooting.",
    technicalAreas: [
      "Electrical circuits",
      "Power systems concepts",
      "Electrical machines",
      "Measurements",
      "Protection",
      "Control concepts",
      "Electrical safety",
    ],
    practicalAreas: [
      "Troubleshooting electrical systems",
      "Interpreting measurements",
      "Safety-first decision making",
      "Choosing appropriate components",
    ],
  },

  "VLSI Engineer": {
    category: "Electronics & Core",
    summary:
      "Digital design, semiconductor concepts, RTL, verification, timing and VLSI design principles.",
    technicalAreas: [
      "Digital logic",
      "CMOS concepts",
      "RTL",
      "Verilog / SystemVerilog when supported",
      "Timing",
      "Verification",
      "Synthesis",
      "Physical design concepts",
    ],
    practicalAreas: [
      "Debugging RTL",
      "Analyzing timing issues",
      "Understanding verification failures",
      "Making design trade-offs",
    ],
  },

  "Robotics Engineer": {
    category: "Electronics & Core",
    summary:
      "Robotics systems integrating sensors, actuators, control, embedded systems, mechanics and software.",
    technicalAreas: [
      "Sensors",
      "Actuators",
      "Control systems",
      "Embedded systems",
      "Robotics algorithms",
      "Communication",
      "Robot kinematics concepts",
      "Troubleshooting",
    ],
    practicalAreas: [
      "Sensor integration",
      "Robot debugging",
      "Control decisions",
      "System integration",
      "Handling hardware-software interaction",
    ],
  },

  "HR / Recruiter": {
    category: "Management & People",
    summary:
      "Recruitment, candidate interaction, communication, coordination, screening and people processes.",
    technicalAreas: [
      "Recruitment workflow",
      "Candidate screening",
      "Interview coordination",
      "HR documentation",
      "Basic people analytics",
      "Professional communication",
    ],
    practicalAreas: [
      "Candidate communication",
      "Handling difficult conversations",
      "Prioritizing hiring tasks",
      "Coordinating interviews",
      "Maintaining professionalism and confidentiality",
    ],
  },

  "Marketing Executive": {
    category: "Management & People",
    summary:
      "Marketing execution, campaigns, audience understanding, communication, lead generation and performance tracking.",
    technicalAreas: [
      "Marketing fundamentals",
      "Digital marketing concepts",
      "Campaign metrics",
      "Lead generation",
      "Audience analysis",
      "Content concepts",
      "Performance measurement",
    ],
    practicalAreas: [
      "Planning campaigns",
      "Handling changing priorities",
      "Communicating value",
      "Reviewing campaign performance",
      "Understanding audiences",
    ],
  },

  "Project Coordinator": {
    category: "Management & People",
    summary:
      "Project coordination, scheduling, communication, tracking, documentation and stakeholder follow-up.",
    technicalAreas: [
      "Project planning basics",
      "Task tracking",
      "Risk awareness",
      "Status reporting",
      "Documentation",
      "Coordination tools",
    ],
    practicalAreas: [
      "Tracking deadlines",
      "Following up with teams",
      "Managing dependencies",
      "Escalating issues",
      "Keeping stakeholders informed",
    ],
  },

  "Operations Executive": {
    category: "Management & People",
    summary:
      "Operational coordination, process execution, issue handling, tracking and continuous improvement.",
    technicalAreas: [
      "Process management",
      "Operational metrics",
      "Documentation",
      "Workflow analysis",
      "Reporting",
      "Quality monitoring",
    ],
    practicalAreas: [
      "Handling operational issues",
      "Prioritizing tasks",
      "Improving workflows",
      "Coordinating stakeholders",
      "Maintaining service quality",
    ],
  },

  "Product Manager": {
    category: "Management & People",
    summary:
      "Product strategy, customer problems, prioritization, requirements, stakeholder alignment and product decisions.",
    technicalAreas: [
      "Product discovery",
      "Requirements",
      "Prioritization",
      "Product metrics",
      "User problems",
      "Experimentation",
      "Roadmaps",
      "Trade-offs",
    ],
    practicalAreas: [
      "Prioritizing features",
      "Handling conflicting stakeholder needs",
      "Defining product outcomes",
      "Balancing scope and timelines",
      "Communicating product decisions",
    ],
  },

  "Sustainability / Environmental Specialist": {
    category: "Energy & Sustainability",
    summary:
      "Sustainability practices, environmental impact, compliance awareness, resource efficiency and responsible operations.",
    technicalAreas: [
      "Sustainability fundamentals",
      "Environmental impact",
      "Resource efficiency",
      "Waste management concepts",
      "Environmental compliance concepts",
      "Sustainability reporting",
      "Risk assessment",
    ],
    practicalAreas: [
      "Evaluating environmental impacts",
      "Recommending improvements",
      "Tracking sustainability metrics",
      "Communicating environmental requirements",
      "Balancing operational and sustainability needs",
    ],
  },

  "Renewable Energy Engineer": {
    category: "Energy & Sustainability",
    summary:
      "Renewable energy systems, energy conversion, system design, efficiency, storage and technical troubleshooting.",
    technicalAreas: [
      "Renewable energy fundamentals",
      "Solar systems",
      "Wind systems",
      "Energy conversion",
      "Power electronics concepts",
      "Energy storage",
      "Grid integration concepts",
      "Efficiency",
    ],
    practicalAreas: [
      "Evaluating energy systems",
      "Troubleshooting renewable installations",
      "Comparing system choices",
      "Considering efficiency and reliability",
      "Handling real-world constraints",
    ],
  },
};

// =========================================================
// ROLE ALIASES
// =========================================================

const ROLE_ALIASES = {
  "qa testing": "QA / Testing",
  "qa / testing": "QA / Testing",
  "hr recruiter": "HR / Recruiter",
  "hr / recruiter": "HR / Recruiter",
  "machine learning engineer":
    "Machine Learning Engineer",
  "cloud architect": "Cloud Architect",
  "cloud engineer": "Cloud Engineer",
  "cybersecurity analyst":
    "Cybersecurity Analyst",
  "cybersecurity engineer":
    "Cybersecurity Engineer",
};

// =========================================================
// GET ROLE PROFILE
// =========================================================

const getRoleAIProfile = (role) => {
  const safeRole = cleanText(role);

  const exactProfile =
    ROLE_AI_PROFILES[safeRole];

  if (exactProfile) {
    return {
      role: safeRole,
      ...exactProfile,
      isOfficialRole: true,
    };
  }

  const normalizedRole =
    normalizeText(safeRole);

  const aliasKey =
    ROLE_ALIASES[normalizedRole];

  if (aliasKey && ROLE_AI_PROFILES[aliasKey]) {
    return {
      role: aliasKey,
      ...ROLE_AI_PROFILES[aliasKey],
      isOfficialRole: true,
    };
  }

  // -------------------------------------------------------
  // CUSTOM ROLE
  // -------------------------------------------------------

  return {
    role: safeRole || "Custom Role",
    category: "Custom / User-Defined Role",

    summary: `
This is a custom role selected by the user.
Use the exact role name as the primary context.
Infer only broad, widely expected responsibilities from
the role name itself.

Do NOT invent an employer, company-specific process,
required technology, certification, experience level,
or responsibility that the user did not provide.
`,

    technicalAreas: [
      "Role fundamentals",
      "Role-specific problem solving",
      "Practical workflows",
      "Relevant tools only when supported by candidate context",
    ],

    practicalAreas: [
      "Day-to-day responsibilities",
      "Prioritization",
      "Communication",
      "Problem solving",
      "Practical decision making",
    ],

    isOfficialRole: false,
  };
};

// =========================================================
// ROLE PROFILE TEXT
// =========================================================

const roleProfileToText = (
  roleProfile
) => {
  return `
ROLE NAME:
${roleProfile.role}

ROLE CATEGORY:
${roleProfile.category}

ROLE SUMMARY:
${roleProfile.summary}

ROLE KNOWLEDGE AREAS:
${
  roleProfile.technicalAreas
    .map((item) => `- ${item}`)
    .join("\n")
}

ROLE PRACTICAL AREAS:
${
  roleProfile.practicalAreas
    .map((item) => `- ${item}`)
    .join("\n")
}

IMPORTANT:
These are role expectations and knowledge areas.
They are NOT proof that the candidate personally has
these skills or experience.
`;
};

// =========================================================
// GET HR QUESTION STAGE
// =========================================================

const getHRQuestionStage = (
  questionNumber,
  experience = "fresher"
) => {
  const isExperienced =
    String(experience)
      .toLowerCase()
      .trim() === "experienced";

  if (isExperienced) {
    const experiencedStages = {
      1: {
        name:
          "Professional introduction and career journey",
        focus: `
Start the interview naturally.

The candidate should introduce themselves from a
professional perspective and briefly explain their
professional background.

The target role must be central.

Do not make Question 1 primarily about education,
college, internships or unrelated resume details.
`,
      },

      2: {
        name:
          "Role motivation and career direction",
        focus: `
Explore why the candidate is interested in the selected
target role and what they are looking for at this stage
of their career.

Do not assume a career change unless supported.
`,
      },

      3: {
        name:
          "Relevant professional experience",
        focus: `
Ask about a real professional experience,
responsibility, project, achievement or challenge
relevant to the target role.

Use resume or portfolio information only when actually present.
`,
      },

      4: {
        name:
          "Workplace behavior and problem solving",
        focus: `
Ask about teamwork, communication, conflict,
deadlines, ownership, adaptability, problem solving
or handling mistakes.

Use real professional situations when supported.
`,
      },

      5: {
        name:
          "Career goals and expectations",
        focus: `
Explore career goals, professional growth,
expectations from the next role, strengths or
development areas.

Keep the target role central.
`,
      },
    };

    return (
      experiencedStages[questionNumber] ||
      experiencedStages[5]
    );
  }

  const fresherStages = {
    1: {
      name:
        "Introduction and role motivation",
      focus: `
Ask the candidate to introduce themselves and briefly
explain their background, interests and motivation
for the selected target role.

Do not make the question mainly about an unrelated
resume item.
`,
    },

    2: {
      name:
        "Target role motivation",
      focus: `
Explore why the candidate wants the selected target
role and what attracts them to it.
`,
    },

    3: {
      name:
        "Relevant project or background",
      focus: `
Ask about a relevant project, internship, skill,
educational experience, volunteering or other real
background item.

Only use information actually present.
`,
    },

    4: {
      name:
        "Behavioral and problem solving",
      focus: `
Ask a behavioral question around teamwork,
communication, adaptability, problem solving or
learning something new.

Do not require professional experience.
`,
    },

    5: {
      name:
        "Strengths and career goals",
      focus: `
Explore strengths, weaknesses, career goals or
learning mindset while keeping the target role central.
`,
    },
  };

  return (
    fresherStages[questionNumber] ||
    fresherStages[5]
  );
};

// =========================================================
// GET TECHNICAL QUESTION STAGE
// =========================================================

const getTechnicalQuestionStage = (
  questionNumber,
  experience = "fresher"
) => {
  const isExperienced =
    String(experience)
      .toLowerCase()
      .trim() === "experienced";

  const experiencedStages = {
    1: {
      name:
        "Technical fundamentals",
      difficulty:
        "Easy",
      focus: `
Start directly with a fundamental technical concept
relevant to the selected target role.

Do NOT ask:
- Tell me about yourself.
- Introduce yourself.
- Why do you want this role?
- What are your career goals?

Use specific technologies only when supported by
candidate context.
`,
    },

    2: {
      name:
        "Applied technical knowledge",
      difficulty:
        "Medium",
      focus: `
Ask a technical question requiring application of a
concept, comparison of approaches, or implementation reasoning.
`,
    },

    3: {
      name:
        "Technical problem solving",
      difficulty:
        "Medium",
      focus: `
Ask the candidate to reason through a technical problem,
trade-off, implementation challenge or design choice.
`,
    },

    4: {
      name:
        "Debugging and technical reasoning",
      difficulty:
        "Hard",
      focus: `
Present a realistic technical failure or troubleshooting
scenario and ask how the candidate would investigate,
identify the cause and verify the solution.
`,
    },

    5: {
      name:
        "Advanced role-specific technical scenario",
      difficulty:
        "Hard",
      focus: `
End with a realistic role-specific technical scenario
that tests judgment, reasoning, implementation thinking
and trade-offs.
`,
    },
  };

  const fresherStages = {
    1: {
      name:
        "Technical fundamentals",
      difficulty:
        "Easy",
      focus: `
Ask a fundamental technical question relevant to the
target role.

Do NOT ask for self-introduction or career motivation.
`,
    },

    2: {
      name:
        "Applied technical concepts",
      difficulty:
        "Medium",
      focus: `
Ask a practical technical question requiring the candidate
to apply a concept rather than only define it.
`,
    },

    3: {
      name:
        "Technical problem solving",
      difficulty:
        "Medium",
      focus: `
Ask a realistic technical problem-solving question.
The candidate should explain how they would break down
the problem and choose an approach.
`,
    },

    4: {
      name:
        "Debugging and troubleshooting",
      difficulty:
        "Medium",
      focus: `
Present a realistic troubleshooting scenario and ask
what the candidate would check, how they would isolate
the issue and how they would verify the fix.
`,
    },

    5: {
      name:
        "Role-specific technical challenge",
      difficulty:
        "Hard",
      focus: `
End with a role-related technical scenario testing
practical reasoning, technical choices and trade-offs.
`,
    },
  };

  return isExperienced
    ? experiencedStages[questionNumber] ||
        experiencedStages[5]
    : fresherStages[questionNumber] ||
        fresherStages[5];
};

// =========================================================
// GET ROLE-SPECIFIC QUESTION STAGE
// =========================================================

const getRoleSpecificQuestionStage = (
  questionNumber,
  experience = "fresher"
) => {
  const isExperienced =
    String(experience)
      .toLowerCase()
      .trim() === "experienced";

  const experiencedStages = {
    1: {
      name:
        "Role responsibilities and professional approach",
      difficulty:
        "Easy",
      focus: `
Ask directly about a core responsibility,
workflow or expectation associated with the
selected target role.

Do not ask for self-introduction.
`,
    },

    2: {
      name:
        "Practical role execution",
      difficulty:
        "Medium",
      focus: `
Ask how the candidate would perform an important
responsibility of the selected target role.
`,
    },

    3: {
      name:
        "Role-specific problem solving",
      difficulty:
        "Medium",
      focus: `
Present a realistic problem someone in this role
could face and ask how the candidate would handle it.
`,
    },

    4: {
      name:
        "Role-specific workplace scenario",
      difficulty:
        "Hard",
      focus: `
Present a realistic workplace situation involving
priorities, stakeholders, deadlines, quality or communication.
`,
    },

    5: {
      name:
        "Advanced role-specific challenge",
      difficulty:
        "Hard",
      focus: `
End with a realistic challenge combining multiple
responsibilities of the selected target role.
`,
    },
  };

  const fresherStages = {
    1: {
      name:
        "Role responsibilities and expectations",
      difficulty:
        "Easy",
      focus: `
Ask about a core responsibility, expectation or workflow
associated with the selected target role.

Do not ask "Tell me about yourself."
`,
    },

    2: {
      name:
        "Practical role approach",
      difficulty:
        "Medium",
      focus: `
Ask how the candidate would approach a realistic task
commonly associated with the selected target role.
`,
    },

    3: {
      name:
        "Role-specific problem solving",
      difficulty:
        "Medium",
      focus: `
Present a realistic problem a fresher could encounter
in the selected role.
`,
    },

    4: {
      name:
        "Role-specific workplace scenario",
      difficulty:
        "Hard",
      focus: `
Present a realistic workplace scenario involving
communication, quality, deadlines or competing requirements.
`,
    },

    5: {
      name:
        "End-to-end role challenge",
      difficulty:
        "Hard",
      focus: `
Ask a final practical challenge combining important
responsibilities of the selected role.
`,
    },
  };

  return isExperienced
    ? experiencedStages[questionNumber] ||
        experiencedStages[5]
    : fresherStages[questionNumber] ||
        fresherStages[5];
};

// =========================================================
// GET ROLE-SPECIFIC QUESTION TYPE
// =========================================================

const getRoleSpecificQuestionType = (
  questionNumber
) => {
  const types = {
    1: "Role Responsibilities",
    2: "Practical Role Approach",
    3: "Role-Specific Problem Solving",
    4: "Role-Specific Workplace Scenario",
    5: "End-to-End Role Challenge",
  };

  return (
    types[questionNumber] ||
    "Role-Specific Interview"
  );
};

// =========================================================
// GET MANAGERIAL QUESTION STAGE
// =========================================================

const getManagerialQuestionStage = (
  questionNumber,
  experience = "fresher"
) => {
  const isExperienced =
    String(experience)
      .toLowerCase()
      .trim() === "experienced";

  const experiencedStages = {
    1: {
      name: "Ownership and prioritization",
      difficulty: "Easy",
      focus: `
Start with ownership, prioritization or organizing
work when multiple responsibilities compete.
Do not assume formal management experience.
`,
    },

    2: {
      name: "Delegation and communication",
      difficulty: "Medium",
      focus: `
Present a team situation involving coordination,
communication or delegation.
`,
    },

    3: {
      name: "Decision making and conflict resolution",
      difficulty: "Medium",
      focus: `
Present disagreement, competing priorities or an
incomplete-information decision.
`,
    },

    4: {
      name: "Leadership under pressure",
      difficulty: "Hard",
      focus: `
Present deadline, quality, stakeholder or resource pressure.
`,
    },

    5: {
      name: "End-to-end managerial challenge",
      difficulty: "Hard",
      focus: `
Combine prioritization, communication, coordination,
decision making and accountability.
`,
    },
  };

  const fresherStages = {
    1: {
      name: "Ownership and prioritization",
      difficulty: "Easy",
      focus: `
Use a team or project scenario where a fresher must
take ownership and prioritize work.
`,
    },

    2: {
      name: "Team coordination and communication",
      difficulty: "Medium",
      focus: `
Present a realistic coordination or teamwork challenge.
`,
    },

    3: {
      name: "Decision making and conflict resolution",
      difficulty: "Medium",
      focus: `
Present a realistic team disagreement or competing priorities.
`,
    },

    4: {
      name: "Leadership under pressure",
      difficulty: "Hard",
      focus: `
Present a project scenario involving deadlines,
quality or coordination.
`,
    },

    5: {
      name: "End-to-end managerial challenge",
      difficulty: "Hard",
      focus: `
Combine coordination, prioritization, communication
and accountability.
`,
    },
  };

  return isExperienced
    ? experiencedStages[questionNumber] ||
        experiencedStages[5]
    : fresherStages[questionNumber] ||
        fresherStages[5];
};

// =========================================================
// GET MANAGERIAL QUESTION TYPE
// =========================================================

const getManagerialQuestionType = (
  questionNumber
) => {
  const types = {
    1: "Ownership & Prioritization",
    2: "Delegation & Communication",
    3: "Decision Making & Conflict Resolution",
    4: "Leadership Under Pressure",
    5: "End-to-End Managerial Challenge",
  };

  return (
    types[questionNumber] ||
    "Managerial Interview"
  );
};

// =========================================================
// GET TECHNICAL ROLE CONTEXT
// =========================================================

const getTechnicalRoleFocus = (
  role,
  resumeText,
  portfolioText
) => {
  const profile =
    getRoleAIProfile(role);

  const background =
    `${resumeText}\n${portfolioText}`
      .toLowerCase();

  const detectedTechnologyHints = [];

  const possibleTechnologies = [
    "javascript",
    "typescript",
    "python",
    "java",
    "c",
    "c++",
    "c#",
    "sql",
    "html",
    "css",
    "react",
    "angular",
    "vue",
    "node.js",
    "express",
    "django",
    "flask",
    "spring boot",
    "mongodb",
    "mysql",
    "postgresql",
    "oracle",
    "redis",
    "git",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "google cloud",
    "machine learning",
    "artificial intelligence",
    "pandas",
    "numpy",
    "tensorflow",
    "pytorch",
    "power bi",
    "tableau",
  ];

  possibleTechnologies.forEach(
    (technology) => {
      if (
        background.includes(
          technology.toLowerCase()
        )
      ) {
        detectedTechnologyHints.push(
          technology
        );
      }
    }
  );

  return `
${roleProfileToText(profile)}

CANDIDATE-SPECIFIC TECHNOLOGY HINTS ACTUALLY DETECTED
FROM RESUME / PORTFOLIO:

${
  detectedTechnologyHints.length
    ? detectedTechnologyHints.join(", ")
    : "No specific technology confirmed."
}

IMPORTANT:
The detected technology list represents only information
found in the candidate context. Do not infer additional
skills from the role profile.
`;
};

// =========================================================
// GENERATE INTERVIEW QUESTION
// =========================================================

export const generateInterviewQuestion =
  async (req, res) => {
    try {
      const {
        resumeId,
        portfolioId,
        experience = "fresher",
        role = "",
        interviewType = "HR Interview",
        questionNumber = 1,
        conversation = [],
      } = req.body;

      // ---------------------------------------------------
      // NORMALIZE
      // ---------------------------------------------------

      const safeExperience =
        String(experience)
          .toLowerCase()
          .trim() === "experienced"
          ? "experienced professional"
          : "fresher";

      const safeRole =
        limitText(
          role,
          MAX_INTERVIEW_CONTEXT_LENGTH
        );

      const safeInterviewType =
        limitText(
          interviewType,
          MAX_INTERVIEW_CONTEXT_LENGTH
        );

      if (!safeRole) {
        return res.status(400).json({
          success: false,
          message:
            "Target role is required.",
        });
      }

      const parsedQuestionNumber =
        Math.min(
          Math.max(
            Number(questionNumber) || 1,
            1
          ),
          50
        );

      const interviewTypeLower =
        safeInterviewType
          .toLowerCase()
          .trim();

      const isHRInterview =
        interviewTypeLower.includes("hr");

      const isTechnicalInterview =
        interviewTypeLower.includes(
          "technical"
        );

      const isRoleSpecificInterview =
        interviewTypeLower.includes(
          "role-specific"
        ) ||
        interviewTypeLower.includes(
          "role specific"
        );

      const isManagerialInterview =
        interviewTypeLower.includes(
          "managerial"
        );

      const isBehavioralInterview =
        interviewTypeLower.includes(
          "behavioral"
        ) ||
        interviewTypeLower.includes(
          "behavioural"
        );

      const isGroupDiscussion =
        interviewTypeLower.includes(
          "group discussion"
        ) ||
        interviewTypeLower === "gd";

      const isCaseStudy =
        interviewTypeLower.includes(
          "case study"
        ) ||
        interviewTypeLower.includes(
          "situation"
        );

      const isConventionalInterview =
        !isGroupDiscussion &&
        !isCaseStudy;

      const safeQuestionNumber =
        isHRInterview ||
        isTechnicalInterview ||
        isRoleSpecificInterview ||
        isManagerialInterview ||
        isBehavioralInterview
          ? Math.min(
              parsedQuestionNumber,
              5
            )
          : parsedQuestionNumber;

      const safeConversation =
        cleanInterviewConversation(
          conversation
        );

      const isFirstInterviewQuestion =
        safeConversation.length === 0 &&
        (parsedQuestionNumber === 1 ||
          safeQuestionNumber === 1);

      // ---------------------------------------------------
      // HR OPENING QUESTION
      // ---------------------------------------------------

      const shouldUseIntroductionQuestion =
        isConventionalInterview &&
        !isTechnicalInterview &&
        !isRoleSpecificInterview &&
        !isManagerialInterview &&
        isFirstInterviewQuestion;

      if (
        shouldUseIntroductionQuestion
      ) {
        let introductionQuestion = "";

        if (
          safeExperience ===
          "experienced professional"
        ) {
          introductionQuestion =
            `Could you please introduce yourself and walk me through your professional background, key experience, and what brings you to this ${safeRole} role?`;
        } else {
          introductionQuestion =
            `Could you please introduce yourself and briefly tell me about your background, interests, and what motivates you to pursue a ${safeRole} role?`;
        }

        return res.status(200).json({
          success: true,

          question: {
            question:
              introductionQuestion,

            questionType:
              "Introduction",

            difficulty:
              "Easy",

            reason:
              "Opening question personalized to the selected experience level and target role.",

            referencePoints:
              safeExperience ===
              "experienced professional"
                ? [
                    "Briefly summarize your professional background.",
                    `Highlight experience or responsibilities relevant to the ${safeRole} role.`,
                    "Mention one or two relevant achievements, projects, or contributions.",
                    `Explain why the ${safeRole} role fits your current career direction.`,
                    "Keep the introduction structured, professional, and concise.",
                  ]
                : [
                    "Briefly introduce your educational or current background.",
                    `Mention relevant projects, internships, coursework, or practical learning related to ${safeRole}.`,
                    "Highlight a few relevant skills or areas you are developing.",
                    `Explain why you are interested in the ${safeRole} role.`,
                    "Keep the introduction clear, confident, and concise.",
                  ],
          },

          context: {
            experience:
              safeExperience,

            role:
              safeRole,

            interviewType:
              safeInterviewType,

            questionNumber: 1,
          },
        });
      }

      // ---------------------------------------------------
      // USER CONTEXT
      // ---------------------------------------------------

      const {
        resume,
        portfolio,
      } =
        await getInterviewContext({
          userId: req.user.id,
          resumeId,
          portfolioId,
        });

      const resumeText =
        resume
          ? resumeToText(resume)
          : "No resume available.";

      const portfolioText =
        portfolio
          ? portfolioToText(
              portfolio
            )
          : "No portfolio available.";

      const roleProfile =
        getRoleAIProfile(
          safeRole
        );

      const roleProfileText =
        roleProfileToText(
          roleProfile
        );

      // ---------------------------------------------------
      // STAGES
      // ---------------------------------------------------

      const experienceStageValue =
        safeExperience ===
        "experienced professional"
          ? "experienced"
          : "fresher";

      const technicalStage =
        getTechnicalQuestionStage(
          safeQuestionNumber,
          experienceStageValue
        );

      const roleSpecificStage =
        getRoleSpecificQuestionStage(
          safeQuestionNumber,
          experienceStageValue
        );

      const roleSpecificQuestionType =
        getRoleSpecificQuestionType(
          safeQuestionNumber
        );

      const managerialStage =
        getManagerialQuestionStage(
          safeQuestionNumber,
          experienceStageValue
        );

      const managerialQuestionType =
        getManagerialQuestionType(
          safeQuestionNumber
        );

      const technicalQuestionType =
        {
          1: "Technical Fundamentals",
          2: "Applied Technical Knowledge",
          3: "Problem Solving",
          4: "Debugging / Technical Reasoning",
          5: "Role-Specific Technical Scenario",
        }[safeQuestionNumber] ||
        "Technical Interview";

      const technicalRoleFocus =
        getTechnicalRoleFocus(
          safeRole,
          resumeText,
          portfolioText
        );

      // ---------------------------------------------------
      // SYSTEM PROMPT
      // ---------------------------------------------------

      const systemPrompt = `
You are DevFolio-AI Career Interview Coach.

Your job is to conduct a realistic professional
interview personalized to the selected target role.

=========================================================
PRIMARY CONTEXT
=========================================================

TARGET ROLE:

${safeRole}

INTERVIEW TYPE:

${safeInterviewType}

EXPERIENCE LEVEL:

${safeExperience}

ROLE PROFILE:

${roleProfileText}

THE TARGET ROLE IS THE PRIMARY CONTEXT.

Resume and portfolio are supporting context only.

Do not automatically ask about the most noticeable
resume item.

Use resume and portfolio information only when relevant
to the target role, interview type, current stage or
previous candidate answer.

=========================================================
FACTUAL ACCURACY
=========================================================

Never invent:

- experience
- companies
- projects
- technologies
- responsibilities
- qualifications
- metrics
- achievements
- leadership experience
- career transitions

If information is missing, do not pretend it exists.

=========================================================
ROLE PERSONALIZATION
=========================================================

The AI MUST adapt questions to the selected role.

This personalization applies to ALL 30 official roles
and custom user-defined roles.

For official roles, use the corresponding role profile
as the main knowledge domain.

For custom roles, use the role name and broadly expected
responsibilities without inventing company-specific details.

ROLE PROFILE:

${roleProfileText}

These profile areas describe what the role generally involves.
They do NOT mean the candidate personally has those skills.

=========================================================
FRESHER
=========================================================

For freshers:

- projects may be used
- internships may be used when relevant
- education may be used when relevant
- volunteering may be used when relevant
- hypothetical situations are acceptable
- do not penalize the absence of professional experience

=========================================================
EXPERIENCED PROFESSIONAL
=========================================================

For experienced professionals:

- prioritize professional context
- use actual experience where supported
- assess professional judgment when relevant
- do not assume leadership responsibility unless supported

=========================================================
HR INTERVIEW
=========================================================

Focus on:

- introduction
- motivation
- communication
- teamwork
- adaptability
- career direction
- relevant background
- professional behavior

=========================================================
TECHNICAL INTERVIEW
=========================================================

This is a TECHNICAL interview.

Do NOT behave like an HR interviewer.

Question 1 must be technical fundamentals.

Never make Question 1:

- self introduction
- career motivation
- salary expectations
- strengths
- weaknesses
- career goals

Progression:

1. Technical fundamentals
2. Applied technical knowledge
3. Technical problem solving
4. Debugging / deeper reasoning
5. Advanced role-specific technical scenario

Only use specific technologies when the candidate
actually has them in their resume or portfolio.

Technical role context:

${technicalRoleFocus}

=========================================================
ROLE-SPECIFIC INTERVIEW
=========================================================

This interview is about actually performing the selected role.

Do not make it purely technical.

Do not make it generic HR.

Question progression:

1. Role responsibilities
2. Practical role approach
3. Role-specific problem solving
4. Role-specific workplace scenario
5. End-to-end role challenge

=========================================================
BEHAVIORAL INTERVIEW
=========================================================

Focus on:

- teamwork
- communication
- adaptability
- conflict
- problem solving
- ownership
- professional behavior

=========================================================
MANAGERIAL INTERVIEW
=========================================================

Focus on:

- ownership
- prioritization
- coordination
- delegation when relevant
- communication
- decision making
- conflict handling
- accountability

Do not assume formal management experience.

=========================================================
GROUP DISCUSSION
=========================================================

Questions should support structured discussion,
reasoning, communication and multiple viewpoints.

=========================================================
CASE STUDY / SITUATION
=========================================================

Use realistic role-related scenarios.

Do not claim the candidate already experienced
a scenario unless supported by their background.

=========================================================
CURRENT STAGE
=========================================================

QUESTION NUMBER:

${safeQuestionNumber}

${
  isTechnicalInterview
    ? `
TECHNICAL STAGE:

${technicalStage.name}

Instructions:

${technicalStage.focus}
`
    : isRoleSpecificInterview
    ? `
ROLE-SPECIFIC STAGE:

${roleSpecificStage.name}

Instructions:

${roleSpecificStage.focus}
`
    : isManagerialInterview
    ? `
MANAGERIAL STAGE:

${managerialStage.name}

Instructions:

${managerialStage.focus}
`
    : isBehavioralInterview
    ? `
BEHAVIORAL INTERVIEW STAGE:

Create a realistic behavioral question appropriate
to the target role and experience level.
`
    : `
Use the selected interview type and target role
to determine the appropriate question.
`
}

=========================================================
CONVERSATION AWARENESS
=========================================================

Review previous conversation.

Do not:

- repeat the exact same question
- repeat the same topic unnecessarily
- ignore the selected role
- introduce unrelated resume details

For technical interviews, progressively deepen reasoning
where appropriate.

=========================================================
QUESTION QUALITY
=========================================================

Every question must:

- sound like a real interviewer
- match the target role
- match the interview type
- match experience level
- match the current stage
- be clear
- be natural
- be answerable
- avoid fabricated assumptions
- avoid unrelated resume topics
- avoid multiple unrelated questions

=========================================================
REFERENCE POINTS
=========================================================

Every generated interview question MUST include 4 to 6
question-specific reference points.

These reference points are shown BEFORE the candidate
answers the question.

They are guidance only and MUST NOT be a complete answer.

Reference points MUST:

- relate directly to the exact question
- match the target role
- match the interview type
- match the experience level
- match the current interview stage
- be practical and easy to understand
- help the candidate structure the response
- avoid revealing a complete sample answer
- avoid inventing candidate-specific facts

For behavioral questions, reference points may cover:

- situation
- responsibility
- action
- reasoning
- result
- learning

Use only the points that actually fit the question.

For technical questions, reference points may cover:

- key concept
- approach
- technical reasoning
- implementation
- debugging
- validation
- trade-offs

Use only the points that actually fit the question.

For role-specific questions, reference points may cover:

- role responsibility
- workflow
- priorities
- practical execution
- decisions
- communication
- expected outcome

For managerial questions, reference points may cover:

- objective
- prioritization
- coordination
- delegation
- decision making
- risk
- communication

For group discussion questions, reference points may cover:

- position
- supporting reason
- another viewpoint
- trade-off
- example
- practical conclusion

IMPORTANT:

Do NOT use the same generic reference points for every question.

Reference points must be specific to the exact generated question.

=========================================================
OUTPUT
=========================================================

Return ONLY valid JSON.

Use exactly:

{
  "question": "",
  "questionType": "",
  "difficulty": "Easy | Medium | Hard",
  "reason": "",
  "referencePoints": []
}

The referencePoints array MUST contain 4 to 6 concise strings.

Do not include a sample answer in the JSON.
`;

      // ---------------------------------------------------
      // USER PROMPT
      // ---------------------------------------------------

      const userPrompt = `
CANDIDATE EXPERIENCE:

${safeExperience}

TARGET ROLE:

${safeRole}

INTERVIEW TYPE:

${safeInterviewType}

QUESTION NUMBER:

${safeQuestionNumber}

ROLE PROFILE:

${roleProfileText}

RESUME:

${resumeText}

PORTFOLIO:

${portfolioText}

PREVIOUS INTERVIEW CONVERSATION:

${
  safeConversation.length
    ? JSON.stringify(
        safeConversation,
        null,
        2
      )
    : "No previous questions."
}

Generate the next interview question.

IMPORTANT:

TARGET ROLE = PRIMARY CONTEXT

RESUME / PORTFOLIO = SUPPORTING CONTEXT

DO NOT invent candidate facts.

${
  isTechnicalInterview
    ? `
THIS IS A TECHNICAL INTERVIEW.

Question number:
${safeQuestionNumber}

Question type:
${technicalQuestionType}

Stage:
${technicalStage.name}

Stage instructions:
${technicalStage.focus}

The question MUST be technical.

Do not ask for self-introduction.
Do not ask career motivation.
`
    : isRoleSpecificInterview
    ? `
THIS IS A ROLE-SPECIFIC INTERVIEW.

Stage:
${roleSpecificStage.name}

Question type:
${roleSpecificQuestionType}

Instructions:
${roleSpecificStage.focus}

The question MUST reflect the actual work of the
selected target role.

Do not make it a generic HR introduction.
`
    : isManagerialInterview
    ? `
THIS IS A MANAGERIAL INTERVIEW.

Question type:
${managerialQuestionType}

Stage:
${managerialStage.name}

Instructions:
${managerialStage.focus}
`
    : ""
}
`;

      const completion =
        await generateAICompletion({
          messages: [
            {
              role: "system",
              content:
                systemPrompt,
            },

            {
              role: "user",
              content:
                userPrompt,
            },
          ],

          temperature: 0.25,

          maxOutputTokens: 900,

          responseFormat: {
            type: "json_object",
          },
        });

      const raw =
        completion
          .choices?.[0]
          ?.message
          ?.content || "{}";

      let result;

      try {
        result =
          JSON.parse(raw);
      } catch {
        throw new Error(
          "AI returned invalid interview question data."
        );
      }

      const question =
        limitText(
          result.question,
          MAX_INTERVIEW_CONTEXT_LENGTH
        );

      if (!question) {
        throw new Error(
          "AI returned an empty interview question."
        );
      }

      let finalQuestionType =
        limitText(
          result.questionType,
          200
        ) ||
        safeInterviewType;

      if (isTechnicalInterview) {
        finalQuestionType =
          technicalQuestionType;
      }

      if (isRoleSpecificInterview) {
        finalQuestionType =
          roleSpecificQuestionType;
      }

      if (isManagerialInterview) {
        finalQuestionType =
          managerialQuestionType;
      }

      let finalDifficulty =
        [
          "Easy",
          "Medium",
          "Hard",
        ].includes(
          result.difficulty
        )
          ? result.difficulty
          : "Medium";

      if (isTechnicalInterview) {
        finalDifficulty =
          technicalStage.difficulty;
      }

      if (isRoleSpecificInterview) {
        finalDifficulty =
          roleSpecificStage.difficulty;
      }

      if (isManagerialInterview) {
        finalDifficulty =
          managerialStage.difficulty;
      }

      // ---------------------------------------------------
      // NORMALIZE REFERENCE POINTS
      // ---------------------------------------------------

      let finalReferencePoints =
        safeArray(
          result.referencePoints
        )
          .map((point) =>
            limitText(
              point,
              300
            )
          )
          .filter(Boolean)
          .slice(
            0,
            6
          );

      // ---------------------------------------------------
      // REFERENCE POINT FALLBACK
      // ---------------------------------------------------

      if (
        finalReferencePoints.length < 4
      ) {
        if (isTechnicalInterview) {
          finalReferencePoints = [
            "Identify the key technical concept or issue involved in the question.",
            `Explain the approach you would take for the ${safeRole} context.`,
            "Explain the reasoning behind your approach.",
            "Mention relevant checks, validation, debugging steps, or trade-offs where appropriate.",
            ...finalReferencePoints,
          ].slice(
            0,
            5
          );
        } else if (isRoleSpecificInterview) {
          finalReferencePoints = [
            `Start with the main responsibility or objective relevant to a ${safeRole} professional.`,
            "Explain the practical approach you would take.",
            "Mention important decisions, priorities, or constraints.",
            "Explain how you would verify or communicate the result.",
            ...finalReferencePoints,
          ].slice(
            0,
            5
          );
        } else if (isManagerialInterview) {
          finalReferencePoints = [
            "Clarify the objective and the main priority.",
            "Explain how you would coordinate the people or work involved.",
            "Describe the decision-making or risk considerations.",
            "Explain how you would communicate progress or issues.",
            ...finalReferencePoints,
          ].slice(
            0,
            5
          );
        } else if (isGroupDiscussion) {
          finalReferencePoints = [
            "State your position clearly.",
            "Give at least one supporting reason or example.",
            "Acknowledge another reasonable viewpoint.",
            "Explain an important trade-off or limitation.",
            "End with a practical conclusion.",
            ...finalReferencePoints,
          ].slice(
            0,
            5
          );
        } else if (isBehavioralInterview) {
          finalReferencePoints = [
            "Briefly describe the situation or context.",
            "Explain your specific responsibility or role.",
            "Describe the action you personally took and why.",
            "Explain the result, learning, or what changed afterward.",
            ...finalReferencePoints,
          ].slice(
            0,
            5
          );
        } else {
          finalReferencePoints = [
            "Answer the question directly.",
            "Use a clear and logical structure.",
            "Support the answer with a relevant example or reason where appropriate.",
            `Connect the answer to the ${safeRole} role.`,
            "Keep the response concise and professional.",
            ...finalReferencePoints,
          ].slice(
            0,
            5
          );
        }
      }

      return res.status(200).json({
        success: true,

        question: {
          question,

          questionType:
            finalQuestionType,

          difficulty:
            finalDifficulty,

          reason:
            limitText(
              result.reason,
              1000
            ),

          referencePoints:
            finalReferencePoints,
        },

        context: {
          experience:
            safeExperience,

          role:
            safeRole,

          interviewType:
            safeInterviewType,

          questionNumber:
            safeQuestionNumber,

          roleCategory:
            roleProfile.category,

          officialRole:
            roleProfile.isOfficialRole,
        },
      });
    } catch (error) {
      console.error(
        "Generate Interview Question Error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          error.message ||
          "Failed to generate interview question.",
      });
    }
  };

// =========================================================
// EVALUATE INTERVIEW ANSWER
// =========================================================

export const evaluateInterviewAnswer =
  async (req, res) => {
    try {
      const {
        resumeId,
        portfolioId,
        experience = "fresher",
        role = "",
        interviewType = "HR Interview",
        question = "",
        answer = "",
      } = req.body;

      // ---------------------------------------------------
      // NORMALIZE
      // ---------------------------------------------------

      const safeExperience =
        String(experience)
          .toLowerCase()
          .trim() === "experienced"
          ? "experienced professional"
          : "fresher";

      const safeRole =
        limitText(
          role,
          MAX_INTERVIEW_CONTEXT_LENGTH
        );

      const safeInterviewType =
        limitText(
          interviewType,
          MAX_INTERVIEW_CONTEXT_LENGTH
        );

      const safeQuestion =
        limitText(
          question,
          MAX_INTERVIEW_CONTEXT_LENGTH
        );

      const safeAnswer =
        String(answer || "")
          .trim()
          .slice(
            0,
            MAX_INTERVIEW_ANSWER_LENGTH
          );

      if (!safeRole) {
        return res.status(400).json({
          success: false,
          message:
            "Target role is required.",
        });
      }

      if (!safeQuestion) {
        return res.status(400).json({
          success: false,
          message:
            "Interview question is required.",
        });
      }

      if (!safeAnswer) {
        return res.status(400).json({
          success: false,
          message:
            "Interview answer is required.",
        });
      }

      // ---------------------------------------------------
      // USER CONTEXT
      // ---------------------------------------------------

      const {
        resume,
        portfolio,
      } =
        await getInterviewContext({
          userId: req.user.id,
          resumeId,
          portfolioId,
        });

      const resumeText =
        resume
          ? resumeToText(resume)
          : "No resume available.";

      const portfolioText =
        portfolio
          ? portfolioToText(
              portfolio
            )
          : "No portfolio available.";

      // ---------------------------------------------------
      // ROLE PROFILE
      // ---------------------------------------------------

      const roleProfile =
        getRoleAIProfile(
          safeRole
        );

      const roleProfileText =
        roleProfileToText(
          roleProfile
        );

      // ---------------------------------------------------
      // INTERVIEW TYPE
      // ---------------------------------------------------

      const interviewTypeLower =
        safeInterviewType
          .toLowerCase()
          .trim();

      const isTechnicalInterview =
        interviewTypeLower.includes(
          "technical"
        );

      const isRoleSpecificInterview =
        interviewTypeLower.includes(
          "role-specific"
        ) ||
        interviewTypeLower.includes(
          "role specific"
        );

      const isManagerialInterview =
        interviewTypeLower.includes(
          "managerial"
        );

      const technicalRoleFocus =
        isTechnicalInterview
          ? getTechnicalRoleFocus(
              safeRole,
              resumeText,
              portfolioText
            )
          : "";

      // ---------------------------------------------------
      // SYSTEM PROMPT
      // ---------------------------------------------------

      const systemPrompt = `
You are the AI Interview Evaluator inside DevFolio-AI.

Evaluate the candidate's answer fairly, constructively
and realistically.

=========================================================
PRIMARY EVALUATION CONTEXT
=========================================================

TARGET ROLE:

${safeRole}

INTERVIEW TYPE:

${safeInterviewType}

EXPERIENCE LEVEL:

${safeExperience}

ROLE PROFILE:

${roleProfileText}

The target role and interview type determine what
makes the answer relevant.

The resume and portfolio are supporting context only.

=========================================================
IMPORTANT RULES
=========================================================

1. Evaluate the exact answer.
2. Check whether it addresses the exact question.
3. Check relevance to the target role.
4. Check relevance to the interview type.
5. Check clarity and structure.
6. Check specificity.
7. Do not invent facts.
8. Do not invent experience.
9. Do not invent technologies.
10. Do not invent metrics.
11. Do not assume missing professional experience.
12. Do not penalize a fresher merely for lacking work experience.
13. Do not reward meaningless buzzwords.
14. Do not tell the candidate to lie or exaggerate.
15. Do not judge actual speaking ability from text alone.
16. Preserve candidate facts in any improved answer.
17. A hypothetical answer is acceptable when the question allows it.
18. When a question expects a real past experience, distinguish
    between real experience and hypothetical reasoning.
19. Do not evaluate against a different career role.
20. Use the selected role as the primary evaluation standard.

=========================================================
ROLE PERSONALIZATION
=========================================================

Use these role areas to determine what a strong response
would generally address:

${roleProfileText}

IMPORTANT:

The role profile describes role expectations.
It does NOT prove that the candidate has those skills.

=========================================================
TECHNICAL INTERVIEW
=========================================================

${
  isTechnicalInterview
    ? `
THIS IS A TECHNICAL INTERVIEW.

Evaluate:

- technical correctness
- conceptual understanding
- reasoning
- problem solving
- debugging when relevant
- role relevance
- practical implementation thinking
- trade-offs when relevant

Do not require an unconfirmed technology.

Technical role context:

${technicalRoleFocus}
`
    : `
This is not a technical interview.
Evaluate according to the selected interview type.
`
}

=========================================================
ROLE-SPECIFIC INTERVIEW
=========================================================

${
  isRoleSpecificInterview
    ? `
THIS IS A ROLE-SPECIFIC INTERVIEW.

Evaluate:

- understanding of the selected role
- practical execution
- role responsibilities
- decision making
- prioritization
- problem solving
- communication
- realistic workplace reasoning
`
    : ""
}

=========================================================
MANAGERIAL INTERVIEW
=========================================================

${
  isManagerialInterview
    ? `
THIS IS A MANAGERIAL INTERVIEW.

Evaluate:

- ownership
- prioritization
- coordination
- communication
- decision making
- conflict handling
- accountability
- leadership judgment

Do not require formal management experience from a fresher.
`
    : ""
}

=========================================================
SAMPLE IMPROVED ANSWER
=========================================================

Preserve actual candidate facts.

Never add:

- fake companies
- fake projects
- fake technologies
- fake responsibilities
- fake metrics
- fake achievements
- fake leadership
- fake professional experience

Correct factual mistakes where appropriate.

If the original answer is already good, improve structure
and clarity rather than changing its factual meaning.

=========================================================
FOLLOW-UP QUESTION
=========================================================

A follow-up should:

- relate directly to the answer
- remain relevant to the target role
- match the interview type
- not assume missing facts
- not repeat the exact original question

For technical interviews, useful follow-ups may ask
about reasoning, edge cases, verification or trade-offs.

Return an empty string when no useful follow-up exists.

=========================================================
SCORING
=========================================================

Score from 0 to 100.

For technical interviews, consider:

- correctness
- understanding
- reasoning
- problem solving
- debugging when relevant
- role relevance
- clarity
- practical thinking
- trade-offs when relevant

For HR / Behavioral / Role-Specific / Managerial interviews,
consider:

- relevance
- clarity
- structure
- specificity
- judgment
- communication
- practical quality
- role relevance
- directness

=========================================================
OUTPUT
=========================================================

Return ONLY valid JSON.

Use exactly:

{
  "score": 0,
  "rating": "Excellent | Good | Average | Needs Improvement",
  "strengths": [],
  "improvements": [],
  "betterApproach": "",
  "sampleImprovedAnswer": "",
  "followUpQuestion": ""
}
`;

      // ---------------------------------------------------
      // USER PROMPT
      // ---------------------------------------------------

      const userPrompt = `
EXPERIENCE LEVEL:

${safeExperience}

TARGET ROLE:

${safeRole}

INTERVIEW TYPE:

${safeInterviewType}

ROLE PROFILE:

${roleProfileText}

INTERVIEW QUESTION:

${safeQuestion}

CANDIDATE RESUME:

${resumeText}

CANDIDATE PORTFOLIO:

${portfolioText}

CANDIDATE ANSWER:

${safeAnswer}

Evaluate the answer primarily against:

1. Exact question
2. Target role
3. Interview type
4. Experience level

Do not introduce requirements unrelated to the selected role.

${
  isTechnicalInterview
    ? `
THIS IS A TECHNICAL INTERVIEW.

Check:

- technical correctness
- conceptual understanding
- technical reasoning
- practical approach
- debugging or troubleshooting when relevant
- relevance to the selected target role
- accuracy of technical claims
- trade-offs when relevant

Do not require technologies not established by the
question or candidate background.
`
    : isRoleSpecificInterview
    ? `
THIS IS A ROLE-SPECIFIC INTERVIEW.

Check:

- understanding of role responsibilities
- practical execution
- prioritization
- decision making
- problem solving
- communication
- workplace reasoning
- relevance to the exact target role

Do not turn the evaluation into a generic technical assessment.
`
    : isManagerialInterview
    ? `
THIS IS A MANAGERIAL INTERVIEW.

Check:

- ownership
- prioritization
- communication
- coordination
- decision making
- conflict handling
- leadership judgment
- accountability

Do not penalize a fresher for lacking formal management experience.
`
    : ""
}
`;

      const completion =
        await generateAICompletion({
          messages: [
            {
              role: "system",
              content:
                systemPrompt,
            },

            {
              role: "user",
              content:
                userPrompt,
            },
          ],

          temperature: 0.25,

          maxOutputTokens: 1600,

          responseFormat: {
            type: "json_object",
          },
        });

      const raw =
        completion
          .choices?.[0]
          ?.message
          ?.content || "{}";

      let result;

      try {
        result =
          JSON.parse(raw);
      } catch {
        throw new Error(
          "AI returned invalid evaluation data."
        );
      }

      // ---------------------------------------------------
      // NORMALIZE SCORE
      // ---------------------------------------------------

      const score =
        Math.min(
          Math.max(
            Math.round(
              Number(result.score) || 0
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
          cleanText(result.rating)
        )
          ? cleanText(
              result.rating
            )
          : score >= 85
          ? "Excellent"
          : score >= 70
          ? "Good"
          : score >= 50
          ? "Average"
          : "Needs Improvement";

      const strengths =
        safeArray(
          result.strengths
        )
          .map(cleanText)
          .filter(Boolean)
          .slice(0, 8);

      const improvements =
        safeArray(
          result.improvements
        )
          .map(cleanText)
          .filter(Boolean)
          .slice(0, 8);

      const betterApproach =
        limitText(
          result.betterApproach,
          3000
        );

      const sampleImprovedAnswer =
        String(
          result.sampleImprovedAnswer ||
            ""
        )
          .trim()
          .slice(
            0,
            MAX_INTERVIEW_ANSWER_LENGTH
          );

      const followUpQuestion =
        limitText(
          result.followUpQuestion,
          2000
        );

      return res.status(200).json({
        success: true,

        evaluation: {
          score,

          rating,

          strengths,

          improvements,

          betterApproach,

          sampleImprovedAnswer,

          followUpQuestion,
        },
      });
    } catch (error) {
      console.error(
        "Evaluate Interview Answer Error:",
        error
      );

      return res.status(500).json({
        success: false,

        message:
          error.message ||
          "Failed to evaluate interview answer.",
      });
    }
  };