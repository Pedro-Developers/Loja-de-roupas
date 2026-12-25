import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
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
  const googleButtonRef = useRef<HTMLDivElement>(null)
  const { login, loginGoogle } = useAuth()
  const { login: loginAdmin, authenticateEmployee, authenticateAdmin, authenticateGoogle, isEmployeeEmail, isAdminEmail } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '177840961584-bfddjg2l8lugdgpafbmrdcb35blamqh2.apps.googleusercontent.com'

  const handleGoogleCredential = useCallback(async (response: GoogleCredentialResponse) => {
    setError('')
    try {
      const googleUser = await loginGoogle(response.credential)
      const adminSession = authenticateGoogle(googleUser.email)
      if (adminSession) {
        loginAdmin(adminSession)
        navigate('/admin', { replace: true })
        return
      }
      navigate(location.state?.from || '/conta', { replace: true })
    } catch (googleError) {
      setError(googleError instanceof Error ? googleError.message : 'Não foi possível autenticar com o Google.')
    }
  }, [authenticateGoogle, location.state?.from, loginAdmin, loginGoogle, navigate])

  useEffect(() => {
    let cancelled = false
    if (tab !== 'login') return () => { cancelled = true }

    const initializeGoogle = () => {
      if (cancelled || !window.google || !googleButtonRef.current) return
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleGoogleCredential,
      })
      googleButtonRef.current.innerHTML = ''
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        width: 360,
      })
    }

    if (window.google) {
      initializeGoogle()
      return () => { cancelled = true }
    }

    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.onload = initializeGoogle
    script.onerror = () => setError('Não foi possível carregar o login do Google.')
    document.head.appendChild(script)
    return () => {
      cancelled = true
      script.onload = null
      script.onerror = null
    }
  }, [googleClientId, handleGoogleCredential, tab])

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
      {tab === 'login' && <><div className="flex items-center gap-3 text-xs text-neutral-500"><span className="h-px flex-1 bg-neutral-200" />ou<span className="h-px flex-1 bg-neutral-200" /></div><div ref={googleButtonRef} className="flex justify-center" /></>}
      <button type="button" className="w-full text-sm underline">Esqueci minha senha</button>
    </form>
  )
}
