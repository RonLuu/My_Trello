import { attachCommandToTaskFromDatabase, getCommandsToTaskFromDatabase, deleteCommandsToTaskFromDatabase } from "../database/github.db.handler.js";

export const attachCommand = async (req, res) => {
    try {
        const { taskId } = req.params
        const { type, number } = req.body;

        if (type !== "pull_request" && type !== "commit" && type !== "issue") {
            return res.status(400).json({error: "Wrong type"})
        }
        
        const data = await attachCommandToTaskFromDatabase({taskId:taskId, type:type, number:number});
        
        return res.status(201).json(data)

    } catch (error) {
        console.log("Error in attachGithubCommand\n", error)
        return res.status(500).json({error:"Internal Server Error"})
    }
}

export const getCommands = async (req, res) => {
    try {
        const { taskId } = req.params
        const data = await getCommandsToTaskFromDatabase({ taskId: taskId });
        if (!data) {
            return res.status(404).json({error:"Task not found"})
        }
        return res.status(200).json(data)

    } catch (error) {
        console.log("Error in getCommands\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
}

export const deleteCommands = async (req, res) => {
    try {
        const { attachmentId } = req.params
        const data = await deleteCommandsToTaskFromDatabase({ attachmentId: attachmentId });
        if (!data) {
            return res.status(404).json({error:"Attachment not found"})
        }
        return res.status(204).json({message:"Delete attachment successfully"})
    
    } catch (error) {
        console.log("Error in deleteCommands\n", error)
        return res.status(500).json({ error: "Internal Server Error" })
    }
    
}