import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import helmet from 'helmet'
import morgan from 'morgan'
import pool from './config/db.js'
import initDB from './config/initDB.js'
import articleRoutes from './routes/articleRoutes.js'
import imageRoutes from './routes/imageRoutes.js'
import resumeRoutes from './routes/resumeRoutes.js'
import userRoutes from './routes/userRoutes.js'

dotenv.config()
initDB()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}))
app.use(morgan('dev'))
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())

// Routes
app.use('/api/ai', articleRoutes)
app.use('/api/ai', imageRoutes)
app.use('/api/ai', resumeRoutes)
app.use('/api/user', userRoutes)

// Test route
app.get('/', (req, res) => {
  res.json({ message: '🚀 QuickAI Server is running!' })
})

// Start server (only if not imported by Vercel serverless functions)
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`)
  })
}

export default app