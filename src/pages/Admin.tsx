import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, Package, ShoppingCart, Users, Settings, Plus, Download, LogOut } from 'lucide-react'
import { Alert, Button, Card, Field } from '../components/UI'
import { customers, initialOrders } from '../data/mockData'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import type { Category, OrderStatus, Product } from '../types'
import { formatBRL } from '../utils'

type AdminSection = 'visao' | 'produtos' | 'pedidos' | 'clientes' | 'config'
type AdminSector = 'geral' | 'produtos' | 'pedidos' | 'clientes' | 'config'

interface AdminSession {
  name: string
  email: string
  sector: AdminSector
}

const sectorLabels: Record<AdminSector, string> = {
  geral: 'Admin geral',
  produtos: 'Produtos',
  pedidos: 'Pedidos',
  clientes: 'Clientes',
  config: 'Configurações',
}

const menuItems = [
  ['visao', 'Visão Geral', BarChart3],
  ['produtos', 'Produtos', Package],
  ['pedidos', 'Pedidos', ShoppingCart],
  ['clientes', 'Clientes', Users],
  ['config', 'Configurações', Settings],
] as const

function loadSession(): AdminSession | null {
  const name = sessionStorage.getItem('atelier-admin-name')
  const email = sessionStorage.getItem('atelier-admin-email')
  const sector = sessionStorage.getItem('atelier-admin-sector') as AdminSector | null
  if (!name || !email || !sector || !(sector in sectorLabels)) return null
  return { name, email, sector }
}

