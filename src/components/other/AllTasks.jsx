import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTasks = () => {
  const [userData, setUserData] = useContext(AuthContext)
  // console.log(authData.employee)

  return (
    <div className='w-full mt-8 p-6 bg-gray-700 overflow-auto'>
      <div className='flex items-center justify-between px-4 py-3 mb-2 bg-black font-semibold rounded text-nowrap'>
        <h2 className='w-1/5 text-[12px] md:text-base'>Employee</h2>
        <h2 className='w-1/5 text-[12px] md:text-base'>New Task</h2>
        <h2 className='w-1/5 text-[12px] md:text-base'>Active Task</h2>
        <h2 className='w-1/5 text-[12px] md:text-base'>Completed</h2>
        <h2 className='text-[12px] md:text-base'>Failed</h2>
      </div>
      <div>
        {userData.map((elem, idx)=>{
          return <div key={idx} className='flex items-center justify-between gap-1 px-4 py-3 mb-2 bg-white text-black font-semibold rounded'>
                    <h2 className='underline w-1/5 text-[12px] md:text-base'>{elem.name}</h2>
                    <h2 className='underline w-1/5'>{elem.taskCounts.newTask}</h2>
                    <h2 className='underline w-1/5'>{elem.taskCounts.active}</h2>
                    <h2 className='underline w-1/5'>{elem.taskCounts.completed}</h2>
                    <h2 className='underline '>{elem.taskCounts.failed}</h2>
                  </div>
        })}
      </div>
    </div>
  )
}

export default AllTasks
