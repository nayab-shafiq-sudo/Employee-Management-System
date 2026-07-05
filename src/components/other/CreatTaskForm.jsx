import { useState } from 'react'
import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreatTaskForm = () => {

    const [userData, setUserData] = useContext(AuthContext)


    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [category, setCategory] = useState('')
    const [date, setDate] = useState('')
    const [assignto, setAssignto] = useState('')

    const [task, setTask] = useState({})

    const formHandler = (elem) => {
        elem.preventDefault()
        console.log("submited")

        const newTask = ({taskTitle:title,taskDescription:description,category:category,taskDate:date,active:false,newTask:true,failed:false,completed:false})
        
        const data = userData
        // console.log(data)

        data.forEach((e)=>{
            if (assignto == e.name){
                e.tasks.push(newTask)
                // console.log(e)
                e.taskCounts.newTask = e.taskCounts.newTask +1
            }
        })
        setUserData(data)
        console.log(data)
        // localStorage.setItem("employee", JSON.stringify(data))
        setTitle('')
        setDescription('')
        setCategory('')
        setDate('')
        setAssignto('')
    }

  return (
    <div className='flex items-center justify-center'>
        <form onSubmit={(e)=>{formHandler(e)}} className=' px-3 py-4 rounded-md md:w-1/2 bg-gradient-to-b from-[#0d1117] via-[#141925] to-[#384663]'>
                <h3 className='text-md md:text-xl font-medium mb-2'>Task Title</h3>
                <input required value={title} onChange={(e)=>{setTitle(e.target.value)}} className='w-full p-1.5 md:p-2 outline-none border-1 border-[#7890b3] rounded placeholder:text-sm placeholder:md:text-md' placeholder='Title' type="text" />
                <h3 className='text-md md:text-xl font-medium my-2'>Description</h3>
                <textarea value={description} onChange={(e)=>{setDescription(e.target.value)}} rows="3" className='w-full p-1.5 md:p-2 outline-none border-1 border-[#7890b3] rounded placeholder:text-sm placeholder:md:text-md' placeholder='Description' name="" id=""></textarea>
                <div className='flex items-center justify-between gap-2'>
                    <div className='w-full'>
                        <h3 className='text-md md:text-xl font-medium my-2'>Category</h3>
                        <input required value={category} onChange={(e)=>{setCategory(e.target.value)}} className='w-full p-1.5 md:p-2 outline-none border-1 border-[#7890b3] rounded placeholder:text-sm placeholder:md:text-md' placeholder='Category' type="text" />
                    </div>
                    <div>
                    <h3 className='text-md md:text-xl font-medium my-2'>Date</h3>
                    <input required value={date} onChange={(e)=>{setDate(e.target.value)}} className='w-full px-2 md:py-2.5 py-2 outline-none border-1 border-[#7890b3] rounded text-gray-400 text-sm md:text-md' type="date" />
                    </div>
                </div>
                <h3 className='text-md md:text-xl font-medium my-2'>Assign to</h3>
                <input required value={assignto} onChange={(e)=>{setAssignto(e.target.value)}} className='w-full p-1.5 md:p-2 outline-none border-1 border-[#7890b3] rounded placeholder:text-sm placeholder:md:text-md' placeholder='Assign to' type="text" />
                
                <button type='submit' className='bg-green-500 font-medium  py-2 md:py-4 mt-2 rounded w-full cursor-pointer active:scale-95'>Assign Task</button>
        </form>
    </div>
  )
}

export default CreatTaskForm
