const OpenAI = require("openai");
console.log(" process.env.OPENAI_API_KEY,", process.env.OPENAI_API_KEY);
console.log(" process.env.port,", process.env.PORT);

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY.trim(),
});

async function analyzeResumeWithAI(resumeText) {
  const prompt = `
You are an expert ATS resume reviewer and career coach.

Analyze the following resume and return your response in valid JSON format only.

Return JSON with these keys:
{
  "summary": "short professional summary",
  "skills_found": ["skill1", "skill2"],
  "missing_skills": ["skill1", "skill2"],
  "ats_score": 78,
  "strengths": ["point1", "point2"],
  "weaknesses": ["point1", "point2"],
  "improvements": ["point1", "point2"],
  "rewritten_bullets": [
    "improved bullet 1",
    "improved bullet 2"
  ]
}

Resume:
${resumeText}
`;

  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a resume analysis assistant that always returns strict JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
  });

  return response.choices[0].message.content;
}

module.exports = { analyzeResumeWithAI };
