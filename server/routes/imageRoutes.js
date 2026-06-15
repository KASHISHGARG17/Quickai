import express from 'express'
import multer from 'multer'
import { generateImage, removeBackground, removeObject } from '../Controllers/imageController.js'

const router = express.Router()

// Multer memory storage configuration for file uploads
const upload = multer({ storage: multer.memoryStorage() })

router.post('/generate-image', generateImage)
router.post('/remove-background', upload.single('image'), removeBackground)
router.post('/remove-object', upload.single('image'), removeObject)

export default router