import React from 'react'

const TaskListCard = ({data}) => {
  return (
    <div>
      <div id='taskCard' className='w-full mt-10 flex gap-4 px-6 flex-nowrap overflow-x-auto'>
        <div className='w-[45%] md:w-[20%] px-6 py-8 rounded bg-green-500 shrink-0'>
            <h1 className='text-2xl md:text-3xl font-semibold'>{data.taskCounts.newTask}</h1>
            <h3 className='text-base md:text-xl font-medium'>New Task</h3>
        </div>
        <div className='w-[45%] md:w-[20%] px-6 py-8 rounded bg-orange-500 shrink-0'>
            <h1 className='text-2xl md:text-3xl font-semibold'>{data.taskCounts.completed}</h1>
            <h3 className='text-base md:text-xl font-medium'>New Task</h3>
        </div>
        <div className='w-[45%] md:w-[20%] px-6 py-8 rounded bg-red-500 shrink-0'>
            <h1 className='text-2xl md:text-3xl font-semibold'>{data.taskCounts.failed}</h1>
            <h3 className='text-base md:text-xl font-medium'>New Task</h3>
        </div>
        <div className='w-[45%] md:w-[20%] px-6 py-8 rounded bg-yellow-500 shrink-0'>
            <h1 className='text-2xl md:text-3xl font-semibold'>{data.taskCounts.active}</h1>
            <h3 className='text-base md:text-xl font-medium'>New Task</h3>
        </div>
        <div className='w-[45%] md:w-[20%] px-6 py-8 rounded bg-purple-500 shrink-0'>
            <h1 className='text-2xl md:text-3xl font-semibold'>{data.taskCounts.inactive}</h1>
            <h3 className='text-base md:text-xl font-medium'>New Task</h3>
        </div>
        
      </div>
    </div>
  )
}

export default TaskListCard
