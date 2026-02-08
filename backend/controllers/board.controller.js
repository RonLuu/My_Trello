import nodemailer from "nodemailer"
import { 
    createBoardFromDatabase, 
    getBoardsFromDatabase, 
    getBoardFromDatabase,
    putBoardFromDatabase,
    deleteBoardFromDatabase,
    getEmailFromDatabase
} from "../database/board.db.handler.js";

export const createBoard = async (req, res) => {
    try {
        const userId = req.userId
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
        const data = await getBoardsFromDatabase({ userId: req.userId })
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
        
        if (data.id !== req.userId) {
            return res.status(404).json({ error: "You're not allowed to get this board" });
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
        const data = await deleteBoardFromDatabase({ userId: req.userId, boardId: id })
        if (!data) {
            return res.status(404).json({ error: "Board not found" });
        }

        return res.status(204).json({message:"Delete board successfully"})
    } catch (error) {
        console.log("Error in getBoard\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const inviteBoard = async (req, res) => {
    try {
        const { invite_id, member_id } = req.body
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const email = await getEmailFromDatabase({memberId:member_id})

        if (!email || !emailRegex.test(email)) {
            return res.status(400).json({ error: "Invalid email" })
        }

        // TODO Switch to RESEND
        const testAccount = await nodemailer.createTestAccount()
        const transporter = nodemailer.createTransport({
            host: testAccount.smtp.host,
            port: testAccount.smtp.port,
            secure: testAccount.smtp.secure,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        })
        const info = await transporter.sendMail({
            from: `"Skipli trello invitation" ${testAccount.user}`,
            to: email,
            subject: "Invitation",
            text: `Let's work together.`
        });

        console.log("Preview URL:", nodemailer.getTestMessageUrl(info))
        return res.status(200).json({ success: true })

    } catch (error) {
        console.log("Error in request controller\n", error.message)
        res.status(500).json({ error: "Internal server error" })
    }
}