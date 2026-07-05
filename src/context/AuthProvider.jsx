import React, { createContext, useState, useEffect } from 'react'
import { getLocalStrogee, setLocalStoragee } from '../utils/LocalStorage'


export const AuthContext = createContext()

const AuthProvider = ({children}) => {
  // localStorage.clear()
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    setLocalStoragee()
    const {employee} = getLocalStrogee()
    setUserData(employee)
  }, [])
  


  return (
    <div>
      <AuthContext.Provider value={[userData, setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
