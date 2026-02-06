import express from 'express'
import { requestSignup, signup } from '../controllers/signup.controller.js'
import { requestSignin, signin } from '../controllers/signin.controller.js'

const router = express.Router()

router.post("/signup/request", requestSignup)
router.post("/signup", signup)

router.post("/signin/request", requestSignin)
router.post("/signin", signin)

export default router