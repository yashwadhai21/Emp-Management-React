import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        setNewTask({ taskTitle, taskDescription, taskDate, category, active: false, newTask: true, failed: false, completed: false })

        const data = userData

        data.forEach(function (elem) {
            if (asignTo == elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        setUserData(data)
        console.log(data);

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')

    }

  return (
        <div className='p-8 glass-card mt-7 rounded-2xl'>
            <form onSubmit={(e) => {
                submitHandler(e)
            }}
                className='flex flex-wrap w-full items-start justify-between'
            >
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-1.5 font-medium'>Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-xl outline-none bg-white/5 border-[1px] border-white/10 mb-5 focus:bg-white/10 focus:border-emerald-500 transition-colors duration-300' type="text" placeholder='Make a UI design'
                        />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-1.5 font-medium'>Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-xl outline-none bg-white/5 border-[1px] border-white/10 mb-5 focus:bg-white/10 focus:border-emerald-500 transition-colors duration-300' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-1.5 font-medium'>Assign to</h3>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-xl outline-none bg-white/5 border-[1px] border-white/10 mb-5 focus:bg-white/10 focus:border-emerald-500 transition-colors duration-300' type="text" placeholder='Employee name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-1.5 font-medium'>Category</h3>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}
                            className='text-sm py-2 px-3 w-4/5 rounded-xl outline-none bg-white/5 border-[1px] border-white/10 mb-5 focus:bg-white/10 focus:border-emerald-500 transition-colors duration-300' type="text" placeholder='Design, dev, etc.' />
                    </div>
                </div>

                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-1.5 font-medium'>Description</h3>
                    <textarea value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }} className='w-full h-44 text-sm py-3 px-4 rounded-xl outline-none bg-white/5 border-[1px] border-white/10 focus:bg-white/10 focus:border-emerald-500 transition-colors duration-300' name="" id=""></textarea>
                    <button className='bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 py-3 px-5 rounded-xl text-sm mt-6 w-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:-translate-y-1 font-semibold tracking-wide'>Create Task</button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask