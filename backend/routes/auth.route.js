import express from 'express'
import { request, verify, signup } from '../controllers/signup.controller.js'

const router = express.Router()
router.post("/signup/request", request)
router.post("/signup/verify", verify)
router.post("/signup", signup)

export default router