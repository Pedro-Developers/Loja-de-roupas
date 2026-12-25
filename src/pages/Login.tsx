import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Field } from '../components/UI'
import { useAdminAuth } from '../context/AdminAuthContext'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const [tab, setTab] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [error, setError] = useState('')
  const { login } = useAuth()
  const { login: loginAdmin, authenticateEmployee, authenticateAdmin, isEmployeeEmail, isAdminEmail } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (tab === 'login' && password.length >= 6) {
      const authenticated = authenticateEmployee(email, password) || authenticateAdmin(email, password)
      if (authenticated) {
        loginAdmin(authenticated)
        navigate('/admin', { replace: true })
        return
      }
      if (isEmployeeEmail(email) || isAdminEmail(email)) {
        setError('Senha incorreta para este acesso administrativo.')
        return
      }
    }
    if (!/.+@.+\..+/.test(email) || password.length < 6 || (tab === 'signup' && name.trim().length < 2)) {
      setError('Confira os dados: use um e-mail válido, senha com 6 ou mais caracteres e seu nome completo.')
      return
    }
    login(email, tab === 'signup' ? name : undefined)
    navigate(location.state?.from || '/conta', { replace: true })
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-md space-y-5">
      <Card className="bg-neutral-50 text-sm">Para concluir seu pedido com segurança, entre na sua conta ou crie um cadastro rápido. Seus itens continuam reservados.</Card>
      <div className="grid grid-cols-2 gap-2">{(['login', 'signup'] as const).map(item => <button type="button" key={item} onClick={() => { setTab(item); setError('') }} className={`rounded-md border px-4 py-3 text-sm ${tab === item ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300'}`}>{item === 'login' ? 'Entrar' : 'Criar Conta'}</button>)}</div>
      {tab === 'signup' && <Field label="Nome completo" value={name} onChange={event => setName(event.target.value)} />}
      <Field label={tab === 'login' ? 'E-mail (cliente ou funcionário)' : 'E-mail'} type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="voce@email.com" />
      <Field label="Senha" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="••••••••" />
      <p className="text-xs text-neutral-500">Use pelo menos 6 caracteres. O acesso é demonstrativo.</p>
      {error && <Alert>{error}</Alert>}
      <Button className="w-full">{tab === 'login' ? 'Entrar' : 'Criar conta e ir para o pagamento'}</Button>
      <button type="button" className="w-full text-sm underline">Esqueci minha senha</button>
    </form>
  )
}
