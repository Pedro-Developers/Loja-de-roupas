import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Field } from '../components/UI'
import { useAuth } from '../context/AuthContext'
import { formatBRL } from '../utils'

export function Account() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [saved, setSaved] = useState(false)
  const [address, setAddress] = useState('Av. Paulista, 1420, Apto 84 — São Paulo, SP')
  const path = location.pathname
  const section = path.includes('/enderecos') ? 'enderecos' : path.includes('/dados') ? 'dados' : path.includes('/pedido/') ? 'pedido' : 'pedidos'

  const go = (next: string) => navigate(`/conta/${next}`)
  const menu = [
    ['pedidos', 'Meus Pedidos'],
    ['enderecos', 'Meus Endereços'],
    ['dados', 'Dados Pessoais'],
  ]

  return <div className="grid gap-6 md:grid-cols-[220px_1fr]">
    <aside className="flex gap-2 overflow-x-auto md:flex-col"><div className="mb-3 rounded-lg border border-neutral-200 p-4"><p className="font-semibold">{user?.name}</p><p className="mt-1 text-xs text-neutral-500">{user?.email}</p></div>{menu.map(([key, label]) => <button key={key} onClick={() => go(key)} className={`whitespace-nowrap rounded-md border px-4 py-3 text-left text-sm ${section === key ? 'border-neutral-950 bg-neutral-50 font-semibold' : 'border-neutral-300'}`}>{label}</button>)}<button onClick={() => { logout(); navigate('/') }} className="px-4 py-3 text-left text-sm underline">Sair</button></aside>
    <div>
      {section === 'pedidos' && <div className="space-y-4"><h1 className="text-2xl font-bold">Meus Pedidos</h1>{[
        ['PED-4821', '22/12/2026', 'Camiseta Heavyweight Off-White (M) + Calça Alfaiataria (40)', 'Em transporte', 636.9],
        ['PED-4712', '04/11/2026', 'Overshirt Sarja Estruturada (M)', 'Entregue', 549.9],
      ].map(([id, date, description, status, total]) => <Card key={id as string} className="space-y-3 text-sm"><div className="flex justify-between"><b>#{id}</b><span className="rounded-full bg-neutral-100 px-3 py-1">{status}</span></div><p className="text-neutral-500">Realizado em {date}</p><p>{description}</p><div className="flex items-center justify-between"><b>{formatBRL(Number(total))}</b><Button variant="secondary" onClick={() => navigate(`/conta/pedido/${id}`)}>Ver detalhes</Button></div></Card>)}</div>}
      {section === 'pedido' && <div className="space-y-5"><button onClick={() => go('pedidos')} className="text-sm underline">← Voltar para Meus Pedidos</button><h1 className="text-2xl font-bold">Pedido #PED-4821</h1><div className="grid gap-3 sm:grid-cols-4">{['Pedido realizado', 'Pagamento aprovado', 'Em transporte', 'Entregue'].map((label, index) => <Card key={label} className={index === 2 ? 'border-neutral-950' : ''}><p className="font-semibold">{label}</p><p className="mt-2 text-xs text-neutral-500">{index < 3 ? '22/12/2026' : 'Previsão: 29/12/2026'}</p></Card>)}</div><Card><p className="font-semibold">Camiseta Heavyweight Off-White</p><p className="mt-1 text-sm text-neutral-500">Tam. M · Qtd: 1</p><p className="mt-3 font-bold">{formatBRL(189.9)}</p></Card><Card><p className="font-semibold">Calça Alfaiataria Pregas Carvão</p><p className="mt-1 text-sm text-neutral-500">Tam. 40 · Qtd: 1</p><p className="mt-3 font-bold">{formatBRL(429)}</p></Card></div>}
      {section === 'enderecos' && <div className="space-y-4"><div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Meus Endereços</h1><Button>Adicionar endereço</Button></div><Card className="border-neutral-950"><div className="flex justify-between"><p className="font-semibold">Residência · Principal</p><span className="text-xs">Principal</span></div><p className="mt-3 text-sm">{address}</p><p className="mt-1 text-sm text-neutral-500">Tel: (11) 98765-4321</p></Card><Card><p className="font-semibold">Escritório</p><p className="mt-3 text-sm">Rua dos Pinheiros, 870, Conj. 42 — São Paulo, SP</p></Card></div>}
      {section === 'dados' && <form onSubmit={event => { event.preventDefault(); setSaved(true) }} className="space-y-5"><h1 className="text-2xl font-bold">Dados Pessoais</h1><div className="grid gap-4 sm:grid-cols-2"><Field label="Nome completo" defaultValue={user?.name} /><Field label="CPF" defaultValue="348.210.948-12" /><Field label="E-mail" type="email" defaultValue={user?.email} /><Field label="Telefone celular" defaultValue="(11) 98765-4321" /><Field label="Data de nascimento" defaultValue="14/05/1994" /></div>{saved && <Alert>Dados pessoais salvos com sucesso.</Alert>}<Button className="w-full sm:w-auto">Salvar alterações</Button></form>}
    </div>
  </div>
}
