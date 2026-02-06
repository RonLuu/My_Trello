import { getFireStoreDB } from "./firebase.js";

export const createBoardFromDatabase = async ({ userId, boardName, boardDescription }) => {
    try {
        const documentRef = getFireStoreDB().collection("Boards").doc();
        await documentRef.set({
            id: documentRef.id,
            userId: userId,
            name: boardName,
            description: boardDescription
        })
        return { id: documentRef.id, name: boardName, description: boardDescription }
    } catch (error) {
        console.log("Error in createBoard\n", error.message)
    }
}

export const getBoardsFromDatabase = async ({ userId }) => {
    try {
        const querySnapshot = await getFireStoreDB().collection("Boards").where("userId", "==", userId).get()
        const boards = querySnapshot.docs.map(doc => ({
            id: doc.id,
            name: doc.data().name,
            description: doc.data().description
        }))
        return boards
    } catch (error) {
        console.log("Error in createBoard\n", error.message)
    }
}

export const getBoardFromDatabase = async ({ boardId }) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Boards").doc(boardId).get();
        if (!queryDocument.exists) {
            return null
        }
        
        const data = {
            id: queryDocument.id,
            name: queryDocument.data().name,
            description: queryDocument.data().description
        };
        
        return data
    } catch (error) {
        console.log("Error in getBoardFromDatabase\n", error.message)
    }
}

export const putBoardFromDatabase = async ({ boardId, boardName, boardDescription }) => {
    try {
        const reference = getFireStoreDB().collection("Boards").doc(boardId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }
        const data = {
            id: boardName,
            name: boardName,
            description: boardDescription
        };

        await reference.update(data)
        return data

    } catch (error) {
        console.log("Error in putBoardFromDatabase\n", error.message)
    }
}

export const deleteBoardFromDatabase = async ({ userId, boardId }) => {
    try {
        const reference = getFireStoreDB().collection("Boards").doc(boardId);
        const snap = await reference.get()
        if (!snap.exists) {
            console.log("userIdBoard")
            return null
        }

        const userIdBoard = snap.data().userId;
        if (userId !== userIdBoard) {
            console.log(userId)
            console.log(userIdBoard)
            return null
        }
        
        
        console.log(userIdBoard)
        await getFireStoreDB().collection("Boards").doc(boardId).delete();

        return true
    } catch (error) {
        console.log("Error in delBoardFromDatabase\n", error.message)
    }
}