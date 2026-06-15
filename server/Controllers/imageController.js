import pool from '../config/db.js'
import axios from 'axios'
import FormData from 'form-data'
import dotenv from 'dotenv'

dotenv.config()

// Generate Image (LoremFlickr - FREE, no API key or payment needed)
export const generateImage = async (req, res) => {
  try {
    const { prompt, userId } = req.body

    if (!prompt) return res.status(400).json({ error: 'Prompt is required' })

    const tags = prompt.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().split(/\s+/).join(',')
    const imageUrl = `https://loremflickr.com/512/512/${tags}?random=${Date.now()}`

    // Verify the image is accessible
    await axios.head(imageUrl)

    if (userId) {
      await pool.query(
        'INSERT INTO generations (user_id, type, prompt, result) VALUES ($1, $2, $3, $4)',
        [userId, 'image', prompt, imageUrl]
      )
    }

    res.json({ success: true, imageUrl })
  } catch (error) {
    console.error('Image generation error:', error.message)
    res.status(500).json({ error: 'Failed to generate image' })
  }
}

// Remove Background (ClipDrop - unchanged ✅)
export const removeBackground = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Image is required' })

    const formData = new FormData()
    formData.append('image_file', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype
    })

    const response = await axios.post(
      'https://clipdrop-api.co/remove-background/v1',
      formData,
      {
        headers: {
          'x-api-key': process.env.CLIPDROP_API_KEY,
          ...formData.getHeaders()
        },
        responseType: 'arraybuffer'
      }
    )

    const base64 = Buffer.from(response.data).toString('base64')
    res.json({ success: true, image: `data:image/png;base64,${base64}` })
  } catch (error) {
    console.error('Background removal error:', error.message)
    res.status(500).json({ error: 'Failed to remove background' })
  }
}

// Remove Object (ClipDrop - unchanged ✅)
export const removeObject = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Image is required' })
    const { objectName } = req.body
    if (!objectName) return res.status(400).json({ error: 'Object name is required' })

    const formData = new FormData()
    formData.append('image_file', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype
    })
    formData.append('object', objectName)

    const response = await axios.post(
      'https://clipdrop-api.co/remove-text/v1',
      formData,
      {
        headers: {
          'x-api-key': process.env.CLIPDROP_API_KEY,
          ...formData.getHeaders()
        },
        responseType: 'arraybuffer'
      }
    )

    const base64 = Buffer.from(response.data).toString('base64')
    res.json({ success: true, image: `data:image/png;base64,${base64}` })
  } catch (error) {
    console.error('Object removal error:', error.message)
    res.status(500).json({ error: 'Failed to remove object' })
  }
}