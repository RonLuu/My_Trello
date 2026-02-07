import { getFireStoreDB } from "./firebase.js"

export const attachCommandToTaskFromDatabase = async ({ taskId, type, number }) => {
    try {
        const documentRef = await getFireStoreDB().collection("Attachments").doc();
        await documentRef.set({
            taskId: taskId,
            id: documentRef.id,
            type: type,
            number: number
        })
        return { taskId: taskId, attachmentId: documentRef.id, type: type, number: number}
    } catch (error) {
        console.log("Error in attachCommandToTaskFromDatabase\n", error.message)
    }

    return true
}

export const getCommandsToTaskFromDatabase = async ({ taskId }) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Attachments").where("taskId", "==", taskId).get();
        const attachs = queryDocument.docs.map(doc => ({
            attachmentId: doc.id,
            type: doc.data().type,
            number: doc.data().number,
        }))
        return attachs

    } catch (error) {
        console.log("Error in getCommandsToTaskFromDatabase\n", error.message)
    }

    return true
}

export const deleteCommandsToTaskFromDatabase = async ({ attachmentId }) => {
    try {
        const reference = getFireStoreDB().collection("Attachments").doc(attachmentId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }

        await getFireStoreDB().collection("Attachments").doc(attachmentId).delete();
        return true
    } catch (error) {
        console.log("Error in deleteCommandsToTaskFromDatabase\n", error.message)
    }
}