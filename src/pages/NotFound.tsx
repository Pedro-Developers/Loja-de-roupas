import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Card } from '../components/UI'

export function NotFound() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const search = (event: FormEvent) => {
    event.preventDefault()
    navigate(`/produtos?q=${encodeURIComponent(query)}`)
  }
  return <Card className="mx-auto max-w-xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">Erro 404</p><h1 className="mt-4 text-3xl font-bold">Página não encontrada</h1><p className="mt-3 text-sm text-neutral-600">A peça ou página que você procura não está mais disponível ou mudou de endereço.</p><form onSubmit={search} className="mt-5"><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar camiseta, calça ou malha..." className="w-full rounded-md border border-neutral-300 px-3 py-3 text-sm" /></form><Alert><span className="block text-left">Tente buscar por camiseta, calça ou malha.</span></Alert><Button className="mt-5" onClick={() => navigate('/')}>Voltar para a vitrine</Button></Card>
}
