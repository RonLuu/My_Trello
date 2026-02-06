import express from 'express'
import { createBoard, getBoards, getBoard, putBoard, deleteBoard } from "../controllers/board.controller.js"
const router = express.Router()

// TODO: add an auth middleware
router.post("", createBoard)
router.get("", getBoards)
router.get("/:id", getBoard)
router.put("/:id", putBoard)
router.delete("/:id", deleteBoard)

export default router