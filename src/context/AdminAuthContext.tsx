import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type AdminSector = 'geral' | 'produtos' | 'pedidos' | 'clientes' | 'config'

export interface AdminSession {
  name: string
  email: string
  sector: AdminSector
}

export const sectorLabels: Record<AdminSector, string> = {
  geral: 'Admin geral',
  produtos: 'Produtos',
  pedidos: 'Pedidos',
  clientes: 'Clientes',
  config: 'Configurações',
}

interface AdminAuthContextValue {
  session: AdminSession | null
  login: (session: AdminSession) => void
  logout: () => void
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined)

function loadSession(): AdminSession | null {
  const name = sessionStorage.getItem('atelier-admin-name')
  const email = sessionStorage.getItem('atelier-admin-email')
  const sector = sessionStorage.getItem('atelier-admin-sector') as AdminSector | null
  if (!name || !email || !sector || !(sector in sectorLabels)) return null
  return { name, email, sector }
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(loadSession)
  const value = useMemo<AdminAuthContextValue>(() => ({
    session,
    login: nextSession => {
      sessionStorage.setItem('atelier-admin-name', nextSession.name)
      sessionStorage.setItem('atelier-admin-email', nextSession.email)
      sessionStorage.setItem('atelier-admin-sector', nextSession.sector)
      setSession(nextSession)
    },
    logout: () => {
      sessionStorage.removeItem('atelier-admin-name')
      sessionStorage.removeItem('atelier-admin-email')
      sessionStorage.removeItem('atelier-admin-sector')
      setSession(null)
    },
  }), [session])

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (!context) throw new Error('useAdminAuth must be used within AdminAuthProvider')
  return context
}
