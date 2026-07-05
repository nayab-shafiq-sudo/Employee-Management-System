import React from 'react'

const AcceptTask = ({data}) => {
    // console.log(data)
  return (
    <div className='shrink-0 flex flex-col bg-blue-500 w-70 md:w-1/4 h-full rounded-xl p-4'>
        <div className='flex items-center justify-between'>
            <h3 className='bg-red-500 px-2 rounded text-[12px] md:text-base'>{data.category}</h3>
            <p className='font-medium text-[12px] md:text-base'>{data.taskDate}</p>
        </div>
        <div className='flex flex-col justify-center'>
            <div>
                <h2 className='text-xl md:text-2xl font-semibold mt-5'>{data.taskTitle}</h2>
                <p className='text-[12px] md:text-sm'>{data.taskDescription}</p>
            </div>
        </div>
        <div className='mt-auto md:flex items-end justify-between'>
            <button className='w-full md:w-fit bg-green-500 px-3 py-1 rounded text-[12px] md:text-sm text-nowrap active:scale-95 cursor-pointer'>Mark as Completed</button>
            <button className='mt-1.5 md:mt-0 w-full md:w-fit bg-red-500 px-3 py-1 rounded text-[12px] md:text-sm text-nowrap active:scale-95 cursor-pointer'>Mark as Failed</button>
        </div>
      </div>
  )
}

export default AcceptTask
