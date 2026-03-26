import React from 'react'

const FailedTask = () => {
  return (
    <div className='flex-shrink-0 h-full w-[320px] p-6 bg-gradient-to-br from-rose-500/20 to-red-600/20 glass-panel rounded-2xl border border-rose-500/30 hover:border-rose-400/50 transition-all duration-300 shadow-[0_8px_32px_rgba(244,63,94,0.15)] flex flex-col'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-rose-500/20 text-rose-100 border border-rose-500/50 text-xs px-3 py-1 rounded-full font-semibold'>{data.category}</h3>
                <h4 className='text-sm text-gray-300 font-medium'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-bold text-white'>{data.taskTitle}</h2>
            <p className='text-sm mt-3 text-gray-200 flex-grow'>
                {data.taskDescription}
            </p>
            <div className='mt-6 w-full'>
                <button className='w-full bg-rose-600/50 border border-rose-500/50 rounded-lg font-medium py-2 px-3 text-sm text-white cursor-default'>Failed</button>
            </div>
        </div>
  )
}

export default FailedTask