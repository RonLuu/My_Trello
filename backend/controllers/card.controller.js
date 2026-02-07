import { 
    createCardFromDatabase, 
    getCardsFromDatabase, 
    getCardFromDatabase,
    getCardByUserFromDatabase,
    putCardFromDatabase, 
    deleteCardFromDatabase,
} from "../database/card.db.handler.js"

export const getCards = async (req, res) => {
    try {
        const { boardId } = req.params
        const data = await getCardsFromDatabase({ boardId: boardId })
        if (!data) {
            return res.status(400).json({ error: "Cards not found" })
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getCards\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const createCard = async (req, res) => {
    try {
        const { boardId } = req.params
        const { name, description} = req.body
        const data = await createCardFromDatabase({ boardId: boardId, cardName: name, cardDescription: description })
        return res.status(201).json(data)
    } catch (error) {
        console.log("Error in createCards\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const getCard = async (req, res) => {
    try {
        const { id } = req.params
        const data = await getCardFromDatabase({cardId: id})
        if (!data) {
            return res.status(404).json({ error: "Card not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getCard\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const getCardsByUser = async (req, res) => {
    try {
        const { boardId, userId } = req.params
        const data = await getCardByUserFromDatabase({ boardId, userId })
        if (!data) {
            return res.status(404).json({ error: "Card not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getCard\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const putCard = async (req, res) => {
    try {
        const { id } = req.params
        const { name, description } = req.body
        const data = await putCardFromDatabase({cardId:id, cardName: name, cardDescription: description})
        if (!data) {
            return res.status(404).json({ error: "Card not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in putCard\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const deleteCard = async (req, res) => {
    try {
        const { id } = req.params
        const data = await deleteCardFromDatabase({ cardId: id })
        if (!data) {
            return res.status(404).json({ error: "Card not found" });
        }

        return res.status(204).json({message:"Delete card successfully"})
    } catch (error) {
        console.log("Error in deleteCard\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}