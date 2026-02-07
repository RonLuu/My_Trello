import express from 'express'
import { authoriseUser } from '../middleware/authorise.js'
import { createBoard, getBoards, getBoard, putBoard, deleteBoard, inviteBoard } from "../controllers/board.controller.js"
import { getCards, createCard, getCard, putCard, deleteCard, getCardsByUser } from '../controllers/card.controller.js'
import { getTasks, createTask, getTask, putTask, deleteTask, assignMember, getMembers, deleteMember } from '../controllers/task.controller.js'
import { attachCommand, getCommands, deleteCommands } from '../controllers/github.controller.js'

const router = express.Router()

router.post("",authoriseUser, createBoard)
router.get("",authoriseUser, getBoards)
router.get("/:id", authoriseUser, getBoard)
router.put("/:id", authoriseUser, putBoard)
router.delete("/:id", authoriseUser, deleteBoard)
router.post("/:boardId/invite", authoriseUser, inviteBoard)

router.post("/:boardId/cards", authoriseUser, createCard)
router.get("/:boardId/cards", authoriseUser, getCards)
router.get("/:boardId/cards/:id", authoriseUser, getCard)
router.get("/:boardId/cards/user/:user_id", getCardsByUser)
router.put("/:boardId/cards/:id", authoriseUser, putCard)
router.delete("/:boardId/cards/:id", authoriseUser, deleteCard)


router.post("/:boardId/cards/:id/tasks", authoriseUser, createTask)
router.get( "/:boardId/cards/:id/tasks", authoriseUser, getTasks)
router.get("/:boardId/cards/:id/tasks/:taskId", authoriseUser, getTask)
router.put("/:boardId/cards/:id/tasks/:taskId", authoriseUser, putTask)
router.delete("/:boardId/cards/:id/tasks/:taskId", authoriseUser, deleteTask)
router.post("/:boardId/cards/:id/tasks/:taskId/assign", authoriseUser, assignMember)
router.get("/:boardId/cards/:id/tasks/:taskId/assign", authoriseUser, getMembers)
router.delete("/:boardId/cards/:id/tasks/:taskId/assign/:memberId", authoriseUser, deleteMember)

router.post("/:boardId/cards/:cardId/tasks/:taskId/github-attach", authoriseUser, attachCommand)
router.get("/:boardId/cards/:cardId/tasks/:taskId/github-attachments", authoriseUser, getCommands)
router.delete("/:boardId/cards/:cardId/tasks/:taskId/github-attachments/:attachmentId", authoriseUser, deleteCommands)
export default router