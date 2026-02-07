import { 
    createTaskFromDatabase, 
    getTasksFromDatabase, 
    getTaskFromDatabase,
    putTaskFromDatabase, 
    deleteTaskFromDatabase,
    assignMemberToTaskFromDatabase,
    getMembersFromTaskFromDatabase,
    deleteMemberFromTaskFromDatabase,
} from "../database/task.db.handler.js"

export const getTasks = async (req, res) => {
    try {
        const { id } = req.params
        const data = await getTasksFromDatabase({ cardId: id })
        if (!data) {
            return res.status(400).json({ error: "Tasks not found" })
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getCards\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const createTask = async (req, res) => {
    try {
        const userId = req.userId
        const { id } = req.params
        const { title, description, status} = req.body
        
        const data = await createTaskFromDatabase({ userId:userId, cardId: id, taskTitle: title, taskDescription: description, taskStatus: status })
        return res.status(201).json(data)
    } catch (error) {
        console.log("Error in createCards\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const getTask = async (req, res) => {
    try {
        const { taskId } = req.params
        const data = await getTaskFromDatabase({taskId: taskId})
        if (!data) {
            return res.status(404).json({ error: "Card not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in getCard\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const putTask = async (req, res) => {
    try {
        const { taskId } = req.params
        const { card_id } = req.body
        const data = await putTaskFromDatabase({taskId: taskId, cardId:card_id})
        if (!data) {
            return res.status(404).json({ error: "Card not found" });
        }
        return res.status(200).json(data)
    } catch (error) {
        console.log("Error in putTask\n", error)
        return res.status(500).json({error:"Internal Server Error"})   
    }
}

export const deleteTask = async (req, res) => {
    try {
        const { taskId } = req.params
        const data = await deleteTaskFromDatabase({ taskId: taskId })
        if (!data) {
            return res.status(404).json({ error: "Task not found" });
        }

        return res.status(204).json({message:"Delete card successfully"})
    } catch (error) {
        console.log("Error in deleteTask\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const assignMember = async (req, res) => {
    try {
        const { taskId } = req.params
        const { memberId } = req.body
        const data = await assignMemberToTaskFromDatabase({ taskId: taskId, memberId: memberId})
        if (!data) {
            return res.status(404).json({ error: "Task not found" });
        }

        return res.status(201).json(data)

    } catch (error) {
        console.log("Error in assginMember\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const getMembers = async (req, res) => {
    try {
        const { taskId } = req.params
        const data = await getMembersFromTaskFromDatabase({ taskId: taskId })
        if (!data) {
            return res.status(404).json({ error: "Task not found" });
        }

        return res.status(200).json(data)

    } catch (error) {
        console.log("Error in getMembers\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const deleteMember = async (req, res) => {
    try {
        const { taskId, memberId } = req.params
        const data = await deleteMemberFromTaskFromDatabase({ taskId: taskId, memberId: memberId })
        if (!data) {
            return res.status(404).json({ error: "Task not found" });
        }

        return res.status(204).json({message: "Delete member successfully"})

    } catch (error) {
        console.log("Error in deleteMembers\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}