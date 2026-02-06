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
        };
    
        await fireStoreDB.collection("Signin_queue").add(data);    
    } catch (error) {
        console.log("Error in uploadEmailVerification\n", error.message)
    }
};

export const checkExistedEmailinSigninQueue = async({email}) => {
    const querySnapshot = await fireStoreDB.collection("Signin_queue").where("email", "==", email).limit(1).get()
    return !querySnapshot.empty
}

export const checkEmailVerification = async({email, verificationCode}) => {
    const querySnapshot = await fireStoreDB.collection("Signin_queue").where("email", "==", email).limit(1).get();
    const data = querySnapshot.docs[0].data();
    return data.verification_code === verificationCode
}

export const uploadEmail = async({email}) => {
    try {
        const documentRef = fireStoreDB.collection("Users").doc();
        await documentRef.set({
            id: documentRef.id,
            email: email,
        })

        return {id: documentRef.id, email:email}
    } catch (error) {
        console.log("Error in uploadEmail\n", error.message)
    }
}

export const checkExistedEmailinUser = async({email}) => {
    const querySnapshot = await fireStoreDB.collection("Users").where("email", "==", email).limit(1).get()
    return !querySnapshot.empty
}
export default fireStoreDB