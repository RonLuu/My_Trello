import React from 'react'

const LoginPage = () => {
  return (
    <div className='flex justify-center items-center h-screen'>
      {/* TODO ADD background image */}
      <div className='flex flex-col items-center w-120 h-100 border rounded border-gray-300'>
        <div>
          <img
            className="h-15 mt-6 mb-6"
            src="skipli_logo.png"
            alt="Your Company"
          />
        </div>

        <div className='mb-4'>Log in to continue</div>
        <form className='flex flex-col justify-center'>
          <div className='flex justify-center w-90 h-10 mb-2 border rounded border-gray-300'>
            <input className='text-center w-90 focus:outline-none' placeholder='Enter your email'></input>
          </div>

          <div className='flex justify-center w-90 h-10'>
            <button className='btn bg-blue-600 rounded w-90 h-10 text-white'>Continue</button>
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

export default LoginPage