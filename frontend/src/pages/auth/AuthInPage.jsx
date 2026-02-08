import React, { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast'
import { useNavigate, useLocation } from 'react-router-dom';
const AuthInPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const [verificationCode, setVerificationCode] = useState("")
    const [email] = useState(location.state?.email || "")

    const { mutate: submitCode, isPending } = useMutation({
        mutationFn: async ({ email, verificationCode }) => {
            try {
                const res = await fetch("/api/auth/signin", {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json",
                    },
                    body: JSON.stringify({ email, verificationCode })
                })

                const data = await res.json()
                if (!res.ok) {
                    throw new Error(data.error || "Failed to send the code")
                }
                return data
            } catch (error) {
                console.error(error)
                throw new Error(error)
            }
        },
        onSuccess: async (data) => {
            toast.success("Sign in successfully")
            localStorage.setItem("accessToken", data.accessToken);
            queryClient.invalidateQueries({ queryKey: ["authUser"] })
            navigate("/boards")
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })

    const handleSubmitCode = (e) => {
        e.preventDefault();
        submitCode({ email, verificationCode })
    }

    return (
        <div className='flex justify-center items-center h-screen'>

            <div className='flex flex-col items-center w-120 h-100 border rounded border-gray-300'>
                <div className='mt-8 mb-8'>
                    <h1 className='text-3xl font-bold'>Email Verification</h1>
                </div>

                <div className='mb-4 text-gray-500'>Please enter your code that send to your email address</div>
                <form className='flex flex-col justify-center' onSubmit={handleSubmitCode}>
                    <div className='flex justify-center w-90 h-10 mb-2 border rounded border-gray-300'>
                        <input
                            className='text-center w-90 focus:outline-none'
                            placeholder='Enter code verification'
                            name='code'
                            value={verificationCode}
                            onChange={(e) => setVerificationCode(e.target.value)}></input>
                    </div>
                    <div className='flex justify-center w-90 h-10'>
                        <button className='btn bg-blue-600 rounded w-90 h-10 text-white'>{isPending ? "Creating account" : "Submit"}</button>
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

export default AuthInPage