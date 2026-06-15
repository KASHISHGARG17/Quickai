import express from 'express'
import { syncUser } from '../Controllers/userController.js'

const router = express.Router()

router.post('/sync', syncUser)

export default router
