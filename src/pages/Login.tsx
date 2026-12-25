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
  const [employeeId, setEmployeeId] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const { login: loginAdmin, authenticateById } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (tab === 'login' && employeeId.trim()) {
      if (password.length < 6) {
        setError('Informe o ID do funcionário e uma senha com pelo menos 6 caracteres.')
        return
      }
      const authenticated = authenticateById(employeeId, password)
      if (!authenticated) {
        setError('ID do funcionário ou senha incorretos.')
        return
      }
      loginAdmin(authenticated)
      navigate('/admin', { replace: true })
      return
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
      <Field label="E-mail" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="voce@email.com" />
      {tab === 'login' && <Field label="ID ou tag do funcionário (opcional)" value={employeeId} onChange={event => setEmployeeId(event.target.value)} placeholder="Ex.: EMP-1234567890" />}
      <Field label="Senha" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="••••••••" />
      <p className="text-xs text-neutral-500">Use pelo menos 6 caracteres. O acesso é demonstrativo.</p>
      {error && <Alert>{error}</Alert>}
      <Button className="w-full">{tab === 'login' ? (employeeId.trim() ? 'Entrar no painel administrativo' : 'Entrar e ir para o pagamento') : 'Criar conta e ir para o pagamento'}</Button>
      <button type="button" className="w-full text-sm underline">Esqueci minha senha</button>
    </form>
  )
}
