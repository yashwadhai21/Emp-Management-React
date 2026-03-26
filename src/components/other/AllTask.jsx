import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

   const [userData,setUserData] =  useContext(AuthContext)

   
  return (
    <div className='glass-card p-6 rounded-2xl mt-8'>
        <div className='bg-white/5 border border-white/10 mb-4 py-3 px-5 flex justify-between rounded-xl shadow-[0_4px_10px_rgba(0,0,0,0.1)]'>
            <h2 className='text-lg font-semibold text-gray-200 w-1/5'>Employee Name</h2>
            <h3 className='text-lg font-semibold text-blue-400 w-1/5'>New Task</h3>
            <h5 className='text-lg font-semibold text-yellow-400 w-1/5'>Active Task</h5>
            <h5 className='text-lg font-semibold text-emerald-400 w-1/5'>Completed</h5>
            <h5 className='text-lg font-semibold text-rose-500 w-1/5'>Failed</h5>
        </div>
        <div className='max-h-[300px] overflow-auto pr-2 space-y-3'>
        {userData.map(function(elem,idx){
            return <div key={idx} className='border-l-4 border-l-emerald-500 glass-panel mb-2 py-3 px-5 flex justify-between rounded-xl hover:bg-white/10 transition-colors duration-200 items-center shadow-sm'>
            <h2 className='text-lg font-medium text-gray-100 w-1/5'>{elem.firstName}</h2>
            <h3 className='text-lg font-medium w-1/5 text-blue-400'>{elem.taskCounts.newTask}</h3>
            <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
            <h5 className='text-lg font-medium w-1/5 text-emerald-400'>{elem.taskCounts.completed}</h5>
            <h5 className='text-lg font-medium w-1/5 text-rose-500'>{elem.taskCounts.failed}</h5>
        </div>
        })}
        </div>
    </div>
  )
}

export default AllTask