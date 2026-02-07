import admin from "firebase-admin";
import { getFireStoreDB } from "./firebase.js"

export const getTasksFromDatabase = async ({cardId}) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Tasks").where("cardId","==",cardId).get();
        const tasks = queryDocument.docs.map(doc => ({
            id: doc.id,
            cardId: doc.data().cardId,
            title: doc.data().title,
            description: doc.data().description,
            status: doc.data().status
        }))
        return tasks
    } catch (error) {
        console.log("Error in getTasksFromDatabase\n", error.message)
    }
}

export const createTaskFromDatabase = async ({userId, cardId, taskTitle, taskDescription, taskStatus}) => {
    try {
        const documentRef = getFireStoreDB().collection("Tasks").doc();
        await documentRef.set({
            id: documentRef.id,
            userId: userId,
            cardId: cardId,
            title: taskTitle,
            description: taskDescription,
            status: taskStatus
        })
        return { id: documentRef.id, cardId: cardId, userId: userId, title:taskTitle, description: taskDescription, status:taskStatus }
    } catch (error) {
        console.log("Error in createCardFromDatabase\n", error.message)
    }
}

export const getTaskFromDatabase = async ({ taskId }) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Tasks").doc(taskId).get();
        if (!queryDocument.exists) {
            return null
        }

        const data = {
            id: queryDocument.id,
            cardId: queryDocument.data().cardId,
            title: queryDocument.data().title,
            description: queryDocument.data().description,
            status: queryDocument.data().status
        };

        return data
    } catch (error) {
        console.log("Error in getCardFromDatabase\n", error.message)
    }
}
// TODO: update authorization for all card, task, board manipulation
export const putTaskFromDatabase = async ({ taskId, cardId }) => {
    try {
        const reference = getFireStoreDB().collection("Tasks").doc(taskId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }
        const data = {
            id: taskId,
            cardId: cardId
        };

        await reference.update(data)
        return data

    } catch (error) {
        console.log("Error in putTaskFromDatabase\n", error.message)
    }
}

export const deleteTaskFromDatabase = async ({ taskId }) => {
    try {
        const reference = getFireStoreDB().collection("Tasks").doc(taskId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }

        await getFireStoreDB().collection("Tasks").doc(taskId).delete();
        return true
    } catch (error) {
        console.log("Error in deleteCardFromDatabase\n", error.message)
    }
}

export const assignMemberToTaskFromDatabase = async ({ taskId, memberId }) => {
    try {
        const reference = getFireStoreDB().collection("Tasks").doc(taskId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }
        
        await reference.update({
            memberIds: admin.firestore.FieldValue.arrayUnion(memberId)
        });

        return {taskId: taskId, memberId: memberId}

    } catch (error) {
        console.log("Error in assignMemberToTaskFromDatabase\n", error.message)
    }
    
}

export const getMembersFromTaskFromDatabase = async ( { taskId }) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Tasks").doc(taskId).get()
        if (!queryDocument.exists) {
            return null
        }

        const data = queryDocument.data().memberIds.map(memberId => ({
            taskId: taskId,
            memberId: memberId,
        }))
        return data

    } catch (error) {
        console.log("Error in getMembersFromTaskFromDatabase\n", error.message)
    }
}

export const deleteMemberFromTaskFromDatabase = async ({ taskId, memberId }) => {
    try {
        const reference = getFireStoreDB().collection("Tasks").doc(taskId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }

        await reference.update({
            memberIds: admin.firestore.FieldValue.arrayRemove(memberId)
        });
        return true

    } catch (error) {
        console.log("Error in deleteMemberFromTaskFromDatabase\n", error.message)
    }
}