import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {

  // const [username, setUsername] = useState('')

  // if(!data){
  //   setUsername('Admin')
  // }else{
  //   setUsername(data.firstName)
  // }

  const logOutUser = ()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload()
  }

  
  return (
    <div className='flex items-end justify-between glass-panel p-6 rounded-2xl mb-8 animate-fade-in'>
        <h1 className='text-2xl font-medium text-gray-200'>Hello <br /> <span className='text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400'>username 👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600/80 hover:bg-red-500 text-base font-medium text-white px-6 py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/30'>Log Out</button>
    </div>
  )
}

export default Header