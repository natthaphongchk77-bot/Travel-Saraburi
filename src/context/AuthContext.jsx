import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const USERS = [
  { username: 'admin', password: '1234', name: 'ผู้ดูแลระบบ', role: 'admin' },
  { username: 'nanthapop', password: 'saraburi', name: 'นันทภพ', role: 'user' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('travel_user')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })

  const login = (username, password) => {
    const found = USERS.find(
      (u) => u.username === username && u.password === password
    )
    if (found) {
      const { password: _pw, ...safe } = found
      setUser(safe)
      localStorage.setItem('travel_user', JSON.stringify(safe))
      return { ok: true }
    }
    return { ok: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('travel_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
