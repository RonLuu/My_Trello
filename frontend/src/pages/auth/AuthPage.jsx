import React from 'react'

const AuthPage = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
      <div className='flex flex-col items-center w-120 h-100 border rounded border-gray-300'>
        <div className='mt-8 mb-8'>
          <h1 className='text-3xl font-bold'>Email Verification</h1>
        </div>

        <div className='mb-4 text-gray-500'>Please enter your code that send to your email address</div>
        <form className='flex flex-col justify-center'>
          <div className='flex justify-center w-90 h-10 mb-2 border rounded border-gray-300'>
            <input className='text-center w-90 focus:outline-none' placeholder='Enter code verification'></input>
          </div>

          <div className='flex justify-center w-90 h-10'>
            <button className='btn bg-blue-600 rounded w-90 h-10 text-white'>Submit</button>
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

export default AuthPage