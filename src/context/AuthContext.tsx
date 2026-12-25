import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { demoUser } from '../data/mockData'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  login: (email: string, name?: string) => void
  loginGoogle: (credential: string) => Promise<User>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const value = useMemo<AuthContextValue>(() => ({
    user,
    login: (email, name) => setUser({ name: name || demoUser.name, email }),
    loginGoogle: async credential => {
      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      })
      const data = await response.json() as { user?: User; error?: string }
      if (!response.ok || !data.user) {
        throw new Error(data.error || 'Não foi possível autenticar com o Google.')
      }
      setUser(data.user)
      return data.user
    },
    logout: () => setUser(null),
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
