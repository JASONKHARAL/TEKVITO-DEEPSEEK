
import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('tekvito_token')

    if (!token) {
      setLoading(false)
      return
    }

    api.get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem('tekvito_token')
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password })

    localStorage.setItem('tekvito_token', res.data.token)
    setUser(res.data.user)

    return res.data.user
  }

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload)

    // Registration does NOT log the user in.
    // Return the temporary verification status token.
    return res.data
  }

  const logout = () => {
    localStorage.removeItem('tekvito_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
