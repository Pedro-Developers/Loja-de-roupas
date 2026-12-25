import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Alert, Button, Field } from '../components/UI'
import { useAdminAuth } from '../context/AdminAuthContext'

export function AdminLogin() {
  const { session, login, authenticate } = useAdminAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  if (session) return <Navigate to="/admin" replace />

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (form.name.trim().length < 2 || !/.+@.+\..+/.test(form.email) || form.password.length < 6) {
      setError('Preencha nome, e-mail válido e senha com pelo menos 6 caracteres.')
      return
    }
    const authenticated = authenticate(form.name, form.email, form.password)
    if (!authenticated) {
      setError('Senha incorreta para este funcionário.')
      return
    }
    login(authenticated)
    navigate('/admin', { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
      <form onSubmit={submit} noValidate className="w-full max-w-md space-y-5 rounded-lg border border-neutral-200 bg-white p-6">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">ATELIER BASE</p><h1 className="mt-2 text-2xl font-bold">Login administrativo</h1><p className="mt-2 text-sm text-neutral-600">Acesso separado para colaboradores do painel.</p></div>
        <Field label="Nome do colaborador" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} />
        <Field label="E-mail administrativo" type="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} />
        <Field label="Senha" type="password" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} />
        {error && <Alert>{error}</Alert>}
        <Button className="w-full">Entrar no painel</Button>
        <p className="text-xs text-neutral-500">Demonstração: use qualquer e-mail válido e uma senha com 6 caracteres.</p>
        <Link to="/" className="block text-sm underline">Voltar para a loja</Link>
      </form>
    </div>
  )
}
