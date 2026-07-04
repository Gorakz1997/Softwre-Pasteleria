import React, { createContext, useEffect, useState } from 'react'
import api from '../services/api_v2'

export const AuthContext = createContext({ user: null })

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)

  async function loadUser(){
    const u = await api.me()
    setUser(u)
  }

  useEffect(()=>{
    loadUser()
  }, [])

  function logout(){
    api.clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
