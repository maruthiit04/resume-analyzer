const pdf = require('pdf-parse');
const { GenerativeLanguageServiceClient } = require('@google/generative-ai');

async function extractText(fileBuffer) {
    const data = await pdf(fileBuffer);
    return data.text;
}

async function analyzeWithGemini(resumeText) {
    const client = new GenerativeLanguageServiceClient();

    const prompt = `
      You are an expert recruiter. Extract structured JSON from this resume text:

      """${resumeText}"""

      JSON format:
      {
        "name": "string | null",
        "email": "string | null",
        "phone": "string | null",
        "linkedin_url": "string | null",
        "portfolio_url": "string | null",
        "summary": "string | null",
        "work_experience": [{ "role": "string", "company": "string", "duration": "string", "description": ["string"] }],
        "education": [{ "degree": "string", "institution": "string", "graduation_year": "string" }],
        "technical_skills": ["string"],
        "soft_skills": ["string"],
        "resume_rating": "number (1-10)",
        "improvement_areas": "string",
        "upskill_suggestions": ["string"]
      }
    `;

    const [response] = await client.generateText({
        model: "models/text-bison-001",
        prompt: { text: prompt },
    });

    return JSON.parse(response.text);
}

module.exports = { extractText, analyzeWithGemini };
