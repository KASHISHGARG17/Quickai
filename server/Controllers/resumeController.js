import { GoogleGenerativeAI } from '@google/generative-ai'
import pool from '../config/db.js'

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

export const analyzeResume = async (req, res) => {
  try {
    const { resumeText, userId } = req.body

    if (!resumeText) return res.status(400).json({ error: 'Resume text is required' })

    const prompt = `Analyze this resume and provide detailed feedback on:
1. Overall strength (score out of 10)
2. Key strengths
3. Areas for improvement
4. Missing sections
5. ATS optimization tips

Resume:
${resumeText}`

    const result = await model.generateContent(prompt)
    const analysis = result.response.text()

    if (userId) {
      await pool.query(
        'INSERT INTO generations (user_id, type, prompt, result) VALUES ($1, $2, $3, $4)',
        [userId, 'resume', 'Resume Analysis', analysis]
      )
    }

    res.json({ success: true, analysis })
  } catch (error) {
    console.error('Resume analysis error:', error.message)
    res.status(500).json({ error: 'Failed to analyze resume' })
  }
}