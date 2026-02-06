import { getFireStoreDB } from "./firebase.js";

export const checkExistedEmailinSigninQueue = async ({email}) => {
    const querySnapshot = await getFireStoreDB().collection("Signin_queue").where("email", "==", email).limit(1).get()
    return !querySnapshot.empty
}

export const checkEmailVerificationtoSignin = async ({email, verificationCode}) => {
    const querySnapshot = await getFireStoreDB().collection("Signin_queue").where("email", "==", email).limit(1).get();
    const data = querySnapshot.docs[0].data();
    return data.verification_code === verificationCode
}

export const sendEmailVerificationtoSignin = async ({ email, verificationCode }) => {
    try {
        const data = {
            email: email,
            verification_code: verificationCode,
        };

        await getFireStoreDB().collection("Signin_queue").add(data);
    } catch (error) {
        console.log("Error in sendEmailVerificationtoSignin\n", error.message)
    }
};

export const getUserId = async ({ email }) => {
    const querySnapshot = await getFireStoreDB().collection("Users").where("email", "==", email).limit(1).get();

    if (querySnapshot.empty) {
        return null
    }

    return querySnapshot.docs[0].data().id;
}