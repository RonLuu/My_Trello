import express from 'express'
import { createBoard, getBoards, getBoard, putBoard, deleteBoard } from "../controllers/board.controller.js"
import { getCards, createCard, getCard, putCard, deleteCard } from '../controllers/card.controller.js'

const router = express.Router()

// TODO: add an auth middleware
router.post("", createBoard)
router.get("", getBoards)
router.get("/:id", getBoard)
router.put("/:id", putBoard)
router.delete("/:id", deleteBoard)

router.post("/:boardId/cards", createCard)
router.get("/:boardId/cards", getCards)
router.get("/:boardId/cards/:id", getCard)
// router.get("/:boardId/cards/user/:user_id", getCard)
router.put("/:boardId/cards/:id", putCard)
router.delete("/:boardId/cards/:id", deleteCard)
export default router