import express from 'express'
import { requestSignup, signup } from '../controllers/signup.controller.js'

const router = express.Router()
router.post("/signup/request", requestSignup)
router.post("/signup", signup)


export default router