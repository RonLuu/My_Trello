import express from 'express'
import { request } from '../controllers/signup.controller.js'

const router = express.Router()
router.post("/signup/request", request)
// router.post("/signup/verify", verify)
// router.post("/signup", signup)

export default router