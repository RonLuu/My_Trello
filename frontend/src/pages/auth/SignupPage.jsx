import { useMutation } from '@tanstack/react-query'
import {toast} from "react-hot-toast"
import { useNavigate } from "react-router-dom";
import React, { useState } from 'react'

const SignupPage = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const { mutate: sendCode, isPending } = useMutation({
        mutationFn: async ({ email }) => {
            try {
                const res = await fetch("/api/auth/signup/request", {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json",
                    },
                    body: JSON.stringify({ email })
                })

                const data = await res.json()
                if (!res.ok) {
                    throw new Error(data.error || "Failed to send the code")
                }
            } catch (error) {
                console.error(error)
                throw new Error(error)
            }
        },
        onSuccess: () => {
            toast.success("Verification code has been sent")
            navigate("/authup", {state: { email }})
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })
    const handleSendCode = (e) => {
        e.preventDefault();
        sendCode({ email })
    };

    return (
        <div className='flex justify-center items-center h-screen'>
            {/* TODO ADD background image */}
            <div className='flex flex-col items-center w-120 h-100 border rounded border-gray-300'>
                <div>
                    <img
                        className="h-15 mt-6 mb-6"
                        src="skipli_logo.png"
                    />
                </div>

                <div className='mb-4'>Sign up here</div>

                <form className='flex flex-col justify-center' onSubmit={handleSendCode}>
                    <div className='flex justify-center w-90 h-10 mb-2 border rounded border-gray-300'>
                        <input className='text-center w-90 focus:outline-none'
                            placeholder='Enter your email'
                            name='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}></input>
                    </div>

                    <div className='flex justify-center w-90 h-10'>
                        <button className='btn bg-blue-600 rounded w-90 h-10 text-white'>{isPending ? "Sending":"Send code"}</button>
                    </div>
                </form>
                <div className='flex flex-col items-center text-xs'>
                    <p className='mt-4'>Privacy Policy</p>
                    <p className='mt-2'>This site is protected by reCAPTCHA and the Google Privacy</p>
                    <p>Policy and Terms of Service apply.</p>
                </div>
            </div>

        </div>

    )
}

export default SignupPage