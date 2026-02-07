import jwt from "jsonwebtoken"
import { 
    createBoardFromDatabase, 
    getBoardsFromDatabase, 
    getBoardFromDatabase,
    putBoardFromDatabase,
    deleteBoardFromDatabase } from "../database/board.db.handler.js";

const getUserIdFromToken = async(req, res) => {
    const authorisationHeader = req.headers.authorization;
    if (!authorisationHeader || !authorisationHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorised" })
    }

    const token = authorisationHeader.split(" ")[1]
    if (!token) {
        return res.status(401).json({ error: "No token provided" })
    }

    const decoded = jwt.decode(token, process.env.JWT_SECRET)
    if (!decoded) {
        return res.status(401).json({ error: "Invalid token" })
    }

    return decoded.userId
}

export const createBoard = async (req, res) => {
    try {
        const userId = await getUserIdFromToken(req)
        const {name, description} = req.body
        const data = await createBoardFromDatabase({userId:userId, boardName: name, boardDescription: description})
        return res.status(201).json(data)
    } catch (error) {
        console.log("Error in createBoard\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const getBoards = async (req, res) => {
    try {
        const userId = await getUserIdFromToken(req)
        const data = await getBoardsFromDatabase({userId:userId})
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getBoards\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const getBoard = async (req, res) => {
    try {
        const { id } = req.params
        const data = await getBoardFromDatabase({boardId:id})
        if (!data) {
            return res.status(404).json({ error: "Board not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getBoard\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const putBoard = async (req, res) => {
    try {
        const { id } = req.params
        const { name, description } = req.body
        const data = await putBoardFromDatabase({boardId:id, boardName: name, boardDescription: description})
        if (!data) {
            return res.status(404).json({ error: "Board not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in putBoard\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const deleteBoard = async (req, res) => {
    try {
        const { id } = req.params
        const data = await deleteBoardFromDatabase({ userId:await getUserIdFromToken(req), boardId: id })
        if (!data) {
            return res.status(404).json({ error: "Board not found" });
        }

        return res.status(204).json({message:"Delete board successfully"})
    } catch (error) {
        console.log("Error in getBoard\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}