
import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios'

export const AuthContext = createContext()

export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("userToken"))
  const [user, setUser] = useState(null)

  // Fetch user data from server using token
  const fetchUserData = async (currentToken) => {
    try {
      const { data } = await axios.get(
        "https://route-posts.routemisr.com/users/profile-data",
        { headers: { token: currentToken } }
      )
      if (data.message === "success") {
        setUser(data.user)
      }
    } catch (error) {
      console.error("Error fetching user data:", error)
      if (error.response?.status === 401) {
        localStorage.removeItem("userToken")
        setToken(null)
        setUser(null)
      }
    }
  }

  useEffect(() => {
    if (token) {
      fetchUserData(token)
    } else {
      setUser(null)
    }
  }, [token])

  return (
    <AuthContext.Provider value={{ token, setToken, user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}