import { useCallback, useEffect, useState } from 'react'
import { loginRequest } from '../api/auth.js'
import { AuthContext } from './auth-context.js'

const STORAGE_KEY = 'mini-shop-auth'

// Читаємо збережений вхід із localStorage або sessionStorage
function loadAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// Зберігає, хто увійшов, і дає функції login / logout
function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadAuth)
  const [sessionExpired, setSessionExpired] = useState(false)

  // Після кожної зміни зберігаємо у вибране сховище (або видаляємо з обох)
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      sessionStorage.removeItem(STORAGE_KEY)
      if (auth) {
        const storage = auth.remember ? localStorage : sessionStorage
        storage.setItem(STORAGE_KEY, JSON.stringify(auth))
      }
    } catch {
      // сховище недоступне — вхід просто не збережеться
    }
  }, [auth])

  async function login(username, password, remember = true) {
    const data = await loginRequest(username, password)
    const user = {
      id: data.id,
      username: data.username,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      image: data.image,
    }
    setSessionExpired(false)
    setAuth({ user, token: data.accessToken, remember })
  }

  const logout = useCallback((reason) => {
    setSessionExpired(reason === 'expired')
    setAuth(null)
  }, [])

  const value = {
    user: auth?.user ?? null,
    token: auth?.token ?? null,
    isAuth: Boolean(auth),
    sessionExpired,
    login,
    logout,
  }

  return <AuthContext value={value}>{children}</AuthContext>
}

export default AuthProvider
