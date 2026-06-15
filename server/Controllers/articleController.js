import { GoogleGenerativeAI } from '@google/generative-ai'
import pool from '../config/db.js'

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

// Generate Article
export const generateArticle = async (req, res) => {
  try {
    const { title, length, userId } = req.body

    if (!title) return res.status(400).json({ error: 'Title is required' })

    const wordCount = length === 'short' ? 300 : length === 'medium' ? 600 : 1000

    const prompt = `Write a ${wordCount} word article about: "${title}". Make it engaging and well structured.`

    const result = await model.generateContent(prompt)
    const article = result.response.text()

    // Save to database
    if (userId) {
      await pool.query(
        'INSERT INTO generations (user_id, type, prompt, result) VALUES ($1, $2, $3, $4)',
        [userId, 'article', title, article]
      )
    }

    res.json({ success: true, article })
  } catch (error) {
    console.error('Article generation error:', error.message)
    res.status(500).json({ error: 'Failed to generate article' })
  }
}

// Generate Blog Titles
export const generateBlogTitles = async (req, res) => {
  try {
    const { keyword, category, userId } = req.body

    if (!keyword) return res.status(400).json({ error: 'Keyword is required' })

    const prompt = `Generate 5 catchy blog titles for keyword: "${keyword}" in the ${category || 'general'} category. Return only a numbered list.`

    const result = await model.generateContent(prompt)
    const titles = result.response.text()

    if (userId) {
      await pool.query(
        'INSERT INTO generations (user_id, type, prompt, result) VALUES ($1, $2, $3, $4)',
        [userId, 'blog-titles', keyword, titles]
      )
    }

    res.json({ success: true, titles })
  } catch (error) {
    console.error('Blog titles error:', error.message)
    res.status(500).json({ error: 'Failed to generate blog titles' })
  }
}