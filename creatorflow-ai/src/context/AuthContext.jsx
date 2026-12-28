import { useEffect, useState, useCallback } from 'react'
import { AuthContext } from './useAuth'
import {
  getMe,
  loginUser,
  registerUser,
  getStoredToken,
  setStoredToken,
  getHealth,
} from '../services/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()))
  const [apiStatus, setApiStatus] = useState({ online: null, database: '', ai: '' })

  const refreshHealth = useCallback(() => {
    getHealth()
      .then(({ data }) => {
        setApiStatus({ online: true, database: data.database, ai: data.ai })
      })
      .catch(() => {
        setApiStatus({ online: false, database: '', ai: '' })
      })
  }, [])

  useEffect(() => {
    let active = true

    getHealth()
      .then(({ data }) => {
        if (active) setApiStatus({ online: true, database: data.database, ai: data.ai })
      })
      .catch(() => {
        if (active) setApiStatus({ online: false, database: '', ai: '' })
      })

    const token = getStoredToken()
    if (!token) {
      return () => {
        active = false
      }
    }

    getMe()
      .then(({ data }) => {
        if (active) setUser(data.user)
      })
      .catch(() => {
        setStoredToken(null)
        if (active) setUser(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const login = async (credentials) => {
    const { data } = await loginUser(credentials)
    setStoredToken(data.token)
    setUser(data.user)
    refreshHealth()
    return data.user
  }

  const register = async (payload) => {
    const { data } = await registerUser(payload)
    setStoredToken(data.token)
    setUser(data.user)
    refreshHealth()
    return data.user
  }

  const updateLocalBrandVoice = (brandVoice) => {
    setUser((prev) => (prev ? { ...prev, brandVoice } : prev))
  }

  const updateLocalUsage = (usage) => {
    if (!usage) return
    setUser((prev) => (prev ? { ...prev, usage } : prev))
  }

  const logout = () => {
    setStoredToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        apiStatus,
        login,
        register,
        logout,
        updateLocalBrandVoice,
        updateLocalUsage,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
