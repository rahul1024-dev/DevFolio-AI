import Groq from "groq-sdk";

function getGroqClient() {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing.");
  }

  return new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });
}
export const analyzeResume = async (req, res) => {
  try {
    const { resumeText } = req.body;

    if (!resumeText || resumeText.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Resume text is required.",
      });
    }

    const prompt = `
You are a Senior Technical Recruiter and ATS Expert.

Analyze the following resume professionally.

Return your answer in this format:

----------------------------------------

ATS SCORE:
(Give score out of 100)

OVERALL RATING:
Excellent / Good / Average / Poor

STRENGTHS:
• Bullet Point
• Bullet Point
• Bullet Point

WEAKNESSES:
• Bullet Point
• Bullet Point
• Bullet Point

MISSING SKILLS:
• Skill
• Skill
• Skill

GRAMMAR & FORMATTING:
Explain mistakes.

PROJECT REVIEW:
Review projects and suggest improvements.

IMPROVED PROFESSIONAL SUMMARY:
Write a better ATS-friendly summary.

FINAL SUGGESTIONS:
Give 5 actionable suggestions.

----------------------------------------

Resume:

${resumeText}
`;
const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.4,
      max_tokens: 2000,
    });

    res.status(200).json({
      success: true,
      analysis: completion.choices[0].message.content,
    });

  } catch (error) {
    console.error("Groq Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to analyze resume.",
    });
  }
};