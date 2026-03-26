import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center bg-transparent'>
        <div className='relative w-full max-w-md mx-auto p-12 glass-card rounded-3xl z-10 overflow-hidden before:absolute before:inset-0 before:-z-10 before:rounded-3xl before:bg-gradient-to-br before:from-emerald-500/10 before:to-purple-500/10'>
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            
            <h2 className='text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400'>
              Welcome Back
            </h2>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center space-y-5 relative z-10'
            >
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required 
                className='w-full outline-none bg-white/5 border border-white/10 font-medium text-base py-3 px-6 rounded-xl placeholder:text-gray-400 focus:bg-white/10 focus:border-emerald-500/50 transition-all duration-300' type="email" placeholder='Enter your email' 
                />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required 
                className='w-full outline-none bg-white/5 border border-white/10 font-medium text-base py-3 px-6 rounded-xl placeholder:text-gray-400 focus:bg-white/10 focus:border-emerald-500/50 transition-all duration-300' type="password" placeholder='Enter password' />
                
                <button className='w-full mt-4 text-white font-semibold text-lg py-3 px-8 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 transform hover:-translate-y-1 shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.23)] transition-all duration-200 outline-none'>Log In</button>
            </form>
        </div>
    </div>
  )
}

export default Login