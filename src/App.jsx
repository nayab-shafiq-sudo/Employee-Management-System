import Login from './components/auth/Login'
import EmployeDashboard from './components/Dashboard/EmployeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { useEffect } from 'react'
import { getLocalStrogee, setLocalStoragee } from './utils/LocalStorage'
import { useState } from 'react'
import React, { useContext } from 'react'
import {AuthContext} from './context/AuthProvider'

const App = () => {
  // useEffect(() => {
  //  setLocalStoragee() 
  //  getLocalStrogee()
  // },)

  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)
  // console.log(authData.employee)
 
  useEffect(()=>{
    const LoggedInUser = localStorage.getItem("loggedInUser")

    if (LoggedInUser){
      const userData = JSON.parse(LoggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  },[])
  
  
  
  const [user, setUser] = useState(null)
  const loginHandler = (email, password) => {
    if (email == "admin@example.com" && password == "123") {
      // console.log("admin");
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({role:'admin'}))
    } else if (userData) {
      const employe = userData.find((e)=> email == e.email && password == e.password)
      if (employe) {
        setUser("employe")
        setLoggedInUserData(employe)
        localStorage.setItem("loggedInUser", JSON.stringify({role: 'employe', data: employe}))
      }
    }
     else {
      alert("incorrect credentials")
    }
  }
  

  return (
    <>
    {!user ? <Login loginhandler = {loginHandler}/>: '' }
    {user == 'admin' ? <AdminDashboard changeUser={setUser} /> : (user == 'employe' ? <EmployeDashboard changeUser={setUser} data={loggedInUserData} /> : " ") }
    </>
  )
}

export default App
