import admin from "firebase-admin";

let fireStoreDB;

export const initialiseFireStoreDB = () => {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
        })
    })
    fireStoreDB = admin.firestore();
    console.log("Firestore database is initialised")
}
    

export const getFireStoreDB = () => {
    return fireStoreDB
}