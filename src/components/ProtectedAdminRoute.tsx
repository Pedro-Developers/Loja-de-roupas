import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'
import type { ReactNode } from 'react'

export function ProtectedAdminRoute({ children }: { children: ReactNode }) {
  const { session } = useAdminAuth()
  if (!session) return <Navigate to="/admin/login" replace />
  return children
}
