const { InferenceClient } = require("@huggingface/inference");

const hfToken = (process.env.HF_TOKEN || "").trim();

if (!hfToken) {
  throw new Error("HF_TOKEN is missing in .env");
}

const client = new InferenceClient(hfToken);

async function analyzeResumeWithHF(resumeText) {
  const prompt = `
You are an expert ATS resume reviewer and career coach.

Analyze the following resume and return ONLY valid JSON.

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

  const response = await client.chatCompletion({
    model: "Qwen/Qwen2.5-72B-Instruct",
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
    max_tokens: 1200,
    temperature: 0.2,
  });

  return response.choices[0].message.content;
}

module.exports = { analyzeResumeWithHF };
