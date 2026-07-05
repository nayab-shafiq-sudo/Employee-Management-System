import React from 'react'
import NewTask from './NewTask'
import FaildTask from './FaildTask'
import CompleteTask from './CompleteTask'
import AcceptTask from './AcceptTask'

const TaskList = ({data}) => {
  // console.log(data)
  return (
    <div id='scrollbar' className='overflow-x-auto flex-nowrap w-full h-60 px-6 mt-12 flex gap-5 items-center'>
      
      {data.tasks.map((elm, idx)=>{
        // console.log(elm)
        if(elm.active){
          return <AcceptTask key={idx} data={elm}/>
        }
        if (elm.newTask){
          return <NewTask key={idx} data={elm}/>
        }
        if (elm.completed){
          return <CompleteTask key={idx} data={elm}/>
        }
        if (elm.failed){
          return <FaildTask key={idx} data={elm}/>
        }
      })}
      
    </div>
  )
}

export default TaskList
