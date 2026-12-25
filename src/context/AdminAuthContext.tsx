import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type AdminSector = 'geral' | 'produtos' | 'pedidos' | 'clientes' | 'config'
export type AdminArea = Exclude<AdminSector, 'geral'>
export type AdminAction = 'view' | 'create' | 'edit' | 'export'
export type AdminPermissions = Record<AdminArea, AdminAction[]>

export interface AdminEmployee {
  id: string
  name: string
  email: string
  password: string
  sector: AdminArea
  permissions: AdminPermissions
}

export interface AdminSession {
  name: string
  email: string
  sector: AdminSector
  permissions: AdminPermissions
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
  employees: AdminEmployee[]
  login: (session: AdminSession) => void
  authenticate: (name: string, email: string, password: string) => AdminSession | null
  authenticateById: (id: string, password: string) => AdminSession | null
  addEmployee: (employee: Omit<AdminEmployee, 'id'>) => boolean
  removeEmployee: (id: string) => void
  logout: () => void
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined)

function loadSession(): AdminSession | null {
  const name = sessionStorage.getItem('atelier-admin-name')
  const email = sessionStorage.getItem('atelier-admin-email')
  const sector = sessionStorage.getItem('atelier-admin-sector') as AdminSector | null
  const permissionsText = sessionStorage.getItem('atelier-admin-permissions')
  if (!name || !email || !sector || !(sector in sectorLabels)) return null
  try {
    const permissions = permissionsText ? JSON.parse(permissionsText) as AdminPermissions : createPermissions(sector)
    return { name, email, sector, permissions }
  } catch (error) {
    console.error('Não foi possível carregar as permissões administrativas.', error)
    return null
  }
}

export function createPermissions(sector: AdminSector = 'geral', actions: AdminAction[] = ['view']): AdminPermissions {
  const permissions: AdminPermissions = { produtos: [], pedidos: [], clientes: [], config: [] }
  if (sector === 'geral') {
    Object.keys(permissions).forEach(area => {
      permissions[area as AdminArea] = ['view', 'create', 'edit', 'export']
    })
  } else {
    permissions[sector] = actions
  }
  return permissions
}

function loadEmployees(): AdminEmployee[] {
  const text = localStorage.getItem('atelier-admin-employees')
  if (!text) return []
  try {
    return JSON.parse(text) as AdminEmployee[]
  } catch (error) {
    console.error('Não foi possível carregar os funcionários administrativos.', error)
    return []
  }
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(loadSession)
  const [employees, setEmployees] = useState<AdminEmployee[]>(loadEmployees)
  const value = useMemo<AdminAuthContextValue>(() => ({
    session,
    employees,
    login: nextSession => {
      sessionStorage.setItem('atelier-admin-name', nextSession.name)
      sessionStorage.setItem('atelier-admin-email', nextSession.email)
      sessionStorage.setItem('atelier-admin-sector', nextSession.sector)
      sessionStorage.setItem('atelier-admin-permissions', JSON.stringify(nextSession.permissions))
      setSession(nextSession)
    },
    authenticate: (name, email, password) => {
      const employee = employees.find(item => item.email.toLowerCase() === email.toLowerCase())
      if (employee) {
        if (employee.password !== password) return null
        return {
          name: employee.name,
          email: employee.email,
          sector: employee.sector,
          permissions: employee.permissions,
        }
      }
      return {
        name: name.trim(),
        email,
        sector: 'geral',
        permissions: createPermissions('geral'),
      }
    },
    authenticateById: (id, password) => {
      const employee = employees.find(item => item.id.toLowerCase() === id.trim().toLowerCase())
      if (!employee || employee.password !== password) return null
      return {
        name: employee.name,
        email: employee.email,
        sector: employee.sector,
        permissions: employee.permissions,
      }
    },
    addEmployee: employee => {
      if (employees.some(item => item.email.toLowerCase() === employee.email.toLowerCase())) return false
      const next = [...employees, { ...employee, id: `EMP-${Date.now()}` }]
      localStorage.setItem('atelier-admin-employees', JSON.stringify(next))
      setEmployees(next)
      return true
    },
    removeEmployee: id => {
      const next = employees.filter(employee => employee.id !== id)
      localStorage.setItem('atelier-admin-employees', JSON.stringify(next))
      setEmployees(next)
    },
    logout: () => {
      sessionStorage.removeItem('atelier-admin-name')
      sessionStorage.removeItem('atelier-admin-email')
      sessionStorage.removeItem('atelier-admin-sector')
      sessionStorage.removeItem('atelier-admin-permissions')
      setSession(null)
    },
  }), [employees, session])

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (!context) throw new Error('useAdminAuth must be used within AdminAuthProvider')
  return context
}
