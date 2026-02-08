import { getFireStoreDB } from "./firebase.js";
import jwt from 'jsonwebtoken';

export const checkExistedEmailinUser = async ({ email }) => {
    const queryDocument = await getFireStoreDB().collection("Users").where("email", "==", email).limit(1).get()
    return !queryDocument.empty
}

export const checkExistedEmailinSignupQueue = async ({ email }) => {
    const queryDocument = await getFireStoreDB().collection("Signup_queue").where("email", "==", email).limit(1).get()
    return !queryDocument.empty
}

export const sendEmailVerificationtoSignup = async ({ email, verificationCode }) => {
    try {
        const data = {
            email: email,
            verification_code: verificationCode,
        };

        await getFireStoreDB().collection("Signup_queue").add(data);
    } catch (error) {
        console.log("Error in sendEmailVerificationtoSignup\n", error.message)
    }
};

export const checkEmailVerificationtoSignup = async ({ email, verificationCode }) => {
    const queryDocument = await getFireStoreDB().collection("Signup_queue").where("email", "==", email).limit(1).get();
    const data = queryDocument.docs[0].data();
    return data.verification_code === verificationCode
}


export const createUser = async ({ email }) => {
    try {
        const documentRef = getFireStoreDB().collection("Users").doc();
        await documentRef.set({
            id: documentRef.id,
            email: email,
        })
        
        const token = jwt.sign({ userId: documentRef.id }, process.env.JWT_SECRET, {expiresIn:'7d'})
        return { id: documentRef.id, email: email, accessToken: token }
    } catch (error) {
        console.log("Error in createUser\n", error.message)
        return null
    }
}