function csvCell(value: string | number) {
  const text = String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export function Admin() {
  const [session, setSession] = useState<AdminSession | null>(loadSession)
  const [section, setSection] = useState<AdminSection>('visao')
  const [loginForm, setLoginForm] = useState({ name: '', email: '', password: '', sector: 'geral' as AdminSector })
  const [loginError, setLoginError] = useState('')
  const [orders, setOrders] = useState(initialOrders)
  const [statusFilter, setStatusFilter] = useState('Todos')
  const [productSearch, setProductSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [settingsTab, setSettingsTab] = useState('Dados da Loja')
  const [saved, setSaved] = useState(false)
  const { products, addProduct } = useStore()
  const { settings, saveSettings } = useSettings()
  const [draftSettings, setDraftSettings] = useState(settings)
  const [form, setForm] = useState({ name: '', category: 'Camisetas' as Category, price: '', color: 'Off-White', stock: '' })

  useEffect(() => setDraftSettings(settings), [settings])

  const allowedSections = useMemo(() => {
    if (!session || session.sector === 'geral') return menuItems
    return menuItems.filter(([key]) => key === 'visao' || key === session.sector)
  }, [session])

  const login = (event: FormEvent) => {
    event.preventDefault()
    if (loginForm.name.trim().length < 2 || !/.+@.+\..+/.test(loginForm.email) || loginForm.password.length < 6) {
      setLoginError('Preencha nome, e-mail válido e senha com pelo menos 6 caracteres.')
      return
    }
    const nextSession = { name: loginForm.name.trim(), email: loginForm.email, sector: loginForm.sector }
    sessionStorage.setItem('atelier-admin-name', nextSession.name)
    sessionStorage.setItem('atelier-admin-email', nextSession.email)
    sessionStorage.setItem('atelier-admin-sector', nextSession.sector)
    setSession(nextSession)
    setSection(nextSession.sector === 'geral' ? 'visao' : nextSession.sector)
    setLoginError('')
  }

  const logout = () => {
    sessionStorage.removeItem('atelier-admin-name')
    sessionStorage.removeItem('atelier-admin-email')
    sessionStorage.removeItem('atelier-admin-sector')
    setSession(null)
  }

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

  const exportCsv = () => {
    let rows: Array<Array<string | number>> = []
    if (section === 'produtos') rows = [['SKU', 'Peça', 'Categoria', 'Estoque', 'Preço'], ...products.map(product => [product.id, product.name, product.category, product.stock, product.price])]
    if (section === 'pedidos') rows = [['Pedido', 'Data', 'Cliente', 'Status', 'Total'], ...orders.filter(order => statusFilter === 'Todos' || order.status === statusFilter).map(order => [order.id, order.date, order.customer, order.status, order.total])]
    if (section === 'clientes') rows = [['Nome', 'E-mail', 'Pedidos', 'Valor gasto'], ...customers.map(customer => [customer.name, customer.email, customer.orders, customer.spent])]
    if (section === 'config') rows = [['Campo', 'Valor'], ['Nome da loja', settings.storeName], ['CNPJ', settings.cnpj], ['E-mail', settings.supportEmail], ['CEP origem', settings.originCep], ['Frete padrão', settings.standardShipping], ['Prazo padrão', settings.standardDeadline], ['Frete expresso', settings.expressShipping], ['Prazo expresso', settings.expressDeadline], ['Pagamento', settings.paymentMethod], ['Pix', settings.pixStatus]]
    if (section === 'visao') rows = [['Pedido', 'Cliente', 'Status', 'Total'], ...orders.map(order => [order.id, order.customer, order.status, order.total])]
    const csv = [
      ['Operador', session?.name || ''],
      ['Setor', session ? sectorLabels[session.sector] : ''],
      [],
      ...rows,
    ].map(row => row.map(csvCell).join(';')).join('\r\n')
    const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `atelier-${section}.csv`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  if (!session) {
    return <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
      <form onSubmit={login} noValidate className="w-full max-w-md space-y-5 rounded-lg border border-neutral-200 bg-white p-6">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">ATELIER BASE</p><h1 className="mt-2 text-2xl font-bold">Acesso administrativo</h1><p className="mt-2 text-sm text-neutral-600">Informe o setor em que você está trabalhando.</p></div>
        <Field label="Nome do colaborador" value={loginForm.name} onChange={event => setLoginForm({ ...loginForm, name: event.target.value })} />
        <Field label="E-mail administrativo" type="email" value={loginForm.email} onChange={event => setLoginForm({ ...loginForm, email: event.target.value })} />
        <Field label="Senha" type="password" value={loginForm.password} onChange={event => setLoginForm({ ...loginForm, password: event.target.value })} />
        <label className="block text-sm font-medium">Setor de trabalho<select value={loginForm.sector} onChange={event => setLoginForm({ ...loginForm, sector: event.target.value as AdminSector })} className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-3 py-3 text-sm">{Object.entries(sectorLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        {loginError && <Alert>{loginError}</Alert>}
        <Button className="w-full">Entrar no painel</Button>
        <p className="text-xs text-neutral-500">Demonstração: use qualquer e-mail válido e uma senha com 6 caracteres.</p>
        <Link to="/" className="block text-center text-sm underline">Voltar para a loja</Link>
      </form>
    </div>
  }

  return <div className="min-h-screen bg-neutral-50 text-neutral-950">
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-neutral-200 bg-white p-6 md:flex md:flex-col">
      <Link to="/" className="text-sm font-black tracking-[0.18em]">{settings.storeName}</Link>
      <p className="mt-1 text-xs text-neutral-500">Painel administrativo</p>
      <div className="mt-5 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs"><p className="font-semibold">{session.name}</p><p className="mt-1 text-neutral-500">{sectorLabels[session.sector]}</p></div>
      <nav className="mt-6 space-y-2">{allowedSections.map(([key, label, Icon]) => <button key={key} onClick={() => setSection(key)} className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm ${section === key ? 'bg-neutral-950 text-white' : 'hover:bg-neutral-100'}`}><Icon size={17} />{label}</button>)}</nav>
      <div className="mt-auto space-y-3"><Link to="/" className="block text-sm underline">Voltar para loja</Link><button onClick={logout} className="flex items-center gap-2 text-sm underline"><LogOut size={15} />Sair</button></div>
    </aside>
    <main className="p-5 md:ml-64 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><p className="text-xs text-neutral-500">{session.name} · {sectorLabels[session.sector]}</p><h1 className="mt-1 text-2xl font-bold">{menuItems.find(([key]) => key === section)?.[1]}</h1></div>
        <div className="flex gap-2">{section === 'produtos' && <Button onClick={() => setShowForm(true)}><Plus size={16} className="mr-2 inline" />Novo Produto</Button>}<Button variant="secondary" onClick={exportCsv}><Download size={16} className="mr-2 inline" />Exportar planilha</Button></div>
      </div>

      {section === 'visao' && <div className="space-y-6"><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Vendas (30 dias)', 'R$ 48.920,00'], ['Pedidos pendentes', '14'], ['Peças em estoque', String(products.reduce((sum, item) => sum + item.stock, 0))], ['Ticket médio', 'R$ 342,10']].map(([label, value]) => <Card key={label}><p className="text-sm text-neutral-500">{label}</p><p className="mt-2 text-2xl font-bold">{value}</p></Card>)}</div><Card><h2 className="mb-4 font-bold">Pedidos recentes</h2><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">Pedido</th><th>Cliente</th><th>Status</th><th>Total</th></tr></thead><tbody>{orders.slice(0, 4).map(order => <tr key={order.id} className="border-b"><td className="py-3">{order.id}</td><td>{order.customer}</td><td>{order.status}</td><td>{formatBRL(order.total)}</td></tr>)}</tbody></table></div></Card></div>}

      {section === 'produtos' && <div className="space-y-5"><input value={productSearch} onChange={event => setProductSearch(event.target.value)} placeholder="Buscar por nome ou SKU..." className="w-full rounded-md border border-neutral-300 bg-white px-4 py-3 text-sm" /><Card className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">SKU</th><th>Peça</th><th>Categoria</th><th>Estoque</th><th>Preço</th></tr></thead><tbody>{products.filter(product => `${product.name}${product.id}`.toLowerCase().includes(productSearch.toLowerCase())).map(product => <tr key={product.id} className="border-b"><td className="py-3">{product.id}</td><td>{product.name}</td><td>{product.category}</td><td>{product.stock} un.</td><td>{formatBRL(product.price)}</td></tr>)}</tbody></table></Card>{showForm && <Card><h2 className="text-xl font-bold">Cadastrar nova peça</h2><form onSubmit={createProduct} className="mt-5 grid gap-4 md:grid-cols-2"><Field label="Nome da peça" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /><Field label="Preço (R$)" inputMode="decimal" value={form.price} onChange={event => setForm({ ...form, price: event.target.value })} /><label className="text-sm font-medium">Categoria<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value as Category })} className="mt-2 w-full rounded-md border border-neutral-300 px-3 py-3">{['Camisetas', 'Calças', 'Casacos', 'Malhas'].map(item => <option key={item}>{item}</option>)}</select></label><Field label="Cor principal" value={form.color} onChange={event => setForm({ ...form, color: event.target.value })} /><Field label="Estoque inicial" inputMode="numeric" value={form.stock} onChange={event => setForm({ ...form, stock: event.target.value })} /><div className="flex items-end justify-end gap-2"><Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancelar</Button><Button>Salvar produto</Button></div></form></Card>}</div>}

      {section === 'pedidos' && <div className="space-y-5"><div className="flex flex-wrap gap-2">{['Todos', 'Pendente', 'Em transporte', 'Entregue', 'Cancelado'].map(status => <button key={status} onClick={() => setStatusFilter(status)} className={`rounded-md border px-3 py-2 text-sm ${statusFilter === status ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300'}`}>{status}</button>)}</div><Card className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">Pedido</th><th>Cliente</th><th>Status</th><th>Total</th><th>Atualizar</th></tr></thead><tbody>{orders.filter(order => statusFilter === 'Todos' || order.status === statusFilter).map(order => <tr key={order.id} className="border-b"><td className="py-3">{order.id}</td><td>{order.customer}</td><td>{order.status}</td><td>{formatBRL(order.total)}</td><td><select value={order.status} onChange={event => setOrders(current => current.map(item => item.id === order.id ? { ...item, status: event.target.value as OrderStatus } : item))} className="rounded border border-neutral-300 px-2 py-1">{['Pendente', 'Em transporte', 'Entregue', 'Cancelado'].map(status => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table></Card></div>}

      {section === 'clientes' && <Card className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="py-3">Nome</th><th>E-mail</th><th>Pedidos</th><th>Valor gasto</th></tr></thead><tbody>{customers.map(customer => <tr key={customer.email} className="border-b"><td className="py-3">{customer.name}</td><td>{customer.email}</td><td>{customer.orders}</td><td>{formatBRL(customer.spent)}</td></tr>)}</tbody></table></Card>}

      {section === 'config' && <Card>
        <div className="mb-5 flex gap-4">{['Dados da Loja', 'Frete', 'Pagamentos'].map(tab => <button key={tab} onClick={() => setSettingsTab(tab)} className={`border-b-2 pb-2 text-sm ${settingsTab === tab ? 'border-neutral-950 font-semibold' : 'border-transparent text-neutral-500'}`}>{tab}</button>)}</div>
        <p className="mb-5 text-sm text-neutral-500">Loja atual: <b className="text-neutral-950">{settings.storeName}</b></p>
        {settingsTab === 'Dados da Loja' && <div className="grid gap-4 md:grid-cols-2"><Field label="Nome da loja" value={draftSettings.storeName} onChange={event => setDraftSettings({ ...draftSettings, storeName: event.target.value })} /><Field label="CNPJ" value={draftSettings.cnpj} onChange={event => setDraftSettings({ ...draftSettings, cnpj: event.target.value })} /><Field label="E-mail de atendimento" value={draftSettings.supportEmail} onChange={event => setDraftSettings({ ...draftSettings, supportEmail: event.target.value })} /><Field label="CEP de origem" value={draftSettings.originCep} onChange={event => setDraftSettings({ ...draftSettings, originCep: event.target.value })} /></div>}
        {settingsTab === 'Frete' && <div className="grid gap-4 md:grid-cols-2"><Field label="Frete padrão (R$)" value={draftSettings.standardShipping} onChange={event => setDraftSettings({ ...draftSettings, standardShipping: event.target.value })} /><Field label="Prazo padrão" value={draftSettings.standardDeadline} onChange={event => setDraftSettings({ ...draftSettings, standardDeadline: event.target.value })} /><Field label="Frete expresso (R$)" value={draftSettings.expressShipping} onChange={event => setDraftSettings({ ...draftSettings, expressShipping: event.target.value })} /><Field label="Prazo expresso" value={draftSettings.expressDeadline} onChange={event => setDraftSettings({ ...draftSettings, expressDeadline: event.target.value })} /></div>}
        {settingsTab === 'Pagamentos' && <div className="grid gap-4 md:grid-cols-2"><Field label="Método ativo" value={draftSettings.paymentMethod} onChange={event => setDraftSettings({ ...draftSettings, paymentMethod: event.target.value })} /><Field label="Pix" value={draftSettings.pixStatus} onChange={event => setDraftSettings({ ...draftSettings, pixStatus: event.target.value })} /></div>}
        <div className="mt-6 flex items-center gap-3">{saved && <Alert>Alterações salvas e disponíveis em todas as configurações.</Alert>}<Button className="ml-auto" onClick={() => { saveSettings(draftSettings); setSaved(true) }}>Salvar alterações</Button></div>
      </Card>}
    </main>
  </div>
}
