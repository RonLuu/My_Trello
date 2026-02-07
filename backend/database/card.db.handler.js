import { getFireStoreDB } from "./firebase.js"

export const getCardsFromDatabase = async ({boardId}) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Cards").where("boardId","==",boardId).get();
        const cards = queryDocument.docs.map(doc => ({
            id: doc.id,
            name: doc.data().name,
            description: doc.data().description
        }))
        return cards
    } catch (error) {
        console.log("Error in getCardsFromDatabase\n", error.message)
    }
}

export const createCardFromDatabase = async ({boardId, cardName, cardDescription}) => {
    try {
        const documentRef = getFireStoreDB().collection("Cards").doc();
        await documentRef.set({
            id: documentRef.id,
            boardId: boardId,
            name: cardName,
            description: cardDescription
        })
        return { id: documentRef.id, name: cardName, description: cardDescription }
    } catch (error) {
        console.log("Error in createCardFromDatabase\n", error.message)
    }
}

export const getCardFromDatabase = async ({ cardId }) => {
    try {
        const queryDocument = await getFireStoreDB().collection("Cards").doc(cardId).get();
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
        console.log("Error in getCardFromDatabase\n", error.message)
    }
}

export const getCardByUserFromDatabase = async ({boardId, userId}) => {
    try {
        const queryDocumentForCard = await getFireStoreDB().collection("Cards").where("boardId", "==", boardId).get();
        if (queryDocumentForCard.empty) {
            return null
        }
        const data = []

        for (const cardDocument of queryDocumentForCard.docs) {
            const cardId = cardDocument.id;
            const queryDocumentForTask = await getFireStoreDB().collection("Tasks").where("cardId", "==", cardId).get();
            for (const taskDocument of queryDocumentForTask.docs) {
                const taskData = taskDocument.data()
                if (taskData.memberIds.includes(userId)) 
                {
                    const cardData = cardDocument.data()
                    data.push({
                        id: cardId,
                        name: cardData.name,
                        description: cardData.description,
                        tasks_count: queryDocumentForTask.size,
                        list_member: taskData.memberIds
                    })
                }
            }
        }
        return data
        
    } catch (error) {
        console.log("Error in getCardByUserFromDatabase\n", error.message)
    }
}

export const putCardFromDatabase = async ({ cardId, cardName, cardDescription }) => {
    try {
        const reference = getFireStoreDB().collection("Cards").doc(cardId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }
        const data = {
            id: cardId,
            name: cardName,
            description: cardDescription
        };

        await reference.update(data)
        return data

    } catch (error) {
        console.log("Error in putCardFromDatabase\n", error.message)
    }
}

export const deleteCardFromDatabase = async ({cardId}) => {
    try {
        const reference = getFireStoreDB().collection("Cards").doc(cardId);
        const snap = await reference.get()
        if (!snap.exists) {
            return null
        }

        await getFireStoreDB().collection("Cards").doc(cardId).delete();
        return true
    } catch (error) {
        console.log("Error in deleteCardFromDatabase\n", error.message)
    }
}