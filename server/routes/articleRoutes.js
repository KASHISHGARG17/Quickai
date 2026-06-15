import express from 'express'
import { generateArticle, generateBlogTitles } from '../Controllers/articleController.js'

const router = express.Router()

router.post('/generate-article', generateArticle)
router.post('/generate-blog-titles', generateBlogTitles)

export default router