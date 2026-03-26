import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mt-10'>
        <div className='rounded-2xl py-6 px-9 bg-gradient-to-br from-blue-500/70 to-indigo-600/70 shadow-[0_8px_32px_rgba(59,130,246,0.3)] backdrop-blur-md border border-white/20 transform hover:-translate-y-2 transition-all duration-300'>
            <h2 className='text-4xl font-bold text-white'>{data.taskCounts.newTask}</h2>
            <h3 className='text-xl mt-1 font-medium text-blue-100'>New Task</h3>
        </div>
        <div className='rounded-2xl py-6 px-9 bg-gradient-to-br from-emerald-500/70 to-teal-600/70 shadow-[0_8px_32px_rgba(16,185,129,0.3)] backdrop-blur-md border border-white/20 transform hover:-translate-y-2 transition-all duration-300'>
            <h2 className='text-4xl font-bold text-white'>{data.taskCounts.completed}</h2>
            <h3 className='text-xl mt-1 font-medium text-emerald-100'>Completed Task</h3>
        </div>
        <div className='rounded-2xl py-6 px-9 bg-gradient-to-br from-yellow-400/80 to-amber-500/80 shadow-[0_8px_32px_rgba(250,204,21,0.3)] backdrop-blur-md border border-white/20 transform hover:-translate-y-2 transition-all duration-300'>
            <h2 className='text-4xl text-white font-bold'>{data.taskCounts.active}</h2>
            <h3 className='text-xl mt-1 text-yellow-50 font-medium'>Accepted Task</h3>
        </div>
        <div className='rounded-2xl py-6 px-9 bg-gradient-to-br from-rose-500/70 to-red-600/70 shadow-[0_8px_32px_rgba(244,63,94,0.3)] backdrop-blur-md border border-white/20 transform hover:-translate-y-2 transition-all duration-300'>
            <h2 className='text-4xl font-bold text-white'>{data.taskCounts.failed}</h2>
            <h3 className='text-xl mt-1 font-medium text-rose-100'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers