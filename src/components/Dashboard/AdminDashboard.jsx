import React from 'react'
import Header from '../other/Header'
import { useState } from 'react'
import CreatTaskForm from '../other/CreatTaskForm'
import AllTasks from '../other/AllTasks'

const AdminDashboard = (props) => {

  return (
    <div className='bg-gradient-to-b from-[#0d1117] via-[#141925] to-[#384663] min-h-screen w-full'>
      <Header changeUser={props.changeUser}/>
      <CreatTaskForm />
      <AllTasks />
  </div>
  )
}

export default AdminDashboard
