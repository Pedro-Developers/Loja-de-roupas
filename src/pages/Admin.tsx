import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Package, ShoppingCart, Users, Settings, Plus } from 'lucide-react'
import { Alert, Button, Card, Field } from '../components/UI'
import { customers, initialOrders } from '../data/mockData'
import { useStore } from '../context/StoreContext'
import type { Category, OrderStatus, Product } from '../types'
import { formatBRL } from '../utils'

type AdminSection = 'visao' | 'produtos' | 'pedidos' | 'clientes' | 'config'

export function Admin() {
  const [section, setSection] = useState<AdminSection>('visao')
  const [orders, setOrders] = useState(initialOrders)
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [productSearch, setProductSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [settingsTab, setSettingsTab] = useState('Dados da Loja')
  const [saved, setSaved] = useState(false)
  const { products, addProduct } = useStore()
  const [form, setForm] = useState({ name: '', category: 'Camisetas' as Category, price: '', color: 'Off-White', stock: '' })

  const createProduct = (event: FormEvent) => {
    event.preventDefault()
    const product: Product = {
      id: `AT-${form.category.slice(0, 3).toUpperCase()}-${String(products.length + 1).padStart(3, '0')}`,
      name: form.name,
      category: form.category,
      price: Number(form.price),
      material: 'Algodão premium',
      color: form.color,
      sizes: ['PP', 'P', 'M', 'G', 'GG'],
      stock: Number(form.stock),
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
      description: 'Nova peça cadastrada no catálogo ATELIER BASE.',
    }
    addProduct(product)
    setShowForm(false)
    setForm({ name: '', category: 'Camisetas', price: '', color: 'Off-White', stock: '' })
  }

  const menu = [
    ['visao', 'Visão Geral', BarChart3],
    ['produtos', 'Produtos', Package],
    ['pedidos', 'Pedidos', ShoppingCart],
    ['clientes', 'Clientes', Users],
    ['config', 'Configurações', Settings],
  ] as const

  return <div className="min-h-screen bg-neutral-50 text-neutral-950">
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-neutral-200 bg-white p-6 md:block"><Link to="/" className="text-sm font-black tracking-[0.18em]">ATELIER BASE</Link><p className="mt-1 text-xs text-neutral-500">Administração</p><nav className="mt-8 space-y-2">{menu.map(([key, label, Icon]) => <button key={key} onClick={() => setSection(key)} className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm ${section === key ? 'bg-neutral-950 text-white' : 'hover:bg-neutral-100'}`}><Icon size={17} />{label}</button>)}</nav><Link to="/" className="mt-10 block text-sm underline">Voltar para loja</Link></aside>
    <main className="p-5 md:ml-64 md:p-8">
      <div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-bold">{menu.find(([key]) => key === section)?.[1]}</h1>{section === 'produtos' && <Button onClick={() => setShowForm(true)}><Plus size={16} className="mr-2 inline" />Novo Produto</Button>}</div>
      {section === 'visao' && <div className="space-y-6"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Vendas (30 dias)', 'R$ 48.920,00'], ['Pedidos pendentes', '14'], ['Peças em estoque', String(products.reduce((sum, item) => sum + item.stock, 0))], ['Ticket médio', 'R$ 342,10']].map(([label, value]) => <Card key={label}><p className="text-sm text-neutral-500">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></Card>)}</div><Card><h2 className="mb-4 font-bold">Pedidos recentes</h2><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">Pedido</th><th>Cliente</th><th>Status</th><th>Total</th></tr></thead><tbody>{orders.slice(0, 4).map(order => <tr key={order.id} className="border-b"><td className="py-3">{order.id}</td><td>{order.customer}</td><td>{order.status}</td><td>{formatBRL(order.total)}</td></tr>)}</tbody></table></div></Card></div>}
      {section === 'produtos' && <div className="space-y-5"><input value={productSearch} onChange={event => setProductSearch(event.target.value)} placeholder="Buscar por nome ou SKU..." className="w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-sm" /><Card className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">SKU</th><th>Peça</th><th>Categoria</th><th>Estoque</th><th>Preço</th></tr></thead><tbody>{products.filter(product => `${product.name}${product.id}`.toLowerCase().includes(productSearch.toLowerCase())).map(product => <tr key={product.id} className="border-b"><td className="py-3">{product.id}</td><td>{product.name}</td><td>{product.category}</td><td>{product.stock} un.</td><td>{formatBRL(product.price)}</td></tr>)}</tbody></table></Card>{showForm && <Card><h2 className="text-xl font-bold">Cadastrar nova peça</h2><form onSubmit={createProduct} className="mt-5 grid gap-4 md:grid-cols-2"><Field label="Nome da peça" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /><Field label="Preço (R$)" inputMode="decimal" value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} /><label className="text-sm font-medium">Categoria<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value as Category })} className="mt-2 w-full rounded-md border border-neutral-300 px-3 py-3">{['Camisetas', 'Calças', 'Casacos', 'Malhas'].map(item => <option key={item}>{item}</option>)}</select></label><Field label="Cor principal" value={form.color} onChange={event => setForm({ ...form, color: event.target.value })} /><Field label="Estoque inicial" inputMode="numeric" value={form.stock} onChange={event => setForm({ ...form, stock: event.target.value })} /><div className="flex items-end justify-end gap-2"><Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancelar</Button><Button>Salvar produto</Button></div></form></Card>}</div>}
      {section === 'pedidos' && <div className="space-y-5"><div className="flex flex-wrap gap-2">{['Todos', 'Pendente', 'Em transporte', 'Entregue', 'Cancelado'].map(status => <button key={status} onClick={() => setStatusFilter(status)} className={`rounded-md border px-3 py-2 text-sm ${statusFilter === status ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300'}`}>{status}</button>)}</div><Card className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">Pedido</th><th>Cliente</th><th>Status</th><th>Total</th><th>Atualizar</th></tr></thead><tbody>{orders.filter(order => statusFilter === 'Todos' || order.status === statusFilter).map(order => <tr key={order.id} className="border-b"><td className="py-3">{order.id}</td><td>{order.customer}</td><td>{order.status}</td><td>{formatBRL(order.total)}</td><td><select value={order.status} onChange={event => setOrders(current => current.map(item => item.id === order.id ? { ...item, status: event.target.value as OrderStatus } : item))} className="rounded border border-neutral-300 px-2 py-1">{['Pendente', 'Em transporte', 'Entregue', 'Cancelado'].map(status => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></Card></div>}
      {section === 'clientes' && <Card className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">Nome</th><th>E-mail</th><th>Pedidos</th><th>Valor gasto</th></tr></thead><tbody>{customers.map(customer => <tr key={customer.email} className="border-b"><td className="py-3">{customer.name}</td><td>{customer.email}</td><td>{customer.orders}</td><td>{formatBRL(customer.spent)}</td></tr>)}</tbody></table></Card>}
      {section === 'config' && <Card><div className="mb-5 flex gap-4">{['Dados da Loja', 'Frete', 'Pagamentos'].map(tab => <button key={tab} onClick={() => setSettingsTab(tab)} className={`border-b-2 pb-2 text-sm ${settingsTab === tab ? 'border-neutral-950 font-semibold' : 'border-transparent text-neutral-500'}`}>{tab}</button>)}</div>{settingsTab === 'Dados da Loja' ? <div className="grid gap-4 md:grid-cols-2"><Field label="Nome da loja" defaultValue="ATELIER BASE" /><Field label="CNPJ" defaultValue="12.345.678/0001-90" /><Field label="E-mail de atendimento" defaultValue="contato@atelierbase.com.br" /><Field label="CEP de origem" defaultValue="01310-100" /></div> : settingsTab === 'Frete' ? <div className="grid gap-4 md:grid-cols-2"><Field label="Frete padrão (R$)" defaultValue="18,00" /><Field label="Prazo padrão" defaultValue="4 a 6 dias úteis" /></div> : <div className="grid gap-4 md:grid-cols-2"><Field label="Método ativo" defaultValue="Cartão de crédito" /><Field label="Pix" defaultValue="Aprovação imediata" /></div>}<div className="mt-6 flex items-center gap-3">{saved && <Alert>Alterações salvas.</Alert>}<Button className="ml-auto" onClick={() => setSaved(true)}>Salvar alterações</Button></div></Card>}
    </main>
  </div>
}
