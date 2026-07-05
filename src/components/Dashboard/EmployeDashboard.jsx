import React from 'react'
import Header from '../other/Header'
import TaskListCard from '../other/TaskListCard'
import TaskList from '../tasklist/TaskList'

const EmployeDashboard = (props) => {
  return (
    <div className='bg-black'>
      <Header changeUser={props.changeUser} data={props.data} />
      <TaskListCard data={props.data} />
      <TaskList data={props.data} />
    </div>
  )
}

export default EmployeDashboard
