import React from 'react'

const NewTask = ({data}) => {
    return (
        <div className='flex-shrink-0 h-full w-[320px] p-6 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 glass-panel rounded-2xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 shadow-[0_8px_32px_rgba(59,130,246,0.15)] flex flex-col'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-blue-500/20 text-blue-100 border border-blue-500/50 text-xs px-3 py-1 rounded-full font-semibold'>{data.category}</h3>
                <h4 className='text-sm text-gray-300 font-medium'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-bold text-white'>{data.taskTitle}</h2>
            <p className='text-sm mt-3 text-gray-200 flex-grow'>
                {data.taskDescription}
            </p>
            <div className='mt-6 w-full'>
                <button className='bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 rounded-lg font-medium py-2 px-3 text-sm w-full transition-all duration-300 shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 text-white'>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask