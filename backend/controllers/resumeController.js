const pool = require('../db');
const { extractText, analyzeWithGemini } = require('../services/analysisService');

async function uploadResume(req, res) {
    try {
        const fileBuffer = req.file.buffer;
        const fileName = req.file.originalname;

        const resumeText = await extractText(fileBuffer);
        const analysisJson = await analyzeWithGemini(resumeText);

        const query = `
            INSERT INTO resumes (file_name, name, email, phone, linkedin_url, portfolio_url,
                summary, work_experience, education, technical_skills,
                soft_skills, projects, certifications,
                resume_rating, improvement_areas, upskill_suggestions)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10::jsonb,
                $11::jsonb, $12::jsonb, $13::jsonb, $14, $15, $16::jsonb)
            RETURNING *;
        `;

        const values = [
            fileName,
            analysisJson.name,
            analysisJson.email,
            analysisJson.phone,
            analysisJson.linkedin_url,
            analysisJson.portfolio_url,
            analysisJson.summary,
            JSON.stringify(analysisJson.work_experience),
            JSON.stringify(analysisJson.education),
            JSON.stringify(analysisJson.technical_skills),
            JSON.stringify(analysisJson.soft_skills),
            JSON.stringify(analysisJson.projects),
            JSON.stringify(analysisJson.certifications),
            analysisJson.resume_rating,
            analysisJson.improvement_areas,
            JSON.stringify(analysisJson.upskill_suggestions)
        ];

        const result = await pool.query(query, values);
        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

async function getAllResumes(req, res) {
    const result = await pool.query('SELECT id, file_name, name, email FROM resumes ORDER BY uploaded_at DESC');
    res.json(result.rows);
}

async function getResumeById(req, res) {
    const id = req.params.id;
    const result = await pool.query('SELECT * FROM resumes WHERE id = $1', [id]);
    res.json(result.rows[0]);
}

module.exports = { uploadResume, getAllResumes, getResumeById };
