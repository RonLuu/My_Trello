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
    

export const uploadEmailVerification = async ({ email, verificationCode }) => {
    try {
        const data = {
            email: email,
            verification_code: verificationCode,
            created_at: admin.firestore.FieldValue.serverTimestamp(),
            // TODO: set to 10 minutes
            expires_at: admin.firestore.Timestamp.fromDate(new Date(Date.now() + 60 * 1000))
        };
    
        await fireStoreDB.collection("Queued_emails").add(data);    
    } catch (error) {
        console.log("Error in uploadEmailVerification\n", error.message)
    }
};

export const checkExistedEmail = async({email}) => {
    const querySnapshot = await fireStoreDB.collection("Queued_emails").where("email", "==", email).limit(1).get()
    return !querySnapshot.empty
}

export const checkEmailVerification = async({email, verificationCode}) => {
    const querySnapshot = await fireStoreDB.collection("Queued_emails").where("email", "==", email).limit(1).get();
    const data = querySnapshot.docs[0].data();
    return data.verification_code === verificationCode
}

export const uploadEmail = async({email}) => {
    try {
        const data = {
            user: email,
            created_at: admin.firestore.FieldValue.serverTimestamp(),
        };
        
        await fireStoreDB.collection("Users").add(data);
    } catch (error) {
        console.log("Error in uploadEmail\n", error.message)
    }
}
export default fireStoreDB