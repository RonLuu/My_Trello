import nodemailer from 'nodemailer'
import { checkExistedEmailinSigninQueue, uploadEmailVerification, checkEmailVerification, uploadEmail, checkExistedEmailinUser } from '../database/firebase.js';

export const requestSignup = async (req, res) => {
    try {
        const { email } = req.body
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            return res.status(400).json({error: "Invalid email"})
        }
        
        if (await checkExistedEmailinSigninQueue({email:email})) {
            return res.status(400).json({error: "Email existed"})
        }

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        await uploadEmailVerification({ email: email, verificationCode: verificationCode });

        // TODO Switch to RESEND
        const testAccount = await nodemailer.createTestAccount()
        const transporter = nodemailer.createTransport({
            host: testAccount.smtp.host,
            port: testAccount.smtp.port,
            secure: testAccount.smtp.secure, 
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        })
        const info = await transporter.sendMail({
            from: `"Skipli trello auth" ${testAccount.user}`,
            to: email,
            subject: "Verification code",
            text: `Your verification code is ${verificationCode}. It expires in 10 minutes.`
        });

        console.log("Preview URL:", nodemailer.getTestMessageUrl(info))
        return res.status(200).json({message: "Verification code sent"})

    } catch (error) {
        console.log("Error in request controller\n", error.message)
        res.status(500).json({ error: "Internal server error" })
    }
}

export const signup = async (req, res) => {
    try {
        const { email, verificationCode } = req.body;
        if (await checkExistedEmailinUser({ email: email })) {
            return res.status(400).json({ error: "Email existed" })
        }

        if (! await checkEmailVerification({ email: email, verificationCode: verificationCode })) {
            return res.status(400).json({ error: "Incorrect verification code" })
        }
        // TODO: document deletion in queued emails

        const data = await uploadEmail({email: email})

        return res.status(201).json(data)
    } catch (error) {
        console.log("Error in signup controller", error.message)
        res.status(500).json({ error: "Internal server error" })
    }
}