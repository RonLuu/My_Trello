import { getFireStoreDB } from "./firebase.js";

export const checkExistedEmailinUser = async ({ email }) => {
    const querySnapshot = await getFireStoreDB().collection("Users").where("email", "==", email).limit(1).get()
    return !querySnapshot.empty
}

export const checkExistedEmailinSignupQueue = async ({ email }) => {
    const querySnapshot = await getFireStoreDB().collection("Signup_queue").where("email", "==", email).limit(1).get()
    return !querySnapshot.empty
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
    const querySnapshot = await getFireStoreDB().collection("Signup_queue").where("email", "==", email).limit(1).get();
    const data = querySnapshot.docs[0].data();
    return data.verification_code === verificationCode
}


export const createUser = async ({ email }) => {
    try {
        const documentRef = getFireStoreDB().collection("Users").doc();
        await documentRef.set({
            id: documentRef.id,
            email: email,
        })

        return { id: documentRef.id, email: email }
    } catch (error) {
        console.log("Error in uploadEmail\n", error.message)
    }
}
