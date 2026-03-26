import React from 'react'

const AcceptTask = ({data}) => {
    console.log();
  return (
    <div className='flex-shrink-0 h-full w-[320px] p-6 bg-gradient-to-br from-yellow-500/20 to-amber-600/20 glass-panel rounded-2xl border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300 shadow-[0_8px_32px_rgba(250,204,21,0.15)] flex flex-col'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-yellow-500/20 text-yellow-100 border border-yellow-500/50 text-xs px-3 py-1 rounded-full font-semibold px-3 py-1'>{data.category}</h3>
                <h4 className='text-sm text-gray-300 font-medium'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-bold text-white'>{data.taskTitle}</h2>
            <p className='text-sm mt-3 text-gray-200 flex-grow'>
                {data.taskDescription}
            </p>
            <div className='flex justify-between mt-6 gap-3'>
                <button className='bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 rounded-lg font-medium py-2 px-3 text-xs w-full transition-all duration-300 shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-0.5 text-white'>Mark as Completed</button>
                <button className='bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 rounded-lg font-medium py-2 px-3 text-xs w-full transition-all duration-300 shadow-lg hover:shadow-rose-500/30 transform hover:-translate-y-0.5 text-white'>Mark as Failed</button>
            </div>
        </div>
  )
}

export default AcceptTask