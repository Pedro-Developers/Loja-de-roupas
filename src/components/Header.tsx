import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export function Header() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { user } = useAuth()
  const { count } = useCart()

  const search = (event: FormEvent) => {
    event.preventDefault()
    navigate(`/produtos?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center gap-4">
          <Link to="/" className="mr-auto text-sm font-black tracking-[0.18em]">ATELIER BASE</Link>
          <Link to={user ? '/conta' : '/login'} aria-label="Conta" className="rounded-md border border-neutral-300 p-2"><UserRound size={18} /></Link>
          <Link to="/checkout" aria-label="Carrinho" className="relative rounded-md border border-neutral-300 p-2"><ShoppingBag size={18} /><span className="absolute -right-2 -top-2 rounded-full bg-neutral-950 px-1.5 text-[10px] text-white">{count}</span></Link>
        </div>
        <form onSubmit={search} className="mt-3 flex items-center rounded-md border border-neutral-300 px-3">
          <Search size={16} className="text-neutral-500" />
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar camisetas, calças, casacos..." className="w-full px-3 py-2 text-sm outline-none" />
        </form>
        <nav className="mt-3 flex gap-5 overflow-x-auto text-sm font-medium">
          <Link to="/produtos">Novidades</Link>
          <Link to="/produtos?categoria=Camisetas">Camisetas</Link>
          <Link to="/produtos?categoria=Calças">Calças</Link>
          <Link to="/produtos?categoria=Casacos">Casacos</Link>
          <Link to="/produtos?categoria=Malhas">Malhas</Link>
        </nav>
      </div>
    </header>
  )
}
