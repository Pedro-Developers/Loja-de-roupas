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
  authenticateEmployee: (email: string, password: string) => AdminSession | null
  authenticateAdmin: (email: string, password: string) => AdminSession | null
  authenticateGoogle: (email: string) => AdminSession | null
  isEmployeeEmail: (email: string) => boolean
  isAdminEmail: (email: string) => boolean
  addEmployee: (employee: Omit<AdminEmployee, 'id'>) => boolean
  removeEmployee: (id: string) => void
  logout: () => void
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined)

const DEFAULT_ADMIN_EMAIL = 'admin@admin.com'
const DEFAULT_ADMIN_PASSWORD = '123456'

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

interface AdminCredentials {
  email: string
  password: string
}

function loadAdminCredentials(): AdminCredentials | null {
  const text = localStorage.getItem('atelier-admin-credentials')
  if (!text) return null
  try {
    return JSON.parse(text) as AdminCredentials
  } catch (error) {
    console.error('Não foi possível carregar as credenciais administrativas.', error)
    return null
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
      localStorage.setItem('atelier-admin-credentials', JSON.stringify({ email, password }))
      return {
        name: name.trim(),
        email,
        sector: 'geral',
        permissions: createPermissions('geral'),
      }
    },
    authenticateEmployee: (email, password) => {
      const employee = employees.find(item => item.email.toLowerCase() === email.trim().toLowerCase())
      if (!employee || employee.password !== password) return null
      return {
        name: employee.name,
        email: employee.email,
        sector: employee.sector,
        permissions: employee.permissions,
      }
    },
    authenticateAdmin: (email, password) => {
      const credentials = loadAdminCredentials()
      const normalizedEmail = email.trim().toLowerCase()
      const matchesDefault = normalizedEmail === DEFAULT_ADMIN_EMAIL && password === DEFAULT_ADMIN_PASSWORD
      const matchesStored = credentials?.email.toLowerCase() === normalizedEmail && credentials.password === password
      if (!matchesDefault && !matchesStored) return null
      return {
        name: session?.sector === 'geral' && session.email.toLowerCase() === normalizedEmail
          ? session.name
          : 'Administrador geral',
        email: email.trim(),
        sector: 'geral',
        permissions: createPermissions('geral'),
      }
    },
    authenticateGoogle: email => {
      const normalizedEmail = email.trim().toLowerCase()
      const employee = employees.find(item => item.email.toLowerCase() === normalizedEmail)
      if (employee) {
        return {
          name: employee.name,
          email: employee.email,
          sector: employee.sector,
          permissions: employee.permissions,
        }
      }
      const credentials = loadAdminCredentials()
      if (normalizedEmail !== DEFAULT_ADMIN_EMAIL && credentials?.email.toLowerCase() !== normalizedEmail) return null
      return {
        name: 'Administrador geral',
        email,
        sector: 'geral',
        permissions: createPermissions('geral'),
      }
    },
    isEmployeeEmail: email =>
      employees.some(item => item.email.toLowerCase() === email.trim().toLowerCase()),
    isAdminEmail: email =>
      email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL ||
      loadAdminCredentials()?.email.toLowerCase() === email.trim().toLowerCase() ||
      (session?.sector === 'geral' && session.email.toLowerCase() === email.trim().toLowerCase()),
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
