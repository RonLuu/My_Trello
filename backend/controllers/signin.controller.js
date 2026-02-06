import nodemailer from 'nodemailer'
import jwt from 'jsonwebtoken'
import { 
    checkExistedEmailinSigninQueue, 
    sendEmailVerificationtoSignin, 
    checkEmailVerificationtoSignin,
    getUserId } from '../database/signin.db.handler.js';

export const requestSignin = async (req, res) => {
    try {
        const { email } = req.body
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            return res.status(400).json({error: "Invalid email"})
        }
        
        if (await checkExistedEmailinSigninQueue({email:email})) {
            return res.status(400).json({error: "A verification code has been to this email"})
        }

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        await sendEmailVerificationtoSignin({ email: email, verificationCode: verificationCode });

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

export const signin = async (req, res) => {
    try {
        const { email, verificationCode } = req.body;

        if (! await checkEmailVerificationtoSignin({ email: email, verificationCode: verificationCode })) {
            return res.status(401).json({ error: "Invalid email or verification code"})
        }

        // TODO: document deletion in queued emails
        const userId = await getUserId({email:email});
        const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn:'7d'})
        // res.cookie("jwt",token, {
        //     maxAge:1000*60*60*24*7,
        //     httpOnly:true,
        //     samesite:"strict",
        //     secure:process.env.NODE_ENV !== "development"
        // })
        // TODO: alternative sign in
        return res.status(200).json({accessToken:token})
    } catch (error) {
        console.log("Error in signup controller", error.message)
        res.status(500).json({ error: "Internal server error" })
    }
}