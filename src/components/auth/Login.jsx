import React from 'react'
import { useState } from 'react'

const Login = ({loginhandler}) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const formHandeler = (elem) => {
        elem.preventDefault();
        loginhandler(email, password)
        setEmail('')
        setPassword('')
    }

  return (
    <div>
      <div className='bg-gradient-to-b from-[#0d1117] via-[#141925] to-[#384663] w-full h-screen flex flex-col justify-center items-center'>
            <h1 className='text-2xl md:text-4xl text-white font-semibold text-nowrap'>Welcome to EMS</h1>
        <form onSubmit={(e)=>{formHandeler(e)}} className='mt-2 w-85 h-fit md:w-1/3 md:h-1/2 py-5 md:py-0 px-8 bg-gradient-to-b from-[#0d1117] via-[#141925] to-[#384663] flex flex-col items-center justify-center gap-5'>
            <p className='text-slate-300 text-sm md:text-md'>First time here?<span className='text-blue-800 text-sm md:text-md'> Sign Up for free</span></p>
            <input value={email} onChange={(e)=>{setEmail(e.target.value)}} required className='text-sm md:text-md w-full outline-none bg-[#242837] rounded md:rounded-xl p-1.5 md:p-3 text-slate-300 placeholder:text-slate-300' placeholder='Email' type="email" />
            <input value={password} onChange={(e)=>{setPassword(e.target.value)}} required className='text-sm md:text-md w-full outline-none bg-[#242837] rounded  md:rounded-xl p-1.5 md:p-3 text-slate-300 placeholder:text-slate-300' placeholder='Password' type='password' />
            
            <button className=' rounded-full w-fit mx-auto px-8 py-1 md:px-12 md:py-2 text-white bg-[#5996EB] font-semibold active:scale-95 cursor-pointer'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
