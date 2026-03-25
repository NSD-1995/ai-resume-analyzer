const fs = require("fs");
const { extractTextFromPDF } = require("../utils/pdfParser");
const { analyzeResumeWithHF } = require("../services/huggingfaceService");

async function analyzeResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;

    const resumeText = await extractTextFromPDF(filePath);

    if (!resumeText || resumeText.trim().length < 50) {
      fs.unlinkSync(filePath);
      return res
        .status(400)
        .json({ error: "Could not extract enough text from PDF" });
    }

    const aiResponse = await analyzeResumeWithHF(resumeText);

    let parsed;
    try {
      parsed = JSON.parse(aiResponse);
    } catch (err) {
      parsed = {
        raw: aiResponse,
      };
    }

    fs.unlinkSync(filePath);

    return res.status(200).json({
      success: true,
      data: parsed,
    });
  } catch (error) {
    console.error("Resume analysis error:", error);
    return res.status(500).json({
      error: "Failed to analyze resume",
      details: error.message,
    });
  }
}

module.exports = { analyzeResume };
