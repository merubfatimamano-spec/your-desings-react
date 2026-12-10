import { createContext, useEffect, useState } from 'react'

export const UserContext = createContext(null)

const userStorageKey = 'authenticatedUser'
const themeStorageKey = 'theme'

function getStoredUser() {
  if (!localStorage.getItem('token')) {
    return null
  }

  try {
    const storedUser = JSON.parse(localStorage.getItem(userStorageKey))
    return typeof storedUser?.name === 'string' && typeof storedUser?.role === 'string'
      ? storedUser
      : null
  } catch {
    localStorage.removeItem(userStorageKey)
    return null
  }
}

function getStoredTheme() {
  return localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light'
}

export function UserProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)
  const [theme, setTheme] = useState(getStoredTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(themeStorageKey, theme)
  }, [theme])

  function signIn(profile, token) {
    const authenticatedUser = {
      name: profile.name,
      role: profile.role,
      ...(profile.workerId ? { workerId: profile.workerId } : {}),
    }

    localStorage.setItem('token', token)
    localStorage.setItem(userStorageKey, JSON.stringify(authenticatedUser))
    setUser(authenticatedUser)
  }

  function signOut() {
    localStorage.removeItem('token')
    localStorage.removeItem(userStorageKey)
    setUser(null)
  }

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <UserContext.Provider value={{ user, signIn, signOut, theme, toggleTheme }}>
      {children}
    </UserContext.Provider>
  )
}
